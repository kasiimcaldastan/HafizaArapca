const fs = require('fs')
const path = require('path')
const RULES = require('./rules.cjs')

const norm = (s) =>
  s
    .replace(/̇/g, '')
    .replace(/i̇/g, 'i')
    .toLocaleLowerCase('tr')
    .replace(/[’'"]/g, '')
    .replace(/\(.*?\)/g, ' ')
    .replace(/[^a-zçğıöşüâîû ]/g, ' ')
    .replace(/ı/g, 'i')
    .replace(/\s+/g, ' ')
    .trim()

// Alternatives arrive as regex source (e.g. "hükmet|kaza") so strip any regex
// syntax before normalising: only plain letters survive anyway.
const cleanAlt = (a) => norm(a.replace(/[.*+?^${}()|[\]\\\/]/g, ''))

const altHit = (alt, tokens) => {
  if (!alt) return false
  const words = alt.split(' ').filter(Boolean)
  if (!words.length) return false
  for (let i = 0; i + words.length <= tokens.length; i++) {
    if (words.every((w, j) => tokens[i + j].startsWith(w))) return true
  }
  return false
}

const matchText = (text) => {
  const tokens = text.split(' ').filter(Boolean)
  for (let i = 0; i < RULES.length; i++) {
    const [re, hero, left, right] = RULES[i]
    const alts = re.source.split('|').map(cleanAlt).filter(Boolean)
    const hit = alts.find((a) => altHit(a, tokens))
    if (hit) return { i, hit, hero, left, right }
  }
  return null
}

// Primary gloss wins; secondary glosses only when the primary matches nothing.
const match = (meaning) => {
  const parts = meaning.split('/').map((s) => norm(s)).filter(Boolean)
  for (const p of parts) {
    const hit = matchText(p)
    if (hit) return hit
  }
  return null
}

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../../public/data.json'), 'utf8'))
const out = []
for (const lv of data.levels) {
  if (lv.level < 2) continue
  for (const w of lv.words) {
    const k = path.basename(w.imageUrl).replace('.svg', '')
    const hit = match(w.meaning)
    out.push(
      `${lv.level} ${k} | ${w.meaning.split('/')[0].trim()} | #${hit ? hit.i : '-'} "${hit ? hit.hit : 'NONE'}" -> ${hit ? hit.hero[1] + '+' + (hit.left ? hit.left[1] : '-') + '+' + (hit.right ? hit.right[1] : '-') : 'FALLBACK'}`
    )
  }
}
fs.writeFileSync(path.join(__dirname, 'review.txt'), out.join('\n'))
console.log(out.length, 'rows')
