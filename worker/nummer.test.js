// Aufruf: bun worker/nummer.test.js
import { nummer } from '../src/scripts/nummer';
const faelle = {
	'0151 23456789': '+4915123456789',
	'+49 (0)30 / 123456-78': '+493012345678',
	'0049 34633 159658': '+4934633159658',
	'0900 1234567': null,
	'0180 5123456': null,
	'0137 1234567': null,
	'0800 1234567': null,
	'118 33': null,
	110: null,
	'+43 660 1234567': null,
	'+1 219 276 8495': null,
	'0151 abc': null,
	'': null,
};
for (const [ein, soll] of Object.entries(faelle)) if (nummer(ein) !== soll) throw new Error(`${ein}: ${nummer(ein)} statt ${soll}`);
console.log('nummer: ok');
