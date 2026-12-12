// Full-verse policy for ALL 450 words:
// For every word, re-resolve the verse from the reference (or find a new one) and
// store the COMPLETE Tanzil text + Turkish translation.
// Policy: full ayah always. If the ayah is > 500 chars, try to find a shorter ayah
// containing the verb (only for L3-15 where auto-search is possible); otherwise keep full.
const fs = require('fs')
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))

const get = (s, a) => verses.find(v => v.surah === s && v.ayah === a)
const nameToNum = {}
for (const [num, name] of Object.entries(SURAH_NAMES)) nameToNum[name] = Number(num)

const strip = s => s
  .replace(/ٰ/g, 'ا')
  .replace(/[ً-ٕـۖ-ۭ۟ۡۢ]/g, '')
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/ء/g, '')
  .replace(/[ۣ۟۠ۡۢ-ۭۖ-ٕۚۛۜٓٔـ]/g, '')
  .replace(/\s+/g, ' ').trim()

// L1-L2 hand-written refs — verify each contains the verb; if not, find a proper one.
// L1-L2 verb roots map (transliteration -> core fragment expected in verse):
const L12_ROOTS = {
  'Kaale': 'قال', 'Kaane': 'كان', 'Âmene': 'امن', 'Alime': 'علم', 'Ceale': 'جعل',
  'Kefere': 'كفر', 'Câe': 'جاء', 'Amile': 'عمل', 'Âtâ': 'اتي', 'Reâ': 'ير', 'Ete': 'اتي',
  'Şâe': 'شا', 'Halaka': 'خلق', 'Enzele': 'نزل', 'Kezzabe': 'كذب', 'Deâ': 'دع',
  'İttaka': 'تق', 'Hedâ': 'هد', 'Erâde': 'يرد', 'İttebea': 'تبع', 'Ersele': 'رسل',
  'Ehaze': 'اخذ', 'İttehaze': 'تخذ', 'Abede': 'عبد', 'Zaleme': 'ظلم', 'Seele': 'سا',
  'Vejede': 'وجد', 'Ehrece': 'خرج', 'Ekele': 'كل', 'Leyse': 'ليس',
  'Feale': 'فعال', 'Nazara': 'نظر', 'Zekere': 'ذكر', 'Hâfe': 'خاف', 'Katele': 'قتل',
  'Recea': 'رجع', 'Semie': 'سمع', 'Tevellea': 'تول', 'Emere': 'امر', 'Dehale': 'دخل',
  'Ceza': 'جز', 'E tâa': 'اطع', 'Evha': 'اوح', 'Eşreke': 'شر', 'Elka': 'لق',
  'Veade': 'وعد', 'Enfeka': 'انفق', 'Gafere': 'غفر', 'Ehebbe': 'حب', 'Esâbe': 'اصاب',
  'Edalle': 'ضل', 'Tâbe': 'تاب', 'Kesabe': 'كسب', 'Nezzele': 'نزل', 'Tela': 'تل',
  'Rezeka': 'رزق', 'Kâzâ': 'قض', 'Nesere': 'نصر', 'Sabere': 'صبر', 'Cera': 'جري',
}

let fixedRef = 0, replaced = 0, kept = 0
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    const m = w.verseReference.match(/^(.+) Suresi, (\d+)(?:-(\d+))?$/)
    if (!m) continue
    const s = nameToNum[m[1]]
    if (!s) continue
    const a1 = Number(m[2])
    if (lvl.level <= 2) {
      // hand-written: verify ref verse contains the verb; if not, search
      const expected = L12_ROOTS[w.transliteration]
      let v = get(s, a1)
      if (expected && (!v || !strip(v.text).includes(expected))) {
        // find shortest verse with the root
        const cands = verses.filter(x => strip(x.text).includes(expected)).sort((a, b) => a.text.length - b.text.length)
        if (cands.length) { v = cands[0]; fixedRef++ }
      }
      if (v && strip(w.verseArabic) !== strip(v.text)) {
        w.verseArabic = v.text
        w.verseTurkish = v.tr
        w.verseReference = `${SURAH_NAMES[v.surah]} Suresi, ${v.ayah}`
        replaced++
      } else kept++
    } else {
      // auto-levels: expand any single-verse ref to full text
      const v = get(s, a1)
      if (v && !m[3] && strip(w.verseArabic) !== strip(v.text)) {
        w.verseArabic = v.text
        w.verseTurkish = v.tr
        w.verseReference = `${SURAH_NAMES[v.surah]} Suresi, ${v.ayah}`
        replaced++
      } else kept++
    }
  }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log(`replaced: ${replaced}, ref-fixed: ${fixedRef}, kept: ${kept}`)
