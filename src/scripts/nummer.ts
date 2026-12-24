/** Deutsche Festnetz- oder Handynummer als +49…, sonst null. Sondernummern (0900, 0180, 0137, 118 …) fallen raus. */
export function nummer(eingabe: string): string | null {
	const n = eingabe.replace('(0)', '').replace(/[\s()/.\-]/g, '').replace(/^00/, '+').replace(/^0/, '+49');
	return /^\+49(1[567]\d{8,9}|(?!700|800|900)[2-9]\d{6,10})$/.test(n) ? n : null;
}
