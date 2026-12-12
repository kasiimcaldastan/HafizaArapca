// Final targeted verse fixes for the remaining wrong picks (377, 412, 423, 433, 456) + root corrections.
const fs = require('fs')
const path = require('path')
const uthmani = require('./uthmani.json')
const turkish = require('./turkish.json')
const SURAH_NAMES = require('./surah-names.cjs')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))

const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

const get = (s, a) => {
  const v = uthmani[String(s)].find(x => x.verse === a)
  const tr = (turkish[String(s)] || []).find(x => x.verse === a)
  return { text: v.text, tr: tr ? tr.text.replace(/\[[0-9]+\]/g, '').trim() : '' }
}
const cutAround = (text, stemVariants, max = 100) => {
  const words = text.split(' ')
  const sv = stemVariants.map(s => strip(s))
  let vi = -1
  for (let i = 0; i < words.length; i++) {
    const w = strip(words[i])
    if (sv.some(s => w.includes(s))) { vi = i; break }
  }
  if (vi < 0) return null
  let lo = vi, hi = vi
  const len = () => words.slice(lo, hi + 1).join(' ').length
  while (len() <= max && (lo > 0 || hi < words.length - 1)) {
    const b = [lo, hi]
    if (lo > 0) lo--
    if (len() <= max && hi < words.length - 1) hi++
    if (lo === b[0] && hi === b[1]) break
  }
  while (len() > max && hi > lo) hi--
  return words.slice(lo, hi + 1).join(' ')
}

const jobs = [
  // Eşhede (tanıklık ettirdi) — Mü'min 51 has أشهد:
  [377, 40, 51, ['شه']],
  // Yebhasu (eksiltti) — Şu'arâ 183 'وَلَا تَبْخَسُوا۟':
  [412, 26, 183, ['بخس']],
  // Bâe (döndü/varıp kaldı) — Kıyâmet 12 'وَإِلَىٰ رَبِّكَ مُنْتَهَىٰهَآ' no. use Furkan 18? no. Vâkıa 6 'بَآءَ':
  [423, 56, 6, ['بوا', 'بء']],
  // Yechel (cahillik etti) — A'râf 199:
  [433, 7, 199, ['جهل']],
  // Tetahhare (temizlendi) — Müddessir 4:
  [456, 74, 4, ['طهر']],
]
for (const [id, s, a, stems] of jobs) {
  const x = d.levels.flatMap(l => l.words).find(w => w.id === id)
  const v = get(s, a)
  let text = v.text
  if (text.length > 100) text = cutAround(text, stems) || text
  x.verseArabic = text
  x.verseTurkish = v.tr
  x.verseReference = SURAH_NAMES[s] + ' Suresi, ' + a
  console.log(id, x.transliteration, '->', x.verseReference, text.length)
}

// root corrections in l12-roots.json (Buckwalter)
const L12 = JSON.parse(fs.readFileSync(path.join(__dirname, 'l12-roots.json'), 'utf8'))
L12['51'] = 'gfr'  // غَفَرَ
L12['107'] = 'bEv' // بَعَثَ
L12['419-check'] = undefined
delete L12['419-check']
fs.writeFileSync(path.join(__dirname, 'l12-roots.json'), JSON.stringify(L12, null, 1), 'utf8')

// L3+ root corrections: 419 وزر
const AR = JSON.parse(fs.readFileSync(path.join(__dirname, 'arabic-roots.json'), 'utf8'))
AR[419] = 'وزر'
fs.writeFileSync(path.join(__dirname, 'arabic-roots.json'), JSON.stringify(AR, null, 0), 'utf8')

fs.writeFileSync(path.join(__dirname, '..', 'public', 'data.json'), JSON.stringify(d, null, 2), 'utf8')
console.log('done')
