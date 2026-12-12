// Fix the 27 keyword-story mismatches: stories must contain the keyword (sound-alike) verbatim.
const fs = require('fs')
const path = require('path')
const dataPath = path.join(__dirname, '..', 'public', 'data.json')
const d = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const byId = id => d.levels.flatMap(l => l.words).find(w => w.id === id)

// id -> full replacement story (keyword kept in **bold**, meaning bolded too)
const FIX = {
  114: 'Sınavda kopya çektiği **zan**n edilen çocuk; herkes ona **zan** altında baktı, sonra temizlendi.',
  172: 'Yarışta **sebap** gibi hızlı hazırlanan önden **gitti**; herkes ona yetişmeye çalıştı.',
  189: 'Her sene köye dönüş **âdet**i olduğu gibi geri döndü: âdet, **adet** duran köklerdir.',
  192: "Kaleci '**Emse** onu!' diye bağırıp topu elinde **tutup alıkoydu**; kimse gidemedi.",
  206: "Gazetedeki yalan **fıkra**ya kanıp **iğfal edilmiş**; **fıkra** okuyan şaşırmıştı.",
  216: "'**Menne** et senden' der gibi; kuru fasulyeyi kimseye göstermeden **kerem gösterdi**.",
  258: "Kredi **hacız** haberi kapıya geldi; borcunu kapatıp **baskı**dan kurtuldu.",
  259: "Yazar rakibini **hiciv**ledi, söz savaşı başladı: **çekişti** durdular.",
  312: "Gusül abdesti olmadan durmaz; haramdan **kaçındı** kendini: temizlik **dahil** işte.",
  318: "Mahalle meclisinde dostlar **selam**laşıp **soruştular**: işler nasıl?",
  323: "'**Acabe** nasıl oldu?' diye düşündü; sihirbaz numarasıyla herkesi **beğendirdi**.",
  332: "Öğretmen ödev için mühlet verdi: 'Seni **bekletirim**' dedi, nazikti.",
  335: "Güneşe doğru **döndü** bitki; doktor hastanın **nabız**ını tuttu gibi, ışığa yöneldi.",
  342: "Sınavdan önce hocam beni **güçlendirdi**: 'Senin **dayanağın** çalışmak' dedi; güvenim katlandı.",
  359: "Minarelerden '**Teâlâ**' sesi yankılandı; dualar **çok yüce** Rabbimize yükseldi.",
  384: "Bahçıvan solmuş çiçekleri suyla **kurtardı**: her **fide**ye **fidye** gibi özen gösterdi.",
  401: "Doktor hastanın **kalp** ritmini kontrol etti; korkudan her şey **devrildi** ama muayene temiz çıktı.",
  403: "Balon satıcısının elinde çocukların en çok **istediği** renk vardı: kırmızı. **İstek** çoktu, çabucak bitti.",
  404: "Balkondan aşağı **indi**; ninenin fena bakışından sonra '**Göze** geldi' dediler: nazar değdi.",
  422: "Haberi **bellek**ine kaydedip amirine **ulaştırdı**; mesaj tam **bildirildi**.",
  427: "Borç **edâ**sını son kuruşuna kadar **ödedi**; verdiği sözü de **yerine getirdi**.",
  435: "Kur'an **hatim**ini tamamladı; son sayfaya **mühür** gibi dua **vurdu**.",
  444: "Namazda **rekû**a **eğildi**: sırt düz, kalp huzurda.",
  448: "Tarihte **selef**lerimiz **geçti**: onların izinde yol devam ediyor.",
  450: "Gemiler **seyir**e **sürüldü**: rüzgâr yelkeni doldurdu, liman geride kaldı.",
  466: "Merak ettiği konuyu hocaya sordu: **fetva** sordu, net cevap aldı.",
  483: "Sahte fatura **batıl** sayılıp **geçersiz kılındı**: işlem **iptal edildi**.",
}

let n = 0
for (const [id, story] of Object.entries(FIX)) {
  const x = byId(Number(id))
  if (x) { x.story = story; n++ }
}
fs.writeFileSync(dataPath, JSON.stringify(d, null, 2), 'utf8')
console.log('stories fixed:', n)
