// Add remaining roots for 111 (İfterâ ف-ر-ي) and 166 (Üstehzie ه-ز-ء Form X: استهزاء root هزي),
// then rerun regen + apply.
const fs = require('fs')
const path = require('path')
const p = JSON.parse(fs.readFileSync(path.join(__dirname, 'arabic-roots.json'), 'utf8'))
p[111] = 'فري'
p[166] = 'هزو'
fs.writeFileSync(path.join(__dirname, 'arabic-roots.json'), JSON.stringify(p, null, 0), 'utf8')
console.log('111,166 patched')
