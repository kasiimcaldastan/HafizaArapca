const fs = require('fs')
const path = require('path')
const data = JSON.parse(fs.readFileSync(path.join(__dirname, '../../public/data.json'), 'utf8'))
const level = process.argv[2]
let bad = 0
for (const l of data.levels) {
  if (level && String(l.level) !== level) continue
  for (const w of l.words) {
    const file = path.join(__dirname, '../../public/images', path.basename(w.imageUrl))
    const s = fs.readFileSync(file, 'utf8')
    // attributes must be whitespace separated, and quotes balanced
    if (/"[a-zA-Z-]+="/.test(s)) { bad++; console.log('JOINED ATTR', path.basename(file)) }
    const q = (s.match(/"/g) || []).length
    if (q % 2) { bad++; console.log('ODD QUOTES', path.basename(file)) }
    if (!s.trim().endsWith('</svg>')) { bad++; console.log('NOT CLOSED', path.basename(file)) }
    if (s.length < 500) { bad++; console.log('TOO SHORT', path.basename(file), s.length) }
  }
}
console.log(bad ? `problems: ${bad}` : 'all ok')
