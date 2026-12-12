// Pick clean short verses for the 4 stubborn words + manually fix remaining >100 cases.
const fs = require('fs')
const path = require('path')
const uthmani = require('./uthmani.json')
const turkish = require('./turkish.json')
const SURAH_NAMES = require('./surah-names.cjs')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))

const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

const verses = []
for (const [surah, list] of Object.entries(uthmani)) {
  const tList = turkish[surah]
  list.forEach((v, i) => verses.push({
    s: Number(surah), a: v.verse, text: v.text,
    tr: tList && tList[i] && tList[i].text ? tList[i].text.replace(/\[[0-9]+\]/g, '').trim() : ''
  }))
}
function inOrder(root, text, maxGap = 1) {
  if (root.length < 3) return text.includes(root)
  for (let start = 0; start < text.length; start++) {
    if (text[start] !== root[0]) continue
    let ri = 1, gap = 0
    for (let ti = start + 1; ti < text.length && ri < root.length; ti++) {
      if (text[ti] === root[ri]) { ri++; gap = 0 } else { gap++; if (gap > maxGap) break }
    }
    if (ri === root.length) return true
  }
  return false
}
const find = root => verses
  .filter(v => v.text.length <= 100 && inOrder(root, strip(v.text)))
  .sort((a, b) => a.text.length - b.text.length)

const jobs = [
  // [id, root-arabic, required-stem(optional)]
  [23, 'اتخذ', 'اتخذ'],
  [182, 'عجل', 'عجل'],
  [183, 'فقه', 'فقه'],
  [219, 'هاجر', 'هاجر'],
]
for (const [id, root, must] of jobs) {
  const x = d.levels.flatMap(l => l.words).find(w => w.id === id)
  const cands = find(root).filter(v => strip(v.text).includes(must))
  if (!cands.length) { console.log('NO CAND for', id, root); continue }
  const pick = cands[0]
  x.verseArabic = pick.text
  x.verseTurkish = pick.tr
  x.verseReference = SURAH_NAMES[pick.s] + ' Suresi, ' + pick.a
  console.log(id, x.transliteration, '->', x.verseReference, pick.text.length)
}
fs.writeFileSync(path.join(__dirname, '..', 'public', 'data.json'), JSON.stringify(d, null, 2), 'utf8')
console.log('done')
