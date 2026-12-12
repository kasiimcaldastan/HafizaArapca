// Apply hand-curated fixes: meanings, Cyrillic cleanup, broken arabic, keyword consistency, SVG sync.
const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const fixes = JSON.parse(fs.readFileSync(path.join(__dirname, 'meaning-fixes.json'), 'utf8'))

const deCyr = s => s.replace(/[Ѐ-ӿ]/g, m => {
  const map = { 'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'т': 't', 'к': 'k', 'м': 'm', 'А': 'A', 'Е': 'E', 'О': 'O', 'Р': 'P', 'С': 'C', 'У': 'Y', 'Х': 'X', 'Т': 'T', 'К': 'K', 'М': 'M', 'В': 'B', 'в': 'b' }
  return map[m] || m
})

let meanings = 0, cyr = 0
const cyrLog = []
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const f = fixes[x.id]
    if (f && f.meaning) { x.meaning = f.meaning; meanings++ }
    for (const k of ['transliteration', 'keyword', 'story', 'meaning']) {
      if (/[Ѐ-ӿ]/.test(x[k])) {
        cyrLog.push(`${x.id}.${k}`)
        x[k] = deCyr(x[k])
        cyr++
      }
    }
  }
}

// broken arabic (U+FFFD) — id 111 اِفْتَرَىٰ (iftira etti / uydurdu)
const fixArabic = { 111: 'اِفْتَرَىٰ' }
for (const lvl of d.levels) for (const x of lvl.words) if (fixArabic[x.id]) x.arabic = fixArabic[x.id]

// translit fixes where Cyrillic made them odd
const fixTranslit = {}
for (const lvl of d.levels) for (const x of lvl.words) if (fixTranslit[x.id]) x.transliteration = fixTranslit[x.id]

// SVG sync: if an SVG <text> latin string doesn't match any current latin field, rewrite with keyword
const fsUpdates = []
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const p = path.join(__dirname, '..', 'public', x.imageUrl)
    let svg = fs.readFileSync(p, 'utf8')
    const fields = new Set([x.transliteration, x.keyword, x.meaning])
    let changed = false
    for (const m of [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)]) {
      const t = m[1]
      if (!fields.has(t) && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(t)) {
        svg = svg.split(t).join(x.keyword)
        changed = true
      }
    }
    if (changed) { fs.writeFileSync(p, svg, 'utf8'); fsUpdates.push(x.id) }
  }
}

fs.writeFileSync(dataPath, JSON.stringify(d, null, 2), 'utf8')
console.log('meanings fixed:', meanings, '| cyrillic cleaned:', cyr, cyrLog.join(','))
console.log('svg updated:', fsUpdates.length, fsUpdates.join(','))
