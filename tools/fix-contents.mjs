// Fix L12-L15 content alignment. Uses JSON-safe single quotes in stories.
import { writeFileSync, readFileSync } from 'fs'

// L12 verbs: Hadare Hafıza Delle Dâme Sîka Şâkka Eşhede Dahıke Dâka Ittalea Adda İ'tezele Amiye İftedâ Efâza Kullife İltekâ Yucîru Yehfâ Edrake Zâğa Esrafe Esrâ Selleme Şedede Yesfahu Âkabe Ğazıbe Fücciret Ferret
// Current L12 content aligns phonetically except idx9 (Ittalea->Talebe), idx11 (İ'tezele->Asıl), idx17 (Yucîru->Civar), idx21 (Esrafe->Serfi), idx22 (Esrâ->Sefer), idx25 (Yesfahu->Sefahat), idx28 (Fücciret->Fıçır), idx29 (Ferret->Fırr)
const L12patches = {
  9:  { meaning: 'Haberdar oldu / çıktı', keyword: 'Talebe', story: 'Okul müdürü **talebe**nin başarıdan **haberdar oldu**; müjdeyle sınıfa **çıktı**.' },
  11: { meaning: 'Uzaklaştı / inzivaya çekildi', keyword: 'İnziva', story: 'Kalabalıktan **inzivaya** çekildi; şehirden **uzaklaştı**, dağdaki kabinde rüyasını çizdi.' },
  17: { meaning: 'Sığındı / barındırdı', keyword: 'Sığınak', story: '**Civar** mahalledeki ev komşusuna **sığınak** oldu; kapısı hep açık kaldı.' },
  21: { meaning: 'Aşırıya gitti / israf etti', keyword: 'Sarf', story: 'Alışverişte kontrolsüz **sarf** etti: sepeti doldurup **israf etti**, hesabı görünce durdu.' },
  22: { meaning: 'Gece yürüyüşü yaptı', keyword: 'Seyir', story: 'Gemiler gece **seyir**e çıktı: ordu **gece yürüyüşü**yle kaleye vardı.' },
  25: { meaning: 'Yüz çevirdi / aldırmadı', keyword: 'Sefahat', story: '**Sefahat** eline teklif getirdi; o yüzünü çevirip **aldırmadı**.' },
  28: { meaning: 'Patlatıldı / yarıldı', keyword: 'Fıçır', story: 'Kayalar arasından su **fıçır** fıçır **fışkırdı**: kanyon yarıldı, şelale aktı.' },
  29: { meaning: 'Kaçtı / kaçınarak çekildi', keyword: 'Fırr', story: 'Hırçın arıya **fırr** deyip uzaklaştı: hem **kaçtı** hem gülüyordu.' },
}

