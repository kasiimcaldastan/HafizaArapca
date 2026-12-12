// Fix Gelle (غَلَّ, id 465) meaning/keyword/story/verse — root gh-l-l "defraud/chain/shackle".
// Also give Ğelebe (غَلَبَ, id 232) a fuller verse: Rûm 2-3 instead of truncated Rûm 2.
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')

for (const lvl of d.levels) for (const w of lvl.words) {
  if (w.id === 465) {
    w.meaning = 'Aldattı / zincirledi'
    w.keyword = 'Goll'
    w.story = 'Futbolda ofsayt taktiğiyle rakibi **aldattılar**: kaleci topu kaptı, "**Goll** yok!" dedi. Hıyanet, **goll** sayılmaz.'
    const v = verses.find(x => x.surah === 3 && x.ayah === 161)
    w.verseArabic = v.text
    w.verseTurkish = v.tr
    w.verseReference = `${SURAH_NAMES[3]} Suresi, 161`
  }
  if (w.id === 232) {
    const v2 = verses.find(x => x.surah === 30 && x.ayah === 2)
    const v3 = verses.find(x => x.surah === 30 && x.ayah === 3)
    w.verseArabic = v2.text + ' ' + v3.text
    w.verseTurkish = v2.tr + ' ' + v3.tr
    w.verseReference = `${SURAH_NAMES[30]} Suresi, 2-3`
  }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log('fixed id 465 (Gelle) and id 232 (Ğelebe)')
