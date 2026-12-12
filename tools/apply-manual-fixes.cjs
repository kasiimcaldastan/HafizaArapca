// Apply manual verse fixes: read suggestions, map to MANUAL entries keyed by RANK
// (verbs-final2), extend verse-finder's MANUAL table, then reassemble data.json.
const fs = require('fs')
const { findVerse, verses } = require('./verse-finder.cjs')
const verbs = require('./verbs-final2.json')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))

const strip = s => s
  .replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
const ENDINGS = ['واتا', 'وا۟', 'ون', 'وا', 'ان', 'اتا', 'ات', 'تي', 'تم', 'تن', 'ت', 'اء', 'اه', 'هم', 'ها', 'كم', 'كن', 'نا', 'ه', 'ا', 'ي']
const PREFIXES = ['', 'ف', 'و', 'ب', 'ل', 'ك', 'س']
function stemOf(verbArabic) {
  let s = strip(verbArabic)
  for (const p of ['است', 'يست', 'نست', 'تست', 'ست', 'ي', 't', 'ا', 'ن']) {
    if (s.startsWith(p) && s.length - p.length >= 3) { s = s.slice(p.length); break }
  }
  for (const e of ENDINGS) {
    if (s.endsWith(e) && s.length - e.length >= 3) { s = s.slice(0, -e.length); break }
  }
  return s
}

// suggestions parsed from tools/suggestions output: rerun logic inline
const bads = []
for (let li = 0; li < 13; li++) {
  const level = li + 3
  const levelWords = d.levels.find(l => l.level === level).words
  const slice = verbs.slice(li * 30, (li + 1) * 30)
  for (let i = 0; i < levelWords.length; i++) {
    const w = levelWords[i]
    const stem = stemOf(w.arabic)
    const t = strip(w.verseArabic)
    if (!PREFIXES.some(p => t.includes(p + stem))) bads.push({ w, stem, rank: slice[i] ? slice[i].rank : null })
  }
}

// build new MANUAL entries: for each bad pick choose first short candidate
const NEW = {}
for (const { w, stem, rank } of bads) {
  if (!rank) continue
  const cands = verses
    .filter(v => PREFIXES.some(p => strip(v.text).includes(p + stem)))
    .sort((a, b) => a.text.length - b.text.length)
  if (cands.length) {
    NEW[rank] = { s: cands[0].surah, a: cands[0].ayah }
  }
}
console.log('new manual entries:', Object.keys(NEW).length)

// merge into verse-finder MANUAL
let src = fs.readFileSync(__dirname + '/verse-finder.cjs', 'utf8')
const lines = Object.entries(NEW).map(([r, sa]) => '  ' + r + ': { s: ' + sa.s + ', a: ' + sa.a + ' },').join('\n')
src = src.replace('const MANUAL = {', 'const MANUAL = {\n' + lines)
fs.writeFileSync(__dirname + '/verse-finder.cjs', src)
console.log('verse-finder MANUAL updated')
