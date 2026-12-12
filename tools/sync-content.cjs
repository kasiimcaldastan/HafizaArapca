// Sync tools/level-{3..15}-content.json from public/data.json (meaning/keyword/story only).
const fs = require('fs')
const path = require('path')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  const out = lvl.words.map(x => ({ meaning: x.meaning, keyword: x.keyword, story: x.story }))
  fs.writeFileSync(path.join(__dirname, `level-${lvl.level}-content.json`), JSON.stringify(out, null, 1), 'utf8')
}
console.log('content files synced from data.json')
