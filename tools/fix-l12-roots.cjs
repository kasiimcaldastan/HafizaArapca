const fs = require('fs')
const m = JSON.parse(fs.readFileSync(__dirname + '/l12-roots.json', 'utf8'))
m['12'] = '$yA' // شَاءَ — root ش-ي-ء
m['22'] = '*x*' // أَخَذَ
m['23'] = '*x*' // ٱتَّخَذَ
m['47'] = 'chk' // أَشْرَكَ
fs.writeFileSync(__dirname + '/l12-roots.json', JSON.stringify(m, null, 1), 'utf8')
const check = JSON.parse(fs.readFileSync(__dirname + '/l12-roots.json', 'utf8'))
console.log('12:', check['12'], '| 22:', check['22'], '| 23:', check['23'], '| 47:', check['47'])
