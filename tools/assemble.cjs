// Assemble levels 3-15 into data.json.
// For each level: verbs-final.json slice + level-N-content.json (meaning/keyword/story)
//   + generated SVG image + verse (root-based, from Tanzil/RWWAD).
// Also generates the 390 SVGs.
const fs = require('fs')
const path = require('path')
const { findVerse } = require('./verse-finder.cjs')

const PALETTE = [
  ['#fff1f2', '#e11d48'], ['#eff6ff', '#2563eb'], ['#f0fdf4', '#16a34a'],
  ['#fefce8', '#ca8a04'], ['#faf5ff', '#9333ea'], ['#ecfeff', '#0891b2'],
  ['#fff7ed', '#ea580c'], ['#f0fdfa', '#0d9488'], ['#fdf4ff', '#c026d3'],
  ['#f5f5f4', '#57534e'], ['#fef2f2', '#dc2626'], ['#f0f9ff', '#0284c7'],
  ['#fefce8', '#a16207'], ['#f7fee7', '#65a30d'], ['#fdf2f8', '#db2777'],
  ['#f0fdf4', '#15803d'], ['#eff6ff', '#1d4ed8'], ['#fef2f2', '#b91c1c'],
  ['#fafaf9', '#44403c'], ['#ecfccb', '#4d7c0f'],
]
const EMOJIS = ['📖','🕌','🤲','⭐','🌙','📜','🕊️','🌾','🌊','⛰️','🌅','📿','���','💡','🧭','🔥','❄️','🌱','🐫','🍇']

// --- generate SVGs ---
const verbs = JSON.parse(fs.readFileSync(path.join(__dirname, 'verbs-final.json'), 'utf8'))
const imgDir = path.join(__dirname, '..', 'public', 'images')
let slugIdx = 0
const slugs = []
for (let li = 0; li < 13; li++) {
  const level = li + 3
  const slice = verbs.slice(li * 30, (li + 1) * 30)
  slice.forEach((v, i) => {
    const slug = 'l' + level + 'w' + String(i + 1).padStart(2, '0')
    slugs.push(slug)
    const [bg, accent] = PALETTE[(li * 7 + i) % PALETTE.length]
    const emoji = EMOJIS[(li * 11 + i) % EMOJIS.length]
    const label = v.tr.replace(/[0-9]+$/, '')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="${bg}"/>
  <circle cx="200" cy="140" r="86" fill="#ffffff" opacity="0.65"/>
  <text x="200" y="178" font-size="120" text-anchor="middle">${emoji}</text>
  <text x="200" y="272" font-size="26" font-weight="bold" text-anchor="middle" fill="${accent}">${label}</text>
</svg>\n`
    fs.writeFileSync(path.join(imgDir, slug + '.svg'), svg)
  })
}
console.log('SVGs generated:', slugs.length)

// --- assemble words ---
const allLevels = []
let missingContent = 0
let missingVerse = 0

for (let li = 0; li < 13; li++) {
  const level = li + 3
  const slice = verbs.slice(li * 30, (li + 1) * 30)
  const contentPath = path.join(__dirname, `level-${level}-content.json`)
  if (!fs.existsSync(contentPath)) {
    console.log(`SKIP level ${level}: no content file yet`)
    missingContent++
    continue
  }
  const content = JSON.parse(fs.readFileSync(contentPath, 'utf8'))
  if (content.length !== 30) {
    console.log(`SKIP level ${level}: content length ${content.length} != 30`)
    missingContent++
    continue
  }
  const words = []
  let wordId = 100 + li * 30
  for (let i = 0; i < 30; i++) {
    const v = slice[i]
    const c = content[i]
    const slug = 'l' + level + 'w' + String(i + 1).padStart(2, '0')
    const verse = findVerse(v.root, { rank: v.rank })
    if (!verse) missingVerse++
    wordId++
    words.push({
      id: wordId,
      level,
      arabic: v.arabic,
      transliteration: v.tr,
      meaning: c.meaning,
      keyword: c.keyword,
      story: c.story,
      imageUrl: `/images/${slug}.svg`,
      verseArabic: verse ? verse.arabic : '',
      verseTurkish: verse ? verse.turkish : '',
      verseReference: verse ? verse.reference : '',
    })
  }
  allLevels.push({ level, title: `Seviye ${level}`, description: `Kur'an fiilleri — devam`, words })
  console.log(`level ${level}: ${words.length} unique words, verses found: ${words.filter(w => w.verseArabic).length}/${words.length}`)
}

if (allLevels.length) {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))
  const keep = data.levels.filter(l => l.level < 3)
  for (const nl of allLevels) {
    const idx = keep.findIndex(l => l.level === nl.level)
    if (idx >= 0) keep[idx] = nl; else keep.push(nl)
  }
  keep.sort((a, b) => a.level - b.level)
  data.levels = keep
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'data.json'), JSON.stringify(data, null, 2))
  const totalWords = keep.reduce((s, l) => s + l.words.length, 0)
  console.log(`data.json written: ${keep.length} levels, ${totalWords} words total`)
}
console.log(`missingContent levels: ${missingContent}, verses not found: ${missingVerse}`)
