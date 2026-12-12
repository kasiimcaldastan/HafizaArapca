// Apply regenerated verses to public/data.json (with clause-cut for >100 char verses).
const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const { result } = JSON.parse(fs.readFileSync(path.join(__dirname, 'verse-regen-final.json'), 'utf8'))

const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

function cutClause(text, stem) {
  const words = text.split(' ')
  const coll = [...stem].filter((c, k, a) => c !== a[k - 1]).join('')
  let vi = -1
  for (let i = 0; i < words.length; i++) {
    const w = strip(words[i])
    if (w.includes(stem) || (coll.length >= 3 && w.includes(coll))) { vi = i; break }
  }
  if (vi < 0) return null
  let lo = vi, hi = vi
  const len = () => words.slice(lo, hi + 1).join(' ').length
  while (len() <= 100 && (lo > 0 || hi < words.length - 1)) {
    const before = [lo, hi]
    if (lo > 0) lo--
    if (len() <= 100 && hi < words.length - 1) hi++
    if (lo === before[0] && hi === before[1]) break
  }
  while (len() > 100 && hi > lo) hi--
  if (len() > 100 && lo < hi) lo++
  while (len() > 100 && hi > lo) hi--
  return words.slice(lo, hi + 1).join(' ')
}

let applied = 0, cutted = 0, uncuttable = 0
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const r = result.find(q => q.id === x.id)
    if (!r || r.err) continue
    let text = r.text
    if (r.text.length > 100) {
      const stem = strip(x.arabic)
      const cut = cutClause(r.text, stem)
      if (cut && cut.length <= 100) { text = cut; cutted++ }
      else uncuttable++
    }
    x.verseArabic = text
    x.verseTurkish = r.turkish
    x.verseReference = r.ref
    applied++
  }
}
fs.writeFileSync(dataPath, JSON.stringify(d, null, 2), 'utf8')
console.log('verses applied:', applied, '| clause-cut:', cutted, '| still long:', uncuttable)
