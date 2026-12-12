// L3+ roots for 196, 379 are in arabic-roots.json (hand patch)
const fs = require('fs')
const path = require('path')
const p = JSON.parse(fs.readFileSync(path.join(__dirname, 'arabic-roots.json'), 'utf8'))
p[196] = 'حوط'
p[379] = 'ضوق'
fs.writeFileSync(path.join(__dirname, 'arabic-roots.json'), JSON.stringify(p, null, 0), 'utf8')
console.log('196, 379 -> حوط, ضوق')
