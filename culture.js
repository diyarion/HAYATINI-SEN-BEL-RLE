/* ===== KÜLTÜR KATMANI: ülkeye özel şehir, sorun, olay, evcil hayvan, oyuncak ===== */
COUNTRIES.push({ name: "Kuzey Kore", econ: 2, edu: 5, cost: 2, stab: 3, cult: "nk" });
NAMES_BY_COUNTRY["Kuzey Kore"] = { k: ["Hyang", "Sun-hee", "Mi-ran", "Ok-ju", "Kyong-hui"], e: ["Chol", "Jong-su", "Min-ho", "Yong-il", "Song-guk"], last: ["Kim", "Ri", "Pak", "Choe", "Jong"] };

const CITIES = {
  "Japonya": "Tokyo,Osaka,Kyoto,Sapporo,Fukuoka", "Norveç": "Oslo,Bergen,Tromsø,Trondheim", "Brezilya": "São Paulo,Rio de Janeiro,Salvador,Recife",
  "Almanya": "Berlin,Münih,Hamburg,Leipzig,Köln", "Kanada": "Toronto,Vancouver,Montréal,Calgary", "Hindistan": "Mumbai,Delhi,Bengaluru,Jaipur,Kolkata",
  "Mısır": "Kahire,İskenderiye,Asvan,Luksor", "Nijerya": "Lagos,Abuja,Kano,Port Harcourt", "Arjantin": "Buenos Aires,Córdoba,Rosario,Mendoza",
  "Güney Kore": "Seul,Busan,Daegu,Incheon", "İsveç": "Stockholm,Göteborg,Malmö,Uppsala", "Meksika": "Mexico City,Guadalajara,Monterrey,Oaxaca",
  "Kenya": "Nairobi,Mombasa,Kisumu,Nakuru", "Vietnam": "Hanoi,Ho Chi Minh,Da Nang,Hue", "Fransa": "Paris,Lyon,Marsilya,Toulouse,Lille",
  "İtalya": "Roma,Milano,Napoli,Torino,Palermo", "İspanya": "Madrid,Barselona,Sevilla,Valencia", "Portekiz": "Lizbon,Porto,Braga,Faro",
  "Polonya": "Varşova,Krakow,Gdańsk,Wrocław", "Yeni Zelanda": "Auckland,Wellington,Christchurch,Dunedin", "Avustralya": "Sidney,Melbourne,Perth,Brisbane",
  "Endonezya": "Cakarta,Surabaya,Bandung,Bali Denpasar", "Peru": "Lima,Cusco,Arequipa,Trujillo", "Şili": "Santiago,Valparaíso,Concepción,Antofagasta",
  "Finlandiya": "Helsinki,Tampere,Oulu,Turku", "Güney Afrika": "Johannesburg,Cape Town,Durban,Pretoria", "Filipinler": "Manila,Cebu,Davao,Quezon City",
  "Tayland": "Bangkok,Chiang Mai,Phuket,Khon Kaen", "İran": "Tahran,İsfahan,Şiraz,Tebriz", "Türkiye": "İstanbul,Ankara,İzmir,Eskişehir,Trabzon,Diyarbakır,Konya,Antalya",
  "Etiyopya": "Addis Ababa,Gondar,Hawassa,Mekele", "Macaristan": "Budapeşte,Debrecen,Szeged,Pécs", "Romanya": "Bükreş,Cluj-Napoca,Iași,Timișoara",
  "Kolombiya": "Bogotá,Medellín,Cali,Cartagena", "Danimarka": "Kopenhag,Aarhus,Odense,Aalborg", "Kuzey Kore": "Pyongyang,Hamhung,Chongjin,Wonsan"
};
function cityFor(country, r, avoid) {
  const list = (CITIES[country] || "Büyük bir şehir").split(",").filter(c => c !== (avoid || "").split(",")[0]);
  return `${pick(r, list)}, ${country}`;
}
const cityName = L => (L.city || "").split(",")[0];

