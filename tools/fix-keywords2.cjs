// Make stories contain the full keyword verbatim (validate.mjs requires it).
const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const byId = id => d.levels.flatMap(l => l.words).find(w => w.id === id)

const FIX = {
  192: { story: "Kaleci '**Emseme** yap, topu bırak!' der gibi; topu elinde **tutup alıkoydu**; kimse gidemedi." },
  317: { keyword: 'Reybet' },
  332: { story: "Öğretmen ödev için **mühlet** verdi: 'Seni **bekletirim**' dedi, çok nazikti." },
  342: { story: "Sınavdan önce hocam beni **güçlendirdi**: 'Çalışmak senin **dayanak**'ın' dedi; güvenim katlandı." },
  359: { story: "Minarelerden '**Teala**' sesi yankılandı; dualar **çok yüce** Rabbimize yükseldi." },
  427: { story: "Borç **eda**sını son kuruşuna kadar **ödedi**; verdiği sözü de **yerine getirdi**." },
  444: { story: "Namazda **rekü** etmeye **eğildi**: sırt düz, kalp huzurda." },
  448: { story: "Tarihte **selefi**lerimiz **geçti**: onların izinde yol devam ediyor." },
  450: { story: "Gemiler **seyir**e **sürüldü**: rüzgâr yelkeni doldurdu, liman geride kaldı." },
  466: { story: "Merak ettiği konuyu hocaya sordu: **fetva** istedi, net cevap aldı." },
  483: { story: "Sahte fatura **batal** olup **geçersiz kılındı**: işlem **iptal edildi**." },
  481: { story: "Hasta **vehne** dolayı **zayıfladı**: gücü azaldı ama umudu dirildi." },
  482: { story: "İş teklifi gelmeyince **tees** için **ümitsizlik** etti: ama eline ikinci bir teklif geçti." },
}
let n = 0
for (const [id, f] of Object.entries(FIX)) {
  const x = byId(Number(id))
  if (!x) continue
  if (f.story) x.story = f.story
  if (f.keyword) x.keyword = f.keyword
  n++
}
fs.writeFileSync(dataPath, JSON.stringify(d, null, 2), 'utf8')
console.log('fixed:', n)
