// FINAL verse regeneration: uses hand-curated Arabic roots (tools/arabic-roots.json)
// for L3+, manual L1/L2 Buckwalter map, and finds the best ayah per verb.
const fs = require('fs')
const path = require('path')
const uthmani = require('./uthmani.json')
const turkish = require('./turkish.json')
const SURAH_NAMES = require('./surah-names.cjs')
const AR_ROOTS = require('./arabic-roots-full.json')
const MANUAL = JSON.parse(fs.readFileSync(path.join(__dirname, 'l12-roots.json'), 'utf8'))
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))

const verses = []
for (const [surah, list] of Object.entries(uthmani)) {
  const tList = turkish[surah]
  list.forEach((v, i) => verses.push({
    s: Number(surah), a: v.verse, text: v.text,
    tr: tList && tList[i] && tList[i].text ? tList[i].text.replace(/\[[0-9]+\]/g, '').trim() : ''
  }))
}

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
  // root letters must appear in order inside a SINGLE WORD of the text (gap<=1 between them),
  // or contiguously across the whole text (attached prefixes like ف/و/ب).
  if (root.length < 3) return text.includes(root)
  const variants = new Set([root])
  // Uthmani orthography writes hollow-verb middle و/ي as alef: أحاط -> احاط
  const v2 = root.replace(/و/g, 'ا')
  if (v2 !== root) variants.add(v2)
  const v3 = root.replace(/ي/g, 'ا')
  if (v3 !== root) variants.add(v3)
  // hamza elision after و/ف/ب (وكلوا for ءكل)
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

const result = []
let stats = { exact: 0, rootOnly: 0, none: 0 }
for (const lvl of d.levels) {
  for (const x of lvl.words) {
    let rootAr
    if (lvl.level <= 2) {
      const bw = MANUAL[x.id]
      rootAr = bw ? strip(bw2ar(bw)) : null
    } else {
      rootAr = AR_ROOTS[x.id] || null
    }
    if (!rootAr) { stats.none++; result.push({ id: x.id, err: 'no-root', tr: x.transliteration }); continue }
    const r = strip(rootAr)
    const rc = [...r].filter((c, i, a) => c !== a[i - 1]).join('')
    const cands = verses.filter(v => {
      const t = strip(v.text)
      return inOrder(r, t) || (rc !== r && rc.length >= 3 && inOrder(rc, t))
    })
    if (!cands.length) { stats.none++; result.push({ id: x.id, err: 'no-verse', root: r, tr: x.transliteration, oldRef: x.verseReference }); continue }
    // exact contiguous stem preference
    const stem = strip(x.arabic)
    const pref = ['', 'و', 'ف', 'ب', 'ل', 'ك', 'س', 'ي', 'ت', 'أ', 'ن', 'م', 'ء', 'فب', 'ول', 'فل', 'وال', 'فال', 'بال', 'كال', 'لل', 'وب', 'وم', 'وس', 'است', 'فاست', 'واست', 'باست', 'الل', 'فالل', 'بالل', 'والل', 'لل', 'فست', 'وست', 'بست', 'كست']
    const exact = stem.length >= 3 ? cands.filter(v => pref.some(p => strip(v.text).includes(p + stem))) : []
    const pool = (exact.length ? exact : cands).slice().sort((a, b) => a.text.length - b.text.length)
    const fit = pool.filter(v => v.text.length <= 100)
    const pick = fit.length ? fit[0] : pool[0]
    if (exact.length) stats.exact++; else stats.rootOnly++
    const ref = SURAH_NAMES[pick.s] + ' Suresi, ' + pick.a
    result.push({
      id: x.id, arabic: x.arabic, tr: x.transliteration,
      surah: pick.s, ayah: pick.a, text: pick.text, turkish: pick.tr, ref,
      len: pick.text.length, exactStem: exact.length > 0,
      oldRef: x.verseReference, changed: x.verseReference !== ref,
    })
  }
}
fs.writeFileSync(path.join(__dirname, 'verse-regen-final.json'), JSON.stringify({ stats, result }, null, 1), 'utf8')
console.log('stats:', JSON.stringify(stats))
const none = result.filter(r => r.err)
if (none.length) console.log('FAILURES:\n' + none.map(r => r.id + '\t' + (r.err) + '\t' + (r.root || '') + '\t' + r.tr).join('\n'))
const changed = result.filter(r => r.changed)
console.log('verse changed for', changed.length, 'words')
