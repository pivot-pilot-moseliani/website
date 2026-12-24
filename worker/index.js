/* Liefert die gebaute Webseite aus und startet Testanrufe über VAPI.
   Der VAPI-Schlüssel liegt nur hier (Secret VAPI_API_KEY), nie im Browser. */
import { DurableObject } from 'cloudflare:workers';
import { nummer } from '../src/scripts/nummer';

const TAG = 86_400_000;
/** Grenzen je 24 Stunden. `gesamt` deckelt die Kosten. */
const GRENZE = { nummer: 1, ip: 3, gesamt: 30 };
const MAX_SEKUNDEN = 240;

const antwort = (status, text) => Response.json({ text }, { status, headers: { 'Cache-Control': 'no-store' } });

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname !== '/api/testanruf') return env.ASSETS.fetch(request);
		if (request.method === 'GET') return status(url.searchParams.get('id') ?? '', env);
		if (request.method !== 'POST') return antwort(405, 'Nicht erlaubt.');
		if (request.headers.get('Origin') !== url.origin) return antwort(403, 'Nicht erlaubt.');

		const daten = await request.json().catch(() => null);
		const ziel = nummer(String(daten?.nummer ?? ''));
		if (!ziel) return antwort(400, 'Bitte geben Sie eine deutsche Festnetz- oder Handynummer ein.');
		if (daten.zustimmung !== true) return antwort(400, 'Bitte bestätigen Sie, dass wir Sie anrufen dürfen.');
		if (!env.VAPI_API_KEY || !env.VAPI_ASSISTANT_ID) return antwort(503, 'Der Testanruf ist gerade nicht verfügbar.');

		// ponytail: Grenzen je Nummer, IP und Tag. Bei Missbrauch mit wechselnden IPs Turnstile ergänzen.
		const zaehler = env.ZAEHLER.getByName('testanruf');
		const beleg = await zaehler.belegen(await kuerzel(ziel, env), await kuerzel(netz(request), env));
		if (beleg.voll === 'nummer') return antwort(429, 'Diese Nummer haben wir heute schon angerufen. Morgen geht es wieder.');
		if (beleg.voll) return antwort(429, 'Für heute sind alle Testanrufe vergeben. Bitte versuchen Sie es morgen noch einmal.');

		let res;
		try {
			res = await fetch(`${env.VAPI_URL}/call`, {
				method: 'POST',
				headers: { Authorization: `Bearer ${env.VAPI_API_KEY}`, 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: 'Testanruf Webseite',
					assistantId: env.VAPI_ASSISTANT_ID,
					phoneNumberId: env.VAPI_PHONE_NUMBER_ID,
					customer: { number: ziel },
					assistantOverrides: { maxDurationSeconds: MAX_SEKUNDEN },
				}),
				signal: AbortSignal.timeout(10_000),
			});
		} catch (e) {
			// Der Anruf kann trotzdem gestartet sein: Beleg bleibt bestehen, damit niemand doppelt angerufen wird.
			console.error('VAPI nicht erreichbar', e.name);
			return antwort(502, 'Das hat gerade nicht geklappt. Bitte versuchen Sie es später noch einmal.');
		}
		if (!res.ok) {
			console.error('VAPI lehnt ab', res.status);
			await zaehler.freigeben(beleg.id);
			return antwort(502, 'Das hat gerade nicht geklappt. Bitte versuchen Sie es später noch einmal.');
		}
		return Response.json({ id: (await res.json()).id });
	},
};

/** Status eines Testanrufs. Mehr aus dem Gespräch geht nie an den Browser. */
async function status(id, env) {
	if (!/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id) || !env.VAPI_ASSISTANT_ID) return antwort(404, 'Nicht gefunden.');
	const res = await fetch(`${env.VAPI_URL}/call/${id}`, { headers: { Authorization: `Bearer ${env.VAPI_API_KEY}` }, signal: AbortSignal.timeout(10_000) }).catch(() => null);
	const anruf = res?.ok ? await res.json() : null;
	if (anruf?.assistantId !== env.VAPI_ASSISTANT_ID) return antwort(404, 'Nicht gefunden.');
	const wert = { 'in-progress': 'laeuft', forwarding: 'laeuft', ended: 'ende' }[anruf.status] ?? 'klingelt';
	return Response.json({ status: wert }, { headers: { 'Cache-Control': 'no-store' } });
}

/** IPv6-Anschlüsse haben viele Adressen, deshalb zählt dort das Netz (/64). */
function netz(request) {
	const ip = request.headers.get('CF-Connecting-IP') ?? '';
	return ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip;
}

/** Nummern und IPs werden nur als verschlüsselter Fingerabdruck gemerkt. */
async function kuerzel(text, env) {
	const enc = new TextEncoder();
	const k = await crypto.subtle.importKey('raw', enc.encode(env.VAPI_API_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
	return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(text)))].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export class Zaehler extends DurableObject {
	constructor(ctx, env) {
		super(ctx, env);
		this.sql = ctx.storage.sql;
		this.sql.exec('CREATE TABLE IF NOT EXISTS anrufe (id INTEGER PRIMARY KEY, nummer TEXT, ip TEXT, zeit INTEGER)');
	}
	async belegen(nr, ip) {
		this.aufraeumen();
		const n = this.sql.exec('SELECT count(*) gesamt, coalesce(sum(nummer = ?), 0) nummer, coalesce(sum(ip = ?), 0) ip FROM anrufe', nr, ip).one();
		const voll = ['nummer', 'ip', 'gesamt'].find((k) => n[k] >= GRENZE[k]);
		if (voll) return { voll };
		const { id } = this.sql.exec('INSERT INTO anrufe (nummer, ip, zeit) VALUES (?, ?, ?) RETURNING id', nr, ip, Date.now()).one();
		await this.ctx.storage.setAlarm(Date.now() + TAG + 1000);
		return { id };
	}
	freigeben(id) {
		this.sql.exec('DELETE FROM anrufe WHERE id = ?', id);
	}
	aufraeumen() {
		this.sql.exec('DELETE FROM anrufe WHERE zeit < ?', Date.now() - TAG);
	}
	alarm() {
		this.aufraeumen();
	}
}
