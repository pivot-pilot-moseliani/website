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

	/* KI-Telefonagent: drei verpasste Anrufe, dann geht der KI-Agent ran und erledigt sie. Läuft nur, solange man es sieht. */
	alle('[data-anrufszene]').forEach((s) => {
		const eins = (n: string) => s.querySelector<HTMLElement>(`[data-${n}]`)!;
		const [kopf, hof, scheibe, telefon, wellen, fertig, anzahl] = ['kopf', 'hof', 'scheibe', 'telefon', 'ton', 'fertig', 'anzahl'].map(eins);
		const texte = alle('[data-texte] > *', s), balken = alle('i', wellen), anrufe = alle('[data-anruf]', s), ringe = s.previousElementSibling;
		const mitte = () => s.offsetHeight / 2 - scheibe.offsetHeight / 2;
		const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3, defaults: { duration: 0.4, ease: 'power3.out' }, scrollTrigger: { trigger: s, start: 'top 80%', end: 'bottom top', toggleActions: 'play pause resume pause' } });
		const wechsel = (weg: Element | Element[], her: Element | Element[], wann?: string) =>
			tl.to(weg, { opacity: 0, y: -8, duration: 0.25, ease: 'power2.in' }, wann).fromTo(her, { opacity: 0, y: 10 }, { opacity: 1, y: 0, immediateRender: false }, '>');

		/* Anfang: nur das Telefon, mitten in den Ringen */
		tl.set(kopf, { y: mitte, opacity: 0 }, 0)
			.set(scheibe, { backgroundColor: '#ffffff' }, 0)
			.set([...anrufe, anzahl, hof, wellen, fertig, ...texte], { opacity: 0 }, 0)
			.set([telefon, texte[0]], { opacity: 1, y: 0, scale: 1 }, 0)
			.set(alle('[data-alt]', s), { opacity: 1, y: 0 }, 0)
			.set(alle('[data-neu]', s), { opacity: 0 }, 0)
			.set(balken, { scaleY: 0.25 }, 0)
			.to(kopf, { opacity: 1, duration: 0.5 }, 0.02);

		/* Es klingelt, niemand geht ran */
		anrufe.forEach((a, i) => {
			const t = `klingeln${i}`;
			tl.addLabel(t, i ? '>-0.1' : '>')
				.to(telefon, { keyframes: { rotation: [0, -14, 12, -10, 8, 0] }, duration: 0.6, ease: 'none' }, t)
				.fromTo(hof, { scale: 1, opacity: 0.55 }, { scale: 1.75, opacity: 0, duration: 0.8, immediateRender: false }, t)
				.fromTo(ringe, { scale: 1 }, { scale: 1.025, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t);
			if (!i) tl.to(kopf, { y: 0, duration: 0.7, ease: 'power3.inOut' }, `${t}+=0.55`);
			tl.set(anzahl, { textContent: i + 1 }, i ? `${t}+=0.55` : '>-0.2')
				.fromTo(anzahl, { opacity: 1, scale: i ? 1.35 : 0 }, { opacity: 1, scale: 1, ease: 'back.out(2)', immediateRender: false }, '<')
				.fromTo(a, { opacity: 0, y: 20, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, immediateRender: false }, '<');
		});

		/* Der KI-Agent geht ran */
		tl.addLabel('ran', '>+0.5')
			.to(anzahl, { scale: 0, duration: 0.3, ease: 'back.in(2)' }, 'ran')
			.to(scheibe, { backgroundColor: '#80d68d' }, 'ran');
		wechsel([telefon, texte[0]], [wellen, texte[1]], 'ran');
		tl.to(anrufe, { opacity: 0.6 }, '<').addLabel('spricht', '<');

		/* Ein Anruf nach dem anderen wird erledigt */
		anrufe.forEach((a) => {
			tl.to(a, { opacity: 1, scale: 1.03 }, '>');
			wechsel(alle('[data-alt]', a), alle('[data-neu]', a), '>+0.35');
			tl.to(a, { scale: 1 }, '<+0.15');
		});
		const dauer = tl.duration() - tl.labels.spricht;
		balken.forEach((b, i) => tl.to(b, { scaleY: 1, duration: 0.22 + (i % 3) * 0.05, ease: 'sine.inOut', yoyo: true, repeat: Math.floor(dauer / (0.22 + (i % 3) * 0.05)) - 1 }, 'spricht'));

		/* Fertig: kurz stehen lassen, dann sanft von vorn */
		wechsel([wellen, texte[1]], [fertig, texte[2]]);
		tl.to([kopf, ...anrufe], { opacity: 0, duration: 0.5, ease: 'power1.inOut' }, '>+2.6');
		tl.timeScale(1.2);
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