/* Her ülkenin gündemindeki büyük sorun */
const PROB = {
  "Japonya": "azalan nüfus ve yaşlanan toplum", "Norveç": "pahalı yaşam ve yalnızlaşma", "Brezilya": "eşitsizlik ve Amazon ormanlarının yok edilmesi",
  "Almanya": "enerji maliyetleri ve göç tartışması", "Kanada": "konut krizi ve orman yangınları", "Hindistan": "hava kirliliği ve işsizlik",
  "Mısır": "enflasyon ve genç işsizliği", "Nijerya": "güvenlik sorunu ve elektrik kesintileri", "Arjantin": "enflasyon ve peso'nun değer kaybı",
  "Güney Kore": "aşırı çalışma ve düşük doğum oranı", "İsveç": "çete şiddeti ve konut sıkıntısı", "Meksika": "uyuşturucu şiddeti ve su kıtlığı",
  "Kenya": "kuraklık ve geçim sıkıntısı", "Vietnam": "sel felaketleri ve hızlı sanayileşme baskısı", "Fransa": "emeklilik reformu ve sokak protestoları",
  "İtalya": "genç işsizliği ve beyin göçü", "İspanya": "genç işsizliği ve kira artışları", "Portekiz": "düşük maaşlar ve kira artışları",
  "Polonya": "enerji dönüşümü ve göçmen akını", "Yeni Zelanda": "geçim maliyeti ve gençlerin yurtdışına gitmesi", "Avustralya": "orman yangınları ve konut fiyatları",
  "Endonezya": "doğal afetler ve Cakarta'nın batması", "Peru": "siyasi istikrarsızlık ve madencilik çatışmaları", "Şili": "eğitim borcu ve eşitsizlik",
  "Finlandiya": "yaşlanan nüfus ve komşu ülkelerle gerilim", "Güney Afrika": "elektrik kesintileri ve yüksek suç oranı", "Filipinler": "tayfunlar ve yoksulluk",
  "Tayland": "sel baskınları ve hane borçlarının artışı", "İran": "yaptırımlar ve enflasyon", "Türkiye": "enflasyon, pahalılık ve deprem riski",
  "Etiyopya": "kıtlık ve bölgesel çatışmalar", "Macaristan": "enflasyon ve beyin göçü", "Romanya": "yurtdışına göç ve düşük maaşlar",
  "Kolombiya": "güvensizlik ve eşitsizlik", "Danimarka": "konut fiyatları ve iklim hedefleri", "Kuzey Kore": "yaptırımlar, gıda kıtlığı ve sıkı denetim"
};

/* mk: "etiket|sonuç|stat:+n,stat:-n" biçiminde kısa kapı tanımı; move:1 = yeni şehre taşınma */
function mk(id, min, max, match, texts, sets, w = 1.5) {
  EVENTS.push({ id, min, max, w, cond: match, build(L, r) {
    const fill = s => s.replace(/\{c\}/g, L.country).replace(/\{s\}/g, cityName(L)).replace(/\{p\}/g, PROB[L.country] || "ekonomik belirsizlik");
    const doors = pick(r, sets).map(x => {
      const [a, b, c] = x.split("|"), fx = {};
      (c || "").split(",").filter(Boolean).forEach(p => { const [k, v] = p.split(":"); fx[k] = +v; });
      let res = fill(b);
      if (fx.move) { delete fx.move; fx.city = cityFor(L.country, r, L.city); res = `${fx.city.split(",")[0]} şehrine taşındın. ${res}`; }
      return D(fill(a), fx, res, { tag: id });
    });
    return { text: fill(pick(r, texts)), doors };
  } });
}
const cult = k => L => getCountry(L.country).cult === k;
const any = () => true;

/* ---- Her ülke: kendi küresel sorunu (çocuk ve yetişkin sürümü) ---- */
mk("sorun_cocuk", 5, 17, any, [
  "{c}'de herkes {p} konuşuyor. Akşam sofrasında bu konu açıldı.",
  "{s}'de okulda öğretmenin {p} hakkında bir konuşma yaptı.",
  "Mahallende {p} yüzünden bir tartışma çıktı."
], [
  ["Dikkatle dinle|Konuyu anlamaya çalıştın.|intelligence:2", "Oyuna dön|Bu yaşta kafanı yormadın.|happiness:2", "Büyüklere soru sor|Cevaplar seni düşündürdü.|empathy:2,stress:2"],
  ["Haberleri takip et|Dünyayı merak etmeye başladın.|intelligence:3,stress:2", "Arkadaşlarınla tartış|Fikirlerini savunmayı öğrendin.|confidence:3", "Umursama|Başını kaldırıp bakmadın.|stress:-1"]
], 1.8);
mk("sorun_yetiskin", 18, 75, any, [
  "{p} artık {s}'deki hayatını doğrudan etkiliyor.",
  "{c}'de {p} yüzünden işler zorlaştı. Bir karar vermen gerek.",
  "{s}'de komşuların ve iş arkadaşların {p} yüzünden gergin."
], [
  ["Mücadeleye katıl|Sesini duyurdun ama bedelini ödedin.|courage:4,stress:6,money:-300", "Şartlara uyum sağla|Kısa vadede rahat ettin, huzursuzluk kaldı.|stress:3,money:200", "Başka şehre taşın|Yeni bir düzen kurmak kolay olmadı.|move:1,stress:5,money:-500"],
  ["Birikimini koru|Harcamalarını kıstın, hayat daraldı.|discipline:3,happiness:-2,money:300", "Yeni bir iş kur|Riski göze aldın.|courage:3,stress:6,money:-800", "Gönüllü bir topluluğa katıl|Yalnız olmadığını gördün.|social:4,empathy:3,money:-100"]
], 2);

