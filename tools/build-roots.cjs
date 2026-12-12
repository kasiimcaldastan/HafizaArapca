// Rebuild id->root map by matching arabic strings between stored data and verbs-final2 (order-preserving),
// with hand patch taking priority.
const fs = require('fs')
const path = require('path')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))
const verbs = require('./verbs-final2.json')
const patch = require('./arabic-roots.json')

// BW -> arabic for root conversion
const BW = [
  [/'/g, 'ء'], [/&/g, 'ؤ'], [/\}/g, 'ئ'], [/\{/g, 'أ'], [/\|/g, 'آ'], [/>/g, 'أ'], [/</g, 'إ'],
  [/A/g, 'ا'], [/b/g, 'ب'], [/t/g, 'ت'], [/v/g, 'ث'], [/j/g, 'ج'], [/H/g, 'ح'], [/x/g, 'خ'],
  [/d/g, 'د'], [/\*/g, 'ذ'], [/r/g, 'ر'], [/z/g, 'ز'], [/s/g, 'س'], [/\$/g, 'ش'], [/S/g, 'ص'],
  [/D/g, 'ض'], [/T/g, 'ط'], [/Z/g, 'ظ'], [/E/g, 'ع'], [/g/g, 'غ'], [/f/g, 'ف'], [/q/g, 'ق'],
  [/k/g, 'ك'], [/l/g, 'ل'], [/m/g, 'م'], [/n/g, 'ن'], [/h/g, 'ه'], [/w/g, 'و'], [/Y/g, 'ى'],
  [/y/g, 'ي'], [/p/g, 'ة'],
]
const bw2ar = s => { let out = s; for (const [re, ch] of BW) out = out.replace(re, ch); return out }

// build arabic -> [roots in corpus order]
const byArabic = {}
for (const v of verbs) {
  const k = v.arabic.replace(/�/g, '')
  const root = bw2ar(v.root.replace(/[aui]/g, '').replace(/[0-9]+$/, ''))
  ;(byArabic[k] = byArabic[k] || []).push(root)
}

const map = {}
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    if (lvl.level <= 2) continue
    const k = x.arabic.replace(/�/g, '')
    const list = byArabic[k]
    if (list && list.length) {
      map[x.id] = list.shift() // consume in order for duplicates
    }
  }
}
Object.assign(map, patch) // hand patch wins
fs.writeFileSync(path.join(__dirname, 'arabic-roots-full.json'), JSON.stringify(map, null, 0), 'utf8')
console.log('map size:', Object.keys(map).length)
console.log('samples: 149=', map[149], ' 159=', map[159], ' 182=', map[182], ' 215=', map[215], ' 219=', map[219])
