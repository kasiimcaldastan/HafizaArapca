const s = 'قَٰتَلَ';
const out = s.replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '').replace(/ٱ|آ|أ|إ/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
console.log('in :', s);
console.log('out:', out);
console.log('codepoints in :', [...s].map(c => c.codePointAt(0).toString(16)).join(' '));
console.log('codepoints out:', [...out].map(c => c.codePointAt(0).toString(16)).join(' '));