// L13: full rewrite (13/30 mismatch)
const L13 = [
  { meaning: 'Devirdi / alt üst etti', keyword: 'Kalp', story: 'Doktor, hastanın kalbinin bir devriyede atıp atmadığını kontrol etti; korkudan her şey **devrildi** ama muayene temiz çıktı.' },
  { meaning: 'Dolduruldu', keyword: 'Mal', story: 'Tır, depodaki **mal** ile **dolduruldu**; son kutu da yüklenince perde çekildi.' },
  { meaning: 'Diledi / istedi', keyword: 'İstek', story: 'Balon satıcısının elinde çocukların en çok **istediği** renk vardı: kırmızı. Herkes bir tane istedi, çabucak bitti.' },
  { meaning: 'İndi / baktı', keyword: 'Nazar', story: 'Balkondan aşağı **indi**; karşı evdeki ona fena gözlerle **baktı**, o ise selam verdi.' },
  { meaning: 'Bozdu / feshetti', keyword: 'Mukayese', story: 'İki teklifi yan yana koyup **mukayese** etti: ucuz olanın kalitesi kötüydü, sözü **bozdu** ve pahalıyı aldı.' },
  { meaning: 'Sözünden döndü / caydı', keyword: 'Dalama', story: 'Şehir efe köylüyü yanlış yola sevketmeye yeltendi ama adam **dalama**dan kendini toparladı: vaadinden de **döndü**.' },
  { meaning: 'Sığdı / doldu', keyword: 'Kasa', story: 'Gün sonunda **kasa** para ile doldu; sayım bitince hepsi **içine sığdı** ve kasa kilitlendi.' },
  { meaning: 'Tercih etti / üstün kıldı', keyword: 'Tercih', story: 'Şehirden yüksek maaşlı teklif geldi ama köy okulunu **tercih etti**: **asıl** hizmetin orada olduğunu söyledi.' },
  { meaning: 'Kaynaştırdı / birleştirdi', keyword: 'Alâka', story: 'Küslük yıllar sürmüştü; ortak dost bir **alâka** kurup iki kardeşi yeniden **kaynaştırdı**.' },
  { meaning: 'Şefkatle yaklaştı / dost oldu', keyword: 'Ülfet', story: 'Sokaktan aldığı yavru kediye her gün mama vererek **ülfet** kurdu: önce tısladı, sonra kucağına **dost oldu**.' },
  { meaning: 'Yaydı / duyurdu', keyword: 'Bülten', story: 'Okulun sonuç **bülteni** panoya asılınca başarı listesi mahalleye **yayıldı**.' },
  { meaning: 'Eksiltti / hakkını yedi', keyword: 'Bahşiş', story: 'Kasiyer para üstünü kısmeyi denedi; müşteri **bahşişin** **eksiltildiğini** fark edip hakkını istedi.' },
  { meaning: 'Uzak durdu / kendini akladı', keyword: 'Teberri', story: 'Yolsuzluk teklifini reddedip **teberri** etti: o işten **uzak durduğunu** herkese kanıtladı.' },
  { meaning: 'Ortaya çıktı / meydana geldi', keyword: 'Bariz', story: 'Rapordaki hata o kadar **bariz**di ki denetim günü her şey **ortaya çıktı**.' },
  { meaning: 'Saldırdı / gücünü gösterdi', keyword: 'Batarya', story: 'Tarihi kaleden topçu **batarya**sı birden **saldırdı**; gösteride gökyüzü dumanlandı.' },
  { meaning: 'Ağladı', keyword: 'Bebe', story: 'Veda peronunda kardeşim **bebe** gibi **ağladı**; tren kalkarken mendiliyle sildi gözünü.' },
  { meaning: 'Yardım diledi / destek buldu', keyword: 'İntisar', story: 'Zor gününde eski hocasından **intisar** diledi: **yardımı** gecikmedi, borcunu kapattı.' },
  { meaning: 'Eksilir / azalır', keyword: 'Noksan', story: 'Kumbara her hafta biraz **noksan**laşıyor: para **eksilir** ama hedef yaklaşıyor.' },
  { meaning: 'Yük taşır / kefaret olur', keyword: 'Vezir', story: 'Hamal, padişahın **vezir**i gibi günlük yükünü **taşıdı**; her günahın bir kefareti varmış, omzunda öğrenmiş.' },
  { meaning: 'Geciktirir / tehir eder', keyword: 'Tehir', story: 'Maaşını ödemeyi bir hafta **tehir** etti: borcunu **geciktirdi** ama faizinden kurtuldu.' },
  { meaning: 'Yakışır / münasip olur', keyword: 'Yakışır', story: 'O elbise ona o kadar **yakışır** ki düğünde herkes ' + "'" + 'Bu takım sana **münasip** olmuş' + "'" + ' dedi.' },
  { meaning: 'Ulaştırdı / bildirdi', keyword: 'Bellek', story: 'Haberi belleğine kaydedip kimseye sızmadan amirine **ulaştırdı**; mesaj tam **bildirildi**.' },
  { meaning: 'Döndü / varıp kaldı', keyword: 'Bâki', story: 'Uzun seferden **döndü**; kapıda ' + "'" + 'Bâki kalan bu kubbede bir hoş seda' + "'" + ' diye mırıldandı.' },
  { meaning: 'Sattı / biat etti', keyword: 'Bayi', story: 'Pazardaki **bayi**, dağıtım sözleşmesinde **biat** etti: her ay düzenli teslim sözü verdi.' },
  { meaning: 'Yakalandı / ele geçirildi', keyword: 'Sıkı', story: 'Kaçak hırsız, **sıkı** güvenlik çemberinde **yakalandı**; kimse ona mühlet vermedi.' },
  { meaning: 'Kötülüğe azmetti / yeltendi', keyword: 'Zorba', story: 'Mahallenin **zorba**sı yine kötülüğe **azmetti**; ama bu kez bütün komşular ayağa kalktı.' },
  { meaning: 'Ödedi / yerine getirdi', keyword: 'Eda', story: 'Borç edâsını son kuruşuna kadar **ödedi**; verdiği sözü de **yerine getirdi**, vicdanı rahattı.' },
  { meaning: 'Yaydı / duyurdu', keyword: 'Basın', story: 'Şehrin iyi haberi **basın** bülteniyle **duyuruldu**; köyün şampiyonluğu ilden ile yayıldı.' },
  { meaning: 'Saldırdı / zulmetti', keyword: 'Zorbalar', story: 'Eski filmin sahnelerinde düşman topçuları kaleye **saldırdı**; **zorbalara** karşı kale halkı dayandı.' },
  { meaning: 'Kaldırdı / topraktan çıkardı', keyword: 'Eser', story: 'Arkeolog topraktan eski bir **eser** **kaldırdı**; bulgu, bütün ekibi yeni kazıya **kışkırttı**.' },
]

