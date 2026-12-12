// For each bad pick, search the whole Quran for a SHORT verse that contains the
// verb's inflected word (stem + optional attached prefixes). Print suggestions.
const fs = require('fs')
const { verses } = require('./verse-finder.cjs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const strip = s => s
  .replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')

const ENDINGS = ['واتا', 'وا۟', 'ون', 'وا', 'ان', 'اتا', 'ات', 'تي', 'تم', 'تن', 'ت', 'اء', 'اه', 'هم', 'ها', 'كم', 'كن', 'نا', 'ه', 'ا', 'ي']
const PREFIXES = ['', 'ف', 'و', 'ب', 'ل', 'ك', 'س']

function stemOf(verbArabic) {
  let s = strip(verbArabic)
  for (const p of ['است', 'يست', 'نست', 'تست', 'ست', 'ي', 'ت', 'ا', 'ن']) {
    if (s.startsWith(p) && s.length - p.length >= 3) { s = s.slice(p.length); break }
  }
  for (const e of ENDINGS) {
    if (s.endsWith(e) && s.length - e.length >= 3) { s = s.slice(0, -e.length); break }
  }
  return s
}

const bads = []
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  for (const w of lvl.words) {
    const stem = stemOf(w.arabic)
    const t = strip(w.verseArabic)
    if (!PREFIXES.some(p => t.includes(p + stem))) bads.push({ w, stem })
  }
}

for (const { w, stem } of bads) {
  // find candidate short verses with the stem
  const cands = verses
    .filter(v => PREFIXES.some(p => strip(v.text).includes(p + stem)))
    .sort((a, b) => a.text.length - b.text.length)
  const pick = cands.slice(0, 2).map(c => c.surah + ':' + c.ayah)
  console.log('L' + w.level, w.transliteration, 'stem=' + stem, '-> CAND:', pick.join(',') || 'NONE')
}
