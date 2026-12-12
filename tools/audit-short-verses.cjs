const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
let short = 0
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    if (lvl.level < 3) continue
    if (w.verseArabic.length < 45) {
      console.log('SHORT L' + lvl.level, w.transliteration, '|', w.verseReference, '|', w.verseArabic)
      short++
    }
  }
}
console.log('suspiciously short verses:', short)