// L14: only idx3 misaligned (Ehsıne -> İhsan, meaning garbled)
const L14patches = {
  3: { meaning: 'İffetli kıldı / korudu', keyword: 'İffet', story: 'Ablası kız kardeşine **iffet** konusunda nasihat etti: temiz yaşadı, kendini **korudu**.' },
}

// L15: idx6 (Ferratı->Ferrah 'savurdu' wrong; Ferret=kaçtı), idx13 (İktesebe->Kesip), idx27 (İstehabbe->İstihalep)
const L15patches = {
  6:  { meaning: 'Boşa harcadı / savurdu', keyword: 'Ferah', story: 'Maaşını ilk gün **ferah** ferah harcadı: **savurdu**, hafta sonuna kalmadan cebi boşaldı.' },
  13: { meaning: 'Kazandı / servet edindi', keyword: 'İktisap', story: 'Geç olsa da düzenli biriktirdi: **iktisap** onu zengin etti; emek **kazandı**, dükkân açıldı.' },
  27: { meaning: 'Sevdi / benimsedi', keyword: 'İstihsal', story: 'Yeni yemeği **istihsal** aşamasında bile sevdi: ilk tadından sonra **benimsedi**, her hafta pazardan aldı.' },
}

// apply L12
{
  const c = JSON.parse(readFileSync('tools/level-12-content.json', 'utf8'))
  for (const [i, p] of Object.entries(L12patches)) Object.assign(c[Number(i)], p)
  writeFileSync('tools/level-12-content.json', JSON.stringify(c, null, 1))
  console.log('L12 patched:', Object.keys(L12patches).length)
}
// write L13 full
writeFileSync('tools/level-13-content.json', JSON.stringify(L13, null, 1))
console.log('L13 written:', L13.length)
// apply L14
{
  const c = JSON.parse(readFileSync('tools/level-14-content.json', 'utf8'))
  for (const [i, p] of Object.entries(L14patches)) Object.assign(c[Number(i)], p)
  writeFileSync('tools/level-14-content.json', JSON.stringify(c, null, 1))
  console.log('L14 patched:', Object.keys(L14patches).length)
}
// apply L15
{
  const c = JSON.parse(readFileSync('tools/level-15-content.json', 'utf8'))
  for (const [i, p] of Object.entries(L15patches)) Object.assign(c[Number(i)], p)
  writeFileSync('tools/level-15-content.json', JSON.stringify(c, null, 1))
  console.log('L15 patched:', Object.keys(L15patches).length)
}
