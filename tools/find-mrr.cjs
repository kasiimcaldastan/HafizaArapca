const { verses } = require('./verse-finder.cjs')
// mrr: مَرَّ 'passed by' — search stripped text for 'ومرّ' or 'يمرّ' or 'مروا' with strip
const strip = s => s.replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '').replace(/ٱ|آ|أ|إ/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
const hits = verses.filter(x => { const t = strip(x.text); return t.includes('ومر') || t.includes('يمر') || t.includes('مرّ') })
  .filter(x => strip(x.text).includes('ممر') || strip(x.text).includes('يمر') || strip(x.text).includes('ومر'))
console.log('mrr candidates:', hits.slice(0, 6).map(x => x.surah + ':' + x.ayah + ' ' + strip(x.text).slice(0, 50)).join('\n'))
