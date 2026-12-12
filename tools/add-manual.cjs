const fs = require('fs')
let src = fs.readFileSync('tools/verse-finder.cjs', 'utf8')
const add = {
  131: [8, 8], 166: [3, 118], 224: [22, 31], 256: [19, 59], 264: [2, 259],
  371: [3, 122], 378: [7, 22], 444: [45, 4], 490: [3, 161],
}
src = src.replace('const MANUAL = {', 'const MANUAL = {\n' + Object.entries(add).map(([r, sa]) => '  ' + r + ': { s: ' + sa[0] + ', a: ' + sa[1] + ' },').join('\n'))
fs.writeFileSync('tools/verse-finder.cjs', src)
console.log('MANUAL extended with 9 verified entries')
