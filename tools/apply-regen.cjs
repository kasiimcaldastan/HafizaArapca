// Apply regen results to public/data.json:
// 1) Replace verseArabic / verseTurkish / verseReference with regenerated values.
// 2) For verses >100 chars, cut the clause around the verb (word-boundary window, <=100 chars).
// 3) Fix meaning field overrides from tools/meaning-fixes.json (hand-curated).
// 4) Fix Cyrillic characters in transliteration/keyword/story.
// 5) Fix broken U+FFFD arabic (id 111 -> اِفْتَرَىٰ).
// 6) Update SVG files whose <text> holds a changed keyword/transliteration.
const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const { result } = JSON.parse(fs.readFileSync(path.join(__dirname, 'verse-regen-final.json'), 'utf8'))
const fixes = JSON.parse(fs.readFileSync(path.join(__dirname, 'meaning-fixes.json'), 'utf8'))

const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

function cutClause(text, stem) {
  const words = text.split(' ')
  let vi = -1
  for (let i = 0; i < words.length; i++) {
    const w = strip(words[i])
    const coll = [...stem].filter((c, k, a) => c !== a[k - 1]).join('')
    if (w.includes(stem) || (coll.length >= 3 && w.includes(coll))) { vi = i; break }
  }
  if (vi < 0) return null
  // expand window from verb index until <=100 chars
  let lo = vi, hi = vi
  const len = () => words.slice(lo, hi + 1).join(' ').length
  while ((lo > 0 || hi < words.length - 1) && len() <= 100) {
    const canLo = lo > 0, canHi = hi < words.length - 1
    if (canLo) lo--
    if (canHi && len() <= 100) hi++
    if (len() > 100) { // overshot
      if (canHi && words.slice(lo, hi + 1).join(' ').length > 100) { lo++; break }
      break
    }
  }
  while (len() > 100 && hi > lo) hi--
  while (len() > 100 && lo < hi) lo++
  return words.slice(lo, hi + 1).join(' ')
}

const deCyr = s => s
  .replace(/[Ѐ-ӿ]/g, m => {
    const map = { 'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'А': 'A', 'Е': 'E', 'О': 'O', 'Р': 'P', 'С': 'C', 'У': 'Y', 'Х': 'X', 'т': 't', 'Т': 'T', 'к': 'k', 'К': 'K', 'м': 'm', 'М': 'M', 'н': 'h', 'Н': 'H', 'В': 'B', 'в': 'b' }
    return map[m] || m
  })

const svgUpdates = []
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const r = result.find(q => q.id === x.id)
    if (!r || r.err) continue
    // verse
    let text = r.text
    if (r.text.length > 100) {
      const stem = strip(x.arabic)
      const cut = cutClause(r.text, stem)
      if (cut) text = cut
    }
    x.verseArabic = text
    x.verseTurkish = r.turkish
    x.verseReference = r.ref
  }
}

// hand-curated field fixes
const report = []
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const f = fixes[x.id]
    if (f) {
      if (f.meaning) x.meaning = f.meaning
      if (f.keyword) x.keyword = f.keyword
      if (f.story) x.story = f.story
      if (f.transliteration) x.transliteration = f.transliteration
      if (f.arabic) x.arabic = f.arabic
      report.push('fixed ' + x.id)
    }
    // cyrillic cleanup (not already fixed above)
    for (const k of ['transliteration', 'keyword', 'story', 'meaning']) {
      if (/[Ѐ-ӿ]/.test(x[k])) {
        const before = x[k]
        x[k] = deCyr(x[k])
        report.push(`cyrillic ${x.id}.${k}: ${JSON.stringify(before)} -> ${JSON.stringify(x[k])}`)
      }
    }
  }
}

// fix broken arabic id111
const fixArabic = { 111: 'اِفْتَرَىٰ' }
for (const lvl of d.levels) for (const x of lvl.words) if (fixArabic[x.id]) x.arabic = fixArabic[x.id]

// sync SVG text where keyword changed
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const p = path.join(__dirname, '..', 'public', x.imageUrl)
    let svg = fs.readFileSync(p, 'utf8')
    const texts = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)]
    // find text node that no longer matches any current field but matched an OLD field value
    let changed = false
    for (const m of texts) {
      const t = m[1]
      const isField = [x.transliteration, x.keyword, x.meaning].includes(t)
      if (!isField && /[A-Za-zÇĞİÖŞÜçğıöşü]/.test(t)) {
        // embed current keyword instead (keywords render on cards)
        svg = svg.replace(t, x.keyword)
        changed = true
      }
    }
    if (changed) { fs.writeFileSync(p, svg, 'utf8'); svgUpdates.push(x.id + ' ' + x.imageUrl) }
  }
}

fs.writeFileSync(dataPath, JSON.stringify(d, null, 2), 'utf8')
console.log('data.json updated')
console.log('svg updates:', svgUpdates.length, svgUpdates.slice(0, 10).join(', '))
console.log('fixes applied:', report.length)
console.log(report.slice(0, 30).join('\n'))
