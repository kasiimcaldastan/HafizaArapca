// Fix final 2: Reâ (Mülk 19 — store full), Recea (root رجع — find proper verse).
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')
const strip = s => s
  .replace(/ٰ/g, 'ا')
  .replace(/[ً-ٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/ء/g, '')
  .replace(/[ۣ۟۠ۡۢ-ۭۖ-ٕۚۛۜٓٔـ]/g, '')
  .replace(/\s+/g, ' ').trim()

for (const lvl of d.levels) for (const w of lvl.words) {
  if (w.id === 10) { // Reâ — full Mülk 19
    const v = verses.find(x => x.surah === 67 && x.ayah === 19)
    w.verseArabic = v.text; w.verseTurkish = v.tr
    console.log('Reâ: full Mülk 19 stored')
  }
  if (w.id === 39) { // Recea — find short verse with رجع
    const cands = verses.filter(x => strip(x.text).includes('رجع')).sort((a, b) => a.text.length - b.text.length)
    const v = cands.find(x => x.text.length <= 300) || cands[0]
    w.verseArabic = v.text; w.verseTurkish = v.tr
    w.verseReference = `${SURAH_NAMES[v.surah]} Suresi, ${v.ayah}`
    console.log('Recea ->', w.verseReference, '|', strip(v.text).slice(0, 50))
  }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log('done')
