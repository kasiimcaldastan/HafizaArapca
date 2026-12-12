// Fix image labels: every SVG's visible label must be the keyword (çağrışım kelimesi).
// L1-2 hand-drawn SVGs: replace the LAST <text> content only (keep illustration).
// L3-15 template SVGs: regenerate with emoji + keyword.
const fs = require('fs')
const path = require('path')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))

const PALETTE = [
  ['#fff1f2', '#e11d48'], ['#eff6ff', '#2563eb'], ['#f0fdf4', '#16a34a'],
  ['#fefce8', '#ca8a04'], ['#faf5ff', '#9333ea'], ['#ecfeff', '#0891b2'],
  ['#fff7ed', '#ea580c'], ['#f0fdfa', '#0d9488'], ['#fdf4ff', '#c026d3'],
  ['#f5f5f4', '#57534e'], ['#fef2f2', '#dc2626'], ['#f0f9ff', '#0284c7'],
  ['#fefce8', '#a16207'], ['#f7fee7', '#65a30d'], ['#fdf2f8', '#db2777'],
  ['#f0fdf4', '#15803d'], ['#eff6ff', '#1d4ed8'], ['#fef2f2', '#b91c1c'],
  ['#fafaf9', '#44403c'], ['#ecfccb', '#4d7c0f'],
]
const EMOJIS = ['📖', '🕌', '🤲', '⭐', '🌙', '📜', '🕊️', '🌾', '����', '⛰️', '🌅', '📿', '🏮', '💡', '🧭', '🔥', '❄️', '🌱', '🐫', '🍇', '🗝️', '🌍', '🛡️', '⚖️']

const fontFor = kw => (kw.length > 18 ? 16 : kw.length > 14 ? 19 : kw.length > 11 ? 23 : 26)

let regenerated = 0, relabeled = 0
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    const p = path.join('public', w.imageUrl)
    const kw = w.keyword
    if (/^\/images\/l\d+w\d+\.svg$/.test(w.imageUrl)) {
      // template — regenerate
      const li = lvl.level - 3
      const [bg, accent] = PALETTE[(li * 7 + w.id) % PALETTE.length]
      const emoji = EMOJIS[(w.id * 11 + lvl.level) % EMOJIS.length]
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="${bg}"/>
  <circle cx="200" cy="132" r="80" fill="#ffffff" opacity="0.65"/>
  <text x="200" y="164" font-size="104" text-anchor="middle">${emoji}</text>
  <text x="200" y="266" font-size="${fontFor(kw)}" font-weight="bold" text-anchor="middle" fill="${accent}">${kw}</text>
</svg>\n`
      fs.writeFileSync(p, svg)
      regenerated++
    } else {
      // hand-drawn — swap last <text> label with keyword
      let svg = fs.readFileSync(p, 'utf8')
      const matches = [...svg.matchAll(/<text[^>]*>[^<]*<\/text>/g)]
      if (matches.length) {
        const last = matches[matches.length - 1]
        const openTag = last[0].slice(0, last[0].indexOf('>'))
        svg = svg.slice(0, last.index) + openTag + '>' + kw + '</text>' + svg.slice(last.index + last[0].length)
        fs.writeFileSync(p, svg)
        relabeled++
      }
    }
  }
}
console.log(`regenerated: ${regenerated}, relabeled: ${relabeled}`)
