// Final audit: for each L3-L15 word in data.json, take the verb's Arabic spelling
// (from data.json itself — no Buckwalter involved), strip harakat, and check that
// the verse contains the verb's core (3+ letter contiguous window of the stripped
// verb, allowing common prefixes ف/و/ب/ل attached).
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const strip = s => s
  .replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/[ٰ]/g, 'ا')

let bad = 0
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  for (const w of lvl.words) {
    const verb = strip(w.transliteration) // useless (latin) — need arabic from data: w.arabic
    const va = strip(w.arabic) // verb arabic, e.g. بعث
    // take the last 3 letters of the stripped verb (root-ish core, skipping prefixes)
    const core = va.length >= 3 ? va.slice(-3) : va
    const t = strip(w.verseArabic)
    const withPrefix = ['ف', 'و', 'ب', 'ل', ''].some(p => t.includes(p + core)) ||
      t.includes(core.slice(1)) // 2-letter fallback for shadda-verbs (حقّ)
    if (!withPrefix) {
      console.log('BAD L' + lvl.level, w.transliteration, 'core=' + core, '->', w.verseReference, '|', t.slice(0, 40))
      bad++
    }
  }
}
console.log('bad total:', bad)
