/* ===== OLAY BİLEŞTİRİCİ: ülke bağlamı × şehir ekonomisi × yaşam kalıbı ===== */

// T(id, min, max, who, metin(c, w), kapılar(c, w), koşul)
const T = (id, min, max, who, t, d, cond) => ({ id, min, max, who, t, d, cond });

const TPL = [
  /* ---------- ÇOCUKLUK (3-15) ---------- */
  T("ilk_gun", 6, 9, "friend",
    (c, w) => `İlkokulun ilk günü. ${w.name} yanındaki boş sıraya oturmak istediğini söyledi.`,
    (c, w) => [
      ["Onunla arkadaş oldun", { npc: { ...w, age: c.age, bond: 65, trust: 60, tag: "arkadas" }, social: 4 }, `${w.name} ile ilk günden bağ kurdun.`],
      ["Önce gözlemledin", { empathy: 2 }, "Sınıfın dengelerini izleyerek kendi yerini aradın."],
      ["Öğretmeninin yanında durdun", { discipline: 3 }, "Öğretmen seni düzenli biri olarak fark etti."]
    ]),

  T("harclik", 7, 12, "friend",
    () => "Haftalık harçlığın geldi. Ne yapacağına karar vermen gerekiyor.",
    () => [
      ["Kumbaraya koydun", { discipline: 4, money: 200 }, "Harçlığını biriktirmeye başladın."],
      ["Arkadaşlarınla dondurma aldın", { social: 3, money: -80 }, "Gün boyunca birlikte gülüp konuştunuz."],
      ["Kendine bir oyuncak aldın", { happiness: 4, money: -150 }, "Oyuncağını sevinçle eve taşıdın."]
    ]),

  T("sokak_oyunu", 5, 12, "friend",
    (c, w) => `Akşamüstü sokakta çocuklar toplandı. ${w.name} bir oyun önerdi.`,
    () => [
      ["Oyuna katıldın", { social: 4, health: 2 }, "Akşam karanlık basana kadar oynadınız."],
      ["Sadece izledin", { empathy: 1 }, "Diğer çocukların heyecanını uzaktan izledin."],
      ["Eve döndün", { discipline: 2 }, "Erken eve döndün ve ailenle vakit geçirdin."]
    ]),

  T("ates", 4, 10, "sibling",
    () => "Bir gece ateşin yükseldi. Ailen seni hemen doktora götürmek istiyor.",
    () => [
      ["Doktora gittin", { health: 4 }, "Doktor iyi bir tedavi yazdı ve hızla iyileştin."],
      ["Evde kaldın", { empathy: 3, health: -1 }, "Annen sabaha kadar başında bekledi."],
      ["Ateşin düşmesini bekledin", { health: -3, stress: 3 }, "Gece uzun geçti, sonunda ateş kendiliğinden düştü."]
    ]),

  T("ogretmen_takdir", 8, 14, "teacher",
    (c, w) => `Öğretmenin ${w.name} sınıfta bir çalışmanı herkesin önünde beğendi.`,
    (c, w) => [
      ["Teşekkür edip devam ettin", { confidence: 4, intelligence: 2 }, `${w.name} ile aranızda bir güven bağı oluştu.`],
      ["Alçakgönüllü davrandın", { empathy: 2 }, "Övgüye gülümseyip konuyu kapattın."],
      ["Arkadaşlarından çekindin", { confidence: -2, social: -2 }, "Övgü bazılarını rahatsız etti."]
    ]),

  T("zorbalik", 8, 14, "friend",
    (c, w) => `Sınıfta bir çocuk ${w.name}'i sürekli dışlıyor. Sen de yanında oturuyorsun.`,
    (c, w) => [
      ["Ona destek oldun", { empathy: 5, courage: 3 }, `${w.name} seninle birlikte yemek yemeye başladı.`],
      ["Sessiz kaldın", { stress: 4 }, "Olay devam etti ve içinde bir rahatsızlık kaldı."],
      ["Öğretmene söyledin", { discipline: 3, social: -1 }, "Öğretmen konuyu açtı, dışlama bir süre azaldı."]
    ]),

  T("para_kavgasi", 7, 14, "sibling",
    () => "Evde para konusunda bir tartışma oldu. Kapının arkasından duyduğun sesler seni endişelendirdi.",
    () => [
      ["Ailene destek olmak istedin", { empathy: 4, stress: 2 }, "Annenle babanın sorunlarını dinledin."],
      ["Kendi odana çekildin", { stress: 3 }, "Kulaklıklarını takıp bir süre dışarı çıkmadın."],
      ["Ne olduğunu sordun", { intelligence: 2, confidence: 1 }, "Sorduğun sorular ailenin yüzünü güldürdü."]
    ]),

  T("ilk_telefon", 11, 15, "friend",
    () => "Ailen sana ilk telefonunu almayı düşünüyor. Bunun bir sorumluluk getireceğini söylüyorlar.",
    () => [
      ["Kabul ettin", { money: -400, social: 3, discipline: 1 }, "Telefonunu sorumlulukla kullanmaya söz verdin."],
      ["Biraz bekle dediler", { discipline: 2 }, "Beklemek seni olgunlaştırdı."],
      ["Ortak tablet önerdin", { intelligence: 2 }, "Ailen tabletle başladı; ders çalışmak için kullandın."]
    ]),

  T("spor_kulubu", 9, 14, "friend",
    (c, w) => `Mahallenin spor kulübü yeni öğrenci alıyor. ${w.name} da kayıt olmuş.`,
    () => [
      ["Sen de kayıt oldun", { health: 5, social: 3 }, "Antrenmanlar seni güçlendirdi, yeni arkadaşlar edindin."],
      ["Başka bir kulübü seçtin", { intelligence: 2 }, "Farklı bir ilgi alanına yöneldin."],
      ["Kayıt olmadın", { stress: 1 }, "Mahalle sahasında sadece izlemeyi tercih ettin."]
    ]),

  T("mahalle_isi", 10, 15, "friend",
    () => "Mahallede bir esnaf, pazar sonrası küçük bir taşıma işi için çocuk arıyor.",
    () => [
      ["İşi kabul ettin", { money: 150, discipline: 3 }, "İlk kez kendi emeğinle para kazandın."],
      ["Arkadaşınla birlikte yaptın", { money: 100, social: 3 }, "İş sırasında gülüp durdunuz."],
      ["Ders gerekçesiyle reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."]
    ]),

  T("arkadas_tasindi", 8, 13, "friend",
    (c, w) => `${w.name} başka bir şehre taşınıyor. Veda etmek için son gün geldi.`,
    () => [
      ["Ona bir hediye aldın", { empathy: 3, npc: null }, "Hediyeni verirken gözün doldu."],
      ["Mektup yazmayı söyledin", { social: 2 }, "Uzun mektuplar yazmaya başladınız."],
      ["Vedalaşmadın", { stress: 3, happiness: -2 }, "Sonradan bunu düşünüp üzüldün."]
    ]),

  T("bilgi_yarismasi", 10, 15, "teacher",
    (c, w) => `${w.name} bölgesel bir bilgi yarışması için seni öneriyor.`,
    () => [
      ["Yarışmaya katıldın", { intelligence: 5, courage: 3 }, "Yarışmada iyi bir dereceye girdin."],
      ["Hazırlanmak için zaman istedin", { discipline: 3 }, "Hazırlık sürecinde kendini çok geliştirdin."],
      ["Reddettin", { stress: 1 }, "Sahneye çıkmamayı tercih ettin."]
    ]),

  /* ---------- GENÇLİK (16-25) ---------- */
  T("grup_daveti", 14, 17, "friend",
    (c, w) => `Okulun popüler öğrencilerinden ${w.name} seni arkadaş grubuna davet etti.`,
    (c, w) => [
      ["Gruba katıldın", { npc: { ...w, age: c.age, bond: 70, trust: 55, tag: "grup" }, social: 6, discipline: -6, stress: 4 }, "Grubun enerjisi hoşuna gitti, ama derslerin biraz geride kaldı."],
      ["Mesafeni korudun", { discipline: 4, health: 2 }, "Kendi yolunu seçtin. Bazı kapılar kapandı, başkaları açıldı."],
      ["Farklı arkadaşlar aradın", { empathy: 3, social: 3 }, "Çevren çeşitlendi."]
    ]),

  T("yarim_zamanli", 16, 18, "friend",
    (c) => `Bir ${c.cityWord} işletmesi yarı zamanlı eleman arıyor. Tanıdığın biri seni tavsiye etti.`,
    () => [
      ["Kabul ettin", { job: { title: "Yarı zamanlı yardımcı", base: 500 }, discipline: 3, stress: 2 }, "Hayatında ilk kez düzenli bir maaş aldın."],
      ["Okul bahanesiyle reddettin", { intelligence: 2 }, "Derslerine daha çok zaman ayırdın."],
      ["Başka bir ilan aradın", { discipline: 2, stress: 2 }, "Arama süreci seni yordu ama farklı kapılar açtı."]
    ]),

  T("ilk_ask", 15, 19, "partner",
    (c, w) => `Sınıftan ${w.name} sana dikkat etmeye başladı. Kalbin hızlanıyor.`,
    (c, w) => [
      ["Cesaretini topladın ve konuştun", { npc: { ...w, age: c.age, bond: 62, trust: 55, tag: "ilk_ask" }, courage: 6, happiness: 6 }, `${w.name} ile ilk gerçek konuşmanı yaptın.`],
      ["Biraz bekledin", { discipline: 2, stress: -2 }, "Zamanlama bazen fırsatı da götürür.", { regret: true, delay: { after: 4, text: `${w.name} başka biriyle görüşmeye başladı.`, fx: { stress: 4 }, tag: "kacan_ask" } }],
      ["Sadece arkadaş kaldın", { npc: { ...w, role: "friend", age: c.age, bond: 60, trust: 60, tag: "arkadas" }, empathy: 3 }, "Arkadaşlığınız sağlam kaldı."]
    ]),

  T("universite_secimi", 18, 19, "friend",
    (c) => `Sınav sonuçların açıklandı. ${c.cityWord} bir üniversiteye yerleştin ama istediğin bölüm değildi.`,
    () => [
      ["Yine de okula gittin", { edu: 3, money: -800, stress: 4 }, "Yeni şehir, yeni insanlar ve yeni bir eğitim dönemi."],
      ["Bir yıl daha hazırlandın", { discipline: 6, stress: 3 }, "Zorlu bir yıl geçirdin ama kararlılığın arttı."],
      ["Çalışmaya başladın", { edu: 2, money: 600, confidence: 3 }, "Erken çalışmaya başladın; eğitimin yarım kaldı."]
    ]),

  T("yurtdisi_burs", 18, 24, "friend",
    (c) => `${c.country} dışında bir kurs için burs fırsatı çıktı. Başvuru son gün.`,
    () => [
      ["Başvurdun", { courage: 4, intelligence: 3, flag: "abroad_study" }, "Başvurun kabul edildi, yeni bir ülke seni bekliyor."],
      ["Ailenle konuştun", { empathy: 2, stress: 2 }, "Ailenin endişesi ile senin hayalin arasında kaldın."],
      ["Başvurmadın", { stress: 1 }, "Bu fırsatı bıraktın, yerel bir işe odaklandın."]
    ]),

  T("is_teklifi", 19, 25, "friend",
    (c) => `Bir ${c.cityWord} şirketi sana "${c.job.title}" pozisyonu için teklif yaptı.`,
    (c) => [
      ["Kabul ettin", { job: c.job, money: 300, confidence: 4 }, `${c.job.title} olarak işe başladın.`],
      ["Daha iyi bir fırsat beklemeyi seçtin", { discipline: 2, stress: 4 }, "Bekledin; sonunda başka bir kapı açıldı, ama süreç seni yordu.", { regret: true, delay: { after: 3, text: "Beklediğin fırsat başka birine gitti.", fx: { stress: 3 }, tag: "is_kacti" } }],
      ["Kendi küçük işini kurdun", { flag: "business", courage: 5, stress: 6, money: -500 }, "Küçük bir girişim başlattın. Riskliydi ama deneyim kazandın."]
    ]),

  T("kira_sorunu", 20, 28, "friend",
    (c) => `${c.cityWord} şehrinde kiralar hızla yükseldi. Bir arkadaşın ortak daire kiralamayı öneriyor.`,
    () => [
      ["Ortak daireye çıktın", { social: 4, money: -300 }, "Evde kahkahalar ve küçük kavgalar eksik olmadı."],
      ["Ailenin yanında kaldın", { stress: -2 }, "Aileninkinde daha sakin bir hayat sürdün."],
      ["Küçük bir daire kiraladın", { money: -500, confidence: 3 }, "Kendi evinin sana verdiği özgüven büyüktü."]
    ]),

  T("ayrimcilik_gorusme", 18, 35, "friend",
    (c) => `Bir iş görüşmesinde kimliğinle ilgili uygunsuz bir soru soruldu. Bunun ${c.country} gerçeğinin bir parçası olduğunu düşünüyorsun.`,
    () => [
      ["Sesini yükselttin ve itiraz ettin", { courage: 5, stress: 4 }, "Görüşme gerginleşti ama haklı olduğunu gösterdin."],
      ["Sessiz kaldın ve görüşmeyi bitirdin", { stress: 4, confidence: -3 }, "İçinde bir öfke kaldı."],
      ["Başka bir firmaya başvurdun", { discipline: 3 }, "Yeni başvurular sonunda seni başka bir yere götürdü."]
    ]),

  T("tayland_arkadas", 18, 30, "friend",
    (c, w) => `İş bulmakta zorlandığın bir dönemde arkadaşın ${w.name}, kendini özgürce ifade ederek yeni bir işe başladı. Seni de yeni bir yol denemeye teşvik ediyor.`,
    (c, w) => [
      ["Denemeye karar verdin", { courage: 5, npc: { ...w, age: c.age, bond: 65, trust: 65, tag: "tayland_arkadas" } }, `${w.name} ile birlikte yeni bir iş kurdunuz.`],
      ["Kendi yolunu seçmek istedin", { discipline: 3, stress: 2 }, "Kendi işini bulmak için zamanı kullandın."],
      ["Ailenin tepkisini düşündün", { empathy: 2, stress: 4 }, "Aile tartışması uzun sürdü ama sonunda konuşarak anlaştınız."]
    ], L => L.country === "Tayland"),

  T("kuzey_kitap", 14, 25, "friend",
    () => "Dışarıdan gizlice gelen bir kitap elinize geçti. Bunu kimseye söylememen gerektiğini biliyorsun.",
    () => [
      ["Kitabı gizlice okudun", { intelligence: 5, stress: 4, courage: 3 }, "Kitap senin için dünyayı yeniden açtı."],
      ["Arkadaşına verdin", { social: 3, courage: 2, stress: 3 }, "Birlikte okumanın riskini de paylaştınız."],
      ["Kitabı geri verdin", { discipline: 3, stress: 2 }, "Riskten uzak durdun."]
    ], L => L.country === "Kuzey Kore" && L.age >= 14),

  T("abd_polis", 18, 35, "friend",
    (c, w) => `Mahallende polisle bir gerginlik yaşandı. ${w.name} olaydan çok etkilendi ve herkes konuşuyor.`,
    (c, w) => [
      ["Ona destek olmaya çalıştın", { empathy: 5, courage: 2 }, `${w.name} ile birlikte bir toplantıya katıldın.`],
      ["Olaydan uzak durdun", { stress: 2 }, "Konular tartışıldı ama sen sessiz kaldın."],
      ["Yazılı bir açıklama yazdın", { intelligence: 2, confidence: 3 }, "Görüşlerini sosyal ortamda paylaştın."]
    ], L => L.country === "Amerika Birleşik Devletleri" && L.age >= 18),

  T("turk_sinav", 17, 20, "sibling",
    () => "Üniversite sınavı sonuçları açıklandı. Ailen sürekli sana bakıyor, ne olacağını bekliyor.",
    () => [
      ["Hedeflediğin okulu kazandın", { edu: 3, confidence: 6, happiness: 4 }, "Sonuç beklediğinden iyi çıktı."],
      ["Yeniden hazırlanmayı seçtin", { discipline: 5, stress: 4 }, "Bir yıl daha çalışmayı seçtin."],
      ["Başka bir yol denedin", { courage: 3, money: 300 }, "Okul yerine bir iş yolunu seçtin."]
    ], L => L.country === "Türkiye"),

  /* ---------- YETİŞKİNLİK (26-55) ---------- */
  T("evlilik_baskisi", 26, 35, "parent",
    (c, w) => `Ailen, özellikle ${w.name}, evlilik konusunu sık sık açıyor.`,
    () => [
      ["Konuyu ciddiye aldın", { stress: 3, happiness: 2 }, "Ailenle uzun uzun konuştun."],
      ["Ertelemek istediğini söyledin", { stress: 2, confidence: 1 }, "Ailen anlayışla karşıladı."],
      ["Kesin bir ret verdin", { stress: 5, empathy: -2 }, "Aile içinde tartışma büyüdü."]
    ]),

  T("ev_alma", 28, 45, "friend",
    (c) => `${c.cityWord} şehrinde kiran her yıl artıyor. Bir ev almayı düşünüyorsun.`,
    () => [
      ["Ev satın aldın", { money: -2000, flag: "house", stress: 5 }, "Anahtarı aldın. Borç ve aidat yeni bir yük oldu."],
      ["Kiracı kaldın", { stress: 2 }, "Esnekliğini korudun."],
      ["Biraz daha bekledin", { discipline: 2 }, "Fiyatların düşmesini umuyorsun."]
    ], L => L.money >= 2000),

  T("sehir_is_kaybi", 30, 55, "colleague",
    (c, w) => `${c.cityWord} şehrindeki ${c.job ? c.job.title : "sektörde"} alanında işten çıkarmalar başladı.`,
    () => [
      ["İtiraz edip kaldın", { courage: 4, stress: 4 }, "Yönetimle konuşup pozisyonunu koruyabildin."],
      ["Sessizce ayrıldın", { job: "none", stress: 5, confidence: -3 }, "Yeni bir başlangıç yapman gerekiyor."],
      ["Yeni bir iş aramaya başladın", { discipline: 3, stress: 3 }, "Başvuruların sonunda kapılar açıldı."]
    ], L => !!L.job),

  T("cocuk_okul", 30, 45, "child",
    (c, w) => `${w.name}'in okulundan bir uyarı geldi. Öğretmen seninle konuşmak istiyor.`,
    (c, w) => [
      ["Okula gidip dinledin", { empathy: 4, rel: { role: "child", bond: 4 } }, "Öğretmenle uzun bir konuşma yaptın."],
      ["İş yüzünden gidemedin", { stress: 3, rel: { role: "child", bond: -3 } }, "Öğretmen bir mesaj bıraktı."],
      ["Eşinle birlikte gittiniz", { social: 2, happiness: 2 }, "Birlikte çocuğunuzun gelişimini konuştunuz."]
    ], L => activeOf(L, "child").length > 0),

  T("saglik_stres", 35, 55, "friend",
    () => "Uzun süredir uykusuz kalıyorsun. Doktor stresi azaltman gerektiğini söylüyor.",
    () => [
      ["Spor ve düzenli uyku planı yaptın", { health: 5, stress: -4 }, "Kendine bakmak sana iyi geldi."],
      ["Terapi denedin", { money: -400, stress: -6, happiness: 3 }, "Konuşmak sana rahatlatıcı geldi."],
      ["İşi biraz azalttın", { money: -200, stress: -3 }, "Biraz daha az çalışmak sana nefes aldırdı."]
    ]),

  T("girisim", 25, 45, "friend",
    (c, w) => `${w.name} ${c.cityWord} şehrinde ortak bir iş kurmanı öneriyor.`,
    (c, w) => [
      ["Ortaklığı kabul ettin", { flag: "business", courage: 4, money: -800, npc: { ...w, role: "friend", age: c.age, bond: 60, trust: 55, tag: "ortak" } }, `${w.name} ile ortak bir işletme kurdunuz.`],
      ["Ortaklığı reddettin", { stress: 1 }, "Riskten uzak durdun."],
      ["Önce plan hazırladın", { intelligence: 3, discipline: 3 }, "Detaylı bir plan çıkardın, sonra karar vereceksin."]
    ]),

  T("ekonomik_kriz", 30, 55, "friend",
    (c) => `Ülkede ekonomik dalgalanma sürüyor (${c.country}). Birikimlerin değer kaybediyor.`,
    () => [
      ["Harcamalarını kıstın", { stress: 4, discipline: 4 }, "Zor bir dönemdi ama birikimlerin büyük kısmı kaldı."],
      ["Riskli bir yatırım yaptın", { money: 3000, stress: -3 }, "Yatırım kazandırdı, şansın yaver gitti."],
      ["Aileden destek istedin", { social: 3, empathy: 3, stress: 2 }, "Birlikte zor dönemi atlattınız."]
    ]),

  T("bosanma_yaklasim", 35, 50, "spouse",
    (c, w) => `${w.name} ile aranızda uzun süredir süren gerginlik var. Konuşmak zorunda kalabilirsiniz.`,
    (c, w) => [
      ["Birlikte terapiye gittiniz", { stress: -3, rel: { role: "spouse", trust: 8 } }, "Terapi sürecinde birbirinizi daha iyi anladınız."],
      ["Konuşmaktan kaçındın", { stress: 4, rel: { role: "spouse", trust: -6 } }, "Sorunlar biriktikçe büyüdü."],
      ["Ayrılığı konuştunuz", { split: "spouse", happiness: -6 }, "Yollarınız ayrıldı."]
    ], L => !!L.spouse),

  T("gocmen_hayat", 25, 40, "friend",
    (c) => `${c.country} yaşamında dil ve kültür farkları zorlanmana neden oluyor.`,
    () => [
      ["Dil kursuna yazıldın", { intelligence: 4, discipline: 3, money: -300 }, "Dili öğrenmek sana yeni kapılar açtı."],
      ["Yerel arkadaşlar edindin", { social: 5, empathy: 2 }, "Yeni bir çevre kurdun."],
      ["Kendi topluluğunda kaldın", { stress: -2, social: 2 }, "Tanıdık insanlar sana güven verdi."]
    ], L => L.countriesLived.length > 1),

  T("siyasi_sofra", 30, 55, "parent",
    (c, w) => `Bayram sofrasında ${w.name} siyaset konusunu açtı. Herkes birbirine sert cevaplar veriyor.`,
    () => [
      ["Sakin bir tonda dinledin", { empathy: 4, social: 1 }, "Sofra gerginliği biraz yumuşadı."],
      ["Fikrini savundun", { courage: 3, stress: 4 }, "Tartışma uzadı ama fikrini net söyledin."],
      ["Konuyu değiştirdin", { social: 2, stress: -1 }, "Herkes sonunda bir şeyler yemeye geri döndü."]
    ]),

  T("deprem_uyarisi", 30, 60, "friend",
    (c) => `${c.cityWord} şehrinde deprem uyarısı yapıldı. Ailenle bir acil durum planı yapmanız gerekiyor.`,
    () => [
      ["Acil çanta hazırladın", { discipline: 4, stress: 2 }, "Her şeyi düzenli bir yere koydun."],
      ["Aileyi toplantıya çağırdın", { social: 3, empathy: 3 }, "Herkesin görevini birlikte belirlediniz."],
      ["Önemsemedin", { stress: 3 }, "Sonradan bu konuda daha dikkatli olman gerektiğini anladın."]
    ], L => QUAKE.includes(L.country) && L.age >= 30),

  T("ayrimcilik_yetiskin", 28, 55, "colleague",
    (c, w) => `İş yerinde ${w.name} senin hakkında kulağa hoş gelmeyen bir dil kullandı.`,
    (c, w) => [
      ["Yönetime bildirdin", { courage: 4, discipline: 2 }, "Yönetim konuyu ciddiye aldı."],
      ["Doğrudan konuştun", { courage: 3, stress: 3 }, "Konuşma gerginlikle geçti ama net bir sınır koydun."],
      ["Görmezden geldin", { stress: 4 }, "Bu olay uzun süre rahatsız etti."]
    ], L => !!L.job),

  T("kira_artisi", 30, 50, "friend",
    (c) => `${c.cityWord} şehrinde kira yine arttı. Ev sahibi yeni bir sözleşme istiyor.`,
    () => [
      ["Kabul ettin", { money: -300, stress: 3 }, "Bütçen biraz daha sıkıştı."],
      ["Pazarlık yaptın", { money: -100, confidence: 2 }, "Biraz indirim kopardın."],
      ["Taşınmayı düşündün", { city: "Daha uygun bir mahalle", stress: 4 }, "Yeni bir mahalleye taşınmaya karar verdin."]
    ], L => !!L.job),

  T("miras_yetiskin", 30, 55, "parent",
    (c, w) => `Uzak bir akraban öldü ve ${w.name} seninle miras konusunu konuşmak istiyor.`,
    () => [
      ["Payını aldın", { money: 2500 }, "Miras hesabına geçti."],
      ["Payını ailenle paylaştın", { money: 1200, empathy: 5 }, "Aile bağların güçlendi."],
      ["Mirası tartışmadan bıraktın", { stress: 2 }, "Paranın ailede huzuru bozmasını istemedin."]
    ]),

  /* ---------- YAŞLILIK (56+) ---------- */
  T("emeklilik_sehir", 56, 70, "friend",
    (c) => `Emekli oldun. ${c.cityWord} şehrinde kalmak mı, sakin bir yere taşınmak mı istiyorsun?`,
    () => [
      ["Şehirde kaldın", { social: 3, stress: -2 }, "Alıştığın mahallede eski dostlarınla vakit geçirdin."],
      ["Sakin bir kasabaya taşındın", { health: 3, happiness: 3, city: "Sakin bir kasaba" }, "Yeni bir ritmin ve doğanın içine girdin."],
      ["Yurt dışında yaşamayı seçtin", { courage: 3, happiness: 4, money: -1000 }, "Hayalini kurduğun bir ülkeye yerleştin."]
    ]),

  T("torun", 56, 79, "child",
    (c, w) => `${w.name} bir bebek sahibi olmuş. Yeni bir torun hayatına yeni bir anlam katıyor.`,
    (c, w) => 
