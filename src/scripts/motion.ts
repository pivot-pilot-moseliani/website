import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { starteSzene } from './szenen';
import { starteZusage } from './zusagen';

const alle = <T extends Element = HTMLElement>(s: string, in_: ParentNode = document) => [...in_.querySelectorAll<T>(s)];

/* ---------- Menü (läuft auch ohne Animationen) ---------- */
const nav = document.querySelector<HTMLElement>('[data-nav]')!;
const knopf = nav.querySelector<HTMLButtonElement>('[data-menu]')!;
const menu = nav.querySelector<HTMLElement>('#menu')!;
const menue = (offen: boolean) => {
	nav.classList.toggle('offen', offen);
	knopf.setAttribute('aria-expanded', String(offen));
	menu.inert = !offen;
};
knopf.addEventListener('click', () => menue(!nav.classList.contains('offen')));
menu.addEventListener('click', (e) => (e.target as Element).closest('a') && menue(false));
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape' && nav.classList.contains('offen')) {
		menue(false);
		knopf.focus();
	}
});
document.addEventListener('pointerdown', (e) => {
	if (nav.contains(e.target as Node)) return;
	menue(false);
	zeige(null);
});

/* Desktop: Gruppen klappen bei Hover, Klick oder Tastatur im Header auf */
const gruppen = [...nav.querySelectorAll<HTMLButtonElement>('[data-gruppe]')];
const tafeln = gruppen.map((g) => document.getElementById(g.getAttribute('aria-controls')!)!);
const tafelRahmen = nav.querySelector<HTMLElement>('[data-tafeln]')!;
let perMaus = false, uhr = 0;
function zeige(g: HTMLButtonElement | null) {
	clearTimeout(uhr);
	tafelRahmen.style.height = g ? `${tafeln[gruppen.indexOf(g)].offsetHeight}px` : '';
	gruppen.forEach((x, i) => {
		x.setAttribute('aria-expanded', String(x === g));
		tafeln[i].inert = x !== g;
	});
}
gruppen.forEach((g) => {
	g.addEventListener('pointerenter', (e) => {
		if (e.pointerType !== 'mouse') return;
		perMaus = true;
		zeige(g);
	});
	// Mit der Maus ist die Gruppe beim Klick schon offen und soll es bleiben
	// Das Panel steht im DOM hinter der Leiste: Tab führt aus der offenen Gruppe direkt hinein
	g.addEventListener('keydown', (e) => {
		if (e.key !== 'Tab' || e.shiftKey || g.getAttribute('aria-expanded') !== 'true') return;
		e.preventDefault();
		document.getElementById(g.getAttribute('aria-controls')!)!.querySelector('a')!.focus();
	});
	g.addEventListener('click', () => {
		zeige(!perMaus && g.getAttribute('aria-expanded') === 'true' ? null : g);
		perMaus = false;
	});
});
nav.querySelectorAll('[data-direkt]').forEach((a) => a.addEventListener('pointerenter', () => zeige(null)));
nav.addEventListener('pointerenter', () => clearTimeout(uhr));
nav.addEventListener('pointerleave', (e) => {
	perMaus = false;
	if (e.pointerType === 'mouse') uhr = window.setTimeout(() => zeige(null), 220);
});
nav.addEventListener('focusout', (e) => e.relatedTarget && !nav.contains(e.relatedTarget as Node) && zeige(null));
document.addEventListener('keydown', (e) => {
	const offen = gruppen.find((g) => g.getAttribute('aria-expanded') === 'true');
	if (e.key !== 'Escape' || !offen) return;
	if (nav.contains(document.activeElement)) offen.focus();
	zeige(null);
});

