// Definitive audit: does the verse contain the verb as an INFLECTED WORD?
// Take verb's stripped arabic from data.json (w.arabic), remove common conjugation
// endings (تْ,تَ,تِ,وا,ون,ان,تا,تي,ت,ا,ى,ن,ي,ه,هم,ها,نا,كم,كن,اء) to get the stem,
// then require stem (>=2 chars) to appear in the verse as contiguous fragment
// with optional single attached prefix letter (ف/و/ب/ل/ك/ي/ت/أ/ن/م/س).
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const strip = s => s
  .replace(/[ً-ٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٰ/g, 'ا')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')

const ENDINGS = ['واتا', 'وا۟', 'ون', 'وا', 'ان', 'اتا', 'ات', 'تي', 'تم', 'تن', 'ت', 'اء', 'اه', 'هم', 'ها', 'كم', 'كن', 'نا', 'ه', 'ا', 'ي']
const PREFIXES = ['', 'ف', 'و', 'ب', 'ل', 'ك', 'س']

function stemOf(verbArabic) {
  let s = strip(verbArabic)
  // strip conjugation prefix (يَ/تَ/أَ/نَ/اِسْتَ/تَتَ) for present forms
  for (const p of ['است', 'يست', 'نست', 'تست', 'ست', 'ي', 'ت', 'ا', 'ن']) {
    if (s.startsWith(p) && s.length - p.length >= 3) { s = s.slice(p.length); break }
  }
  for (const e of ENDINGS) {
    if (s.endsWith(e) && s.length - e.length >= 3) { s = s.slice(0, -e.length); break }
  }
  return s
}

let bad = 0
const badList = []
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  for (const w of lvl.words) {
    const stem = stemOf(w.arabic)
    const t = strip(w.verseArabic)
    const ok = PREFIXES.some(p => t.includes(p + stem))
    if (!ok) { bad++; badList.push('L' + lvl.level + ' ' + w.transliteration + ' stem=' + stem + ' -> ' + w.verseReference + ' | ' + t.slice(0, 38)) }
  }
}
console.log(badList.join('\n'))
console.log('bad total:', bad, 'of 390')
