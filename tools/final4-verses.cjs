// Final targeted verse assignments for the 4 stubborn words.
const fs = require('fs')
const path = require('path')
const uthmani = require('./uthmani.json')
const turkish = require('./turkish.json')
const SURAH_NAMES = require('./surah-names.cjs')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))

const get = (s, a) => {
  const v = uthmani[String(s)].find(x => x.verse === a)
  const tr = (turkish[String(s)] || []).find(x => x.verse === a)
  return { text: v.text, tr: tr ? tr.text.replace(/\[[0-9]+\]/g, '').trim() : '' }
}

const jobs = [
  [51, 2, 263],   // Gafere: "magnife ve af, kötü laf ve eziyetten hayırlıdır"
  [107, 2, 56],   // Bease: "sonra sizi (öldükten sonra) dirilttik"
  [181, 26, 73],  // Yedurru: "size fayda verirler mi, zarar verirler mi"
  [462, 4, 175],  // İ'tesame: "iman edip O'na sarılanlar" (dilim: اعتصموا)
]
for (const [id, s, a] of jobs) {
  const x = d.levels.flatMap(l => l.words).find(w => w.id === id)
  const v = get(s, a)
  if (v.text.length > 100) {
    // cut at word window around first occurrence of the verb stem
    const stems = { 51: 'غفر', 107: 'بعث', 181: 'ضر', 462: 'اعتصم' }
    const words = v.text.split(' ')
    let vi = words.findIndex(w => stems[id].length && w.replace(/[ً-ٰٟۖ-ۭـّْ]/g, '').includes(stems[id].replace(/و/g, 'ا')))
    if (vi < 0) vi = words.findIndex(w => w.replace(/[ً-ٰٟۖ-ۭـّْ]/g, '').includes(stems[id]))
    let lo = vi, hi = vi
    const len = () => words.slice(lo, hi + 1).join(' ').length
    while (len() <= 100 && (lo > 0 || hi < words.length - 1)) {
      const b = [lo, hi]
      if (lo > 0) lo--
      if (len() <= 100 && hi < words.length - 1) hi++
      if (lo === b[0] && hi === b[1]) break
    }
    while (len() > 100 && hi > lo) hi--
    x.verseArabic = words.slice(lo, hi + 1).join(' ')
  } else {
    x.verseArabic = v.text
  }
  x.verseTurkish = v.tr
  x.verseReference = SURAH_NAMES[s] + ' Suresi, ' + a
  console.log(id, x.transliteration, '->', x.verseReference, x.verseArabic.length)
}
fs.writeFileSync(path.join(__dirname, '..', 'public', 'data.json'), JSON.stringify(d, null, 2), 'utf8')
console.log('done')
