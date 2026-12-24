import { nummer } from './nummer';

document.querySelectorAll<HTMLFormElement>('[data-anruf]').forEach((form) => {
	const feld = form.querySelector<HTMLInputElement>('[name="nummer"]')!;
	const haken = form.querySelector<HTMLInputElement>('[name="zustimmung"]')!;
	const knopf = form.querySelector('button')!;
	const fehler = form.querySelector<HTMLElement>('[data-fehler]')!;
	const fertig = form.parentElement!.querySelector<HTMLElement>('[data-fertig]')!;

	const melde = (text: string, an?: HTMLInputElement) => {
		fehler.textContent = text;
		[feld, haken].forEach((x) => x.setAttribute('aria-invalid', String(x === an)));
		an?.focus();
	};

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		if (form.ariaBusy === 'true') return;
		const ziel = nummer(feld.value);
		if (!ziel) return melde('Bitte geben Sie eine deutsche Festnetz- oder Handynummer ein.', feld);
		if (!haken.checked) return melde('Bitte bestätigen Sie, dass wir Sie anrufen dürfen.', haken);
		melde('');
		form.ariaBusy = 'true';
		knopf.disabled = true;
		try {
			const res = await fetch('/api/testanruf', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ nummer: ziel, zustimmung: true }),
			});
			const { text } = await res.json();
			if (!res.ok) return melde(text);
			form.hidden = true;
			fertig.hidden = false;
			fertig.focus();
		} catch {
			melde('Das hat gerade nicht geklappt. Bitte versuchen Sie es später noch einmal.');
		} finally {
			form.ariaBusy = 'false';
			knopf.disabled = false;
		}
	});
});
