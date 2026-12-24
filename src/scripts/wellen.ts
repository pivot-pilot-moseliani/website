/* Klangwellen: Bänder aus feinen Linien, die sich ineinander verdrehen.
   Ruhe: ein fast flacher, langsamer Strang. Erst wenn der Anruf läuft (data-status="laeuft"), schlagen sie aus.
   Gerechnet wird nur, solange man sie sieht. Bei "Bewegung reduzieren" steht ein einzelnes Bild. */
const farbe = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();

/* mitte/hub/breite als Anteil der Höhe, wellen = Schwingungen über die Breite */
const BAENDER = [
	{ farbe: 'gelb', mitte: 0.64, hub: 0.12, breite: 0.34, wellen: 0.8, tempo: 0.34, phase: 4.1 },
	{ farbe: 'rot', mitte: 0.56, hub: 0.15, breite: 0.28, wellen: 1.05, tempo: -0.55, phase: 5.4 },
	{ farbe: 'gruen', mitte: 0.38, hub: 0.13, breite: 0.34, wellen: 0.95, tempo: -0.42, phase: 2.2 },
	{ farbe: 'blau', mitte: 0.47, hub: 0.16, breite: 0.42, wellen: 0.75, tempo: 0.5, phase: 0 },
];
const LINIEN = 7, SCHRITT = 6, RUHE = 0.3, GESPRAECH = 1;

document.querySelectorAll<HTMLCanvasElement>('[data-wellen]').forEach((leinwand) => {
	const stift = leinwand.getContext('2d')!;
	const baender = BAENDER.map((b) => ({ ...b, farbe: farbe(b.farbe) }));
	const karte = leinwand.closest<HTMLElement>('[data-karte-anruf]')!;
	const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let b = 0, h = 0, zeit = 8, laut = RUHE, zuletzt = 0, bild = 0;

	const male = () => {
		stift.clearRect(0, 0, b, h);
		stift.lineWidth = 1.25;
		stift.lineJoin = 'round';
		// Sprachmelodie: Lautstärke schwankt wie beim Reden
		const stimme = laut * (0.82 + 0.18 * Math.sin(zeit * 2.3) * Math.sin(zeit * 0.9));
		for (const w of baender) {
			const y = (x: number, reihe: number) => {
				const u = (x / b) * Math.PI * 2 * w.wellen;
				const linie = Math.sin(u + zeit * w.tempo + w.phase) + 0.45 * Math.sin(u * 2.1 - zeit * w.tempo * 1.4 + w.phase);
				const dreh = Math.sin(u * 1.25 - zeit * w.tempo * 0.8 + w.phase * 2);
				return h * (0.5 + (w.mitte - 0.5) * Math.max(laut, 0.7) + stimme * (w.hub * linie + w.breite * dreh * (reihe - 0.5)));
			};
			stift.strokeStyle = w.farbe;
			stift.beginPath();
			for (let l = 0; l < LINIEN; l++) {
				const anteil = l / (LINIEN - 1);
				stift.moveTo(0, y(0, anteil));
				for (let x = SCHRITT; x < b + SCHRITT; x += SCHRITT) stift.lineTo(x, y(x, anteil));
			}
			stift.stroke();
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
