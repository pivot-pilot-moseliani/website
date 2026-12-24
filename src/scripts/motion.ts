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

	/* Ablauf: Mit jedem Schritt schließt sich das Logo, zum Livegang kommt die Maske */
	const ablauf = document.querySelector<HTMLElement>('[data-ablauf]');
	if (ablauf) {
		const [aussen] = alle<SVGElement>('.ring-a', ablauf), [innen] = alle<SVGElement>('.ring-i', ablauf);
		gsap.set([aussen, innen], { strokeDasharray: '1 1.1', strokeDashoffset: 1.01 });
		gsap.timeline({ scrollTrigger: { trigger: '[data-schritte]', start: 'top 60%', end: 'bottom 62%', scrub: 0.5 } })
			.to(aussen, { strokeDashoffset: 0, duration: 4, ease: 'none' })
			.to(innen, { strokeDashoffset: 0, duration: 2, ease: 'none' }, 2.4)
			.fromTo(alle('.maske', ablauf), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, 4.4);
		alle('[data-schritt]', ablauf).forEach((s) => gsap.fromTo(s, { opacity: 0.35 }, { opacity: 1, duration: 0.4, scrollTrigger: { trigger: s, start: 'top 66%', toggleActions: 'play none none reverse' } }));
	}

	/* Ein Tag im Büro */
	const tag = document.querySelector<HTMLElement>('[data-tag]');
	if (tag) {
		const karten = alle('[data-karte]', tag);
		const himmel = alle('[data-himmel]', tag);
		const uhr = tag.querySelector<HTMLElement>('[data-uhr]')!;
		const sonne = tag.querySelector<HTMLElement>('[data-sonne]')!;
		const licht = alle<SVGElement>('.licht', tag);
		const klingel = alle<SVGElement>('.klingel', tag);
		const zeiten = karten.map((k) => { const [h, m] = k.dataset.zeit!.split(':').map(Number); return h * 60 + m; });
		const stand = { min: zeiten[0] };
		const zeige = () => {
			const m = Math.round(stand.min);
			uhr.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
		};
		/* Je Moment: 1 Einheit stehen, 1 Einheit Übergang. Moment i liegt bei t = 2i. */
		const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: tag, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true } });
		const letzter = karten.length - 1, ende = letzter * 2 + 1;
		karten.forEach((k, i) => {
			const t = i * 2;
			if (i) {
				tl.to(stand, { min: zeiten[i], duration: 0.9, ease: 'power1.inOut', onUpdate: zeige }, t - 1);
				tl.to(himmel[i], { opacity: 1, duration: 0.8 }, t - 0.9);
				tl.fromTo(k, { opacity: 0, y: 70, rotate: 3 }, { opacity: 1, y: 0, rotate: 0, duration: 0.45, ease: 'power2.out' }, t - 0.45);
			} else tl.set(k, { opacity: 1 }, 0);
			if (i < letzter) tl.to(k, { opacity: 0, y: -50, rotate: -2, duration: 0.35, ease: 'power1.in' }, t + 1);
		});
		/* Sonne zieht im Bogen und ist weg, bevor es Nacht wird */
		const weite = () => innerWidth - sonne.offsetWidth;
		tl.fromTo(sonne, { x: () => weite() * 0.72 }, { x: () => weite() * 0.98, duration: 4.4 }, 0)
			.fromTo(sonne, { y: () => sonne.offsetHeight * 0.45 }, { y: () => -innerHeight * (innerWidth < 1024 ? 0.1 : 0.01), duration: 2.2, ease: 'sine.out' }, 0)
			.to(sonne, { y: () => sonne.offsetHeight * 1.4, duration: 2.6, ease: 'sine.in' }, 2.2)
			.to(sonne, { opacity: 0, duration: 0.4 }, 5);
		/* Klingeln beim Anruf mittags und abends */
		tl.to(klingel, { opacity: 1, duration: 0.2 }, 1.6).to(klingel, { opacity: 0, duration: 0.2 }, 2.9);
		tl.set(klingel, { attr: { stroke: '#4faaf5' } }, 4).to(klingel, { opacity: 1, duration: 0.2 }, 5.6);
		/* Nacht */
		tl.to(alle('.schatten', tag), { opacity: 0.72, duration: 0.8 }, 5)
			.to(alle('[data-hellwerden]', tag), { color: '#ffffff', duration: 0.3 }, 5.25)
			.fromTo('[data-mond]', { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 5.4)
			.to(gsap.utils.shuffle(licht).slice(0, Math.ceil(licht.length * 0.6)), { opacity: 1, duration: 0.05, stagger: { amount: 1 } }, 5.2);
		tl.set({}, {}, ende);
	}

	document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
