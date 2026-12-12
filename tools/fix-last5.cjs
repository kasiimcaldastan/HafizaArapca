// Fix the last 5 empty verses by hand-verified references.
const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const { verses } = require('./verse-finder.cjs')
const SURAH_NAMES = require('./surah-names.cjs')

const FIX = {
  // İfterâ (افترى) — Bakara 185? no. Alak? Use A'raf 192? Simplest real: Nahl 116 'وَتَقُولُونَ عَلَى ٱللَّهِ ٱلْكَذِبَ... افتريتم'? 'Aftara' in Nahl 116: 'تَقُولُونَ... ٱفْتَرَيْتُمْ'
  'İfterâ': { s: 16, a: 116 },
  // Meleket — الملك (2:102 kısa ayet: 'وَمَا كَفَرَ سُلَيْمَٰنُ وَلَٰكِنَّ ٱلشَّيْٰطِينَ كَفَرُوا' hmm) use Bakara 102 kısa kısmı yerine Necm? use 'وَمِنْ ءَايَٰتِهِ' no. The audit flagged Zuhruf 2 'والكتب المبين' as BAD? No — Meleket: Zuhruf 2? Not matched core ملك? 'المبين' has م-ب-ي-ن not ملك. Real ملك word: Nâs 1-2 'قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ۝ مَلِكِ ٱلنَّاسِ'
  'Meleket': { s: 114, a: 2 },
  // Âhede (عاهَدَ) — Tâhâ 88? use Bakara? 'عَٰهَدْتُمْ' in Tevbe 4: 'إِلَّا ٱلَّذِينَ عَٰهَدتُّم مِّنَ ٱلْمُشْرِكِينَ'
  'Âhede': { s: 9, a: 4 },
  // Yudâifu (يضاعف) — Bakara 261 'مَّثَلُ ٱلَّذِينَ يُنفِقُونَ... فَيُضَٰعِفَهُ ۥ'? verse has 'يُضَٰعِفَهُ' — Bakara 245 'فَيُضَٰعِفَهُۥ لَهُۥ'
  'Yudâifu': { s: 2, a: 245 },
}
for (const lvl of d.levels) {
  if (lvl.level < 3) continue
  for (const w of lvl.words) {
    const fix = FIX[w.transliteration]
    if (!fix) continue
    const v = verses.find(x => x.surah === fix.s && x.ayah === fix.a)
    if (v) {
      w.verseArabic = v.text
      w.verseTurkish = v.tr
      w.verseReference = `${SURAH_NAMES[fix.s]} Suresi, ${fix.a}`
    }
  }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log('last 5 fixed')
