/* ===== YAŞA GÖRE ÇEŞİTLİ OLAYLAR: her biri bir hayatta yalnızca bir kez gelir ===== */
const MOMENTS = [
  { id: "m_komsu_ziyaret", min: 3, max: 7,
    build(L, r) { const p = person(L, r, "friend"); return { text: `Komşunuz ${p.name} sizi çaya çağırdı. Büyükler konuşurken köşede resimli bir kitap buldun.`, doors: [
      D("Kitabı yüksek sesle okudun", { intelligence: 3, social: 3 }, "Komşu çocukları etrafına toplandı, herkes sırayla okudu."),
      D("Büyüklerin sohbetini dinledin", { empathy: 3 }, "Konuşmalardan bir sürü hikâye öğrendin."),
      D("Bahçeye çıkıp kedi aradın", { courage: 2, happiness: 2 }, "Bahçede bir kedi buldun ve uzun süre izledin.")
    ] }; } },

  { id: "m_dogum_gunu", min: 4, max: 9,
    build() { return { text: "Doğum günün yaklaşıyor. Ailen seni nasıl kutlamak istediğini soruyor.", doors: [
      D("Kalabalık bir parti istedin", { social: 5, money: -300 }, "Arkadaşların geldi, evde gürültü ve neşe vardı."),
      D("Sadece ailenle kutlamak istedin", { empathy: 4 }, "Küçük bir pasta ve sıcak bir akşam yaşadın."),
      D("Sessiz bir gün istedin", { happiness: 2 }, "Gününü sakin geçirdin, bu da sana iyi geldi.")
    ] }; } },

  { id: "m_yagmur", min: 4, max: 9,
    build() { return { text: "Yağmurlu bir öğleden sonra. Sokakta su birikintileri var ve arkadaşların içine atlıyor.", doors: [
      D("Sen de atladın", { courage: 4, stress: -2 }, "Çamurlu ayakkabılarla eve döndün ama çok eğlendin."),
      D("Kenardan izledin", { discipline: 1 }, "Herkes ıslanırken sen kuru kalmayı seçtin."),
      D("Eve döndün ve sıcak bir çay içtin", { health: 2 }, "Sıcak bir öğleden sonra seni dinlendirdi.")
    ] }; } },

  { id: "m_kayip_oyuncak", min: 3, max: 8,
    build() { return { text: "En sevdiğin oyuncak kayboldu. Evin her yerine baktın.", doors: [
      D("Aramaya devam ettin", { discipline: 3 }, "Sonunda oyuncağı bir kutunun arkasında buldun."),
      D("Bırakıp başka bir şeyle oynadın", { confidence: 2 }, "Yeni bir oyuncakla oynamak da iyi geldi."),
      D("Ağlayıp teselli bekledin", { empathy: 2, stress: 3 }, "Annen sarıldı ve birlikte aramaya başladınız.")
    ] }; } },

  { id: "m_gece_ates", min: 3, max: 8,
    build() { return { text: "Gece yarısı ateşin yükseldi ve uyanıp ağladın.", doors: [
      D("Annen hemen yanına geldi", { health: 2, happiness: 3 }, "Sabaha kadar yanında kaldı, ateşin düştü."),
      D("Babanı uyandırdın", { courage: 2 }, "Baban seni hastaneye götürdü, endişelenmiştin."),
      D("Sabaha kadar bekledin", { stress: 4, health: -2 }, "Uzun bir gece geçirdin.")
    ] }; } },

  { id: "m_kopek_kacti", min: 5, max: 10,
    build() { return { text: "Komşunun köpeği bahçe kapısından kaçtı.", doors: [
      D("Peşinden koştun", { courage: 4 }, "Köpeği bir sokak sonunda bulup geri getirdin."),
      D("Mahalleyi birlikte aradınız", { social: 3 }, "Komşularla birlikte aradınız, herkes yardım etti."),
      D("Evde bekledin", { stress: 3 }, "Köpek geri döndü, ama bu bekleyiş seni yordu.")
    ] }; } },

  { id: "m_ilk_kitap", min: 6, max: 9,
    build() { return { text: "Tek başına okuyabildiğin ilk kitabı bitirdin.", doors: [
      D("Hemen bir başkasını seçtin", { intelligence: 4 }, "Okumak artık senin dünyanın bir parçasıydı."),
      D("Öğretmenine gösterdin", { confidence: 4 }, "Öğretmenin seni çok övdü."),
      D("Arkadaşına anlattın", { social: 3 }, "Kitabın hikâyesini sınıfta herkese anlattın.")
    ] }; } },

  { id: "m_yildizlar", min: 5, max: 10,
    build(L) { return { text: `${L.country}'da bir yaz gecesi babanla bahçeye çıkıp yıldızlara baktınız. Bir yıldız kaydı.`, doors: [
      D("Bir dilek tuttun", { happiness: 4 }, "Dileğin içinde küçük bir umut kaldı."),
      D("Babana sorular sordun", { intelligence: 4 }, "Uzay hakkında saatlerce konuştunuz."),
      D("Sessizce izledin", { empathy: 2 }, "Sessizlik bile sana huzur verdi.")
    ] }; } },

  { id: "m_bayram_harclik", min: 6, max: 10,
    build() { return { text: "Bayram harçlığını aldın ama ne yapacağına karar vermen gerekiyor.", doors: [
      D("Bir kitap aldın", { intelligence: 3 }, "Kitabı sayfa sayfa okudun."),
      D("Arkadaşlarınla paylaştın", { social: 3, money: -100 }, "Birlikte bir şeyler yediniz."),
      D("Biriktirdin", { discipline: 4, money: 200 }, "Kumbaranda küçük bir servet birikti.")
    ] }; } },

  { id: "m_kavga_okul", min: 7, max: 11,
    build() { return { text: "Sınıfta bir arkadaşınla tartıştın ve herkes izliyor.", doors: [
      D("Özür diledin", { empathy: 3, social: 2 }, "Arkadaşın özrünü kabul etti, aranız düzeldi."),
      D("Kendini savundun", { courage: 4, stress: 3 }, "Haklı olduğunu gösterdin ama gerginlik uzun sürdü."),
      D("Öğretmene söyledin", { discipline: 2 }, "Öğretmen ikinizle de konuştu.")
    ] }; } },

  { id: "m_tiyatro_rolu", min: 7, max: 11,
    build() { return { text: "Okul oyununda sana bir rol teklif edildi.", doors: [
      D("Rolü kabul ettin", { courage: 5, confidence: 3 }, "Sahneye çıktığında alkışlar seni cesaretlendirdi."),
      D("Dekor ekibinde çalışmak istedin", { discipline: 2, social: 2 }, "Sahne arkasında her şeyi sen düzenledin."),
      D("Reddettin", { stress: 1 }, "Sahneye çıkmamayı tercih ettin.")
    ] }; } },

  { id: "m_ilk_bisiklet", min: 5, max: 9,
    build() { return { text: "Bisikletini ilk kez tek başına sürmeye karar verdin.", doors: [
      D("Hemen denedin ve düştün", { courage: 3, health: -2 }, "Dizinde bir yara oldu ama bir daha denemek istedin."),
      D("Babanın yardımını istedin", { empathy: 2, confidence: 2 }, "Baban arkandan tuttu, sonra sen tek başına sürdün."),
      D("Sabırla bekledin", { discipline: 3 }, "Bir hafta sonra kendin öğrendin.")
    ] }; } },

  { id: "m_yanlis_cevap", min: 8, max: 12,
    build() { return { text: "Öğretmenin sorduğu bir soruya yanlış cevap verdin. Sınıf güldü.", doors: [
      D("Dürüstçe kabul ettin", { confidence: 2, empathy: 2 }, "Yanlışını söylemek seni rahatlattı."),
      D("Geçiştirdin", { social: 1, stress: 2 }, "Konu kapandı ama içinde bir rahatsızlık kaldı."),
      D("Sonra kendin araştırdın", { intelligence: 4 }, "Konuyu tam öğrendin ve bir daha unutmadın.")
    ] }; } },

  { id: "m_hasta_arkadas", min: 7, max: 12,
    build(L, r) { const p = person(L, r, "friend"); return { text: `Sınıf arkadaşın ${p.name} uzun süre okula gelemedi.`, doors: [
      D("Ziyaretine gittin", { empathy: 5, npc: { ...p, age: L.age, bond: 65, trust: 60, tag: "arkadas" } }, `${p.name} ile yeni bir dostluk başladı.`),
      D("Ona mektup yazdın", { social: 2, empathy: 3 }, "Mektubun onu çok sevindirdi."),
      D("Unuttun", { happiness: -1 }, "Bir süre sonra onun ne olduğunu sorduğunda utandın.")
    ] }; } },

  { id: "m_sokak_kedisi", min: 6, max: 12,
    build() { return { text: "Sokakta aç bir kedi buldun.", doors: [
      D("Eve götürmek istedin", { empathy: 4, stress: 2 }, "Ailenle konuştun, kedi bir süre evde kaldı."),
      D("Mama bıraktın", { empathy: 3 }, "Her gün aynı yerde onu beklemeye başladın."),
      D("Görmezden geldin", { discipline: 1 }, "Yoluna devam ettin.")
    ] }; } },

  { id: "m_sinif_gezisi", min: 8, max: 12,
    build() { return { text: "Sınıf gezisi için para toplanıyor.", doors: [
      D("Ailene söyledin ve katıldın", { social: 4, money: -200 }, "Gezide yeni arkadaşlar edindin."),
      D("Gezi için küçük işler yaptın", { discipline: 4, money: 150 }, "Kendi paranı kazanarak katıldın."),
      D("Katılmadın", { stress: 2 }, "Diğer arkadaşlarının anlattıklarını dinledin.")
    ] }; } },

  { id: "m_babanin_isi", min: 8, max: 13,
    build(L) { return { text: "Babanın işinde değişiklik oldu ve şehir değişebilir.", doors: [
      D("Yeni şehre gitmeye razı oldun", { courage: 3, stress: 4 }, "Yeni mahallene alışmak zaman aldı.", { }),
      D("Eski yerde kalmayı istedin", { stress: 2, empathy: 1 }, "Aile tartıştı, ama sonunda eski mahallende kaldınız."),
      D("Kararı sen verdin", { discipline: 2 }, "Ailenle konuşup ortak bir karara vardınız.")
    ].map((d, i) => i === 0 ? { ...d, fx: { ...d.fx, city: `Yeni bir mahalle, ${L.country}` } } : d) }; } },

  { id: "m_yanlis_soylenti", min: 9, max: 13,
    build() { return { text: "Bir arkadaşın hakkında yanlış bir söylenti yayıldı.", doors: [
      D("Gerçeği anlatmaya çalıştın", { courage: 3, social: 1 }, "Söylentiyi düzeltmek için uğraştın."),
      D("Sessizce kenara çekildin", { stress: 2 }, "Olaydan uzak durmak en kolayı gibiydi."),
      D("Söylentiyi yayan kişiyle konuştun", { empathy: 3 }, "Aranızda bir anlaşma sağlandı.")
    ] }; } },

  { id: "m_kulup_karar", min: 9, max: 13,
    build() { return { text: "Okulda bilim kulübü, spor takımı ve resim atölyesi açılıyor. Birini seçmelisin.", doors: [
      D("Bilim kulübüne yazıldın", { intelligence: 5 }, "Deneyler ve sorular hayatının merkezi oldu."),
      D("Spor takımına girdin", { health: 5, courage: 2 }, "Antrenmanlar seni güçlendirdi."),
      D("Resim atölyesine katıldın", { flag: "art", empathy: 2 }, "Boyalar ve fırçalar seni rahatlattı.")
    ] }; } },

  { id: "m_ilk_harclik_is", min: 13, max: 16,
    build() { return { text: "Mahallendeki bir bakkal yarı zamanlı yardımcılık teklif etti.", doors: [
      D("Kabul ettin", { money: 400, discipline: 3, stress: 2 }, "Hayatında ilk kez kendi paranı kazandın."),
      D("Ders bahanesiyle reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."),
      D("Arkadaşınla birlikte çalışmayı teklif ettin", { social: 3, money: 200 }, "İkiniz de bir iş buldunuz.")
    ] }; } },

  { id: "m_sosyal_medya", min: 13, max: 17,
    build() { return { text: "Arkadaşların bir grup sohbeti açtı ve seni dışarıda bırakan bir mesaj attılar.", doors: [
      D("Sohbette konuşmayı sürdürdün", { social: 3, stress: 3 }, "Kavga büyüdü ama konuyu netleştirdin."),
      D("Sessizce çıktın", { stress: 2, confidence: -2 }, "Ertesi gün okulda kimse bu konuyu açmadı."),
      D("Yüz yüze konuşmak istedin", { courage: 4, empathy: 2 }, "Yüz yüze konuşmak aranızı düzeltti.")
    ] }; } },

  { id: "m_sinav_kaygisi", min: 14, max: 17,
    build() { return { text: "Sınav haftası geldi ve gece uyuyamıyorsun.", doors: [
      D("Plan yapıp çalıştın", { discipline: 5, stress: 2 }, "Düzenli çalışma sana güven verdi."),
      D("Biraz dinlendin", { health: 3, stress: -2 }, "Kısa bir mola iyi geldi."),
      D("Son güne kadar erteledin", { stress: 6, intelligence: 1 }, "Son gece yetişmeye çalıştın.")
    ] }; } },

  { id: "m_gece_bulusma", min: 15, max: 17,
    build() { return { text: "Arkadaşların gece sokakta bir buluşma öneriyor.", doors: [
      D("Katıldın", { social: 5, discipline: -5 }, "Gece geç saatlere kadar sohbet ettiniz."),
      D("Evde kaldın", { discipline: 3 }, "Erken yattın ve sabah dinç kalktın."),
      D("Bir arkadaşını eve gönderdin", { empathy: 3 }, "Arkadaşın güvende olduğu için rahatladın.")
    ] }; } },

  { id: "m_spor_yarisi", min: 13, max: 17,
    build() { return { text: "Okulda bir koşu yarışması var.", doors: [
      D("Katıldın", { health: 4, courage: 4 }, "Yarışta iyi bir dereceye girdin."),
      D("Önce antrenman yaptın, sonra katıldın", { discipline: 3, health: 2 }, "Antrenmanın sana güven verdi."),
      D("İzlemeyi seçtin", { social: 1 }, "Arkadaşlarını alkışladın.")
    ] }; } },

  { id: "m_ilk_mektup", min: 14, max: 18,
    build() { return { text: "Sınıftan biri sana bir mektup yazdı.", doors: [
      D("Cevap yazdın", { courage: 4, happiness: 4 }, "Yazışmanız uzun bir süre devam etti."),
      D("Hiçbir şey yapmadın", { stress: 2 }, "Mektubu bir kutuda sakladın."),
      D("Arkadaşlarına anlattın", { social: 2 }, "Haberi duyan herkes sana takıldı.")
    ] }; } },

  { id: "m_yasli_komsu", min: 13, max: 17,
    build() { return { text: "Komşun yaşlı bir adam, alışverişine yardım istiyor.", doors: [
      D("Yardım ettin", { empathy: 5, money: 100 }, "Adam sana teşekkür etti ve bir çay ikram etti."),
      D("Ücret istedin", { money: 200, empathy: -2 }, "Karşılığında biraz para aldın."),
      D("Görmezden geldin", { stress: 1 }, "Bir süre sonra bunu düşünüp üzüldün.")
    ] }; } },

  { id: "m_ilk_is_genc", min: 18, max: 22,
    build(L, r) { const job = pickJob(L, r); return { text: `Bir işletme seni "${job.title}" olarak yarı zamanlı işe almak istiyor.`, doors: [
      D("Kabul ettin", { job, money: 200 }, `${job.title} olarak çalışmaya başladın.`),
      D("Derslerin için reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."),
      D("Başka bir iş aramayı seçtin", { discipline: 2, stress: 2 }, "Arama süreci seni yordu ama farklı kapılar açtı.")
    ] }; } },

  { id: "m_ev_arkadasi", min: 18, max: 22,
    build() { return { text: "Üniversitedeki arkadaşların ortak bir ev kurmayı öneriyor.", doors: [
      D("Ortak eve çıktın", { social: 4, money: -300 }, "Evde kahkahalar ve kavgalar eksik olmadı."),
      D("Ailenle kalmayı sürdürdün", { stress: -2 }, "Ailenin yanında daha sakin yaşadın."),
      D("Yalnız bir daire kiraladın", { money: -500, confidence: 3 }, "Kendi evin sana özgüven verdi.")
    ] }; } },

  { id: "m_araba_kaza", min: 20, max: 35,
    build() { return { text: "Yağmurlu bir gece hafif bir trafik kazası geçirdin.", doors: [
      D("Tutanak tuttun", { discipline: 3, stress: 3 }, "Süreç uzun sürdü ama her şey yasal oldu."),
      D("Karşı tarafla anlaştın", { empathy: 2, money: -200 }, "Kısa bir görüşmeyle sorunu hallettiniz."),
      D("Kavga çıktı", { stress: 6, courage: 2 }, "Tartışma uzadı ve iki taraf da yoruldu.")
    ] }; } },

  { id: "m_seyahat", min: 20, max: 30,
    build() { return { text: "Bir arkadaşın yurt dışı seyahatine seni davet etti.", doors: [
      D("Gittin", { happiness: 6, money: -800, flag: "traveler" }, "Yeni yerler ve yeni insanlarla tanıştın."),
      D("Bütçen yetmedi, reddettin", { stress: 2 }, "Arkadaşın gittiğinde bir süre kıskandın."),
      D("Kendi yolculuğunu planladın", { discipline: 3, happiness: 3 }, "Küçük bir bütçeyle kendi rotanı çizdin.")
    ] }; } },

  { id: "m_saglik_muayene", min: 22, max: 30,
    build() { return { text: "Yıllık kontrolde doktor bir şey üzerine seni uyardı.", doors: [
      D("Hemen tedaviye başladın", { health: 4, money: -300 }, "Erken müdahale sana iyi geldi."),
      D("Takip kararı aldın", { health: 2 }, "Düzenli kontrollere başladın."),
      D("İkinci bir görüş istedin", { money: -400, stress: 2 }, "İkinci doktor da benzer şeyler söyledi.")
    ] }; } },

  { id: "m_mentor", min: 23, max: 32,
    build(L, r) { const p = person(L, r, "teacher"); return { text: `İş yerinde deneyimli bir yönetici, ${p.name}, sana yardım etmek istiyor.`, doors: [
      D("Mentorluğu kabul ettin", { confidence: 5, npc: { ...p, age: L.age + 15, bond: 60, trust: 60, tag: "mentor" } }, `${p.name} sana yol gösterdi.`),
      D("Kendi yolunu seçmek istedin", { courage: 3 }, "Bağımsız kalmak sana cesaret verdi."),
      D("Teşekkür edip geçtin", { social: 2 }, "Nazikçe teklifi geri çevirdin.")
    ] }; } },

  { id: "m_okul_toplantisi", min: 30, max: 45, cond: L => activeOf(L, "child").length > 0,
    build(L) { const c = activeOf(L, "child")[0]; return { text: `${c.name}'in okul toplantısı var. Öğretmen seninle konuşmak istiyor.`, doors: [
      D("Gidip dinledin", { empathy: 4, rel: { role: "child", bond: 4 } }, "Öğretmenle uzun bir konuşma yaptın."),
      D("İşin yüzünden gidemedin", { stress: 3, rel: { role: "child", bond: -3 } }, "Öğretmen bir mesaj bıraktı."),
      D("Eşinle birlikte gittin", { social: 2, happiness: 2 }, "Birlikte çocuğun gelişimini konuştunuz.")
    ] }; } },

  { id: "m_is_yeri_kavga", min: 28, max: 50, cond: L => !!L.job,
    build() { return { text: "İş yerinde bir meslektaşınla ciddi bir anlaşmazlık yaşıyorsun.", doors: [
      D("Doğrudan konuştun", { courage: 4, confidence: 2 }, "Sorun açıkça konuşuldu ve çözüldü."),
      D("Üstüne bildirdin", { discipline: 2, stress: 3 }, "Yönetim araya girdi, ama ortam gerginleşti."),
      D("Sessiz kaldın", { stress: 4 }, "Kendini geri çekmek seni yordu.")
    ] }; } },

  { id: "m_ev_tamiri", min: 30, max: 50,
    build() { return { text: "Evde bir su borusu patladı ve tamir gerekiyor.", doors: [
      D("Bir usta çağırdın", { money: -400 }, "Usta hızlı çözdü, sorun kalmadı."),
      D("Kendin tamir etmeyi denedin", { discipline: 3, stress: 2 }, "Biraz uğraştın, ama sonunda çözdün."),
      D("Bir süre bekledin", { stress: 4, money: -150 }, "Zarar büyüdü ve masraf arttı.")
    ] }; } },

  { id: "m_eski_okul", min: 50, max: 70,
    build() { return { text: "Eski okulunun buluşmasına davet edildin.", doors: [
      D("Gittin", { social: 5, happiness: 4 }, "Eski arkadaşlarınla yıllar sonra yeniden konuştun."),
      D("Gitmedin", { stress: 1 }, "Kendi hayatına odaklı kalmayı seçtin."),
      D("Sadece bir mesaj attın", { social: 2 }, "Kısa bir mesajla bağını koruyabildin.")
    ] }; } },

  { id: "m_komsu_kayip", min: 50, max: 75,
    build() { return { text: "Uzun yıllar komşu olduğun biri vefat etti.", doors: [
      D("Cenazeye gittin", { empathy: 5, stress: 2 }, "Mahalle bir arada olduğunu hissettirdi."),
      D("Ailesini aradın", { empathy: 3 }, "Telefonda uzun uzun konuştunuz."),
      D("Sadece uzaktan düşündün", { stress: 2, happiness: -2 }, "Bir süre hüzünlü hissettin.")
    ] }; } },

  { id: "m_yaz_bahcesi", min: 55, max: 75,
    build() { return { text: "Bahçene yeni bir ağaç dikmek istiyorsun.", doors: [
      D("Kendin diktin", { health: 3, happiness: 3 }, "Her yıl büyüyen ağacını izlemek seni mutlu etti."),
      D("Bir uzmana danıştın", { money: -200, discipline: 2 }, "Doğru yeri ve türü birlikte seçtiniz."),
      D("Vazgeçtin", { stress: 1 }, "Yaşının bu işi zorlaştırabileceğini düşündün.")
    ] }; } }
];