/* ---- Kültüre göre çocuk ve ergen olayları ---- */
mk("tr_mahalle", 7, 15, cult("tr"), [
  "Mahalledeki büyük çocuklar seninle dalga geçmeye başladı.",
  "Apartman önünde top oynarken bir grup seni kenara itti."
], [
  ["Üstüne gider, karşılık verirsin|Cesaretin mahallede konuşuldu.|courage:4,stress:3", "Gülüp geçer, uzaklaşırsın|Kavgasız çıktın, ama içinde bir şey kaldı.|stress:-1,discipline:2", "Ağabeyine ya da öğretmenine söylersin|Bir yetişkinin desteğini aldın.|confidence:2,social:1"],
  ["Ortak bir oyun teklif edersin|Düşman sandığın çocuk dost oldu.|social:4,empathy:2", "Başka sokakta oynarsın|Çatışmadan kaçındın, çevren daraldı.|social:-2,stress:-1", "Bir gün sonra sakin sakin konuşursun|Gerilim düştü, saygı kazandın.|confidence:3,discipline:2"]
]);
mk("tr_sinav", 12, 19, cult("tr"), [
  "Sınav sonuçları yaklaşıyor. Evde herkes seni sorguluyor.",
  "Dershane, deneme sınavları ve akraba soruları arasında sıkışıp kaldın."
], [
  ["Gece gündüz çalışırsın|Notların yükseldi, uykun kaçtı.|intelligence:4,stress:6,health:-2", "Kendi temponda çalışırsın|Dengeyi buldun.|discipline:3,stress:1", "Sınavı umursamazsın, hobine döner|Ailen endişelendi ama özgürlüğünü seçtin.|happiness:4,intelligence:-2,stress:2"]
]);
mk("asya_sinav", 10, 19, cult("asian"), [
  "Sınıfta herkes okul sonrası etüt merkezine gidiyor. Ailen de bunu bekliyor.",
  "{s}'de gelenekler ve ailenin beklentileri omuzlarında ağırlaşıyor."
], [
  ["Etüt merkezine devam et|Notların arttı, çocukluğun kısaldı.|intelligence:4,stress:5,happiness:-2", "Aileyle dürüstçe konuş|Yarı yolda anlaştınız.|confidence:3,stress:2", "Sessizce hobine zaman ayır|Gizli bir tutku geliştirdin.|happiness:3,discipline:1,stress:1"]
]);
mk("nordik_kis", 6, 17, cult("nordic"), [
  "Karlı bir gün. Okulda ders açık havada yapılacak.",
  "Uzun kış gecelerinde {s}'de ışık az, ama okul planı sabit."
], [
  ["Ormanda yürüyüşe katıl|Soğukla barışmayı öğrendin.|health:3,courage:2", "İçeride kitap oku|Kendi dünyanı kurdun.|intelligence:3,stress:-2", "Arkadaşlarla kızak kay|Kar günleri hatıran oldu.|happiness:4,social:3"]
]);
mk("latin_mahalle", 8, 17, cult("latin"), [
  "Mahallede karnaval hazırlığı var. Aynı sokakta kötü yola düşenler de var.",
  "{s}'de arkadaş grubunun bir kısmı sokak işlerine bulaşmaya başladı."
], [
  ["Karnaval grubuna katıl|Müzik ve dans seni sokaktan uzak tuttu.|happiness:4,social:3", "Okula ve spora odaklan|Zor ama doğru yolu seçtin.|discipline:4,stress:3", "Gruba yaklaş|Risk aldın, bir yandan para da girdi.|money:200,courage:2,stress:6,health:-2"]
]);
mk("mena_aile", 10, 20, cult("mena"), [
  "Bayram ve düğün sezonu. Büyük aile {s}'de toplandı ve geleceğin konuşuluyor.",
  "Ailen, üniversite için başka şehre gitmeni tartışıyor."
], [
  ["Aile kararına uy|Huzur buldun, merak içinde kaldı.|stress:-1,confidence:-1,social:3", "Kendi tercihini savun|Gerginlik çıktı ama sesin duyuldu.|confidence:4,stress:5", "Başka şehirde okumak için burs ara|Kendi yolunu zorlayarak açtın.|courage:3,intelligence:3,money:-200,move:1"]
]);
mk("afrika_okul", 7, 18, cult("african"), [
  "Okul uzak ve yürüyerek gidiyorsun. Bu dönem ücretleri artırdı.",
  "Köyde/şehrinde su ve elektrik yine kesik. Ödevini nasıl yapacaksın?"
], [
  ["Her gün yürüyerek devam et|Azmin öğretmenlerin gözüne girdi.|discipline:4,health:-1,intelligence:2", "Ailenin işine yardım et|Geçim kolaylaştı, okul geride kaldı.|money:300,intelligence:-3", "Burs için başvur|Bir fırsat kapısı aralandı.|courage:3,intelligence:3,stress:2"]
]);
mk("bati_part", 15, 22, cult("western"), [
  "Hafta sonu part-time iş teklifi var. Üniversite harcı da gündemde.",
  "Arkadaşların yurtdışı değişim programına başvuruyor."
], [
  ["İşe başla|Harçlığın oldu, vaktin daraldı.|money:500,discipline:3,social:-2", "Kredi çekip okula odaklan|Bu borç ileride yük olabilir.|intelligence:3,money:-600,stress:4", "Değişim programına başvur|Dünyanın farklı bir yüzünü gördün.|courage:3,social:3,money:-400"]
]);
mk("kk_tören", 6, 17, cult("nk"), [
  "Okulda anma törenleri ve toplu gösteri provaları yoğun. Herkes aynı şekilde davranmak zorunda.",
  "{s}'de komşular arasında dikkatli konuşulması gerektiğini küçük yaşta öğrendin."
], [
  ["Provalara tam katıl|Sınıfta saygı gördün, kendine ait zaman azaldı.|discipline:4,confidence:-2", "Sessizce idare et|Dikkat çekmeden günlerin geçti.|stress:2,discipline:2", "Yakın dostuna içini dök|Güvenin değerini ve risklerini erken öğrendin.|social:3,stress:5,empathy:2"]
]);

