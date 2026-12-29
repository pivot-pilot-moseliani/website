import { gsap } from 'gsap';

/* Kleine Motion Designs bei „Warum CoSystems?“ (components/Zusage.astro). Jede beginnt und endet im Ruhebild und
   dauert höchstens 2,5 Sekunden. Mit Maus: beim Drüberfahren, immer wieder,
   solange sie auf der Karte bleibt. Am Handy: bei jedem Antippen. */
type Bau = (tl: gsap.core.Timeline, q: (s: string) => HTMLElement[]) => void;
const weg = { opacity: 0, scale: 0.5, duration: 0.18, ease: 'power2.in' }, da = { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2.2)' };

const bauten: Record<string, Bau> = {
	/* Der Kunde fragt, die Gründer nicken und antworten, erledigt */
	team(tl, q) {
		const [frage, antwort] = q('[data-blase]');
		tl.to([frage, antwort, ...q('[data-fertig]')], { ...weg, stagger: 0.03 }, 0)
			.to(frage, da, 0.3)
			.to(q('[data-kopf]'), { keyframes: { y: [0, -10, 0] }, duration: 0.45, ease: 'sine.inOut', stagger: 0.12 }, 0.65)
			.to(antwort, da, 1.05)
			.to(q('[data-fertig]'), da, 1.65);
	},
	/* Aus der Mitte geht in jedes Programm etwas hinein */
	software(tl, q) {
		const mitte = q('[data-mitte]')[0], punkte = q('[data-punkt]'), oks = q('[data-ok]');
		tl.to(oks, { ...weg, stagger: 0.03 }, 0);
		q('[data-programm]').forEach((p, i) => {
			const t = 0.25 + i * 0.36;
			tl.to(mitte, { keyframes: { scale: [1, 1.08, 1] }, duration: 0.3, ease: 'sine.inOut' }, t)
				.set(punkte[i], { opacity: 1, x: 0 }, t)
				.to(punkte[i], { x: () => p.offsetLeft + p.offsetWidth / 2 - mitte.offsetLeft - mitte.offsetWidth / 2, duration: 0.38, ease: 'power2.in' }, t)
				.set(punkte[i], { opacity: 0 }, t + 0.38)
				.to(p, { keyframes: { y: [0, -7, 0] }, duration: 0.35, ease: 'sine.inOut' }, t + 0.36)
				.to(oks[i], da, t + 0.4);
		});
	},
	/* Erst gebaut, dann getestet, und erst dann ist die Rechnung fällig */
	preis(tl, q) {
		const oks = q('[data-ok]'), [spaeter] = q('[data-spaeter]'), [faellig] = q('[data-faellig]');
		tl.to(oks, weg, 0)
			.to(faellig, { opacity: 0, duration: 0.18 }, 0)
			.to(spaeter, { opacity: 1, duration: 0.18 }, 0.1)
			.to(oks[0], da, 0.65)
			.to(oks[1], da, 1.2)
			.to(spaeter, { opacity: 0, duration: 0.15 }, 1.75)
			.set(faellig, { scale: 0.7 }, 1.75)
			.to(faellig, da, 1.8);
	},
	/* Alles offen, dann werden Kontodaten und Ausweis gesperrt, und das Schloss geht zu */
	datenschutz(tl, q) {
		const [schloss] = q('[data-schloss]'), [zu] = q('[data-zu]'), [offen] = q('[data-offen]');
		const gesperrt = q('[data-schalter="aus"]').map((s) => [...s.children]);
		const [spur, k] = [q('[data-schalter]')[0], q('[data-knopf]')[0]], weite = spur.offsetWidth - k.offsetWidth - 2 * k.offsetLeft;
		tl.set(zu, { opacity: 0 }, 0.1).set(offen, { opacity: 1 }, 0.1)
			.to(schloss, { keyframes: { y: [0, -8, 0] }, duration: 0.4, ease: 'sine.inOut' }, 0);
		gesperrt.forEach(([gruen, knopf], i) =>
			tl.to(gruen, { opacity: 1, duration: 0.2 }, 0.1)
				.to(knopf, { x: weite, duration: 0.25, ease: 'power2.out' }, 0.1)
				.to(gruen, { opacity: 0, duration: 0.2 }, 0.85 + i * 0.4)
				.to(knopf, { x: 0, duration: 0.3, ease: 'back.out(2)' }, 0.85 + i * 0.4)
		);
		tl.set(offen, { opacity: 0 }, 1.75).set(zu, { opacity: 1 }, 1.75)
			.to(schloss, { keyframes: { scale: [1, 0.86, 1.06, 1] }, duration: 0.5, ease: 'sine.inOut' }, 1.7);
	},
};

export function starteZusage(z: HTMLElement) {
	const tl = gsap.timeline({ paused: true });
	bauten[z.dataset.zusage!](tl, (s) => [...z.querySelectorAll<HTMLElement>(s)]);
	(z as any).ablauf = tl;
	const karte = z.parentElement!;
	let drauf = false;
	/* Läuft immer zu Ende, auch wenn die Maus schon weg ist */
	const los = () => void (tl.isActive() || tl.restart());
	/* Bleibt die Maus auf der Karte, geht es nach einer kurzen Pause von vorn los */
	tl.eventCallback('onComplete', () => void gsap.delayedCall(1, () => drauf && los()));
	karte.addEventListener('pointerenter', (e) => {
		if (e.pointerType === 'touch') return;
		drauf = true;
		los();
	});
	karte.addEventListener('pointerleave', () => (drauf = false));
	/* Handy: antippen */
	karte.addEventListener('click', los);
}
