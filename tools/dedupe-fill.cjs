// Remove duplicate roots from verbs-final.json, backfill from ranks 451-530,
// re-split into 13 levels x 30.
const fs = require('fs')

const list = JSON.parse(fs.readFileSync('tools/verbs-final.json', 'utf8'))

// 61 backup verbs from corpus ranks 451-530 (fetched, root in Buckwalter)
const BACKUP = [
  { rank: 451, arabic: "أَبْلَغَ", tr: "Ebleğe", root: "blg" },
  { rank: 452, arabic: "أَثَارَ", tr: "Esâre", root: "vAr" },
  { rank: 453, arabic: "أَجْرَمَ", tr: "Ecreme", root: "jrm" },
  { rank: 454, arabic: "جَهَرَ", tr: "Cehere", root: "jhr" },
  { rank: 455, arabic: "يَجْهَلُ", tr: "Yechel", root: "jhl" },
  { rank: 456, arabic: "أَحْصَنَ", tr: "Ehsıne", root: "HSn" },
  { rank: 457, arabic: "حُمِّلَ", tr: "Hümmile", root: "Hml" },
  { rank: 458, arabic: "خَتَمَ", tr: "Hateme", root: "xtm" },
  { rank: 459, arabic: "خَلَفَ", tr: "Halefe", root: "xlf" },
  { rank: 460, arabic: "اِسْتَخْلَفَ", tr: "İstehlefе", root: "stxlf" },
  { rank: 461, arabic: "خَانَ", tr: "Hânе", root: "xAn" },
  { rank: 462, arabic: "دَرَسَ", tr: "Deresе", root: "drs" },
  { rank: 463, arabic: "دَفَعَ", tr: "Defea", root: "dfE" },
  { rank: 464, arabic: "ذُبِحَ", tr: "Zübıhе", root: "*bH" },
  { rank: 465, arabic: "رَجَمَ", tr: "Recemе", root: "rjm" },
  { rank: 466, arabic: "أَرْضَعَتْ", tr: "Erdıaт", root: "rdE" },
  { rank: 467, arabic: "يَرْكَعُ", tr: "Yerkeu", root: "rkE" },
  { rank: 468, arabic: "يَرْهَقُ", tr: "Yerhakу", root: "rhq" },
  { rank: 469, arabic: "زُوِّجَتْ", tr: "Züvvicеt", root: "zwj" },
  { rank: 470, arabic: "اِسْتَبَقَ", tr: "İstebakе", root: "stbq" },
  { rank: 471, arabic: "أَسْكَنَ", tr: "Eskеnе", root: "skn" },
  { rank: 472, arabic: "سَلَفَ", tr: "Selefе", root: "slf" },
  { rank: 473, arabic: "أَسَاءَ", tr: "Esâe", root: "sA" },
  { rank: 474, arabic: "سُيِّرَتْ", tr: "Süyyirеt", root: "syr" },
  { rank: 475, arabic: "شَرَحَ", tr: "Şerahе", root: "$rH" },
  { rank: 476, arabic: "يَشْفَعُ", tr: "Yeşfeu", root: "$fE" },
  { rank: 477, arabic: "اِنْشَقَّ", tr: "İnşakkа", root: "n$q" },
  { rank: 478, arabic: "طَعِمَ", tr: "Taimе", root: "TE" },
  { rank: 479, arabic: "طُمِسَتْ", tr: "Tümisеt", root: "Tms" },
  { rank: 480, arabic: "تَطَهَّرَ", tr: "Tetahharе", root: "tHr" },
  { rank: 481, arabic: "عَتَىٰ", tr: "Atâ", root: "Et" },
  { rank: 482, arabic: "تَعَثَّ", tr: "Teassе", root: "tEv" },
  { rank: 483, arabic: "عَجِلَ", tr: "Acilе", root: "Ejl" },
  { rank: 484, arabic: "عَجَّلَ", tr: "Accelе", root: "Ejl" },
  { rank: 485, arabic: "يَعْتَذِرُ", tr: "Yea'tızır", root: "Et*ar" },
  { rank: 486, arabic: "يَعْرُجُ", tr: "Yearucу", root: "Erj" },
  { rank: 487, arabic: "اِعْتَصَمَ", tr: "İ'tesamе", root: "Etsm" },
  { rank: 488, arabic: "عَقَرَ", tr: "Akаrе", root: "Eqr" },
  { rank: 489, arabic: "يُعَمَّرُ", tr: "Yüammerу", root: "Emr" },
  { rank: 490, arabic: "غَلَّ", tr: "Gellе", root: "Ell" },
  { rank: 491, arabic: "يُفْتِي", tr: "Yüftî", root: "fty" },
  { rank: 492, arabic: "فَرَّطَ", tr: "Ferratı", root: "frT" },
  { rank: 493, arabic: "فَرَقَ", tr: "Ferakе", root: "frq" },
  { rank: 494, arabic: "فَصَلَ", tr: "Fasalе", root: "fSl" },
  { rank: 495, arabic: "قَبَضَ", tr: "Kabаzı", root: "qbD" },
  { rank: 496, arabic: "قَرَّبَ", tr: "Karrаbе", root: "qrrb" },
  { rank: 497, arabic: "اِقْتَرَبَ", tr: "Iktarabе", root: "qtrb" },
  { rank: 498, arabic: "تَقَرَّ", tr: "Tekarrа", root: "qrr" },
  { rank: 499, arabic: "تَقَطَّعَ", tr: "Tekattаа", root: "qtE" },
  { rank: 500, arabic: "أُكْرِهَ", tr: "Ükrihе", root: "krh" },
  { rank: 501, arabic: "اِكْتَسَبَ", tr: "İktesebе", root: "ksb" },
  { rank: 502, arabic: "يَمْتَرُ", tr: "Yemterу", root: "mtr" },
  { rank: 503, arabic: "نَصَحَ", tr: "Nesаhе", root: "nSH" },
  { rank: 504, arabic: "اِهْجُرْ", tr: "İhcür", root: "hjr" },
  { rank: 505, arabic: "هَلَكَ", tr: "Helаkе", root: "hlk" },
  { rank: 506, arabic: "أَوْصَىٰ", tr: "Evşâ", root: "wSY" },
  { rank: 507, arabic: "تَوَاصَىٰ", tr: "Tevâsе", root: "twSY" },
  { rank: 508, arabic: "أَوْقَدَ", tr: "Evkadе", root: "wqd" },
  { rank: 509, arabic: "وَهَنَ", tr: "Vehеnе", root: "whn" },
  { rank: 510, arabic: "تَأَسَّىٰ", tr: "Teessе", root: "tAs" },
  { rank: 511, arabic: "يُبْطِلُ", tr: "Yübtılу", root: "bTl" },
  { rank: 512, arabic: "بَيَّتَ", tr: "Bеyyеtе", root: "byt" },
  { rank: 513, arabic: "تَمَّ", tr: "Tеmmе", root: "tmm" },
  { rank: 514, arabic: "ثَقُلَ", tr: "Sеkulе", root: "vql" },
  { rank: 515, arabic: "جَاوَزَ", tr: "Câvezе", root: "jwz" },
  { rank: 516, arabic: "اِسْتَحَبَّ", tr: "İstehabbе", root: "stHbb" },
  { rank: 517, arabic: "أَحْبَطَ", tr: "Ehbаtı", root: "HbT" },
  { rank: 518, arabic: "يُحَرِّفُ", tr: "Yüherrifу", root: "Hrrf" },
  { rank: 519, arabic: "يُحَافِظُ", tr: "Yühâfızу", root: "HfZ" },
  { rank: 520, arabic: "يُحِقَّ", tr: "Yühıkkа", root: "Hqq" },
  { rank: 521, arabic: "اِسْتَخْرَجَ", tr: "İstehrece", root: "stxrj" },
  { rank: 522, arabic: "خَرَقَ", tr: "Harаkе", root: "xrq" },
  { rank: 523, arabic: "يُخَوِّفُ", tr: "Yühevver", root: "xwwf" },
  { rank: 524, arabic: "خَابَ", tr: "Hâbе", root: "xAb" },
  { rank: 525, arabic: "اِخْتَارَ", tr: "Ihtârе", root: "xtAr" },
]

// dedupe by root (keep first occurrence), then backfill
const seen = new Map()
const clean = []
for (const w of list) {
  const key = w.root.replace(/[0-9]+$/, '')
  if (seen.has(key)) continue
  seen.set(key, w)
  clean.push(w)
}
console.log('after dedupe:', clean.length)

let bi = 0
while (clean.length < 390 && bi < BACKUP.length) {
  const b = BACKUP[bi++]
  const key = b.root.replace(/[0-9]+$/, '')
  if (seen.has(key)) continue
  seen.set(key, b)
  clean.push(b)
}
console.log('after backfill:', clean.length, '(backup used:', bi, ')')

if (clean.length < 390) {
  console.error('STILL SHORT — need more backups')
  process.exit(1)
}

// re-split 13 x 30
fs.writeFileSync('tools/verbs-final2.json', JSON.stringify(clean.slice(0, 390), null, 1))
for (let i = 0; i < 13; i++) {
  const chunk = clean.slice(i * 30, (i + 1) * 30)
  fs.writeFileSync('tools/verbs-level-' + (i + 3) + '.json', JSON.stringify(chunk, null, 1))
}
console.log('re-split into 13 level files')
