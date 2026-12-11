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
    d: c
