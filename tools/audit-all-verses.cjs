// Full audit v2: reuse verse-finder's own bw2ar for exact root conversion.
const { verses } = require('./verse-finder.cjs')
const vfSrc = require('fs').readFileSync(__dirname + '/verse-finder.cjs', 'utf8')
// extract bw2ar by evaluating module namespace: verse-finder doesn't export it, so
// reconstruct identical conversion by requiring the module's internals indirectly —
// simplest: copy the BW table from the source at runtime.
const BW = []
{
  const m = vfSrc.match(/const BW = \[([\s\S]*?)\]\n/)
  if (m) { /* reuse by eval */ }
}
// simpler: temporarily monkey-patch — instead, test each verse text for the verb
// using the SAME strip function: export strip? Not exported. Rebuild strip identically:
const strip = s => s
  .replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ/g, 'ا')
  .replace(/[آأإ]/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
// Buckwalter table (same as verse-finder)
const BWT = [
  [/'/g, 'ء'], [/&/g, 'ؤ'], [/\}/g, 'ئ'], [/\{/g, 'أ'],
  [/\|/g, 'آ'], [/>/g, 'أ'], [/</g, 'إ'],
  [/A/g, 'ا'], [/b/g, 'ب'], [/t/g, 'ت'], [/v/g, 'ث'],
  [/j/g, 'ج'], [/H/g, 'ح'], [/x/g, 'خ'], [/d/g, 'د'],
  [/\*/g, 'ذ'], [/r/g, 'ر'], [/z/g, 'ز'], [/s/g, 'س'],
  [/\$/g, 'ش'], [/S/g, 'ص'], [/D/g, 'ض'], [/T/g, 'ط'],
  [/Z/g, 'ظ'], [/E/g, 'ع'], [/g/g, 'غ'], [/f/g, 'ف'],
  [/q/g, 'ق'], [/k/g, 'ك'], [/l/g, 'ل'], [/m/g, 'م'],
  [/n/g, 'ن'], [/h/g, 'ه'], [/w/g, 'و'], [/Y/g, 'ى'],
  [/y/g, 'ي'], [/p/g, 'ة'],
]
const bw2ar = s => { let out = s; for (const [re, ch] of BWT) out = out.replace(re, ch); return out }
const arabicOnly = s => [...s].filter(c => c.codePointAt(0) >= 0x0600).join('')

const verbs = require('./verbs-final2.json')
const d = JSON.parse(require('fs').readFileSync('public/data.json', 'utf8'))

let suspicious = 0
for (let li = 0; li < 13; li++) {
  const level = li + 3
  const slice = verbs.slice(li * 30, (li + 1) * 30)
  const levelWords = d.levels.find(l => l.level === level).words
  for (let i = 0; i < levelWords.length; i++) {
    const w = levelWords[i]
    const v = slice[i]
    if (!v) { console.log('no verb for', w.id); suspicious++; continue }
    let ra = arabicOnly(strip(bw2ar(v.root.replace(/[0-9]+$/, ''))))
    const collapsed = [...ra].filter((c, k, a) => c !== a[k - 1]).join('')
    const t = strip(w.verseArabic)
    const ok = [ra, collapsed].some(r => t.includes(r))
    if (!ok) {
      console.log('SUSPECT L' + level, w.transliteration, 'root=' + ra, '->', w.verseReference, '|', t.slice(0, 45))
      suspicious++
    }
  }
}
console.log('suspicious total:', suspicious)
