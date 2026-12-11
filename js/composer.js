/* ===== OLAY BİLEŞTİRİCİ: tek başına çalışır, hata vermez ===== */
const CMP_ANIMALS = ["köpek", "kedi", "kuş", "balık", "tavşan", "hamster", "kaplumbağa", "keçi", "tavuk", "papağan", "kanarya", "kertenkele", "kuzu", "inek", "at"];
const CMP_ITEMS = ["ahşap bloklar", "pelüş bir ayı", "eski bir bisiklet", "lego kutusu", "tahta bir kılıç", "yapboz setleri", "bir kumbara", "renkli kalemler", "tahta bir tren", "bir çift paten", "kukla seti", "küçük bir gitar"];
const CMP_GIFTS = ["bir kitap", "örgü bir hırka", "bir defter", "bir saat", "bir müzik kutusu", "eski bir fotoğraf albümü", "el yapımı bir oyuncak", "bir çift yün çorap", "bir harita", "küçük bir sandık"];
const CMP_FOODS = ["annenin yaptığı çorba", "pazar günü pişen köfte", "büyükannenin kurabiyeleri", "sade bir kahvaltı", "sokak simidi", "bahçeden gelen sebzeler", "pirinç ve mercimek", "sık sık dışarıdan sipariş"];

function cmpCity(L) {
  const T = (typeof CITY_TYPES !== "undefined") ? CITY_TYPES : {};
  return T[L.cityType] || T.baskent || { word: "şehir", lines: ["Şehrin temposu günlük hayatını belirliyor."] };
}

function cmpCtx(L, r) {
  const kids = activeOf(L, "child");
  const sp = activeOf(L, "spouse")[0] || activeOf(L, "partner")[0];
  return {
    r, age: L.age, country: L.country,
    cityWord: cmpCity(L).word,
    job: pickJob(L, r),
    curTitle: L.job ? L.job.title : "sektörde",
    w: person(L, r, "friend"),
    kid: kids[0] || { name: "Çocuğun" },
    spouseName: sp ? sp.name : "eşin",
    animal: pick(r, CMP_ANIMALS),
    item: pick(r, CMP_ITEMS),
    gift: pick(r, CMP_GIFTS),
    food: pick(r, CMP_FOODS)
  };
}

