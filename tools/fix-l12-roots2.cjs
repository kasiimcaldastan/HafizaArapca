// Fix L1/L2 roots that were mangled: use proper BW with alef for hamza-roots.
const fs = require('fs')
const path = require('path')
const m = JSON.parse(fs.readFileSync(path.join(__dirname, 'l12-roots.json'), 'utf8'))
m['22'] = 'Ax*' // أَخَذَ root أ-خ-ذ
m['23'] = 'Ax*' // ٱتَّخَذَ
m['29'] = '*kl' // أَكَلَ root ء-ك-ل (hamza written as * in BW? No: ء = ' in BW). Use "'kl" → but ' is quote... In BW, hamza on the line = '. Corpus root for أكل = 'ءكل' BW "'kl".
m['29'] = "'kl"
m['57'] = 'nzl' // نزَّلَ root ن-ز-ل (doubled via Form II)
m['196'] = 'HwT' // أَحَاطَ root ح-و-ط
m['379'] = 'Dwq' // ضَاقَ root ض-و-ق
fs.writeFileSync(path.join(__dirname, 'l12-roots.json'), JSON.stringify(m, null, 1), 'utf8')
const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'l12-roots.json'), 'utf8'))
console.log('22=', c['22'], '29=', c['29'], '57=', c['57'], '196(HATIRLA: L1 map sadece L1/L2 için)196=', c['196'], '379=', c['379'])
