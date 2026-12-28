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

	/* Beispiele spielen einmal ab, sobald man sie sieht */
	alle('[data-demo]').forEach((d) => {
		const status = alle('[data-status]', d);
		const tl = gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 72%' } });
		tl.fromTo(alle('[data-zeile]', d), { opacity: 0, y: 18, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.5)', stagger: status.length ? 0.14 : 0.85 });
		if (status.length) tl.fromTo(status, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)', stagger: 0.5 }, '+=0.25');
	});

	/* KI-Telefonagent: drei verpasste Anrufe, dann geht der KI-Agent ran, spricht mit jedem, und das Ergebnis
	   fliegt in die Liste. Läuft nur, solange man es sieht. */
	alle('[data-anrufszene]').forEach((s) => {
		const eins = (n: string) => s.querySelector<HTMLElement>(`[data-${n}]`)!;
		const [kopf, scheibe, telefon, ton, fertig, anzahl] = ['kopf', 'scheibe', 'telefon', 'ton', 'fertig', 'anzahl'].map(eins);
		const texte = alle('[data-texte] > *', s), balken = alle('i', ton), anrufe = alle('[data-anruf]', s), hoefe = alle('[data-hof]', s);
		const gespraeche = alle('[data-gespraech]', s), ringe = alle<SVGElement>('circle', s.previousElementSibling!).reverse();
		const mitte = () => s.offsetHeight / 2 - scheibe.offsetHeight / 2;
		const spaeter = { immediateRender: false };
		const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3, defaults: { duration: 0.4, ease: 'power3.out' }, scrollTrigger: { trigger: s, start: 'top 80%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
		const wechsel = (weg: Element | Element[], her: Element | Element[], wann: number) =>
			tl.to(weg, { opacity: 0, y: -8, duration: 0.2, ease: 'power2.in' }, wann).fromTo(her, { opacity: 0, y: 10 }, { opacity: 1, y: 0, ...spaeter }, wann + 0.2);
		/* Zarte Welle um den KI-Agenten. Die Ringe im Hintergrund bewegen sich nur einmal, ganz am Schluss. */
		const welle = (wann: number, weit = 2.4, mitRingen = false) => {
			hoefe.forEach((h, i) => tl.fromTo(h, { scale: 1, opacity: 0.3 }, { scale: weit, opacity: 0, duration: 1.1, ease: 'power2.out', ...spaeter }, wann + i * 0.16));
			if (mitRingen) ringe.forEach((c, i) => tl.fromTo(c, { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.02, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut', ...spaeter }, wann + 0.12 + i * 0.14));
		};

		/* Anfang: nur das Telefon, mitten in den Ringen */
		tl.set(kopf, { y: mitte, opacity: 0, scale: 0.8 }, 0)
			.set(scheibe, { backgroundColor: '#ffffff', scale: 1 }, 0)
			.set([...anrufe, anzahl, ...hoefe, ton, fertig, ...texte], { opacity: 0 }, 0)
			.set([telefon, texte[0]], { opacity: 1, y: 0, scale: 1 }, 0)
			.set(alle('[data-alt]', s), { opacity: 1, y: 0 }, 0)
			.set(alle('[data-neu]', s), { opacity: 0 }, 0)
			.set(balken, { scaleY: 0.25 }, 0)
			.to(kopf, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, 0.02);

		/* Es klingelt, niemand geht ran: Die Anrufe fliegen abwechselnd von links und rechts herein */
		let t = 0.4;
		anrufe.forEach((a, i) => {
			tl.to(telefon, { keyframes: { rotation: [0, -20, 18, -16, 14, -8, 0] }, duration: 0.6, ease: 'none' }, t);
			welle(t, 1.8);
			if (!i) tl.to(kopf, { y: 0, duration: 0.6, ease: 'power3.inOut' }, t + 0.55);
			t += i ? 0.5 : 0.95;
			tl.set(anzahl, { textContent: i + 1, opacity: 1 }, t)
				.fromTo(anzahl, { scale: i ? 1.6 : 0 }, { scale: 1, ease: 'back.out(2.5)', ...spaeter }, t)
				.fromTo(a, { opacity: 0, x: i % 2 ? 70 : -70, rotation: i % 2 ? 4 : -4, scale: 1 }, { opacity: 1, x: 0, rotation: 0, duration: 0.55, ease: 'back.out(1.6)', ...spaeter }, t);
			t += 0.3;
		});

		/* Der KI-Agent geht ran */
		t += 0.55;
		tl.to(anzahl, { scale: 0, duration: 0.25, ease: 'back.in(2)' }, t)
			.to(scheibe, { backgroundColor: '#80d68d', duration: 0.3 }, t)
			.fromTo(scheibe, { scale: 0.86 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', ...spaeter }, t);
		wechsel([telefon, texte[0]], [ton, texte[1]], t);
		tl.to(anrufe, { opacity: 0.6 }, t);
		const start = t;
		t += 0.4;

		/* Frage, Antwort, Ergebnis: eins nach dem anderen */
		anrufe.forEach((a, i) => {
			const [frage, antwort, flieger] = [...gespraeche[i].children] as HTMLElement[];
			const blase = (b: Element, x: number, wann: number) => tl.fromTo(b, { opacity: 0, scale: 0.6, x, transformOrigin: x < 0 ? '0% 100%' : '100% 100%' }, { opacity: 1, scale: 1, x: 0, duration: 0.45, ease: 'back.out(1.9)', ...spaeter }, wann);
			tl.to(a, { opacity: 1, scale: 1.04 }, t);
			blase(frage, 24, t);
			blase(antwort, -24, t + 0.7);
			welle(t + 0.7);
			/* Der Bogen entsteht, weil x und y verschieden beschleunigen */
			const los = t + 1.9;
			tl.fromTo(flieger, { opacity: 0, scale: 0.3, x: 0, y: 0, rotation: -30 }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', ...spaeter }, los)
				.to(flieger, { x: () => a.offsetWidth / 2 - 60, duration: 0.55, ease: 'power1.out' }, los + 0.2)
				.to(flieger, { y: () => a.offsetTop + a.offsetHeight / 2 - scheibe.offsetHeight / 2, rotation: 0, duration: 0.55, ease: 'power2.in' }, los + 0.2)
				.to(flieger, { opacity: 0, scale: 0.5, duration: 0.15 }, los + 0.72);
			wechsel(alle('[data-alt]', a), alle('[data-neu]', a), los + 0.5);
			tl.fromTo(alle('[data-neu]', a)[1], { scale: 0.7 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', ...spaeter }, los + 0.7)
				.to(a, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, los + 0.75)
				.to([frage, antwort], { opacity: 0, y: -14, duration: 0.25, ease: 'power2.in' }, los + 0.55)
				.set([frage, antwort], { y: 0 }, los + 0.82);
			t = los + 0.85;
		});
		balken.forEach((b, i) => {
			const takt = 0.2 + (i % 3) * 0.05;
			tl.to(b, { scaleY: 1, duration: takt, ease: 'sine.inOut', yoyo: true, repeat: Math.floor((t - start) / takt) - 1 }, start);
		});

		/* Fertig: Haken, einmal durch die Liste hüpfen, kurz stehen lassen, dann von vorn */
		wechsel([ton, texte[1]], [fertig, texte[2]], t);
		tl.fromTo(scheibe, { scale: 0.86 }, { scale: 1, duration: 0.7, ease: 'back.out(3.5)', ...spaeter }, t + 0.15)
			.to(anrufe, { keyframes: { y: [0, -9, 0] }, duration: 0.45, ease: 'sine.inOut', stagger: 0.1 }, t + 0.25);
		welle(t + 0.2, 3, true);
		tl.to([kopf, ...anrufe], { opacity: 0, y: '-=14', duration: 0.4, ease: 'power2.in', stagger: 0.05 }, t + 2.8)
			.set(anrufe, { y: 0 });
		(s as any).ablauf = tl;
	});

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

	/* Kennzahlen zählen beim Reinscrollen hoch (oder runter, je nach data-von) */
	alle('[data-zahl]').forEach((z) => {
		const ziel = Number(z.dataset.zahl), stand = { n: Number(z.dataset.von) };
		const zeige = () => (z.textContent = Math.round(stand.n).toLocaleString('de-DE'));
		zeige();
		gsap.to(stand, { n: ziel, duration: 2, ease: 'power3.out', onUpdate: zeige, scrollTrigger: { trigger: z, start: 'top 85%' } });
	});

	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
