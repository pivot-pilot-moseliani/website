import { gsap } from 'gsap';

/* Motion Designs der Lösungskarten. Rahmen: components/Szene.astro. Jede Szene läuft nur, solange man sie sieht,
   bleibt am Ende kurz stehen und beginnt von vorn. Neue Szene: Funktion schreiben und unten in `szenen` eintragen. */
const alle = <T extends Element = HTMLElement>(s: string, in_: ParentNode) => [...in_.querySelectorAll<T>(s)];
const spaeter = { immediateRender: false };

function rahmen(s: HTMLElement) {
	const eins = (n: string) => s.querySelector<HTMLElement>(`[data-${n}]`)!;
	const [kopf, scheibe, telefon, ton, fertig, anzahl] = ['kopf', 'scheibe', 'telefon', 'ton', 'fertig', 'anzahl'].map(eins);
	const balken = alle('i', ton), hoefe = alle('[data-hof]', s), ringe = alle<SVGElement>('circle', s.previousElementSibling!).reverse();
	const gespraeche = alle('[data-gespraech]', s).map((g) => {
		const [frage, antwort, flieger] = [...g.children] as HTMLElement[];
		return { frage, antwort, flieger };
	});
	const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3, defaults: { duration: 0.4, ease: 'power3.out' }, scrollTrigger: { trigger: s, start: 'top 80%', end: 'bottom top', toggleActions: 'play pause resume pause' } });

	/** Alter Stand geht nach oben weg, neuer kommt von unten */
	const wechsel = (weg: Element | Element[], her: Element | Element[], wann: number) =>
		tl.to(weg, { opacity: 0, y: -8, duration: 0.2, ease: 'power2.in' }, wann).fromTo(her, { opacity: 0, y: 10 }, { opacity: 1, y: 0, ...spaeter }, wann + 0.2);
	/** Zarte Welle um den KI-Agenten. Die Ringe im Hintergrund bewegen sich nur einmal, ganz am Schluss. */
	const welle = (wann: number, weit = 2.4, mitRingen = false) => {
		hoefe.forEach((h, i) => tl.fromTo(h, { scale: 1, opacity: 0.3 }, { scale: weit, opacity: 0, duration: 1.1, ease: 'power2.out', ...spaeter }, wann + i * 0.16));
		if (mitRingen) ringe.forEach((c, i) => tl.fromTo(c, { scale: 1, transformOrigin: '50% 50%' }, { scale: 1.02, duration: 0.35, yoyo: true, repeat: 1, ease: 'sine.inOut', ...spaeter }, wann + 0.12 + i * 0.14));
	};
	/** Sprechblase springt aus Richtung des KI-Agenten auf: x > 0 links, x < 0 rechts */
	const blase = (b: Element, x: number, wann: number) =>
		tl.fromTo(b, { opacity: 0, scale: 0.6, x, transformOrigin: x < 0 ? '0% 100%' : '100% 100%' }, { opacity: 1, scale: 1, x: 0, duration: 0.45, ease: 'back.out(1.9)', ...spaeter }, wann);
	const blasenWeg = (g: { frage: Element; antwort: Element }, wann: number) =>
		tl.to([g.frage, g.antwort], { opacity: 0, y: -14, duration: 0.25, ease: 'power2.in' }, wann).set([g.frage, g.antwort], { y: 0 }, wann + 0.27);
	/** Scheibe federt */
	const federn = (wann: number, kraft = 3) => tl.fromTo(scheibe, { scale: 0.86 }, { scale: 1, duration: 0.6, ease: `back.out(${kraft})`, ...spaeter }, wann);
	const klingeln = (wann: number) => tl.to(telefon, { keyframes: { rotation: [0, -20, 18, -16, 14, -8, 0] }, duration: 0.6, ease: 'none' }, wann);
	/** Tonwellen laufen von … bis */
	const sprechen = (von: number, bis: number) =>
		balken.forEach((b, i) => {
			const takt = 0.2 + (i % 3) * 0.05;
			tl.to(b, { scaleY: 1, duration: takt, ease: 'sine.inOut', yoyo: true, repeat: Math.floor((bis - von) / takt) - 1 }, von);
		});
	return { s, tl, kopf, scheibe, telefon, ton, fertig, anzahl, balken, hoefe, gespraeche, wechsel, welle, blase, blasenWeg, federn, klingeln, sprechen };
}
type Rahmen = ReturnType<typeof rahmen>;

