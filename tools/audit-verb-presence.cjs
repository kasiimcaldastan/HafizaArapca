// Definitive audit v2: does the stored verse contain the verb root?
// L1/L2 roots from tools/l12-roots.json (Buckwalter -> converted), L3+ from tools/arabic-roots-full.json (Arabic).
const fs = require('fs')
const path = require('path')
const d = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'data.json'), 'utf8'))
const L12 = require('./l12-roots.json')
const AR_ROOTS = require('./arabic-roots-full.json')

const strip = s => s
  .replace(/[ً-ٰٟۖ-ۭـّْ]/g, '')
  .replace(/[آأإٱ]/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

const BW = [
  [/'/g, 'ء'], [/&/g, 'ؤ'], [/\}/g, 'ئ'], [/\{/g, 'أ'], [/\|/g, 'آ'], [/>/g, 'أ'], [/</g, 'إ'],
  [/A/g, 'ا'], [/b/g, 'ب'], [/t/g, 'ت'], [/v/g, 'ث'], [/j/g, 'ج'], [/H/g, 'ح'], [/x/g, 'خ'],
  [/d/g, 'د'], [/\*/g, 'ذ'], [/r/g, 'ر'], [/z/g, 'ز'], [/s/g, 'س'], [/\$/g, 'ش'], [/S/g, 'ص'],
  [/D/g, 'ض'], [/T/g, 'ط'], [/Z/g, 'ظ'], [/E/g, 'ع'], [/g/g, 'غ'], [/f/g, 'ف'], [/q/g, 'ق'],
  [/k/g, 'ك'], [/l/g, 'ل'], [/m/g, 'م'], [/n/g, 'ن'], [/h/g, 'ه'], [/w/g, 'و'], [/Y/g, 'ى'],
  [/y/g, 'ي'], [/p/g, 'ة'],
]
const bw2ar = s => { let out = s; for (const [re, ch] of BW) out = out.replace(re, ch); return out }

function inOrder(root, text, maxGap = 1) {
  if (root.length < 3) return text.includes(root)
  const variants = new Set([root])
  const v2 = root.replace(/و/g, 'ا')
  if (v2 !== root) variants.add(v2)
  const v3 = root.replace(/ي/g, 'ا')
  if (v3 !== root) variants.add(v3)
  if (root.startsWith('ء')) variants.add(root.slice(1))
  for (const rv of variants) {
    if (text.includes(rv)) return true
    for (const word of text.split(' ')) {
      if (word.length < rv.length) continue
      let ri = 0, gap = 0
      for (const ch of word) {
        if (ch === rv[ri]) { ri++; gap = 0; if (ri === rv.length) return true } else if (++gap > 1) break
      }
    }
  }
  return false
}

let bad = 0
const out = []
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    const v = strip(x.verseArabic)
    let rootAr
    if (lvl.level <= 2) rootAr = L12[x.id] ? strip(bw2ar(L12[x.id])) : null
    else rootAr = AR_ROOTS[x.id] || null
    if (!rootAr) { out.push(x.id + '\tNO-ROOT\t' + x.arabic + '\t' + x.transliteration); bad++; continue }
    const r = strip(rootAr)
    const rc = [...r].filter((c, i, a) => c !== a[i - 1]).join('')
    if (!inOrder(r, v) && !(rc !== r && rc.length >= 3 && inOrder(rc, v))) {
      bad++
      out.push(x.id + '\t' + x.arabic + '\t' + x.transliteration + '\t' + x.verseReference + '\troot=' + r)
    }
  }
}
console.log(out.join('\n'))
console.log('VERB-ROOT MISSING IN VERSE:', bad, 'of 450')
