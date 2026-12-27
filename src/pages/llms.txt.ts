import type { APIRoute } from 'astro';
import { firma, fragen, nischen, seiten } from '../daten';

export const GET: APIRoute = ({ site }) => {
	const text = [
		`# ${firma.name}`,
		`> ${firma.kurz}`,
		...nischen.flatMap((n) => [`## Lösungen für ${n.name}`, `- [KI-Agenten für ${n.name}](${new URL(`${n.pfad}/`, site)}): ${n.text}`, ...n.liste.map((l) => `- [${l.seoTitel}](${new URL(`${l.slug}/`, site)}): ${l.was}`)]),
		'## Seiten',
		...seiten.filter(([h]) => !['referenzen', 'geschichte'].includes(h)).map(([h, t, x]) => `- [${t}](${new URL(`${h}/`, site)}): ${x}`),
		'## Häufige Fragen',
		...fragen.map((x) => `### ${x.f}\n${x.a}`),
		'## Kontakt',
		`- Erstgespräch: ${firma.termin}\n- E-Mail: ${firma.mail}`,
	].join('\n\n');
	return new Response(text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