/* KI-Telefonagent: drei verpasste Anrufe, dann geht der KI-Agent ran, spricht mit jedem, und das Ergebnis fliegt in die Liste. */
function anruf({ s, tl, kopf, scheibe, telefon, ton, fertig, anzahl, balken, hoefe, gespraeche, wechsel, welle, blase, blasenWeg, federn, klingeln, sprechen }: Rahmen) {
	const texte = alle('[data-texte] > *', s), anrufe = alle('[data-anruf]', s);
	const mitte = () => s.offsetHeight / 2 - scheibe.offsetHeight / 2;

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
		klingeln(t);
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
		.to(scheibe, { backgroundColor: '#80d68d', duration: 0.3 }, t);
	federn(t);
	wechsel([telefon, texte[0]], [ton, texte[1]], t);
	tl.to(anrufe, { opacity: 0.6 }, t);
	const start = t;
	t += 0.4;

	/* Frage, Antwort, Ergebnis: eins nach dem anderen */
	anrufe.forEach((a, i) => {
		const { frage, antwort, flieger } = gespraeche[i];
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
			.to(a, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, los + 0.75);
		blasenWeg(gespraeche[i], los + 0.55);
		t = los + 0.85;
	});
	sprechen(start, t);

	/* Fertig: Haken, einmal durch die Liste hüpfen, kurz stehen lassen, dann von vorn */
	wechsel([ton, texte[1]], [fertig, texte[2]], t);
	federn(t + 0.15, 3.5);
	tl.to(anrufe, { keyframes: { y: [0, -9, 0] }, duration: 0.45, ease: 'sine.inOut', stagger: 0.1 }, t + 0.25);
	welle(t + 0.2, 3, true);
	tl.to([kopf, ...anrufe], { opacity: 0, y: '-=14', duration: 0.4, ease: 'power2.in', stagger: 0.05 }, t + 2.8)
		.set(anrufe, { y: 0 });
}

