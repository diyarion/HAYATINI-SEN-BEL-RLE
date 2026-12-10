/* ===== OLAY ŞABLONLARI =====
   Yeni olay: id, tag, minAge, maxAge, once, weight, major, cooldown, from, cond(L), build(L, r) -> {text, doors}
   Kapı: D(etiket, fx, sonuç, { tag, regret, win, delay: { after, text, fx, tag } }) */

const pickJob = (L, r) => { const j = pick(r, jobsFor(L.edu)); return { title: j.title, base: j.base }; };

const EVENTS = [
  { id: "kres", tag: "kres", minAge: 3, maxAge: 5, once: true,
    build() { return { text: "Ailen seni kreşe mi göndermek, yoksa büyükannenin yanında mı bırakmak istiyor?", doors: [
      D("Kreşe gönder", { social: 4 }, "Kreşte yeni çocuklarla tanıştın. Evin dışındaki dünya seni biraz cesaretlendirdi.",
        { tag: "kres", delay: { after: 6, text: "Kreşten tanıdığın bir çocuk ilkokulda da seninle aynı sınıfa düştü.", fx: { social: 3 }, tag: "kres_arkadas" } }),
      D("Büyükannenin yanında kal", { empathy: 6, stress: -5 }, "Büyükannenin sıcaklığı seni güvende hissettirdi.",
        { tag: "buyukanne", delay: { after: 10, text: "Büyükannen yaşlandı; ona bakma sorumluluğu ailede konuşuluyor.", fx: { stress: 4 }, tag: "sorumluluk" } }),
      D("Evde anne-babanla kal", { confidence: 4, stress: 4 }, "Anne ve babanın yoğun temposu evde gerginlik yarattı, ama yakınlığınız arttı.", { tag: "ev" })
    ] }; } },

  { id: "yeni_kardes", tag: "kardes", minAge: 0, maxAge: 5, once: true,
    cond: L => npcsByRole(L, "parent").length > 0,
    build(L, r) { const nb = { ...person(L, r, "sibling"), age: 0 }; return { text: "Ailene yeni bir bebek geliyor. Evde herkes bu haberi konuşuyor.", doors: [
      D(`${nb.name} kardeşin oldu`, { npc: { ...nb, bond: 70, trust: 60, tag: "kardes" }, happiness: 5 }, "Yeni kardeşinle ilk tanışman unutulmaz bir andı.", { tag: "kardes_sevinc" }),
      D("Kıskançlık hissettin", { npc: { ...nb, bond: 30, trust: 35, tag: "kardes" }, stress: 6 }, "İlgi artık ondaydı. Bu his uzun süre kaldı.", { tag: "kiskanc" }),
      D("Ailenin ilgisini paylaştın", { npc: { ...nb, bond: 55, trust: 55, tag: "kardes" }, empathy: 5, stress: 2 }, "Bebeğe bakmak için ailenin yanında yer aldın.", { tag: "paylasti" })
    ] }; } },

  { id: "aile_butce", tag: "aile_butce", minAge: 0, maxAge: 12, weight: 1.2,
    build(L, r) { const city = `${pick(r, PLACES[rint(r, 0, 2)])}, ${L.country}`; return { text: "Ailenin maddi durumu bir süredir sarsılıyor. Evde konuşulan bir plan var.", doors: [
      D("Tasarruf modu", { stress: 4, money: 300, discipline: 2 }, "Evde herkes harcamalarını kıstı. Bu dönem sana sabır öğretti.",
        { delay: { after: 5, text: "Tasarruf alışkanlığı bu dönemde kazandığın bir disiplin oldu.", fx: { discipline: 3 }, tag: "tasarruf" } }),
      D("Taşınma kararı", { city, stress: 6, social: -3 }, "Yeni şehirde her şey yeniden başladı.",
        { tag: "tasinma", delay: { after: 8, text: "Yeni mahallende kurduğun bir dostluk hayatının ileri yıllarında önemli oldu.", fx: { social: 4 }, tag: "tasinma_dost" } }),
      D("Borç alındı", { money: 1000, stress: 8 }, "Ailen borç aldı. Rahatlama kısa sürdü.",
        { delay: { after: 4, text: "Borç taksitleri ailenin bütçesini hâlâ sıkıştırıyor.", fx: { stress: 5 }, tag: "borc" } })
    ] }; } },

  { id: "ogretmen", tag: "ogretmen_ilgi", minAge: 4, maxAge: 12, weight: 1.2,
    build(L, r) { const t = { ...person(L, r, "teacher"), age: rint(r, 25, 45) }; return { text: `${t.name} adında bir öğretmen senin sınıfta sıra dışı bir ilgi gösterdiğini fark etti.`, doors: [
      D("Öğretmeninle ilgilen", { npc: { ...t, bond: 60, trust: 60, tag: "ogretmen" }, intelligence: 4 }, "Öğretmenin seni dikkatle izlemeye başladı.",
        { tag: "ogretmen_ilgi", delay: { after: 4, text: `${t.name} sana bir yarışma duyurusu getirdi.`, fx: { flag: "competition" }, tag: "yarisma_duyuru" } }),
      D("Derse hiç ilgi göstermedim", { intelligence: -3, discipline: -4 }, "Derslere ilgin azaldı.",
        { tag: "ilgisiz", delay: { after: 4, text: "Okul notların düştü; bu ileride seçeneklerini daraltacak.", fx: { stress: 6 }, tag: "not_dustu" } }),
      D("Sanat dersine yöneldin", { flag: "art", courage: 2, empathy: 2 }, "Sanat dersi seni rahatlattı ve kendini ifade etmeni kolaylaştırdı.", { tag: "sanat" })
    ] }; } },

  { id: "okul_arkadasi", tag: "arkadas", minAge: 6, maxAge: 12, weight: 2,
    build(L, r) { const f = { ...person(L, r, "friend"), age: L.age }; return { text: `Okulda ${f.name} seninle konuşmaya başladı. Sınıfta farklı gruplar var ve hangi tarafta duracağın önemli görünüyor.`, doors: [
      D(`${f.name} ile yakınlaş`, { npc: { ...f, bond: 65, trust: 60, tag: "arkadas" }, social: 5, empathy: 3 }, `${f.name} ile okul yıllarının keyfini çıkardın.`,
        { tag: "childhood_friend_kept", delay: { after: 12, text: `Yıllar sonra ${f.name} seni hatırladı ve bir fırsattan söz etti.`, fx: { social: 3 }, tag: "kelebek" } }),
      D("Gruplardan uzak dur", { discipline: 3, stress: -2 }, "Kendi düzenini kurdun. Yalnız değildin ama dışarıdan izlemeyi tercih ettin.", { tag: "yalniz" }),
      D("Kulübe katıl", { social: 4, intelligence: 2 }, "Kulüpte yeni insanlar ve yeni ilgi alanları buldun.", { tag: "kulup" })
    ] }; } },

  { id: "soz", tag: "soz", minAge: 10, maxAge: 16, weight: 1.2,
    build() { return { text: "Annen senden bir söz istiyor: \"Bu yıl sınıfını geçeceğine söz ver.\"", doors: [
      D("Söz ver ve tut", { discipline: 4, happiness: 2 }, "Sözünü tutmak için çalıştın.",
        { tag: "soz_tutuldu", delay: { after: 3, text: "Verdiğin sözü tuttuğun için ailen sana daha fazla güveniyor.", fx: { happiness: 4 }, tag: "guven" } }),
      D("Söz verme", { stress: 2 }, "Söz vermedin. Ailede kısa bir sessizlik oldu.", { tag: "soz_verilmedi" }),
      D("Söz ver ama bozmayı göze al", { happiness: 2 }, "Söz verdin ama tutmak için yeterince çaba göstermedin.",
        { tag: "soz_bozuldu", regret: true, delay: { after: 2, text: "Verdiğin sözü tutmadın; aileyle aranızda gerginlik başladı.", fx: { stress: 6, rel: { role: "parent", bond: -8, trust: -12 } }, tag: "soz_kirilma" } })
    ] }; } },

  { id: "grup", tag: "grup", minAge: 13, maxAge: 17, weight: 2,
    build(L, r) { const f = { ...person(L, r, "friend"), age: L.age }; return { text: `Okulun popüler öğrencilerinden ${f.name} seni arkadaş grubuna davet etti. Ama bu grup derslerine pek önem vermiyor.`, doors: [
      D("Gruba katıl", { npc: { ...f, bond: 70, trust: 55, tag: "grup" }, social: 6, discipline: -6, stress: 4 }, "Grubun enerjisi hoşuna gitti, ama derslerin biraz geride kaldı.",
        { tag: "grup_uye", delay: { after: 6, text: "Grupla yaptığınız bir hata yüzünden okulda sorun yaşadın.", fx: { stress: 8, discipline: -3 }, tag: "grup_sorun" } }),
      D("Mesafeni koru", { discipline: 4, health: 2 }, "Kendi yolunu seçtin. Bazı kapılar kapandı, başka kapılar açıldı.", { tag: "mesafe" }),
      D("Başka arkadaşlar edin", { empathy: 3, social: 3, npc: { ...person(L, r, "friend"), age: L.age, bond: 60, trust: 60, tag: "arkadas" } }, "Çevren çeşitlendi. Gerçek dostlukların bir kısmı bu dönemde doğdu.", { tag: "yeni_arkadas" })
    ] }; } },

  { id: "ilk_ask", tag: "ask", minAge: 14, maxAge: 19, weight: 1.5,
    build(L, r) { const p = { ...person(L, r, "partner"), age: Math.max(14, L.age + rint(r, -2, 2)) }; return { text: `Sınıftan ${p.name} sana dikkat etmeye başladı. Kalbin hızlanıyor.`, doors: [
      D("Cesaretini topla ve konuş", { npc: { ...p, bond: 62, trust: 55, tag: "ilk_ask" }, courage: 6, happiness: 6 }, `${p.name} ile ilk gerçek konuşmanı yaptın.`, { tag: "ilk_ask_basladi" }),
      D("Biraz bekle", { discipline: 2, stress: -2 }, "Bekledin. Zamanlama bazen fırsatı da götürür.",
        { tag: "bekledi", regret: true, delay: { after: 4, text: "Beklediğin kişi başka biriyle görüşmeye başladı.", fx: { stress: 4 }, tag: "kacan_ask" } }),
      D("Sadece arkadaş kal", { empathy: 3, social: 2, npc: { ...p, role: "friend", bond: 60, trust: 60, tag: "arkadas" } }, "Arkadaşlığınız sağlam kaldı.", { tag: "arkadas_kaldi" })
    ] }; } },

  { id: "universite", tag: "universite", minAge: 18, maxAge: 19, once: true, major: true,
    build() { return { text: "Üniversite sınavı sonuçları açıklandı. Beklediğinden farklı bir sonuç aldın.", doors: [
      D("Kazandığın üniversiteye git", { edu: 3, money: -800, stress: 4, flag: "university" }, "Yeni şehir, yeni insanlar ve yeni bir eğitim dönemi.", { tag: "uni_gitti" }),
      D("Yeniden hazırlan", { discipline: 6, stress: 3 }, "Bir yıl daha çalıştın. Zorlu bir dönem oldu ama kararlılığın arttı.", { tag: "uni_hazirlik" }),
      D("Hemen çalışmaya başla", { edu: 2, money: 600, confidence: 3 }, "Erken çalışmaya başladın. Eğitimini tamamlamak aklında kaldı.",
        { tag: "erken_is", regret: true, delay: { after: 8, text: "Eğitimini tamamlamadığın için bazı kapılar kapalı kaldı.", fx: { stress: 4 }, tag: "egitim_eksik" } })
    ] }; } },

  { id: "ilk_is", tag: "is", minAge: 18, maxAge: 25, weight: 1, major: true,
    build(L, r) { const job = pickJob(L, r); return { text: `Bir işveren sana "${job.title}" pozisyonu için teklif yaptı.`, doors: [
      D("Teklifi kabul et", { job, money: 300, confidence: 4 }, `${job.title} olarak işe başladın.`, { tag: "is_basladi" }),
      D("Daha iyi bir fırsat için bekle", { discipline: 2, stress: 4 }, "Bekledin. Sonunda başka bir kapı açıldı, ama süreç seni yordu.",
        { tag: "is_bekle", regret: true, delay: { after: 3, text: "Beklediğin fırsat başka birine gitti.", fx: { stress: 3 }, tag: "is_kacti" } }),
      D("Kendi küçük işini dene", { flag: "business", courage: 5, stress: 6, money: -500 }, "Küçük bir girişim başlattın. Riskliydi ama deneyim kazandın.", { tag: "girisim" })
    ] }; } },

  { id: "eski_dost_teklif", tag: "eski_dost", from: "childhood_friend_kept", minAge: 22, maxAge: 40, once: true, major: true,
    cond: L => L.mem.some(m => m.tag === "childhood_friend_kept"),
    build(L, r) {
      const f = L.npcs.find(n => n.role === "friend") || person(L, r, "friend");
      const job = pickJob(L, r);
      return { text: `Çocukluk arkadaşın ${f.name} yıllar sonra sana bir iş teklifiyle geri döndü: "${job.title}" pozisyonu.`, doors: [
        D("Teklifi kabul et", { job, money: 500 }, `${f.name} ile yeniden iş birliğine başladınız.`, { tag: "eski_dost_is", win: true }),
        D("Nazikçe reddet", { stress: 1 }, "Teklifi reddettin. Dostluk aranızda bir mesafe kaldı.", { tag: "eski_dost_red", regret: true }),
        D("Önce bir görüşme iste", { confidence: 2, social: 2 }, "Görüşmede ikinizin de hedeflerini konuştunuz.", { tag: "eski_dost_gorusme" })
      ] };
    } },

  { id: "yurtdisi", tag: "yurtdisi", minAge: 20, maxAge: 35, weight: 1, major: true,
    build(L, r) { const other = pick(r, COUNTRIES.filter(c => c.name !== L.country)).name; return { text: `Bir şirket seni ${other} ülkesinde çalışmaya davet ediyor.`, doors: [
      D("Teklifi kabul et", { country: other, city: `Büyük bir şehir, ${other}`, flag: "abroad", courage: 4, stress: 6, money: 1500 }, `${other}'a taşındın. İlk aylar zordu, ama hayatın farklı bir yöne döndü.`, { tag: "yurtdisi_gitti", win: true }),
      D("Bulunduğun ülkede kal", { stress: -2, social: 3 }, "Tanıdık çevrende kalmayı seçtin.",
        { tag: "yurtdisi_kalindi", regret: true, delay: { after: 8, text: "Yıllar önceki yurt dışı teklifini hâlâ düşünüyorsun.", fx: { happiness: -3 }, tag: "yurtdisi_pismanlik" } }),
      D("Kendi işini kurmayı dene", { flag: "business", stress: 8, courage: 3 }, "Yurt dışı teklifi yerine kendi yolunu seçtin.", { tag: "girisim" })
    ] }; } },

  { id: "evlilik", tag: "evlilik", minAge: 24, maxAge: 38, weight: 1.2, major: true,
    cond: L => !L.spouse && activeOf(L, "partner").some(p => p.trust >= 50),
    build(L) { const p = activeOf(L, "partner")[0]; return { text: `${p.name} sana evlilikten söz etmeye başladı.`, doors: [
      D("Teklifi kabul et", { marry: true, happiness: 8, stress: 3 }, `${p.name} ile evlendin.`, { tag: "evlendi", win: true }),
      D("Biraz zaman iste", { stress: 3 }, "Bu konuyu biraz daha düşünmek istediğini söyledin.", { tag: "evlilik_ertele", regret: true }),
      D("İlişkiyi bitir", { split: "partner", happiness: -8, stress: 4 }, `${p.name} ile yollarınız ayrıldı.`,
        { tag: "ayrilik", delay: { after: 5, text: `${p.name} ortak bir arkadaşınız aracılığıyla seni hâlâ soruyor.`, fx: { happiness: 2 }, tag: "eski_sevgili" } })
    ] }; } },

  { id: "cocuk", tag: "cocuk", minAge: 24, maxAge: 42, weight: 1, major: true,
    cond: L => !!L.spouse && activeOf(L, "child").length < 3,
    build(L, r) { const c = { ...person(L, r, "child"), age: 0 }; return { text: "Hayatında yeni bir çocuk için zaman gelmiş gibi görünüyor. Bu büyük bir karar.", doors: [
      D("Çocuk sahibi olmaya karar ver", { npc: { ...c, bond: 70, trust: 70, tag: "cocuk" }, happiness: 6, stress: 6, money: -400 }, `${c.name} dünyaya geldi.`, { tag: "cocuk_dogdu", win: true }),
      D("Henüz hazır değilsin", { stress: -2 }, "Bu konuyu bir süre daha erteledin.", { tag: "cocuk_ertele", regret: true }),
      D("Evlat edinmeyi araştır", { npc: { ...c, bond: 60, trust: 60, tag: "evlat" }, empathy: 5, money: -800, happiness: 4 }, `${c.name} ailenin yeni üyesi oldu.`, { tag: "evlat_edindi" })
    ] }; } },

  { id: "isten_cikarma", tag: "is_kaybi", minAge: 25, maxAge: 55, weight: 1,
    cond: L => !!L.job,
    build() { return { text: "İşyerinde küçülme yaşanıyor. Listede senin adın da var.", doors: [
      D("İtiraz et ve görüşme iste", { courage: 4, confidence: 3, stress: 5 }, "Görüşmede ikna edici oldun. Bu sefer kalabildin, ama yorgunluk ağır bastı.", { tag: "is_savunma", win: true }),
      D("Sessizce kabul et", { job: "none", stress: 6, confidence: -4 }, "İşinden ayrıldın. Yeni bir başlangıç için zaman lazım.",
        { tag: "is_kaybetti", delay: { after: 4, text: "İşsiz geçen dönem birikimlerini eritti.", fx: { money: -1200 }, tag: "is_birikim" } }),
      D("Hemen yeni iş ara", { discipline: 3, stress: 4 }, "Yeni başvurular yaptın. Süreç seni hem yordu hem güçlendirdi.", { tag: "yeni_is_ara" })
    ] }; } },

  { id: "ekonomik_kriz", tag: "kriz", minAge: 25, maxAge: 70, weight: 0.6, major: true,
    build(L, r) { const win = r() < 0.5; return { text: "Ekonomik bir kriz ülkeyi sarsıyor. Birikimlerin erimeye başladı.", doors: [
      D("Harcamalarını kıs ve bekle", { stress: 4, discipline: 4 }, "Sıkı bir dönem geçirdin, ama birikimlerinin büyük kısmı korundu.", { tag: "kriz_bekle" }),
      D("Riskli bir yatırıma gir", { money: win ? 3000 : -2500, stress: win ? -3 : 10 },
        win ? "Yatırım kazandırdı. Cesaretin karşılığını aldı." : "Yatırım ters gitti. Birikimlerinin bir kısmını kaybettin.", { tag: "kriz_yatirim", win }),
      D("Aileye danış", { social: 3, empathy: 3, stress: 2 }, "Aileden destek aldın. Birlikte zor dönemi atlattınız.", { tag: "kriz_aile" })
    ] }; } },

  { id: "saglik_bulgu", tag: "saglik", minAge: 40, maxAge: 80, weight: 0.8,
    build() { return { text: "Yapılan kontrolde ciddi olmayan ama dikkat gerektiren bir bulgu çıktı.", doors: [
      D("Hemen tedaviye başla", { health: 5, money: -600, stress: -2 }, "Tedavi süreci başladı. Vücudun karşılık veriyor.", { tag: "tedavi" }),
      D("Ertele", { health: -6, stress: -2 }, "Bir süre erteledin. Bu sana pahalıya mal olabilir.",
        { tag: "erteledi", regret: true, delay: { after: 5, text: "Erteleme yüzünden bulgu ilerledi.", fx: { health: -5, stress: 4 }, tag: "saglik_kotu" } }),
      D("Yaşam tarzını değiştir", { health: 5, discipline: 4 }, "Beslenme ve uyku düzenini değiştirdin.", { tag: "yasam_degisti" })
    ] }; } },

  { id: "eski_dost", tag: "dost_bulusma", minAge: 40, maxAge: 79, weight: 0.8,
    cond: L => activeOf(L, "friend").length > 0,
    build(L) { const f = activeOf(L, "friend")[0]; return { text: `Yıllar önce tanıdığın ${f.name} yeniden karşına çıktı.`, doors: [
      D("Eski dostlukla yeniden başla", { rel: { role: "friend", bond: 15, trust: 10 } }, `${f.name} ile eski günleri konuştunuz.`, { tag: "dost_barisma" }),
      D("Eski anlaşmazlığı hatırlat", { rel: { role: "friend", bond: -10, trust: -15 }, stress: 6 }, "Konuşma gerginleşti ve aranız soğudu.", { tag: "dost_kirgin" }),
      D("Yeni bir iş fikri konuş", { money: 1200, confidence: 3, rel: { role: "friend", bond: 5 } }, `${f.name} ile ortak bir fikir üzerine konuştunuz.`, { tag: "dost_is" })
    ] }; } },

  { id: "torun", tag: "torun", minAge: 56, maxAge: 79, weight: 1,
    cond: L => activeOf(L, "child").length > 0,
    build(L, r) { const c = pick(r, activeOf(L, "child")); return { text: `${c.name} bir bebek sahibi olmuş. Yeni bir torun hayatına yeni bir anlam katıyor.`, doors: [
      D("Torununla vakit geçir", { happiness: 6, stress: -4 }, "Torunun gülüşü yorgunluğunu unutturdu.", { tag: "torun_ziyaret" }),
      D("Biraz mesafe koy", { happiness: -3, rel: { role: "child", bond: -6 } }, "Mesafe koymak bazı şeyleri zorlaştırdı.", { tag: "torun_mesafe" }),
      D("Ailenin yanında ol", { social: 3, empathy: 4, rel: { role: "child", bond: 5 } }, "Aileye destek olmak yeni bir denge kazandırdı.", { tag: "torun_destek" })
    ] }; } },

  { id: "ebeveyn_bakim", tag: "ebeveyn_bakim", minAge: 50, maxAge: 75, weight: 0.9,
    cond: L => activeOf(L, "parent").length > 0,
    build(L) { const p = activeOf(L, "parent")[0]; return { text: `${p.name} ciddi bir sağlık sorunu yaşıyor. Ona nasıl destek olacağına sen karar vereceksin.`, doors: [
      D("Yanında kal", { rel: { role: "parent", bond: 10, trust: 6 }, stress: 8 }, "Yanında kaldın. Yorucu ama anlamlı bir dönemdi.", { tag: "bakim" }),
      D("Uzaktan destek ol", { money: -500, rel: { role: "parent", bond: -2 } }, "Maddi destek verdin ama zamanın kısıtlıydı.", { tag: "uzaktan" }),
      D("Bakım merkezi seç", { money: -1200, stress: -2 }, "Bakım merkezi bir çözüm oldu, ama aile tartışması sürdü.",
        { tag: "bakim_merkezi", delay: { after: 3, text: "Bakım süreci ailede tartışmalara neden oluyor.", fx: { stress: 4 }, tag: "bakim_tartisma" } })
    ] }; } },

  { id: "emeklilik", tag: "emeklilik", minAge: 60, maxAge: 70, once: true,
    build() { return { text: "Emeklilik hayatına girdin. Bu dönemi nasıl değerlendireceksin?", doors: [
      D("Uzun bir seyahate çık", { money: -1000, happiness: 6 }, "Yıllardır hayalini kurduğun yolculuğa çıktın.", { tag: "seyahat" }),
      D("Gençlere mentor ol", { social: 5, confidence: 3 }, "Deneyimlerini gençlerle paylaştın.", { tag: "mentor" }),
      D("Sakin bir ritim seç", { health: 4, stress: -4 }, "Sabah yürüyüşleri ve kitaplarla sakin bir düzen kurdun.", { tag: "dinlenme" })
    ] }; } }
];

