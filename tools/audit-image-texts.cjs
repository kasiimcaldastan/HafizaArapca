// Audit: extract visible <text> from each word's SVG and compare with keyword.
const fs = require('fs')
const path = require('path')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))

// also check duplicate image references
const refCount = {}
for (const lvl of d.levels) for (const w of lvl.words) refCount[w.imageUrl] = (refCount[w.imageUrl] || 0) + 1
const dups = Object.entries(refCount).filter(([, n]) => n > 1)
console.log('duplicate image refs:', dups.length, dups.slice(0, 5).map(x => x[0]).join(', '))

const norm = s => s.toLocaleLowerCase('tr').replace(/\s+/g, ' ')
let match = 0, mismatch = 0, missing = 0
const mismatches = []
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    const p = path.join('public', w.imageUrl)
    if (!fs.existsSync(p)) { missing++; mismatches.push(`MISSING FILE L${lvl.level} ${w.transliteration} ${w.imageUrl}`); continue }
    const svg = fs.readFileSync(p, 'utf8')
    const texts = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1])
    const joined = norm(texts.join(' '))
    const kw = norm(w.keyword)
    if (joined.includes(kw.split(' ')[0].slice(0, Math.max(3, kw.length - 2)))) match++
    else { mismatch++; mismatches.push(`L${lvl.level} ${w.transliteration} | keyword="${w.keyword}" | image text="${texts.join(' / ')}"`) }
  }
}
console.log(`match: ${match}, mismatch: ${mismatch}, missing: ${missing}`)
console.log(mismatches.slice(0, 12).join('\n'))
console.log(mismatches.length > 12 ? `... and ${mismatches.length - 12} more` : '')