/* KI-Rückrufagent: Anfragen fallen als Stapel herein, der KI-Agent ruft an, und jede Karte wird zum Eintrag in der Woche. */
function rueckruf({ s, tl, kopf, scheibe, telefon, ton, fertig, balken, hoefe, gespraeche, wechsel, welle, blase, blasenWeg, federn, klingeln, sprechen }: Rahmen) {
	const karten = alle('[data-anfrage]', s), eintraege = alle('[data-eintrag]', s), schluss = s.querySelector('[data-schluss]')!, woche = s.querySelector<HTMLElement>('[data-woche]')!;
	/* Mitte des Eintrags, gemessen von der Mitte der Karte */
	const weg = (k: HTMLElement, e: HTMLElement) => {
		const von = k.parentElement!.getBoundingClientRect(), ziel = e.parentElement!.getBoundingClientRect();
		return { x: ziel.left + ziel.width / 2 - von.left - von.width / 2, y: ziel.top + ziel.height / 2 - von.top - von.height / 2 };
	};
	/* Platz im Stapel: 0 liegt vorn */
	const platz = (n: number) => ({ y: n * 9, scale: 1 - n * 0.06 });

	tl.set([...karten, ...eintraege, ...hoefe, ton, fertig, schluss, kopf, woche], { opacity: 0 }, 0)
		.set(karten, { x: 0, rotation: 0 }, 0)
		.set(alle('[data-alt]', s), { opacity: 1, y: 0 }, 0)
		.set(alle('[data-neu]', s), { opacity: 0 }, 0)
		.set(scheibe, { backgroundColor: '#ffffff' }, 0)
		.set(telefon, { opacity: 1, y: 0, rotation: 0 }, 0)
		.set(balken, { scaleY: 0.25 }, 0)
		.set(woche, { y: 0 }, 0)
		.fromTo([kopf, woche], { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)', stagger: 0.1, ...spaeter }, 0.02);

	/* Drei Anfragen fallen übereinander, die erste liegt am Ende vorn */
	let t = 0.5;
	karten.forEach((_, i) => {
		const n = karten.length - 1 - i;
		tl.fromTo(karten[n], { opacity: 0, y: -90, rotation: i % 2 ? 9 : -9, scale: 1.05 }, { opacity: 1, rotation: 0, ...platz(n), duration: 0.55, ease: 'back.out(1.4)', ...spaeter }, t);
		t += 0.28;
	});
	t += 0.45;

	karten.forEach((k, i) => {
		/* Wählen */
		if (i) {
			wechsel(ton, telefon, t);
			karten.slice(i).forEach((r, n) => tl.to(r, { ...platz(n), ease: 'back.out(1.8)', duration: 0.45 }, t));
		}
		t += 0.15;
		klingeln(t);
		welle(t, 2);
		wechsel(alle('[data-alt]', k), alle('[data-neu]', k), t);

		/* Abgenommen */
		t += 0.7;
		if (!i) tl.to(scheibe, { backgroundColor: '#80d68d', duration: 0.3 }, t);
		federn(t);
		wechsel(telefon, ton, t);
		const { frage, antwort } = gespraeche[i];
		blase(antwort, -24, t + 0.1);
		welle(t + 0.1);
		blase(frage, 24, t + 0.95);

		/* Die Karte schrumpft im Flug und wird zum Eintrag */
		const los = t + 2.05, e = eintraege[i];
		tl.to(k, { y: '-=10', duration: 0.18, ease: 'power2.out' }, los - 0.05)
			.to(k, { x: () => weg(k, e).x, rotation: 0, duration: 0.5, ease: 'power1.in' }, los + 0.13)
			.to(k, { y: () => weg(k, e).y, scale: 0.16, duration: 0.5, ease: 'power2.in' }, los + 0.13)
			.to(k, { opacity: 0, duration: 0.12 }, los + 0.55)
			.fromTo(e, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(2.6)', ...spaeter }, los + 0.58)
			.to(woche, { keyframes: { y: [0, 5, 0] }, duration: 0.35, ease: 'sine.inOut' }, los + 0.6);
		blasenWeg(gespraeche[i], los + 0.35);
		sprechen(t + 0.2, los + 0.6);
		t = los + 0.85;
	});

	/* Fertig */
	wechsel(ton, fertig, t);
	tl.fromTo(schluss, { opacity: 0, y: 14, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.8)', ...spaeter }, t + 0.1);
	federn(t + 0.15, 3.5);
	tl.to(eintraege, { keyframes: { y: [0, -7, 0] }, duration: 0.45, ease: 'sine.inOut', stagger: 0.1 }, t + 0.3);
	welle(t + 0.2, 3, true);
	tl.to([kopf, schluss, woche], { opacity: 0, duration: 0.4, ease: 'power2.in', stagger: 0.05 }, t + 2.8);
}

/* KI-E-Mail-Agent: Mails häufen sich, er sortiert sie in Fächer und schreibt einen Entwurf. Senden bleibt beim Menschen. */
function post({ s, tl, kopf, scheibe, telefon, ton, fertig, anzahl, hoefe, wechsel, welle, federn, klingeln }: Rahmen) {
	const eins = (n: string) => s.querySelector<HTMLElement>(`[data-${n}]`)!;
	const texte = alle('[data-texte] > *', s), mails = alle('[data-mail]', s), faecher = alle('[data-fach]', s), zaehler = alle('[data-zaehler]', s), worte = alle('[data-wort]', s);
	const [tisch, entwurf, senden, gesendet, zeiger, flieger] = ['tisch', 'entwurf', 'senden', 'gesendet', 'zeiger', 'flieger'].map(eins);
	const ziele = eins('ziele').dataset.ziele!.split(',').map(Number);
	/* Haufen: x, y, Drehung. Auf breiten Karten liegt er weiter auseinander. */
	const haufen = [[-62, -34, -7], [60, -30, 6], [-28, 0, 5], [64, 12, -5], [-64, 36, 4], [30, 40, -7]];
	const breit = () => s.offsetWidth / 342;
	/* Mitte des Fachs, gemessen von der Mitte des Tisches */
	const zumFach = (f: HTMLElement) => ({ x: f.offsetLeft + f.offsetWidth / 2 - s.offsetWidth / 2, y: f.offsetTop + f.offsetHeight / 2 - tisch.offsetTop - tisch.offsetHeight / 2 });

	tl.set([kopf, ...faecher, ...mails, entwurf, anzahl, ton, fertig, gesendet, zeiger, flieger, ...hoefe, ...texte, ...worte], { opacity: 0 }, 0)
		.set(scheibe, { backgroundColor: '#ffffff' }, 0)
		.set([telefon, texte[0], senden], { opacity: 1, y: 0 }, 0)
		.set(zaehler, { textContent: 0 }, 0)
		.fromTo([kopf, ...faecher], { opacity: 0, scale: 0.9, y: 0 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', stagger: 0.07, ...spaeter }, 0.02);

	/* Die Mails kommen von allen Seiten und bleiben kreuz und quer liegen */
	let t = 0.45;
	klingeln(t);
	mails.forEach((m, i) => {
		const [x, y, dreh] = haufen[i];
		tl.fromTo(m, { opacity: 0, x: () => Math.sign(x) * 230 * breit(), y: y - 70, rotation: dreh * 4, scale: 1 }, { opacity: 1, x: () => x * breit(), y, rotation: dreh, duration: 0.55, ease: 'back.out(1.3)', ...spaeter }, t)
			.set(anzahl, { textContent: i + 1, opacity: 1 }, t + 0.15)
			.fromTo(anzahl, { scale: i ? 1.4 : 0 }, { scale: 1, duration: 0.25, ease: 'back.out(2.5)', ...spaeter }, t + 0.15);
		t += 0.26;
	});

	/* Sortieren: die oberste zuerst */
	t += 0.75;
	tl.to(scheibe, { backgroundColor: '#4faaf5', duration: 0.3 }, t);
	federn(t);
	welle(t);
	wechsel(texte[0], texte[1], t);
	t += 0.4;
	const voll = [0, 0, 0];
	[...mails.keys()].reverse().forEach((i, n) => {
		const m = mails[i], f = faecher[ziele[i]], z = zaehler[ziele[i]];
		tl.to(m, { scale: 1.08, rotation: 0, y: '-=8', duration: 0.18 }, t)
			.to(m, { x: () => zumFach(f).x, duration: 0.42, ease: 'power1.in' }, t + 0.18)
			.to(m, { y: () => zumFach(f).y, scale: 0.25, duration: 0.42, ease: 'power2.in' }, t + 0.18)
			.to(m, { opacity: 0, duration: 0.1 }, t + 0.54)
			.set(z, { textContent: ++voll[ziele[i]] }, t + 0.6)
			.fromTo(f, { scale: 0.92 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', ...spaeter }, t + 0.6)
			.set(anzahl, { textContent: mails.length - n - 1 }, t + 0.3);
		t += 0.42;
	});
	tl.to(anzahl, { scale: 0, duration: 0.25, ease: 'back.in(2)' }, t);

	/* Aus dem ersten Fach kommt der Entwurf, Wort für Wort */
	t += 0.45;
	wechsel([telefon, texte[1]], [ton, texte[2]], t);
	federn(t);
	tl.fromTo(entwurf, { opacity: 0, scale: 0.25, x: () => zumFach(faecher[0]).x, y: () => zumFach(faecher[0]).y }, { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.6, ease: 'back.out(1.2)', ...spaeter }, t)
		.to(worte, { opacity: 1, duration: 0.12, stagger: 0.1, ease: 'none' }, t + 0.55)
		.to(ton, { keyframes: { rotation: [0, -12, 8, -12, 8, 0] }, duration: worte.length * 0.1, ease: 'none' }, t + 0.55);
	t += 0.55 + worte.length * 0.1 + 0.35;

	/* Der Mensch prüft und klickt */
	wechsel(texte[2], texte[3], t);
	tl.fromTo(zeiger, { opacity: 0, x: 40, y: 90 }, { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power2.inOut', ...spaeter }, t + 0.2)
		.to(zeiger, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, t + 1.2)
		.fromTo(senden, { scale: 1 }, { scale: 0.88, duration: 0.1, yoyo: true, repeat: 1, ...spaeter }, t + 1.2);
	t += 1.4;
	wechsel(senden, gesendet, t);
	tl.fromTo(flieger, { opacity: 0, scale: 0.4, x: 0, y: 0 }, { opacity: 1, scale: 1, duration: 0.2, ...spaeter }, t)
		.to(flieger, { x: 120, y: -150, duration: 0.7, ease: 'power2.in' }, t + 0.15)
		.to(flieger, { opacity: 0, duration: 0.15 }, t + 0.7)
		.to(zeiger, { opacity: 0, x: 30, y: 50, duration: 0.4, ease: 'power2.in' }, t + 0.25);

	tl.set(zaehler[0], { textContent: voll[0] - 1 }, t + 0.3)
		.fromTo(faecher[0], { scale: 0.92 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', ...spaeter }, t + 0.3);

	/* Fertig */
	t += 0.85;
	wechsel([ton, texte[3]], [fertig, texte[4]], t);
	federn(t + 0.15, 3.5);
	tl.to(faecher, { keyframes: { y: [0, -8, 0] }, duration: 0.45, ease: 'sine.inOut', stagger: 0.1 }, t + 0.25);
	welle(t + 0.2, 3, true);
	tl.to([kopf, entwurf, ...faecher], { opacity: 0, duration: 0.4, ease: 'power2.in', stagger: 0.04 }, t + 2.8);
}

/* Persönlicher KI-Agent, Beispiel Daten übertragen: Er liest das oberste PDF und überträgt die Werte. Dann geht es
   unter den Stapel, darauf liegt das nächste, schon markiert, und die Vorlage füllt sich neu. */
function eigen({ s, tl, kopf, scheibe, telefon, ton, fertig, anzahl, hoefe, wechsel, welle, federn, klingeln }: Rahmen) {
	const eins = (n: string) => s.querySelector<HTMLElement>(`[data-${n}]`)!;
	const [vorlage, strahl, ok] = ['vorlage', 'strahl', 'ok'].map(eins);
	const texte = alle('[data-texte] > *', s), pdfs = alle('[data-pdf]', s), felder = alle('[data-feld]', s), chips = alle('[data-chip]', s);
	const marken = pdfs.map((p) => alle('[data-marke]', p)), werte = felder.map((f) => alle('[data-wert]', f));
	/* Schräglage im Stapel */
	const neigung = [0, -2.5, 2, -1.5, 2.5];
	/* Mitte eines Elements innerhalb der Szene */
	const ort = (e: HTMLElement) => {
		let x = e.offsetWidth / 2, y = e.offsetHeight / 2;
		for (let n: HTMLElement | null = e; n && n !== s; n = n.offsetParent as HTMLElement | null) (x += n.offsetLeft), (y += n.offsetTop);
		return { x, y };
	};
	/** Werte von Dokument n fliegen im Bogen in ihre Felder, alte Werte machen Platz */
	const uebertragen = (n: number, wann: number, abstand: number, dauer: number) =>
		felder.forEach((f, i) => {
			const c = chips[n * felder.length + i], los = wann + i * abstand, an = los + 0.12 + dauer;
			const von = () => ort(marken[n][i]), nach = () => ort(werte[i][n]);
			tl.fromTo(c, { opacity: 0, scale: 0.8, x: () => von().x, y: () => von().y }, { opacity: 1, scale: 1.1, x: () => von().x, y: () => von().y, duration: 0.12, ...spaeter }, los)
				.to(c, { x: () => nach().x, duration: dauer, ease: 'power1.inOut' }, los + 0.12)
				.to(c, { keyframes: [{ y: () => Math.min(von().y, nach().y) - 26, duration: dauer / 2, ease: 'power2.out' }, { y: () => nach().y, duration: dauer / 2, ease: 'power2.in' }] }, los + 0.12)
				.to(c, { opacity: 0, scale: 0.9, duration: 0.12 }, an)
				.to(werte[i][n], { opacity: 1, duration: 0.12 }, an - 0.02)
				.fromTo(f, { scale: 0.94 }, { scale: 1, duration: 0.35, ease: 'back.out(3)', ...spaeter }, an);
			if (n) tl.to(werte[i][n - 1], { opacity: 0, duration: 0.15 }, an - 0.18);
		});

	tl.set([kopf, vorlage, strahl, ok, anzahl, ton, fertig, ...pdfs, ...hoefe, ...texte, ...werte.flat(), ...chips], { opacity: 0 }, 0)
		.set(scheibe, { backgroundColor: '#ffffff' }, 0)
		.set([telefon, texte[0]], { opacity: 1, y: 0 }, 0)
		.set(marken.flat(), { backgroundColor: 'rgba(248,211,92,0)' }, 0)
		.set(anzahl, { textContent: pdfs.length }, 0)
		.set(chips, { xPercent: -50, yPercent: -50 }, 0)
		.set(pdfs, { xPercent: 0, zIndex: (n) => pdfs.length - n }, 0)
		.fromTo([kopf, vorlage], { opacity: 0, scale: 0.9, y: 0 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)', stagger: 0.1, ...spaeter }, 0.02);

	/* Der Stapel wächst, das erste Dokument landet zuoberst */
	let t = 0.4;
	[...pdfs.keys()].reverse().forEach((n) => {
		tl.fromTo(pdfs[n], { opacity: 0, y: -40, rotation: n % 2 ? 10 : -10 }, { opacity: 1, y: 0, rotation: neigung[n], duration: 0.45, ease: 'back.out(1.3)', ...spaeter }, t);
		t += 0.16;
	});
	tl.fromTo(anzahl, { opacity: 1, scale: 0 }, { opacity: 1, scale: 1, ease: 'back.out(2.5)', ...spaeter }, t);
	klingeln(t);
	t += 1.1;

	/* Lesen: Der Strahl fährt über das Blatt und markiert, was gebraucht wird */
	tl.to(scheibe, { backgroundColor: '#80d68d', duration: 0.3 }, t);
	federn(t);
	welle(t);
	wechsel([telefon, texte[0]], [ton, texte[1]], t);
	t += 0.35;
	const lesen = 1.5;
	tl.set(strahl, { opacity: 1 }, t)
		.fromTo(strahl, { y: () => -strahl.offsetHeight }, { y: () => pdfs[0].offsetHeight, duration: lesen, ease: 'none', ...spaeter }, t)
		.set(strahl, { opacity: 0 }, t + lesen)
		/* Die Dokumente darunter sind dann auch schon gelesen */
		.set(marken.slice(1).flat(), { backgroundColor: 'rgba(248,211,92,1)' }, t + lesen);
	marken[0].forEach((m, i) => {
		const wann = t + lesen * (0.38 + i * 0.17);
		tl.to(m, { backgroundColor: 'rgba(248,211,92,1)', duration: 0.2 }, wann).fromTo(m, { scale: 1.25 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', ...spaeter }, wann);
	});
	t += lesen + 0.15;

	/* Das erste Dokument in Ruhe, die anderen zügig */
	wechsel(texte[1], texte[2], t);
	t += 0.2;
	pdfs.forEach((p, n) => {
		if (n) {
			/* Nach links heraus, ganz neben dem Stapel nach hinten sortiert, dann darunter */
			tl.to(pdfs[n - 1], { xPercent: -104, rotation: -7, duration: 0.32, ease: 'power2.inOut' }, t)
				.set(pdfs[n - 1], { zIndex: -n }, t + 0.32)
				.to(pdfs[n - 1], { xPercent: 0, rotation: neigung[n], duration: 0.36, ease: 'power2.inOut' }, t + 0.32)
				.to(p, { rotation: 0, duration: 0.35, ease: 'back.out(2)' }, t + 0.2);
			t += 0.36;
		}
		const abstand = n ? 0.05 : 0.4, dauer = n ? 0.4 : 0.56;
		uebertragen(n, t, abstand, dauer);
		t += abstand * (felder.length - 1) + dauer + 0.2;
		tl.fromTo(ok, { opacity: 1, scale: n ? 1.35 : 0 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)', ...spaeter }, t)
			.set(anzahl, { textContent: pdfs.length - 1 - n }, t);
		t += n ? 0.22 : 0.5;
	});
	tl.to(anzahl, { scale: 0, duration: 0.25, ease: 'back.in(2)' }, t);

	/* Fertig */
	t += 0.2;
	wechsel([ton, texte[2]], [fertig, texte[3]], t);
	federn(t + 0.15, 3.5);
	tl.to(felder, { keyframes: { x: [0, 6, 0] }, duration: 0.4, ease: 'sine.inOut', stagger: 0.07 }, t + 0.25);
	welle(t + 0.2, 3, true);
	tl.to([kopf, ...pdfs, vorlage], { opacity: 0, duration: 0.4, ease: 'power2.in' }, t + 2.8);
}

const szenen: Record<string, (r: Rahmen) => void> = { anruf, rueckruf, post, eigen };

export function starteSzene(s: HTMLElement) {
	const r = rahmen(s);
	szenen[s.dataset.szene!](r);
	(s as any).ablauf = r.tl;
}