// Hiçbir olay uymazsa çıkan dolgu. 6 yaş altında oyun seçenekleri gösterilir.
const FALLBACK = {
  id: "gunluk", tag: "gunluk",
  build(L) {
    if (L.age <= 6) return { text: "Sıradan bir gün. Oyun oynamak için bol zamanın var.", doors: [
      D("Parkta oyun oyna", { health: 2, happiness: 3 }, "Parkta koşup oynadın.", { tag: "park" }),
      D("Resim çiz", { empathy: 2, happiness: 2 }, "Renklerle uğraştın, ailen resmini duvara astı.", { tag: "resim" }),
      D("Uykuya erken dal", { health: 2, stress: -2 }, "İyi bir uyku seni dinlendirdi.", { tag: "uyku" })
    ] };
    return { text: "Sıradan bir gün. Hayatının akışında kısa bir sessizlik.", doors: [
      D("Bir kitap oku", { intelligence: 2, stress: -3 }, "Sayfalar arasında kendine bir yer açtın.", { tag: "kitap" }),
      D("Arkadaşlarınla buluş", { social: 3, happiness: 3 }, "Güzel bir akşam geçirdin.", { tag: "bulusma" }),
      D("Erken yat ve kendine bak", { health: 2, discipline: 2 }, "Yorgunluğun biraz azaldı.", { tag: "dinlenme" })
    ] };
  }
};