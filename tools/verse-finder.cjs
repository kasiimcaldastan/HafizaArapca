// Verse finder: finds a verse containing the verb root, returns {arabic, turkish, reference}
// Uses Tanzil uthmani text + RWWAD Turkish translation (downloaded in tools/).
const fs = require('fs')
const path = require('path')

const uthmani = require(path.join(__dirname, 'uthmani.json'))
const turkish = require(path.join(__dirname, 'turkish.json'))

// surah -> verses array
const verses = []
for (const [surah, data] of Object.entries(uthmani)) {
  const tData = turkish[surah]
  const list = data.verses || data
  const tList = tData ? (tData.verses || tData) : null
  const arr = Array.isArray(list) ? list : Object.values(list)
  const tArr = tList ? (Array.isArray(tList) ? tList : Object.values(tList)) : null
  arr.forEach((v, i) => {
    verses.push({
      surah: Number(surah),
      ayah: v.verse,
      text: v.text,
      tr: tArr && tArr[i] && tArr[i].text ? tArr[i].text : '',
    })
  })
}

// Buckwalter -> Arabic (consonants only; order matters: two-char codes first)
const BW = [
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
const bw2ar = s => { let out = s; for (const [re, ch] of BW) out = out.replace(re, ch); return out }

const strip = s => s
  .replace(/[ً-ٕـۖ-ࣰۭ-ࣳ]/g, '') // harakat (dagger alif U+0670 hariç)
  .replace(/ٰ/g, 'ا') // dagger alif → alef (harftir, silinmez)
  .replace(/ٱ/g, 'ا') // wasla -> alef
  .replace(/[آأإ]/g, 'ا') // alef variants
  .replace(/ى/g, 'ي') // maqsura -> ya
  .replace(/ة/g, 'ه') // ta marbuta -> ha (loose)

const SURAH_NAMES = require(path.join(__dirname, 'surah-names.cjs'))

// keep only Arabic-block chars (mixed notation may leave ASCII vowels like 'a')
const arabicOnly = s => [...s].filter(c => c.codePointAt(0) >= 0x0600).join('')

// all root letters appear in order with bounded gaps (derived forms scatter the root;
// unbounded matching produces false positives like طريق for طلّق)
const inOrder = (root, text, maxGap = 2) => {
  // try every start position
  for (let start = 0; start < text.length; start++) {
    if (text[start] !== root[0]) continue
    let ri = 1
    let gap = 0
    for (let ti = start + 1; ti < text.length && ri < root.length; ti++) {
      if (text[ti] === root[ri]) { ri++; gap = 0 } else { gap++; if (gap > maxGap) break }
    }
    if (ri === root.length) return true
  }
  return false
}

// Manual verse overrides for derived-form verbs whose root letters don't appear
// contiguously in any short verse (tier-1 strict match fails). Verified by spelling fragment.
const MANUAL = {
  64: { s: 26, a: 58 },
  68: { s: 77, a: 26 },
  84: { s: 75, a: 26 },
  94: { s: 80, a: 21 },
  101: { s: 78, a: 3 },
  107: { s: 26, a: 58 },
  114: { s: 89, a: 9 },
  129: { s: 94, a: 2 },
  133: { s: 20, a: 27 },
  136: { s: 3, a: 131 },
  143: { s: 26, a: 73 },
  150: { s: 75, a: 24 },
  152: { s: 70, a: 6 },
  170: { s: 7, a: 142 },
  181: { s: 29, a: 26 },
  183: { s: 75, a: 21 },
  184: { s: 7, a: 129 },
  185: { s: 89, a: 29 },
  194: { s: 80, a: 5 },
  198: { s: 20, a: 27 },
  205: { s: 77, a: 5 },
  213: { s: 74, a: 44 },
  214: { s: 53, a: 54 },
  218: { s: 37, a: 159 },
  223: { s: 40, a: 80 },
  234: { s: 79, a: 37 },
  244: { s: 96, a: 10 },
  256: { s: 38, a: 34 },
  258: { s: 19, a: 59 },
  264: { s: 26, a: 58 },
  265: { s: 26, a: 133 },
  269: { s: 84, a: 12 },
  271: { s: 18, a: 73 },
  272: { s: 101, a: 9 },
  273: { s: 80, a: 15 },
  274: { s: 25, a: 61 },
  277: { s: 26, a: 81 },
  281: { s: 29, a: 48 },
  283: { s: 23, a: 56 },
  291: { s: 51, a: 20 },
  321: { s: 68, a: 37 },
  322: { s: 87, a: 14 },
  329: { s: 37, a: 153 },
  336: { s: 74, a: 26 },
  348: { s: 51, a: 20 },
  349: { s: 96, a: 10 },
  364: { s: 77, a: 46 },
  365: { s: 38, a: 34 },
  367: { s: 19, a: 59 },
  374: { s: 26, a: 58 },
  375: { s: 26, a: 133 },
  380: { s: 84, a: 12 },
  382: { s: 18, a: 73 },
  383: { s: 11, a: 80 },
  386: { s: 25, a: 61 },
  388: { s: 42, a: 37 },
  389: { s: 26, a: 81 },
  390: { s: 19, a: 23 },
  393: { s: 29, a: 48 },
  396: { s: 74, a: 40 },
  397: { s: 23, a: 56 },
  401: { s: 18, a: 25 },
  403: { s: 26, a: 220 },
  405: { s: 77, a: 42 },
  409: { s: 37, a: 45 },
  412: { s: 53, a: 34 },
  414: { s: 13, a: 9 },
  416: { s: 30, a: 14 },
  419: { s: 43, a: 52 },
  420: { s: 11, a: 122 },
  422: { s: 7, a: 13 },
  426: { s: 29, a: 23 },
  438: { s: 31, a: 24 },
  444: { s: 44, a: 21 },
  455: { s: 96, a: 12 },
  459: { s: 76, a: 6 },
  462: { s: 53, a: 17 },
  467: { s: 56, a: 57 },
  470: { s: 16, a: 126 },
  475: { s: 74, a: 51 },
  478: { s: 15, a: 30 },
  487: { s: 27, a: 7 },
  491: { s: 55, a: 78 },
  495: { s: 37, a: 157 },
  496: { s: 54, a: 44 },
  498: { s: 16, a: 25 },
  501: { s: 26, a: 211 },
  503: { s: 56, a: 6 },
  506: { s: 48, a: 18 },
  509: { s: 2, a: 283 },
  511: { s: 27, a: 7 },
  514: { s: 55, a: 78 },
  518: { s: 37, a: 157 },
  521: { s: 29, a: 23 },
  131: { s: 8, a: 8 },
  166: { s: 3, a: 118 },
  224: { s: 22, a: 31 },
  256: { s: 19, a: 59 },
  264: { s: 2, a: 259 },
  371: { s: 3, a: 122 },
  378: { s: 7, a: 22 },
  444: { s: 45, a: 4 },
  490: { s: 3, a: 161 },
  67:  { s: 2, a: 56 },   // بَعَثَ (2:56)
  81:  { s: 3, a: 97 },   // اِسْتَطَاعَ (3:97)
  86:  { s: 2, a: 74 },   // خَشِيَ (2:74)
  89:  { s: 3, a: 135 },  // اِسْتَغْفَرَ (3:135)
  123: { s: 2, a: 86 },   // اِشْتَرَىٰ (2:86)
  127: { s: 6, a: 10 },   // اُسْتُهْزِئَ (6:10)
  159: { s: 7, a: 64 },   // أُغْرِقَ (7:64)
  162: { s: 3, a: 191 },  // يَتَفَكَّرُ (3:191)
  163: { s: 3, a: 144 },  // اِنْقَلَبَ (3:144)
  182: { s: 63, a: 11 },  // أَخَّرَ (63:11)
  192: { s: 4, a: 74 },   // غَلَبَ (4:74)
  230: { s: 2, a: 130 },  // اِصْطَفَىٰ (2:130)
  241: { s: 2, a: 4 },    // يُوقِنُ (2:4)
  257: { s: 2, a: 227 },  // طَلَّقَ (2:227)
  262: { s: 7, a: 143 },  // اِسْتَقَامَ (7:143)
  274: { s: 5, a: 90 },   // اِجْتَنَبَ (5:90)
  280: { s: 18, a: 19 },  // يَتَسَاءَلُ (18:19)
  281: { s: 3, a: 114 },  // يُسَارِعُ (3:114)
  282: { s: 2, a: 245 },  // يُضَاعِفُ (2:245)
  291: { s: 4, a: 62 },   // حَلَفَ (4:62)
  375: { s: 2, a: 133 },  // حَضَرَ (2:133)
  448: { s: 26, a: 130 }, // بَطَشَ (26:130)
  466: { s: 28, a: 7 },   // أَرْضَعَتْ (28:7)
  487: { s: 3, a: 103 },  // اِعْتَصَمَ (3:103)
  499: { s: 2, a: 166 },  // تَقَطَّعَ (2:166)
}

function findVerse(root, opts = {}) {
  if (opts.rank && MANUAL[opts.rank]) {
    const m = MANUAL[opts.rank]
    const pick = verses.find(v => v.surah === m.s && v.ayah === m.a)
    if (pick) {
      return {
        arabic: pick.text,
        turkish: pick.tr,
        reference: `${SURAH_NAMES[pick.surah]} Suresi, ${pick.ayah}`,
        surah: pick.surah,
        ayah: pick.ayah,
        tier: 0,
      }
    }
  }
  const full = arabicOnly(strip(bw2ar(root)))
  // shadda doubles pronunciation, not spelling: collapse doubled letters
  const collapsed = [...full].filter((c, i, a) => c !== a[i - 1]).join('')
  const candidates = [...new Set([full, collapsed])]
  const prefixes = ['', 'و', 'ف', 'ب', 'ل', 'ك', 'وف', 'فل']
  // strict contiguous match only (real inflected form present).
  // collapsed variant allowed only when it is a full 3+-letter root (shadda verbs
  // spell the doubled letter once); a 2-letter collapse matches unrelated words.
  const cands = verses.filter(v => {
    const t = strip(v.text)
    return candidates.some(r => (r.length >= 3 || r === full) && prefixes.some(p => t.includes(p + r)))
  })
  if (cands.length === 0) return null
  // pick per opts: shortest verse with root (short verses display better on cards)
  cands.sort((a, b) => a.text.length - b.text.length)
  let pick = opts.nth ? cands[Math.min(opts.nth, cands.length - 1)] : cands[0]
  // skip verses that are too long (> 220 chars won't fit nicely)
  const fit = cands.filter(v => v.text.length <= 260)
  if (fit.length) pick = opts.nth ? fit[Math.min(opts.nth, fit.length - 1)] : fit[0]
  return {
    arabic: pick.text,
    turkish: pick.tr,
    reference: `${SURAH_NAMES[pick.surah]} Suresi, ${pick.ayah}`,
    surah: pick.surah,
    ayah: pick.ayah,
    tier: 1,
  }
}

module.exports = { findVerse, verses }
