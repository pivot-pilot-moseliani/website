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

/* ---------- Ablauf: seitliche Kartenreihe (läuft auch ohne Animationen) ---------- */
alle('[data-ablauf]').forEach((ablauf) => {
	const reihe = ablauf.querySelector<HTMLElement>('[data-reihe]')!;
	const knoepfe = alle<HTMLButtonElement>('.knopf', reihe);
	// Tippen oder Enter öffnet eine Karte und schließt die anderen. Die Maus braucht das nicht, dort reicht Hover.
	knoepfe.forEach((k) =>
		k.addEventListener('click', (e) => {
			if ((e as PointerEvent).pointerType === 'mouse') return;
			const auf = k.getAttribute('aria-expanded') !== 'true';
			knoepfe.forEach((x) => x.setAttribute('aria-expanded', String(x === k && auf)));
		})
	);

	const sanft = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	const pfeile = alle<HTMLButtonElement>('[data-weiter]', ablauf);
	const stand = () => {
		pfeile[0].disabled = reihe.scrollLeft < 4;
		pfeile[1].disabled = reihe.scrollLeft > reihe.scrollWidth - reihe.clientWidth - 4;
	};
	const karte = () => (reihe.children[1] as HTMLElement).offsetLeft - (reihe.children[0] as HTMLElement).offsetLeft;
	pfeile.forEach((p) => p.addEventListener('click', () => reihe.scrollBy({ left: Number(p.dataset.weiter) * karte() * 2, behavior: sanft })));
	reihe.addEventListener('scroll', stand, { passive: true });
	new ResizeObserver(stand).observe(reihe);

	// Ziehen mit der Maus. Touch und Trackpad scrollen nativ.
	let startX = 0, startLinks = 0, tempo = 0, zuletzt = 0;
	const ziehen = (e: PointerEvent) => {
		if (Math.abs(e.clientX - startX) > 4) reihe.classList.add('zieht');
		tempo = e.clientX - zuletzt;
		zuletzt = e.clientX;
		reihe.scrollLeft = startLinks - (e.clientX - startX);
	};
	const loslassen = () => {
		removeEventListener('pointermove', ziehen);
		if (reihe.classList.contains('zieht') && Math.abs(tempo) > 3) reihe.scrollBy({ left: -tempo * 14, behavior: sanft });
		reihe.classList.remove('zieht');
	};
	reihe.addEventListener('pointerdown', (e) => {
		if (e.pointerType !== 'mouse' || e.button !== 0) return;
		if (e.target === reihe && e.offsetY >= reihe.clientHeight) return; // Griff an der Scroll-Leiste
		startX = zuletzt = e.clientX;
		startLinks = reihe.scrollLeft;
		tempo = 0;
		addEventListener('pointermove', ziehen);
		addEventListener('pointerup', loslassen, { once: true });
		addEventListener('pointercancel', loslassen, { once: true });
	});
});

if (document.documentElement.classList.contains('motion')) {
	gsap.registerPlugin(ScrollTrigger);
	ScrollTrigger.config({ ignoreMobileResize: true });
	/* Kein `once: true` bei ScrollTriggern: Lädt die Seite mitten drin neu, löschen sie sich, während GSAP die
	   nächsten anlegt. Das wirft einen Fehler, und alles Weitere bliebe unsichtbar. Einmalig laufen sie auch so. */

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
		const tl = gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 72%' } });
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

	/* Ablauf: Karten blenden beim Reinscrollen einmal ein */
	alle('[data-reihe]').forEach((r) =>
		gsap.from(alle('[data-karte]', r), { opacity: 0, duration: 0.9, ease: 'power1.out', stagger: 0.1, clearProps: 'opacity', scrollTrigger: { trigger: r, start: 'top 80%' } })
	);

	/* Kennzahlen zählen beim Reinscrollen hoch (oder runter, je nach data-von) */
	alle('[data-zahl]').forEach((z) => {
		const ziel = Number(z.dataset.zahl), stand = { n: Number(z.dataset.von) };
		const zeige = () => (z.textContent = Math.round(stand.n).toLocaleString('de-DE'));
		zeige();
		gsap.to(stand, { n: ziel, duration: 2, ease: 'power3.out', onUpdate: zeige, scrollTrigger: { trigger: z, start: 'top 85%' } });
	});

	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
