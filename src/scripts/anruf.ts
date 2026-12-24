import { nummer } from './nummer';

type Status = 'klingelt' | 'laeuft' | 'ende' | 'verpasst';
const warte = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Startet den Anruf und liefert eine Abfrage für seinen Status, oder den Fehlertext. */
async function starte(ziel: string): Promise<string | (() => Promise<Status>)> {
	// Der Dev-Server hat kein Backend: Beispielablauf, damit man alle Zustände sieht. Fällt im Build weg.
	if (import.meta.env.DEV) {
		const los = Date.now();
		return async () => (Date.now() - los < 4000 ? 'klingelt' : Date.now() - los < 16000 ? 'laeuft' : 'ende');
	}
	const res = await fetch('/api/testanruf', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ nummer: ziel, zustimmung: true }),
	});
	const { text, id } = await res.json();
	if (!res.ok) return text;
	return async () => (await (await fetch(`/api/testanruf?id=${id}`)).json()).status;
}

document.querySelectorAll<HTMLFormElement>('[data-anruf]').forEach((form) => {
	const feld = form.querySelector<HTMLInputElement>('[name="nummer"]')!;
	const haken = form.querySelector<HTMLInputElement>('[name="zustimmung"]')!;
	const knopf = form.querySelector('button')!;
	const fehler = form.querySelector<HTMLElement>('[data-fehler]')!;
	const fertig = form.parentElement!.querySelector<HTMLElement>('[data-fertig]')!;

	/** Fragt den Anruf ab, bis er vorbei ist. Aussetzer im Netz werden übergangen. */
	const verfolge = async (frage: () => Promise<Status>) => {
		const karte = form.closest<HTMLElement>('[data-karte-anruf]')!;
		const schluss = Date.now() + 6 * 60_000;
		let status: Status = 'klingelt';
		karte.dataset.status = status;
		while (status !== 'ende' && Date.now() < schluss) {
			await warte(1500);
			const neu = await frage().catch(() => status);
			if (neu) karte.dataset.status = status = neu === 'ende' && status === 'klingelt' ? 'verpasst' : neu;
			if (status === 'verpasst') return;
		}
		karte.dataset.status = 'ende';
	};

	const melde = (text: string, an?: HTMLInputElement) => {
		fehler.textContent = text;
		[feld, haken].forEach((x) => x.setAttribute('aria-invalid', String(x === an)));
		an?.focus();
	};

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		if (form.ariaBusy === 'true') return;
		const ziel = nummer(feld.value);
		if (!ziel) return melde('Bitte geben Sie eine deutsche Festnetz- oder Handynummer ein.', feld);
		if (!haken.checked) return melde('Bitte bestätigen Sie, dass wir Sie anrufen dürfen.', haken);
		melde('');
		form.ariaBusy = 'true';
		knopf.disabled = true;
		try {
			const anruf = await starte(ziel);
			if (typeof anruf === 'string') return melde(anruf);
			// Höhe halten, damit die Seite beim Wechsel der Meldungen nicht springt
			const karte = form.closest<HTMLElement>('[data-karte-anruf]')!;
			karte.style.minHeight = `${karte.offsetHeight}px`;
			form.hidden = true;
			fertig.hidden = false;
			fertig.focus();
			verfolge(anruf);
		} catch {
			melde('Das hat gerade nicht geklappt. Bitte versuchen Sie es später noch einmal.');
		} finally {
			form.ariaBusy = 'false';
			knopf.disabled = false;
		}
	});
});
