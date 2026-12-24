import type { APIRoute } from 'astro';
import { firma, fragen, loesungen } from '../daten';

export const GET: APIRoute = ({ site }) => {
	const text = [
		`# ${firma.name}`,
		`> ${firma.kurz}`,
		'## Lösungen',
		...loesungen.map((l) => `- [${l.seoTitel}](${new URL(`${l.slug}/`, site)}): ${l.was}`),
		'## Häufige Fragen',
		...fragen.map((x) => `### ${x.f}\n${x.a}`),
		'## Kontakt',
		`- Erstgespräch: ${firma.termin}\n- E-Mail: ${firma.mail}`,
	].join('\n\n');
	return new Response(text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
