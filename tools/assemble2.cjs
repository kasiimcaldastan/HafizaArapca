// Assemble v2 — stem-verified verse selection.
// For each word: compute the verb's stem from its Arabic spelling, then pick the
// SHORTEST verse that contains the stem as a contiguous word-fragment (with optional
// attached prefix letters). This guarantees the verse actually uses the verb.
const fs = require('fs')
const path = require('path')
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')

const strip = s => s
  .replace(/[ً-ٕـۖ-ۭ۟ۡۢ]/g, '')  // harakat (dagger alif U+0670 dahil DEĞİL)
  .replace(/ٰ/g, 'ا')  // dagger alif → alef (harf, silinmez)
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')

// derived forms scatter the root: for Form IV/X verbs the stem itself is enough
// (e.g. أنذر contains أنذر, استغفر contains استغفر) as long as it appears contiguously.
const CONJ_PREFIXES = ['است', 'يست', 'تست', 'نست', 'ست', 'ي', 'ت', 'ا', 'ن', 'م']
const CONJ_ENDINGS = ['وا۟', 'واتا', 'ون', 'وا', 'اتا', 'ان', 'ات', 'تي', 'تم', 'تن', 'اء', 'اه', 'هم', 'ها', 'كم', 'كن', 'نا', 'اتْ', 'تْ', 'ت', 'ه', 'ا', 'ي']
const ATTACH = ['', 'ف', 'و', 'ب', 'ل', 'ك', 'س']

function stemOf(verbArabic) {
  let s = strip(verbArabic)
  for (const p of CONJ_PREFIXES) {
    if (s.startsWith(p) && s.length - p.length >= 3) { s = s.slice(p.length); break }
  }
  for (const e of CONJ_ENDINGS) {
    if (s.endsWith(e) && s.length - e.length >= 3) { s = s.slice(0, -e.length); break }
  }
  return s
}

function pickVerse(verbArabic, exclude) {
  const stem = stemOf(verbArabic)
  const cands = verses
    .filter(v => ATTACH.some(p => strip(v.text).includes(p + stem)))
    .sort((a, b) => a.text.length - b.text.length)
    .filter(v => !(exclude && exclude.s === v.surah && exclude.a === v.ayah))
  return cands[0] || null
}

// --- main ---
const verbsMaster = JSON.parse(fs.readFileSync(path.join(__dirname, 'verbs-final2.json'), 'utf8'))
const imgDir = path.join(__dirname, '..', 'public', 'images')

const allLevels = []
let missingVerse = 0

for (let li = 0; li < 13; li++) {
  const level = li + 3
  const slice = verbsMaster.slice(li * 30, (li + 1) * 30)
  const contentPath = path.join(__dirname, `level-${level}-content.json`)
  if (!fs.existsSync(contentPath)) { console.log(`SKIP level ${level}: no content`); continue }
  const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'))
  const words = []
  for (let i = 0; i < 30; i++) {
    const v = slice[i]
    const c = content[i]
    const slug = 'l' + level + 'w' + String(i + 1).padStart(2, '0')
    const verse = pickVerse(v.arabic, null)
    if (!verse) missingVerse++
    words.push({
      id: 101 + li * 30 + i,
      level,
      arabic: v.arabic,
      transliteration: v.tr,
      meaning: c.meaning,
      keyword: c.keyword,
      story: c.story,
      imageUrl: `/images/${slug}.svg`,
      verseArabic: verse ? verse.text : '',
      verseTurkish: verse ? verse.tr : '',
      verseReference: verse ? `${SURAH_NAMES[verse.surah]} Suresi, ${verse.ayah}` : '',
    })
  }
  allLevels.push({ level, title: `Seviye ${level}`, description: "Kur'an fiilleri — devam", words })
  console.log(`level ${level}: ${words.length} words, verses: ${words.filter(w => w.verseArabic).length}/30`)
}

const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const keep = data.levels.filter(l => l.level < 3)
for (const nl of allLevels) {
  const idx = keep.findIndex(l => l.level === nl.level)
  if (idx >= 0) keep[idx] = nl; else keep.push(nl)
}
keep.sort((a, b) => a.level - b.level)
data.levels = keep
fs.writeFileSync(dataPath, JSON.stringify(data, null, 2))
console.log('data.json written:', keep.length, 'levels,', keep.reduce((s, l) => s + l.words.length, 0), 'words | missing verses:', missingVerse)
