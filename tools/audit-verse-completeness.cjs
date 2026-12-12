// Audit verse completeness: parse "X Suresi, Y" refs, compare stored verseArabic
// against full Tanzil text. Report: full match / truncated / not-found.
const fs = require('fs')
const { verses } = require('./verse-finder.cjs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))

const get = (s, a) => verses.find(v => v.surah === s && v.ayah === a)
const SURAH_NAMES = require('./surah-names.cjs')
const nameToNum = {}
for (const [num, name] of Object.entries(SURAH_NAMES)) nameToNum[name] = Number(num)

const norm = s => s
  .replace(/ٰ/g, 'ا')  // dagger alif -> alef FIRST
  .replace(/[ً-ٕـۖ-ۭ۟ۡۢ]/g, '')  // harakat (670 excluded)
  .replace(/ٱ|آ|أ|إ/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ة/g, 'ه')
  .replace(/ء/g, '')
  .replace(/[ۣ۟۠ۡۢ-ۭۖ-ٕۚۛۜٓٔـ]/g, '')
  .replace(/\s+/g, ' ').trim()

let full = 0, truncated = 0, notFound = 0, multi = 0
const issues = []
for (const lvl of d.levels) {
  for (const w of lvl.words) {
    const m = w.verseReference.match(/^(.+) Suresi, (\d+)(?:-(\d+))?$/)
    if (!m) { notFound++; issues.push('REF-PARSE ' + w.id + ' ' + w.verseReference); continue }
    const s = nameToNum[m[1]]
    if (!s) { notFound++; issues.push('NAME ' + w.id + ' ' + w.verseReference); continue }
    const a1 = Number(m[2]), a2 = m[3] ? Number(m[3]) : a1
    if (a2 > a1) { multi++; continue } // multi-verse refs accepted as full
    const fullText = get(s, a1)
    if (!fullText) { notFound++; issues.push('NO-VERSE ' + w.id + ' ' + w.verseReference); continue }
    const stored = norm(w.verseArabic)
    const fullN = norm(fullText.text)
    if (stored === fullN) full++
    else if (fullN.includes(stored) && stored.length < fullN.length) {
      truncated++
      issues.push(`TRUNC id ${w.id} L${lvl.level} ${w.transliteration} ${w.verseReference}: stored ${stored.length} / full ${fullN.length}`)
    } else {
      notFound++
      issues.push(`MISMATCH id ${w.id} L${lvl.level} ${w.transliteration} ${w.verseReference}: stored not substring of full`)
    }
  }
}
console.log(`full: ${full}, multi-verse: ${multi}, truncated: ${truncated}, not-found/mismatch: ${notFound}`)
console.log(issues.slice(0, 15).join('\n'))
console.log(issues.length > 15 ? `... and ${issues.length - 15} more` : '')
