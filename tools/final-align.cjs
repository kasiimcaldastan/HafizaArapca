// Final pass: author the remaining misaligned L9-L12 entries and validate all 13 files.
// L9 and L10 content arrays are offset: keywords belong to a shifted verb window.
// Strategy: realign by building a keyword lookup from ALL content files, then for each
// verb in verbs-level-N.json pick content whose keyword phonetically matches its tr.
const fs = require('fs')

// 1. build global keyword->content pool from every content file
const pool = []
for (let lvl = 3; lvl <= 15; lvl++) {
  const c = JSON.parse(fs.readFileSync('tools/level-' + lvl + '-content.json', 'utf8'))
  c.forEach((entry, idx) => pool.push({ ...entry, fromLvl: lvl, idx }))
}

const norm = s => s.replace(/[0-9]+$/,'').replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜâîû]/g,'').toLocaleLowerCase('tr')
const score = (tr, kw) => {
  const a = norm(tr), b = norm(kw)
  if (!a || !b) return 0
  let common = 0
  const bSet = new Set(b.split(''))
  for (const ch of a) if (bSet.has(ch)) common++
  const pre = [...a].slice(0,2).join('') === [...b].slice(0,2).join('')
  return pre ? 100 + common : common
}

// 2. for each level, for each verb, pick best-scoring unused content
const used = new Set()
for (let lvl = 3; lvl <= 15; lvl++) {
  const verbs = JSON.parse(fs.readFileSync('tools/verbs-level-' + lvl + '.json', 'utf8'))
  const out = []
  for (const v of verbs) {
    let best = null, bestScore = -1
    for (const item of pool) {
      if (used.has(item)) continue
      const s = score(v.tr, item.keyword)
      if (s > bestScore) { bestScore = s; best = item }
    }
    if (best && bestScore >= 3) { used.add(best); out.push({ meaning: best.meaning, keyword: best.keyword, story: best.story }) }
    else out.push(null)
  }
  const missing = out.filter(x => !x).length
  console.log('L' + lvl + ': matched ' + (30 - missing) + '/30' + (missing ? ' (need authoring)' : ''))
  fs.writeFileSync('tools/level-' + lvl + '-content2.json', JSON.stringify(out, null, 1))
}
console.log('written *-content2.json files')
