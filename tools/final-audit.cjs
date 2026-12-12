const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const required = ['id', 'level', 'arabic', 'transliteration', 'meaning', 'keyword', 'story', 'imageUrl', 'verseArabic', 'verseTurkish', 'verseReference']
let ok = true
const ids = new Set()
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    if (ids.has(w.id)) { console.log('DUP ID', w.id); ok = false }
    ids.add(w.id)
    for (const k of required) {
      if (!(k in w) || !w[k]) { console.log('EMPTY', k, 'id', w.id); ok = false }
    }
    if (!fs.existsSync('public' + w.imageUrl)) { console.log('NO IMG', w.imageUrl); ok = false }
  }
}
console.log('levels:', d.levels.length, '| words:', ids.size)
console.log(ok ? 'ALL FIELD+IMAGE CHECKS PASS' : 'FAILURES')
