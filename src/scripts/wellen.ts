/* Klangwellen: Bänder aus Punktreihen, die sich ineinander verdrehen.
   Ruhe: ein fast flacher, langsamer Strang. Erst wenn der Anruf läuft (data-status="laeuft"), schlagen sie aus.
   Gerechnet wird nur, solange man sie sieht. Bei "Bewegung reduzieren" steht ein einzelnes Bild. */
const farbe = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

/* mitte/hub/breite als Anteil der Höhe, wellen = Schwingungen über die Breite */
const BAENDER = [
	{ farbe: 'gelb', mitte: 0.66, hub: 0.1, breite: 0.34, wellen: 0.8, tempo: 0.34, phase: 4.1, flaeche: 0.22, punkte: 0.75 },
	{ farbe: 'gruen', mitte: 0.42, hub: 0.12, breite: 0.36, wellen: 0.95, tempo: -0.42, phase: 2.2, flaeche: 0.2, punkte: 0.8 },
	{ farbe: 'blau', mitte: 0.56, hub: 0.15, breite: 0.5, wellen: 0.7, tempo: 0.5, phase: 0, flaeche: 0.2, punkte: 0.9 },
	{ farbe: 'action', mitte: 0.5, hub: 0.17, breite: 0.24, wellen: 1.1, tempo: 0.66, phase: 1.1, flaeche: 0.12, punkte: 1 },
];
const REIHEN = 13, ABSTAND = 7, RUHE = 0.16, GESPRAECH = 1.25;

document.querySelectorAll<HTMLCanvasElement>('[data-wellen]').forEach((leinwand) => {
	const stift = leinwand.getContext('2d')!;
	const baender = BAENDER.map((b) => ({ ...b, farbe: farbe(b.farbe) }));
	const karte = leinwand.closest<HTMLElement>('[data-karte-anruf]')!;
	const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let b = 0, h = 0, zeit = 8, laut = RUHE, zuletzt = 0, bild = 0;

	const male = () => {
		stift.clearRect(0, 0, b, h);
		// Sprachmelodie: Lautstärke schwankt wie beim Reden
		const stimme = laut * (0.82 + 0.18 * Math.sin(zeit * 2.3) * Math.sin(zeit * 0.9));
		for (const w of baender) {
			const y = (x: number, reihe: number) => {
				const u = (x / b) * Math.PI * 2 * w.wellen;
				const linie = Math.sin(u + zeit * w.tempo + w.phase) + 0.45 * Math.sin(u * 2.1 - zeit * w.tempo * 1.4 + w.phase);
				const dreh = Math.sin(u * 1.25 - zeit * w.tempo * 0.8 + w.phase * 2);
				return h * (0.5 + (w.mitte - 0.5) * laut + stimme * (w.hub * linie + w.breite * dreh * (reihe - 0.5)));
			};
			stift.fillStyle = w.farbe;
			stift.globalAlpha = w.flaeche;
			stift.beginPath();
			for (let x = 0; x <= b + ABSTAND; x += ABSTAND) stift.lineTo(x, y(x, 0));
			for (let x = b + ABSTAND; x >= 0; x -= ABSTAND) stift.lineTo(x, y(x, 1));
			stift.fill();
			stift.globalAlpha = w.punkte;
			stift.beginPath();
			for (let r = 0; r < REIHEN; r++) {
				const anteil = r / (REIHEN - 1);
				for (let x = -ABSTAND * 2; x <= b; x += ABSTAND) {
					const px = x + anteil * ABSTAND * 2;
					stift.rect(px, y(px, anteil), 1.7, 1.7);
				}
			}
			stift.fill();
		}
	};

	const schritt = (jetzt: number) => {
		const dt = Math.min((jetzt - zuletzt) / 1000, 0.05);
		zuletzt = jetzt;
		const ziel = karte.dataset.status === 'laeuft' ? GESPRAECH : RUHE;
		laut += (ziel - laut) * dt * 2;
		zeit += dt * (0.25 + laut * 1.2);
		male();
		bild = requestAnimationFrame(schritt);
	};

	new ResizeObserver(() => {
		const dichte = Math.min(devicePixelRatio, 2);
		b = leinwand.clientWidth;
		h = leinwand.clientHeight;
		leinwand.width = b * dichte;
		leinwand.height = h * dichte;
		stift.scale(dichte, dichte);
		male();
	}).observe(leinwand);

	if (!ruhig)
		new IntersectionObserver(([e]) => {
			cancelAnimationFrame(bild);
			if (!e.isIntersecting) return;
			zuletzt = performance.now();
			bild = requestAnimationFrame(schritt);
		}).observe(leinwand);
});
