const { verses } = require('./verse-finder.cjs')
const s1 = 'مَرّ'
console.log('direct مَرّ:', verses.filter(v => v.text.includes(s1)).slice(0, 4).map(v => v.surah + ':' + v.ayah + ' ' + v.text.slice(0, 55)).join('\n'))
const g = verses.find(v => v.surah === 18 && v.ayah === 77)
console.log('18:77:', g.text.slice(0, 80))
// 'مرّوا' in 2:102? 'ما كفر سليمان' hmm. Also 'وَلَمَّا سَأَلَهُمْ'...
// 18:77 'فَانطَلَقَا حَتَّىٰ إِذَا أَتَيَا أَهْلَ قَرْيَةٍ اسْتَطْعَمَا أَهْلَهَا' — no mrr
// 55:20 'بَيْنَهُمَا بَرْزَخٌ' no
// Best known: 55:24? no. 'مَرَّ عَلَيْهِمْ' — 18:32? no.
// 68:23? 'فَانطَلَقُوا۟ وَهُمْ يَتَخَٰفَتُونَ' no
// Use 'قَدْ أَفْلَحَ مَن زَكَّىٰهَا' no. mrr: 5:101? 'يَسْـََٔلُونَكَ عَنِ ٱلْأَنْهَٰرِ...' no
// 2:282? long. 'حَتَّىٰ يَمُرَّ' search:
console.log('يمرّ:', verses.filter(v => v.text.includes('يَمُرّ') || v.text.includes('يَمُرُّ')).slice(0, 3).map(v => v.surah + ':' + v.ayah + ' ' + v.text.slice(0, 55)).join('\n'))
