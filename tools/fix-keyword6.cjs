const fs = require('fs')
const d = JSON.parse(fs.readFileSync('public/data.json', 'utf8'))
const P = {
  114: { keyword: 'Zan', story: 'Sınavda bakan çocuk suçlu **zannetti** sanıldı; herkes ona **zan** altında baktı, sonra temizlendi.' },
  206: { keyword: 'Fıkra', story: '**Fıkra** okurken kanmış; gazetedeki yalan habere kanıp **iğfal edilmiş**.' },
  312: { keyword: 'Haram', story: 'Gusul abdesti olmadan namaza durmaz; haramdan **kaçındı** kendini: temizlik **dahil** işte.' },
  318: { keyword: 'Selam', story: 'Mahalle meclisinde dostlar birbirine **selam** verdi, soruşup **soruştular**: işler nasıl?' },
  335: { keyword: 'Nabız', story: 'Güneşe doğru **döndü** bitki; doktor hastanın **nabız**ını tuttu gibi, ışığa yöneldi.' },
  404: { keyword: 'Göze', story: 'Balkondan aşağı **indi**; ninenin fena bakışından sonra "**Göze** geldi" dediler: nazar değdi.' },
}
for (const lvl of d.levels) for (const w of lvl.words) {
  if (P[w.id]) { w.keyword = P[w.id].keyword; w.story = P[w.id].story }
}
fs.writeFileSync('public/data.json', JSON.stringify(d, null, 2))
console.log('6 entries fixed')
