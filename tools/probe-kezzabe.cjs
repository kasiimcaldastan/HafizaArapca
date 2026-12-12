const { verses } = require('./verse-finder.cjs')
const strip = s => s.replace(/[ً-ٕـۖ-ٰۭ۟ۡۢ]/g, '').replace(/ٰ/g, 'ا').replace(/ٱ|آ|أ|إ/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ء/g, '')
// where does 'فكذبوا فأخذناهم' come from?
const hits = verses.filter(v => strip(v.text).includes('فكذبوا'))
console.log('فكذبوا hits:', hits.map(h => h.surah + ':' + h.ayah).join(','))
// Enam 6 middle
const get = (s, a) => verses.find(v => v.surah === s && v.ayah === a)
console.log('Enam 6 stripped:', strip(get(6, 6).text))
