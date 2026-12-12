// Verify each L3-L15 verse actually contains an inflected form of its verb.
// Uses the verb's own spelling (stripped) + common inflection suffixes to find
// at least one contiguous fragment in the verse. Flags misses for MANUAL override.
const fs = require('fs')
const { verses } = require('./verse-finder.cjs')
const strip = s => s.replace(/[ً-ٰٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه')

// verb arabic (with harakat) → core letters: strip leading ا/أُ/يَ/تَ/فَ/وَ prefixes and
// trailing ع/ت/وا/وا۟/اتْ conjugation bits, keep 3-4 letters. Simpler: take the verb's
// Buckwalter root from verbs-final2 and search for any window of 3 consecutive root letters
// (in any order-preserving contiguity) with at most 1 interleaved letter. Compromise: search
// for the longest contiguous run of root letters present in the verse.
const verbsByRank = {}
for (const v of require('./verbs-final2.json')) verbsByRank[v.rank] = v

const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
let bad = 0
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  for (const w of lvl.words) {
    // find verb record: transliteration match is unique per level file
    const verb = Object.values(verbsByRank).find(v => v.tr.replace(/[0-9]+$/, '') === w.transliteration.replace(/[0-9]+$/, ''))
    if (!verb) { console.log('NO VERB RECORD', w.id, w.transliteration); bad++; continue }
    const root = verb.root.replace(/[0-9]+$/, '')
    const rootAr = [...strip(root)]
    const t = strip(w.verseArabic)
    // longest contiguous root-letter run found in verse (order-preserving)
    let best = 0
    for (let start = 0; start < t.length; start++) {
      let ri = 0, ti = start, run = 0, maxRun = 0
      while (ti < t.length && ri < rootAr.length) {
        if (t[ti] === rootAr[ri]) { run++; maxRun = Math.max(maxRun, run); ri++ }
        else run = 0
        ti++
      }
      best = Math.max(best, maxRun)
    }
    if (best < 2) {
      console.log('WEAK', 'L' + lvl.level, w.transliteration, w.verseReference, 'best=' + best, '|', t.slice(0, 40))
      bad++
    }
  }
}
console.log('weak/missing verses:', bad)
