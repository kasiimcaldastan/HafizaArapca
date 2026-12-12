// Step 1: Fix Yüftî (id 406 in L15, يُفْتِي) verse — Beled 9 wrong, Nisâ 4:176 correct.
// Also fix id 407 Vesia if flagged by later audit — not now, one fix at a time.
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')

for (const lvl of d.levels) for (const w of lvl.words) {
  if (w.transliteration === 'Yüftî' && w.level === 15) {
    const v = verses.find(x => x.surah === 4 && x.ayah === 176)
    w.verseArabic = v.text
    w.verseTurkish = v.tr
    w.verseReference = `${SURAH_NAMES[4]} Suresi, 176`
    console.log('Yüftî fixed:', w.verseReference)
  }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log('done')