const CMP_TPL = [
  { id: "ilk_gun", min: 6, max: 9,
    t: c => `İlkokulun ilk günü. ${c.w.name} yanındaki boş sıraya oturmak istediğini söyledi.`,
    d: c => [
      ["Onunla arkadaş oldun", { npc: { ...c.w, age: c.age, bond: 65, trust: 60, tag: "arkadas" }, social: 4 }, `${c.w.name} ile ilk günden bağ kurdun.`],
      ["Önce gözlemledin", { empathy: 2 }, "Sınıfın dengelerini izleyerek kendi yerini aradın."],
      ["Öğretmeninin yanında durdun", { discipline: 3 }, "Öğretmen seni düzenli biri olarak fark etti."]
    ] },

  { id: "en_sevilen_esya", min: 3, max: 9,
    t: c => `En sevdiğin şey ${c.item} oldu. Her yerde onu arardın.`,
    d: () => [
      ["Her gün onunla oynadın", { intelligence: 2 }, "Oyunların bir düzeni oldu."],
      ["Arkadaşlarına gösterdin", { social: 3 }, "Herkes senden onu öğrenmek istedi."],
      ["Bir gün kaybettin", { stress: 3, happiness: -2 }, "Bulamadığında uzun süre üzüldün."]
    ] },

  { id: "hediye", min: 3, max: 12,
    t: c => `Doğum gününde ${c.gift} aldın. Hediyeyi kimin seçtiğini tahmin edebiliyor musun?`,
    d: () => [
      ["Hediyeyi çok sevdin", { happiness: 4 }, "Her baktığında o günü hatırladın."],
      ["Bir kenara koydun", { stress: 1 }, "Sonra bir gün tekrar çıkardın."],
      ["Ona bir karşılık hazırladın", { empathy: 4, social: 2 }, "Sevinçle gülümsedin."]
    ] },

  { id: "sofra", min: 4, max: 12,
    t: c => `Akşam sofrasında ${c.food} vardı.`,
    d: () => [
      ["Yemeğe bayıldın", { happiness: 2, health: 1 }, "Sofra senin için en sevdiğin andı."],
      ["Sevmediğini söyledin", { health: -1, stress: 1 }, "Aile birkaç kez ısrar etti."],
      ["Mutfakta yardım ettin", { discipline: 2, empathy: 2 }, "Yemeğin nasıl yapıldığını izledin."]
    ] },

  { id: "komsu_hayvan", min: 2, max: 12,
    t: c => `Komşunun ${c.animal} kapıdan kaçtı.`,
    d: () => [
      ["Peşinden koştun", { courage: 4 }, "Hayvanı mahalle sonunda bulup geri getirdin."],
      ["Mahalleyle birlikte aradınız", { social: 3 }, "Komşular birlikte yardım etti."],
      ["Evde bekledin", { stress: 3 }, "Hayvan geri döndü, ama bekleyiş seni yordu."]
    ] },

  { id: "ates", min: 3, max: 9,
    t: () => "Bir gece ateşin yükseldi. Ailen seni hemen doktora götürmek istiyor.",
    d: () => [
      ["Doktora gittin", { health: 4 }, "Doktor iyi bir tedavi yazdı ve hızla iyileştin."],
      ["Evde kaldın", { empathy: 3, health: -1 }, "Annen sabaha kadar başında bekledi."],
      ["Ateşin düşmesini bekledin", { health: -3, stress: 3 }, "Gece uzun geçti, ateş kendiliğinden düştü."]
    ] },

  { id: "harclik", min: 7, max: 12,
    t: () => "Haftalık harçlığın geldi. Ne yapacağına karar vermen gerekiyor.",
    d: () => [
      ["Kumbaraya koydun", { discipline: 4, money: 200 }, "Harçlığını biriktirmeye başladın."],
      ["Arkadaşlarınla dondurma aldın", { social: 3, money: -80 }, "Gün boyunca birlikte gülüp konuştunuz."],
      ["Kendine küçük bir şey aldın", { happiness: 4, money: -150 }, "Aldığın şeyi sevinçle eve taşıdın."]
    ] },

  { id: "oyun_mahalle", min: 5, max: 12,
    t: c => `Akşamüstü sokakta çocuklar toplandı. ${c.w.name} bir oyun önerdi.`,
    d: () => [
      ["Oyuna katıldın", { social: 4, health: 2 }, "Akşam karanlık basana kadar oynadınız."],
      ["Sadece izledin", { empathy: 1 }, "Diğer çocukların heyecanını uzaktan izledin."],
      ["Eve döndün", { discipline: 2 }, "Erken eve döndün, ailenle vakit geçirdin."]
    ] },

  { id: "zorbalik", min: 8, max: 14,
    t: c => `Sınıfta bir çocuk ${c.w.name}'i sürekli dışlıyor. Sen de yanında oturuyorsun.`,
    d: c => [
      ["Ona destek oldun", { empathy: 5, courage: 3 }, `${c.w.name} seninle birlikte yemek yemeye başladı.`],
      ["Sessiz kaldın", { stress: 4 }, "Olay devam etti, içinde bir rahatsızlık kaldı."],
      ["Öğretmene söyledin", { discipline: 3, social: -1 }, "Öğretmen konuyu açtı, dışlama bir süre azaldı."]
    ] },

  { id: "okul_gezisi", min: 8, max: 12,
    t: () => "Sınıf gezisi için para toplanıyor.",
    d: () => [
      ["Ailene söyledin ve katıldın", { social: 4, money: -200 }, "Gezide yeni arkadaşlar edindin."],
      ["Küçük işler yaparak para kazandın", { discipline: 4, money: 150 }, "Kendi paranla katıldın."],
      ["Katılmadın", { stress: 2 }, "Arkadaşlarının anlatacaklarını dinledin."]
    ] },

  { id: "mahalle_isi", min: 10, max: 15,
    t: () => "Mahallede bir esnaf, pazar sonrası küçük bir taşıma işi için çocuk arıyor.",
    d: () => [
      ["İşi kabul ettin", { money: 150, discipline: 3 }, "İlk kez kendi emeğinle para kazandın."],
      ["Arkadaşınla birlikte yaptın", { money: 100, social: 3 }, "İş sırasında gülüp durdunuz."],
      ["Ders gerekçesiyle reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."]
    ] },

  { id: "arkadas_tasindi", min: 8, max: 13,
    t: c => `${c.w.name} başka bir şehre taşınıyor. Veda etmek için son gün geldi.`,
    d: () => [
      ["Ona hediye aldın", { empathy: 3 }, "Hediyeni verirken gözün doldu."],
      ["Mektup yazmayı önerdin", { social: 2 }, "Uzun mektuplar yazmaya başladınız."],
      ["Vedalaşmadın", { stress: 3, happiness: -2 }, "Sonradan bunu düşünüp üzüldün."]
    ] },

  { id: "bilgi_yarismasi", min: 10, max: 15,
    t: c => `${c.w.name} adında bir öğretmen bölgesel bir bilgi yarışması için seni öneriyor.`,
    d: () => [
      ["Yarışmaya katıldın", { intelligence: 5, courage: 3 }, "Yarışmada iyi bir dereceye girdin."],
      ["Hazırlanmak için zaman istedin", { discipline: 3 }, "Hazırlık sürecinde kendini çok geliştirdin."],
      ["Reddettin", { stress: 1 }, "Sahneye çıkmamayı tercih ettin."]
    ] },

  { id: "grup_daveti", min: 14, max: 17,
    t: c => `Okulun popüler öğrencilerinden ${c.w.name} seni arkadaş grubuna davet etti.`,
    d: c => [
      ["Gruba katıldın", { npc: { ...c.w, age: c.age, bond: 70, trust: 55, tag: "grup" }, social: 6, discipline: -6, stress: 4 }, "Grubun enerjisi hoşuna gitti, ama derslerin biraz geride kaldı."],
      ["Mesafeni korudun", { discipline: 4, health: 2 }, "Kendi yolunu seçtin."],
      ["Farklı arkadaşlar aradın", { empathy: 3, social: 3 }, "Çevren çeşitlendi."]
    ] },

  { id: "yarim_is", min: 15, max: 18,
    t: c => `${c.cityWord} şehrinde bir işletme yarı zamanlı eleman arıyor.`,
    d: () => [
      ["Kabul ettin", { job: { title: "Yarı zamanlı yardımcı", base: 500 }, discipline: 3, stress: 2 }, "Hayatında ilk kez düzenli bir maaş aldın."],
      ["Okul bahanesiyle reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."],
      ["Başka bir ilan aradın", { discipline: 2, stress: 2 }, "Arama süreci yordu ama yeni kapılar açtı."]
    ] },

  { id: "ilk_ask", min: 15, max: 19,
    t: c => `Sınıftan ${c.w.name} sana dikkat etmeye başladı. Kalbin hızlanıyor.`,
    d: c => [
      ["Cesaretini topladın", { npc: { ...c.w, age: c.age, bond: 62, trust: 55, tag: "ilk_ask" }, courage: 6, happiness: 6 }, `${c.w.name} ile ilk gerçek konuşmanı yaptın.`],
      ["Biraz bekledin", { discipline: 2, stress: -2 }, "Zamanlama bazen fırsatı da götürür.", { regret: true }],
      ["Sadece arkadaş kaldın", { npc: { ...c.w, role: "friend", age: c.age, bond: 60, trust: 60, tag: "arkadas" }, empathy: 3 }, "Arkadaşlığınız sağlam kaldı."]
    ] },

  { id: "universite", min: 18, max: 19,
    t: c => `Sınav sonuçların açıklandı. ${c.cityWord} bir üniversiteye yerleştin ama istediğin bölüm değildi.`,
    d: () => [
      ["Yine de okula gittin", { edu: 3, money: -800, stress: 4 }, "Yeni şehir ve yeni bir eğitim dönemi başladı."],
      ["Bir yıl daha hazırlandın", { discipline: 6, stress: 3 }, "Zorlu bir yıl geçirdin ama kararlılığın arttı."],
      ["Çalışmaya başladın", { edu: 2, money: 600, confidence: 3 }, "Erken çalışmaya başladın; eğitimin yarım kaldı.", { regret: true }]
    ] },

  { id: "is_teklifi", min: 19, max: 25,
    t: c => `${c.cityWord} şehrindeki bir şirket sana "${c.job.title}" pozisyonu için teklif yaptı.`,
    d: c => [
      ["Kabul ettin", { job: c.job, money: 300, confidence: 4 }, `${c.job.title} olarak işe başladın.`],
      ["Daha iyi bir fırsat beklemeyi seçtin", { discipline: 2, stress: 4 }, "Bekledin; sonunda başka bir kapı açıldı, ama süreç yordu.", { regret: true }],
      ["Kendi küçük işini kurdun", { flag: "business", courage: 5, stress: 6, money: -500 }, "Küçük bir girişim başlattın."]
    ] },

  { id: "kira_artisi", min: 20, max: 30,
    t: c => `${c.cityWord} şehrinde kiralar yükseldi. Bir arkadaşın ortak daire kiralamayı öneriyor.`,
    d: () => [
      ["Ortak daireye çıktın", { social: 4, money: -300 }, "Evde kahkahalar ve küçük kavgalar eksik olmadı."],
      ["Ailenin yanında kaldın", { stress: -2 }, "Daha sakin bir hayat sürdün."],
      ["Küçük bir daire kiraladın", { money: -500, confidence: 3 }, "Kendi evinin verdiği özgüven büyüktü."]
    ] },

  { id: "ev_alma", min: 28, max: 45,
    cond: L => L.money >= 2000 && !L.flags.house,
    t: c => `${c.cityWord} şehrinde kiran her yıl artıyor. Bir ev almayı düşünüyorsun.`,
    d: () => [
      ["Ev satın aldın", { money: -2000, flag: "house", stress: 5 }, "Anahtarı aldın. Borç ve aidat yeni bir yük oldu."],
      ["Kiracı kaldın", { stress: 2 }, "Esnekliğini korudun."],
      ["Biraz daha bekledin", { discipline: 2 }, "Fiyatların düşmesini umdun."]
    ] },

  { id: "is_kaybi", min: 30, max: 55,
    cond: L => !!L.job,
    t: c => `${c.cityWord} şehrindeki ${c.curTitle} alanında işten çıkarmalar başladı.`,
    d: () => [
      ["İtiraz edip kaldın", { courage: 4, stress: 4 }, "Yönetimle konuşup pozisyonunu koruyabildin."],
      ["Sessizce ayrıldın", { job: "none", stress: 5, confidence: -3 }, "Yeni bir başlangıç yapman gerekiyor."],
      ["Yeni iş aramaya başladın", { discipline: 3, stress: 3 }, "Başvuruların sonunda kapılar açıldı."]
    ] },

  { id: "cocuk_okul", min: 30, max: 45,
    cond: L => activeOf(L, "child").length > 0,
    t: c => `${c.kid.name}'in okulundan bir uyarı geldi. Öğretmen seninle konuşmak istiyor.`,
    d: () => [
      ["Okula gidip dinledin", { empathy: 4, rel: { role: "child", bond: 4 } }, "Öğretmenle uzun bir konuşma yaptın."],
      ["İş yüzünden gidemedin", { stress: 3, rel: { role: "child", bond: -3 } }, "Öğretmen bir mesaj bıraktı."],
      ["Eşinle birlikte gittiniz", { social: 2, happiness: 2 }, "Birlikte çocuğunuzun gelişimini konuştunuz."]
    ] },

  { id: "saglik_stres", min: 35, max: 55,
    t: () => "Uzun süredir uykusuz kalıyorsun. Doktor stresi azaltman gerektiğini söylüyor.",
    d: () => [
      ["Spor ve düzenli uyku planı yaptın", { health: 5, stress: -4 }, "Kendine bakmak sana iyi geldi."],
      ["Terapi denedin", { money: -400, stress: -6, happiness: 3 }, "Konuşmak sana rahatlatıcı geldi."],
      ["İşi biraz azalttın", { money: -200, stress: -3 }, "Daha az çalışmak nefes aldırdı."]
    ] },

  { id: "girisim", min: 25, max: 45,
    t: c => `${c.w.name} ${c.cityWord} şehrinde ortak bir iş kurmanı öneriyor.`,
    d: c => [
      ["Ortaklığı kabul ettin", { flag: "business", courage: 4, money: -800, npc: { ...c.w, role: "friend", age: c.age, bond: 60, trust: 55, tag: "ortak" } }, `${c.w.name} ile ortak bir işletme kurdunuz.`],
      ["Reddettin", { stress: 1 }, "Riskten uzak durdun."],
      ["Önce plan hazırladın", { intelligence: 3, discipline: 3 }, "Detaylı bir plan çıkardın."]
    ] },

  { id: "ekonomik_kriz", min: 30, max: 55,
    t: c => `Ülkede ekonomik dalgalanma sürüyor (${c.country}). Birikimlerin değer kaybediyor.`,
    d: () => [
      ["Harcamalarını kıstın", { stress: 4, discipline: 4 }, "Zor bir dönemdi ama birikimlerin büyük kısmı kaldı."],
      ["Riskli bir yatırım yaptın", { money: 3000, stress: -3 }, "Yatırım kazandırdı."],
      ["Aileden destek istedin", { social: 3, empathy: 3, stress: 2 }, "Birlikte zor dönemi atlattınız."]
    ] },

  { id: "deprem", min: 30, max: 60,
    cond: L => QUAKE.includes(L.country),
    t: c => `${c.cityWord} şehrinde deprem uyarısı yapıldı. Ailenle bir acil durum planı yapmanız gerekiyor.`,
    d: () => [
      ["Acil çanta hazırladın", { discipline: 4, stress: 2 }, "Her şeyi düzenli bir yere koydun."],
      ["Aileyi toplantıya çağırdın", { social: 3, empathy: 3 }, "Herkesin görevini birlikte belirlediniz."],
      ["Önemsemedin", { stress: 3 }, "Sonradan daha dikkatli olman gerektiğini anladın."]
    ] },

  { id: "yurtdisi_burs", min: 18, max: 24,
    t: c => `${c.country} dışında bir kurs için burs fırsatı çıktı. Başvuru son gün.`,
    d: () => [
      ["Başvurdun", { courage: 4, intelligence: 3, flag: "abroad_study" }, "Başvurun kabul edildi, yeni bir ülke seni bekliyor."],
      ["Ailenle konuştun", { empathy: 2, stress: 2 }, "Ailenin endişesi ile hayalin arasında kaldın."],
      ["Başvurmadın", { stress: 1 }, "Yerel bir işe odaklandın."]
    ] },

  { id: "emeklilik", min: 56, max: 70,
    t: c => `Emekli oldun. ${c.cityWord} şehrinde kalmak mı, sakin bir yere taşınmak mı istiyorsun?`,
    d: () => [
      ["Şehirde kaldın", { social: 3, stress: -2 }, "Eski dostlarınla vakit geçirdin."],
      ["Sakin bir kasabaya taşındın", { health: 3, happiness: 3 }, "Yeni bir ritmin ve doğanın içine girdin."],
      ["Yurt dışında yaşamayı seçtin", { courage: 3, happiness: 4, money: -1000 }, "Hayalini kurduğun bir ülkeye yerleştin."]
    ] },

  { id: "torun", min: 56, max: 79,
    cond: L => activeOf(L, "child").length > 0,
    t: c => `${c.kid.name} bir bebek sahibi olmuş. Yeni bir torun hayatına anlam katıyor.`,
    d: () => [
      ["Torununla çok vakit geçirdin", { happiness: 6, stress: -4 }, "Torunun gülüşü yorgunluğunu unutturdu."],
      ["Biraz mesafe koydun", { happiness: -3, rel: { role: "child", bond: -6 } }, "Mesafe koymak bazı şeyleri zorlaştırdı."],
      ["Ailenin yanında oldun", { social: 3, empathy: 4, rel: { role: "child", bond: 5 } }, "Aileye destek olmak yeni bir denge kazandırdı."]
    ] },

  { id: "yalnizlik", min: 65, max: 79,
    t: c => `${c.cityWord} şehrinde yeni komşular taşındı ama kimseyi tanımıyorsun.`,
    d: () => [
      ["Komşularla tanışmaya gittin", { social: 5, happiness: 3 }, "Yeni dostluklar kurdun."],
      ["Bir hobi grubuna katıldın", { social: 3, intelligence: 2 }, "Haftalık buluşmalar hayatına düzen getirdi."],
      ["Evde kalmayı tercih ettin", { stress: 3, happiness: -2 }, "Yalnızlık uzun sürdü."]
    ] },

  { id: "eski_is_arkadasi", min: 58, max: 79,
    t: c => `Yıllar önce birlikte çalıştığın ${c.w.name} seni aradı ve buluşmak istiyor.`,
    d: c => [
      ["Buluştunuz", { social: 4, happiness: 4, rel: { role: "friend", bond: 10 } }, `${c.w.name} ile eski günleri konuştunuz.`],
      ["Sadece mesajlaştınız", { social: 2 }, "Kısa bir mesajla bağınızı koruyabildiniz."],
      ["Görüşmeyi reddettin", { stress: 1 }, "Geçmişe dönmek istemedin."]
    ] },

  { id: "tr_sinav", min: 17, max: 20,
    cond: L => L.country === "Türkiye",
    t: () => "Üniversite sınavı sonuçları açıklandı. Ailen sürekli sana bakıyor.",
    d: () => [
      ["Hedeflediğin okulu kazandın", { edu: 3, confidence: 6, happiness: 4 }, "Sonuç beklediğinden iyi çıktı."],
      ["Yeniden hazırlanmayı seçtin", { discipline: 5, stress: 4 }, "Bir yıl daha çalışmayı seçtin."],
      ["Başka bir yol denedin", { courage: 3, money: 300 }, "Okul yerine bir iş yolunu seçtin."]
    ] },

  { id: "tayland_arkadas", min: 18, max: 30,
    cond: L => L.country === "Tayland",
    t: c => `İş bulmakta zorlandığın bir dönemde arkadaşın ${c.w.name} kendini özgürce ifade ederek yeni bir işe başladı ve seni de denemeye teşvik ediyor.`,
    d: c => [
      ["Denemeye karar verdin", { courage: 5, npc: { ...c.w, role: "friend", age: c.age, bond: 65, trust: 65, tag: "tayland_arkadas" } }, `${c.w.name} ile birlikte yeni bir iş kurdunuz.`],
      ["Kendi yolunu seçmek istedin", { discipline: 3, stress: 2 }, "Kendi işini bulmak için zamanı kullandın."],
      ["Ailenin tepkisini düşündün", { empathy: 2, stress: 4 }, "Aile tartışması uzadı ama konuşarak anlaştınız."]
    ] },

  { id: "kuzey_kitap", min: 14, max: 25,
    cond: L => L.country === "Kuzey Kore",
    t: () => "Dışarıdan gizlice gelen bir kitap elinize geçti. Bunu kimseye söylememen gerektiğini biliyorsun.",
    d: () => [
      ["Kitabı gizlice okudun", { intelligence: 5, stress: 4, courage: 3 }, "Kitap senin için dünyayı yeniden açtı."],
      ["Arkadaşına verdin", { social: 3, courage: 2, stress: 3 }, "Birlikte okumanın riskini de paylaştınız."],
      ["Kitabı geri verdin", { discipline: 3, stress: 2 }, "Riskten uzak durdun."]
    ] },

  { id: "abd_polis", min: 18, max: 35,
    cond: L => L.country === "Amerika Birleşik Devletleri",
    t: c => `Mahallende polisle bir gerginlik yaşandı. ${c.w.name} olaydan çok etkilendi, herkes konuşuyor.`,
    d: c => [
      ["Ona destek olmaya çalıştın", { empathy: 5, courage: 2 }, `${c.w.name} ile birlikte bir toplantıya katıldın.`],
      ["Olaydan uzak durdun", { stress: 2 }, "Konular tartışıldı ama sen sessiz kaldın."],
      ["Görüşlerini yazılı paylaştın", { intelligence: 2, confidence: 3 }, "Görüşlerini sosyal ortamda paylaştın."]
    ] },

  { id: "bosanma", min: 35, max: 50,
    cond: L => !!L.spouse,
    t: c => `${c.spouseName} ile aranızda uzun süredir süren gerginlik var. Konuşmak zorunda kalabilirsiniz.`,
    d: () => [
      ["Birlikte terapiye gittiniz", { stress: -3, rel: { role: "spouse", trust: 8 } }, "Birbirinizi daha iyi anladınız."],
      ["Konuşmaktan kaçındın", { stress: 4, rel: { role: "spouse", trust: -6 } }, "Sorunlar biriktikçe büyüdü."],
      ["Ayrılığı konuştunuz", { split: "spouse", happiness: -6 }, "Yollarınız ayrıldı."]
    ] }
];

/* Bileşik olay üretimi: ülke bağlamı × şehir × kalıp. Hata vermez, uygun yoksa null döner. */
function composeEvent(L, r) {
  const ctxList = (typeof CTX !== "undefined" && CTX[L.country]) || ["Günlük hayat, şehrinin ritmine göre akıyor."];
  const cityLines = cmpCity(L).lines || ["Şehrin temposu günlük hayatını belirliyor."];
  const opts = [];
  CMP_TPL.forEach(t => {
    if (L.age < t.min || L.age > t.max) return;
    if (t.cond && !t.cond(L)) return;
    ctxList.forEach((line, i) => {
      const key = `${t.id}|${i}`;
      if (!L.used.includes(key)) opts.push({ t, key, line });
    });
  });
  if (!opts.length) return null;
  const o = pick(r, opts);
  const c = cmpCtx(L, r);
  const body = o.t.t(c);
  const doors = o.t.d(c).map(a => D(a[0], a[1] || {}, a[2], a[3] || {}));
  const cityLine = pick(r, cityLines);
  return { key: o.key, text: `${o.line} ${cityLine} ${body}`, doors };
}
