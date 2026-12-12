const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const norm = s => (s || '').toLocaleLowerCase('tr')
  .replace(/[.,!?;:'"()]/g, '')
  .replace(/â/g, 'a').replace(/û/g, 'u').replace(/î/g, 'i')
let fail = 0
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    const kw = norm(w.keyword.split(' ')[0])
    const st = norm(w.story)
    const root = kw.slice(0, Math.max(3, kw.length - 2))
    if (!st.includes(root)) {
      console.log('KW MISSING', 'L' + lvl.level, 'id', w.id, '|', w.keyword, '->', w.story.slice(0, 50))
      fail++
    }
  }
}
console.log(fail === 0 ? 'ALL 450 keyword-story pairs consistent' : fail + ' failures')