if (document.documentElement.classList.contains('motion')) {
	gsap.registerPlugin(ScrollTrigger);
	ScrollTrigger.config({ ignoreMobileResize: true });
	/* Kein `once: true` bei ScrollTriggern: Lädt die Seite mitten drin neu, löschen sie sich, während GSAP die
	   nächsten anlegt. Das wirft einen Fehler, und alles Weitere bliebe unsichtbar. Einmalig laufen sie auch so. */

	/* Weiches Scrollen nur am Rechner. Auf Touch bleibt das native Scrollen des Handys. */
	const lenis = new Lenis({ anchors: true, lerp: 0.11 });
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((t) => lenis.raf(t * 1000));
	gsap.ticker.lagSmoothing(0);

	ScrollTrigger.create({
		start: 120,
		end: 'max',
		onUpdate: (s) => nav.classList.toggle('schmal', s.direction === 1),
		onLeaveBack: () => nav.classList.remove('schmal'),
	});

	/* Auftauchen beim Reinscrollen */
	ScrollTrigger.batch('[data-auf]', {
		start: 'top 88%',
		onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09 }),
	});

	/* Leitsatz wird beim Lesen Wort für Wort dunkel */
	alle('[data-satz]').forEach((satz) =>
		gsap.to(alle('.wort', satz), { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: satz, start: 'top 78%', end: 'bottom 45%', scrub: 0.4 } })
	);

	/* Hero-Video wächst auf volle Breite */
	alle('[data-buehne]').forEach((b) =>
		gsap.fromTo(b, { scale: innerWidth < 768 ? 0.92 : 0.8 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: b.parentElement, start: () => 'top bottom-=1', end: 'top 12%', scrub: true } })
	);

	/* Motion Designs in den Lösungskarten */
	alle('[data-szene]').forEach(starteSzene);
	alle('[data-zusage]').forEach(starteZusage);

	/* Kartenstapel: die liegende Karte tritt zurück, wenn die nächste kommt */
	alle('[data-stapel] > *').forEach((k) => {
		const naechste = k.nextElementSibling;
		if (naechste && getComputedStyle(k).position === 'sticky')
			gsap.to(k.firstElementChild, { scale: 0.93, ease: 'none', scrollTrigger: { trigger: naechste, start: 'top bottom', end: 'top 20%', scrub: true } });
	});

	/* Ablauf: jede Phase zeichnet beim Scrollen ihr Teil des Logos */
	alle('[data-phasen]').forEach((ablauf) => {
		const teile = alle<SVGElement>('[data-teil]', ablauf);
		alle('[data-phase]', ablauf).forEach((phase, i) => {
			const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: phase, start: 'top 70%', end: 'bottom 70%', scrub: 0.4, onEnter: () => phase.classList.add('an'), onLeaveBack: () => phase.classList.remove('an') } });
			const laenge = teile[i].dataset.teil;
			if (laenge !== 'maske') return void tl.fromTo(teile[i], { strokeDasharray: '0 1000' }, { strokeDasharray: `${laenge} 1000` });
			tl.fromTo(teile[i], { opacity: 0, scale: 0.6, svgOrigin: '540 540' }, { opacity: 1, scale: 1, duration: 0.6 });
			tl.fromTo(ablauf.querySelector('[data-augen]'), { scaleY: 0, svgOrigin: '540 536' }, { scaleY: 1, duration: 0.4 });
		});
	});

	/* Tagesuhr füllt sich Strich für Strich */
	alle('[data-uhr]').forEach((u) => gsap.from(alle('.an', u), { opacity: 0.12, duration: 0.3, stagger: { amount: 0.9 }, scrollTrigger: { trigger: u, start: 'top 80%' } }));

	/* Roboter kommen hinter ihrer Karte hervor */
	/* Einmal je Drüberfahren oder Antippen: Drehung des Arms an der Schulter und des Gegenstands in der Hand, in Grad */
	const gesten: Record<string, [arm: number[], ding: number[], dauer: number]> = {
		anruf: [[-7, 5, -7, 5, -7, 5, 0], [14, -14, 14, -14, 14, -14, 0], 1],
		rueckruf: [[13, 13, 9, 13, 13, 0], [-4, -4, -12, -4, -4, 0], 1.8],
		post: [[-26, 6, -26, 6, 0], [-8, 8, -8, 8, 0], 1.7],
		eigen: [[-10, -4, -10, -4, 0], [-55, -5, -55, -5, 0], 1.7],
	};
	alle('[data-guck]').forEach((r, i) => {
		const karte = r.closest('div')!, schmal = innerWidth < 1240;
		gsap.from(r, { xPercent: schmal ? 0 : 60, yPercent: schmal ? 38 : 10, duration: 0.9, delay: (i % 2) * 0.12, ease: 'back.out(1.4)', scrollTrigger: { trigger: karte, start: 'top 75%' } });
		const [arm, ding, duration] = gesten[r.dataset.guck!];
		const tl = gsap.timeline({ paused: true });
		tl.to(alle('[data-arm]', r), { keyframes: { rotation: [0, ...arm], easeEach: 'sine.inOut' }, svgOrigin: '80 184', duration });
		tl.to(alle('[data-ding]', r), { keyframes: { rotation: [0, ...ding], easeEach: 'sine.inOut' }, svgOrigin: '33 142', duration }, 0);
		karte.addEventListener('pointerenter', () => tl.isActive() || tl.restart());
	});

	/* Kennzahlen zählen beim Reinscrollen hoch (oder runter, je nach data-von) */
	alle('[data-zahl]').forEach((z) => {
		const ziel = Number(z.dataset.zahl), stand = { n: Number(z.dataset.von) };
		const zeige = () => (z.textContent = Math.round(stand.n).toLocaleString('de-DE'));
		zeige();
		gsap.to(stand, { n: ziel, duration: 2, ease: 'power3.out', onUpdate: zeige, scrollTrigger: { trigger: z, start: 'top 85%' } });
	});

	/* Filter der FAQ-Seite ändert die Seitenhöhe */
	document.querySelector('[data-filter]')?.addEventListener('change', () => ScrollTrigger.refresh());
	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
