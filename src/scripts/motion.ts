import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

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
document.addEventListener('pointerdown', (e) => !nav.contains(e.target as Node) && menue(false));

if (document.documentElement.classList.contains('motion')) {
	gsap.registerPlugin(ScrollTrigger);
	ScrollTrigger.config({ ignoreMobileResize: true });

	/* Weiches Scrollen nur am Rechner. Auf Touch bleibt das native Scrollen des Handys. */
	const lenis = new Lenis({ anchors: { offset: -80 }, lerp: 0.11 });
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
		once: true,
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

	/* Beispiele spielen einmal ab, sobald man sie sieht */
	alle('[data-demo]').forEach((d) => {
		const status = alle('[data-status]', d);
		const tl = gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 72%', once: true } });
		tl.fromTo(alle('[data-zeile]', d), { opacity: 0, y: 18, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.5)', stagger: status.length ? 0.14 : 0.85 });
		if (status.length) tl.fromTo(status, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.5 }, '+=0.25');
	});

	/* Kartenstapel: die liegende Karte tritt zurück, wenn die nächste kommt */
	const stapel = alle('[data-stapel] > *');
	stapel.forEach((k, i) => {
		const naechste = stapel[i + 1];
		if (naechste && getComputedStyle(k).position === 'sticky')
			gsap.to(k.firstElementChild, { scale: 0.93, ease: 'none', scrollTrigger: { trigger: naechste, start: 'top bottom', end: 'top 20%', scrub: true } });
	});

	/* Ablauf: Mit jedem Schritt zeichnet sich das Logo weiter, zum Livegang kommt die Maske.
	   Die Ringe haben pathLength 1000, weil GSAP Pixelwerte auf ganze Zahlen rundet. */
	const ablauf = document.querySelector<HTMLElement>('[data-ablauf]');
	if (ablauf) {
		const [aussen] = alle<SVGElement>('.ring-a', ablauf), [innen] = alle<SVGElement>('.ring-i', ablauf);
		gsap.set([aussen, innen], { strokeDasharray: '1000 1100', strokeDashoffset: 1001 });
		gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-schritte]', start: 'top 88%', end: 'bottom 68%', scrub: 0.6 } })
			.to(aussen, { strokeDashoffset: 0, duration: 3.4 })
			.to(innen, { strokeDashoffset: 0, duration: 2.6 }, 1.8)
			.fromTo(alle('.maske', ablauf), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, 4.4);
		alle('[data-schritt]', ablauf).forEach((s) => gsap.fromTo(s, { opacity: 0.35 }, { opacity: 1, duration: 0.4, scrollTrigger: { trigger: s, start: 'top 66%', toggleActions: 'play none none reverse' } }));
	}

	/* Kennzahlen zählen beim Reinscrollen hoch (oder runter, je nach data-von) */
	alle('[data-zahl]').forEach((z) => {
		const ziel = Number(z.dataset.zahl), stand = { n: Number(z.dataset.von) };
		const zeige = () => (z.textContent = Math.round(stand.n).toLocaleString('de-DE'));
		zeige();
		gsap.to(stand, { n: ziel, duration: 2, ease: 'power3.out', onUpdate: zeige, scrollTrigger: { trigger: z, start: 'top 85%', once: true } });
	});

	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