/* ---- Oyuncak: kaynağı ve türü her seferinde değişir ---- */
const TOYS = ["tahta bir tren", "bez bebek", "uzaktan kumandalı araba", "lego seti", "deri bir top", "bisiklet", "yapboz", "peluş ayı", "uçurtma", "çocuk gitarı", "satranç takımı"];
const SRC = ["Komşundan kalma", "Dayından hediye", "Pazardan alınan", "Doğum günü hediyesi olarak gelen", "Kardeşinden devir", "Bayram harçlığıyla alınan", "Yurtdışından gelen akrabanın getirdiği", "Elle yapılmış", "Okul kermesinden kazanılan"];
EVENTS.push({ id: "oyuncak", min: 2, max: 11, w: 1.4, build(L, r) {
  const toys = shuffle(TOYS, r).slice(0, 3), srcs = shuffle(SRC, r);
  const fxs = [{ happiness: 4, intelligence: 2 }, { happiness: 3, social: 3 }, { happiness: 5, empathy: 2 }];
  return { text: pick(r, ["Bugün sana bir oyuncak geliyor. Nereden geldiği hikâyesini belirleyecek.", "Evde bir paket var. İçinden senin için bir şey çıkacak.", "Çocukluğunun favori oyuncağı bugün belli olacak."]),
    doors: toys.map((t, i) => D(`${srcs[i]} ${t}`, fxs[i], `${srcs[i]} ${t} uzun süre en değerli eşyan oldu.`, { tag: "oyuncak" })) };
} });

/* ---- Evcil hayvan: her hayatta farklı tür, isim ve hikâye ---- */
const PETS = ["köpek", "kedi", "muhabbet kuşu", "tavşan", "hamster", "kaplumbağa", "akvaryum balığı", "papağan"];
const PNAMES = ["Pamuk", "Max", "Luna", "Zeytin", "Duman", "Mochi", "Bobo", "Fındık", "Simba", "Karamel", "Mısır", "Tarçın"];
SETUP_VARIANTS.pet[0].poolFn = (L, r) => {
  const [a, b] = shuffle(PETS, r), [n, m] = shuffle(PNAMES, r);
  const own = D(`${n} adında bir ${a} beslerdiniz`, { happiness: 4, empathy: 3, flag: "pet" }, `${n} evin küçük sakini oldu, seni her gün karşıladı.`);
  const stray = D(`Sokaktan bir ${b} sahiplendiniz: ${m}`, { happiness: 3, empathy: 4, flag: "pet" }, `${m} ailenin yeni üyesi oldu.`);
  const none = pick(r, [
    D("Evde hayvan yoktu", { stress: 1 }, "Sessiz bir evde büyüdün."),
    D("Komşunun hayvanına bakardın", { empathy: 2, social: 1 }, "Başkasının dostuyla da bağ kurulabildiğini gördün."),
    D("Evde hayvan istedin ama ailen kabul etmedi", { empathy: 1, stress: 2 }, "Beklemeyi öğrendin.")
  ]);
  return shuffle([own, stray, none], r);
};
