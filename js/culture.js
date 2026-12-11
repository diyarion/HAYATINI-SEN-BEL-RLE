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
const probOf = (L, r) => pick(r, (PROB[L.country] || "ekonomik belirsizlik").split(/, | ve /));
function mk(id, min, max, match, texts, sets, w = 1.5) {
  EVENTS.push({ id, min, max, w, cond: match, build(L, r) {
    const P = probOf(L, r);
    const fill = s => s.replace(/\{c\}/g, L.country).replace(/\{s\}/g, cityName(L)).replace(/\{p\}/g, P);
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

/* ---- Her ülkenin sorunları: farklı tarz, farklı sorun, farklı kapılar ---- */
mk("sorun_haber", 5, 17, any, ["Evde herkes {p} konuşuyor. Sofrada sessizlik var.", "{c}'de {p} yüzünden haberler gece geç saate kadar açık."], [["Dikkatle dinle|Konuyu anlamaya çalıştın.|intelligence:2", "Oyuna dön|Bu yaşta kafanı yormadın.|happiness:2", "Büyüklere soru sor|Cevaplar seni düşündürdü.|empathy:2,stress:2"]], .8);
mk("sorun_okul", 6, 17, any, ["Okulda {p} yüzünden program değişti. Öğretmenler endişeli.", "{s}'de {p} yüzünden okula gelmeyen arkadaşların oldu."], [["Öğretmene yardım et|Sorumluluk almayı öğrendin.|discipline:3,empathy:2", "Evde kendi başına çalış|Zor ama öğretici bir dönem oldu.|intelligence:3,stress:3", "Boş zamanı arkadaşlarla geçir|Kısa süreli eğlence, uzun süreli geri kalma.|happiness:3,intelligence:-1"]], .8);
mk("sorun_aile", 5, 17, any, ["Ailen {p} yüzünden gece geç saatlere kadar fısıldaşıyor."], [["Yanlarına gidip sor|Seni dinlemeleri güven verdi.|confidence:3,stress:2", "Odanda sessizce bekle|Kaygıyı içinde taşıdın.|stress:4", "Küçüklerle oyun oynayıp onları oyala|Aile içinde rolünü bulmaya başladın.|empathy:3,social:2"]], .8);
mk("sorun_mahalle", 8, 17, any, ["{s}'de komşular {p} için toplantı yapıyor, sen kapıdan dinliyorsun."], [["Toplantıya katıl|Küçük yaşta bir sesin oldu.|courage:3,social:2", "Çocuklarla dayanışma kutusu kur|İnsanlar senden etkilendi.|empathy:4,social:3,money:-50", "Eve dön, uzak dur|Kimseyle çatışmadın, bir şey de değişmedi.|stress:-1"]], .8);
mk("sorun_gundem", 12, 17, any, ["İnternette {p} hakkında büyük bir tartışma çıktı ve arkadaşların taraf tutuyor."], [["Fikrini yazarsın|Görüşün çok kişiyi etkiledi, bir kısmını da kızdırdı.|courage:3,stress:3,social:1", "Haberi doğrulamaya çalışırsın|Gerçeği aramak sana alışkanlık oldu.|intelligence:4", "Telefonu kapatırsın|Huzurlu bir akşam geçirdin.|stress:-3"]], .8);
mk("sorun_is", 18, 65, any, ["{p} yüzünden işyerinde küçülme konuşuluyor.", "{c}'de {p} sektörünü de vurdu. Patron toplantı çağırdı."], [["Zam ve güvence iste|Pazarlık gücünü denedin.|courage:3,stress:4,money:200", "Ek iş bul|Daha çok kazandın, daha az uyudun.|money:600,health:-2,stress:4", "Sessizce çalışmaya devam et|Güvende kaldın ama içinde sorular birikti.|stress:2,discipline:2"]], .9);
mk("sorun_para", 18, 105, any, ["{p} yüzünden aylık giderler hızla arttı.", "Market ve fatura faturaları {p} yüzünden yine yükseldi."], [["Kemer sıkarsın|Harcamaların azaldı, hayat da daraldı.|discipline:3,happiness:-2,money:300", "Borç alırsın|Rahatladın ama taksitler arttı.|money:800,stress:6", "Daha ucuz bir şehre taşınırsın|Yeni bir düzen kurdun.|move:1,money:-500,stress:5"]], .9);
mk("sorun_aile_y", 22, 105, any, ["{p} yüzünden ailenle aranda gerginlik arttı."], [["Aile toplantısı yaparsın|Dertleşmek yükü hafifletti.|empathy:3,social:2,stress:-1", "Sorumluluğu üstlenirsin|Aileni ayakta tuttun, kendin yoruldun.|discipline:3,stress:6", "Mesafe koyarsın|Kendi huzurun için sınır çizdin.|stress:-2,social:-3"]], .9);
mk("sorun_sehir", 18, 105, any, ["{s}'de {p} artık sokakta da hissediliyor.", "Mahallende {p} yüzünden bir tartışma büyüdü."], [["Gönüllü bir inisiyatife katılırsın|Sesin duyuldu, vaktin azaldı.|courage:4,social:3,stress:4", "Uyum sağlar, kendi işine bakarsın|Kısa vadede rahat ettin.|stress:1", "Başka bir şehre gidersin|Başka yerde yeniden başladın.|move:1,stress:5,money:-400"]], .9);
mk("sorun_saglik", 30, 105, any, ["{p} sağlığını da etkilemeye başladı."], [["Doktora gidersin|Erken önlem aldın.|health:4,money:-200", "Hayatını sadeleştirirsin|Daha bilinçli yaşadın.|health:3,discipline:3,happiness:1", "Görmezden gelirsin|Sorun sessizce büyüdü.|health:-5,stress:4"]], .9);

/* ---- Yaşa uygun genel olaylar: sıradan günü nadir tutar ---- */
mk("ilk_adim", 1, 3, any, ["İlk adımlarını atma zamanın geldi."], [["Tutunarak yürürsün|Düşe kalka ilerledin.|health:2,discipline:2", "Emeklemeye devam edersin|Acele etmeden büyüdün.|happiness:2", "Birden bırakıp koşarsın|Cesaretin ilk kez kendini gösterdi.|courage:3"]]);
mk("ilk_kelime", 1, 3, any, ["Ağzından ilk kelime çıkmak üzere."], [["Annene seslenirsin|Evde sevinç çığlıkları duyuldu.|happiness:3,empathy:1", "Babana seslenirsin|Babanın gözleri doldu.|happiness:3,empathy:1", "Bir hayvanı taklit edersin|Herkes kahkahaya boğuldu.|happiness:4,social:1"]]);
mk("karanlik", 2, 6, any, ["Gece karanlık odada bir gölge gördün.", "Uyku saatinde odanın köşesinden bir ses geldi."], [["Annene koşarsın|Güvende hissettin.|stress:-2,empathy:1", "Yorganı başına çekersin|Sabaha kadar korkuyla bekledin.|stress:3", "Işığı açıp bakarsın|Korkunun sandığın gibi olmadığını gördün.|courage:4"]]);
mk("oyun_arkadasi", 3, 8, any, ["Parkta senden biraz büyük bir çocuk oyuna çağırdı.", "Bahçede yeni bir çocuk oyuncağını seninle paylaşmak istiyor."], [["Hemen katılırsın|Yeni bir arkadaş edindin.|social:4,happiness:2", "Önce izlersin|Biraz bekleyip sonra karıştın.|confidence:1,intelligence:1", "Annenin yanında kalırsın|Kendini güvende hissettin ama oyuna girmedin.|stress:-1,social:-1"]]);
mk("masal", 3, 8, any, ["Uyumadan önce bir masal dinleyeceksin."], [["Kahramanın cesur olduğu masalı seçersin|Cesaret hayal gücünle büyüdü.|courage:3,intelligence:1", "Hayvanların konuştuğu masalı seçersin|Doğaya olan sevgin arttı.|empathy:3", "Ailenin kendi hikâyesini dinlersin|Köklerini ilk kez duydun.|happiness:3,social:1"]]);
mk("ates", 1, 7, any, ["Gece yarısı ateşin çıktı. Evde herkes uyandı."], [["Annenin kucağında beklersin|Sabaha kadar yanındaydı.|health:-2,happiness:2", "Hastaneye gidilir|Erken önlem alındı.|health:2,money:-100", "Eski bir halk ilacı denenir|Ailenin geleneği kendini gösterdi.|health:-1,social:1"]]);
mk("dogum_gunu", 2, 14, any, ["Bugün doğum günün. Evde bir hareketlilik var."], [["Arkadaşlarla küçük bir parti|Evde kahkaha eksik olmadı.|happiness:4,social:3", "Aileyle sessiz bir akşam|Yakın bağlar güçlendi.|empathy:2,happiness:2", "Sürpriz hediyeyi merak edersin|Beklenmedik bir hediye aldın.|happiness:3,confidence:1"]]);
mk("kayip_esya", 7, 14, any, ["Okulda çok değer verdiğin bir eşyan kayboldu."], [["Sınıfı tek tek ararsın|Israrın sonuç verdi.|discipline:3,stress:1", "Öğretmene söylersin|Bir yetişkin sorumluluğu aldı.|confidence:1,social:1", "Vazgeçersin|Kaybı kabullenmeyi öğrendin.|stress:2,empathy:1"]]);
mk("kopya", 9, 17, any, ["Sınavda yan sıradaki arkadaşın kopya çekiyor ve sana işaret ediyor."], [["Reddedip kendi kâğıdına bakarsın|Doğru bildiğin yolda kaldın.|discipline:4,confidence:2", "Bakıp cevap alırsın|Not geldi, vicdan kaldı.|stress:4,intelligence:-1", "Öğretmene söylersin|Dürüstlüğün bazı arkadaşlarını uzaklaştırdı.|courage:3,social:-3"]]);
mk("yaz_tatili", 6, 15, any, ["Yaz tatili başladı. Üç ay boyunca ne yapacaksın?"], [["Köydeki akrabaların yanına gidersin|Doğada özgür bir yaz geçirdin.|health:3,happiness:3", "Spor kursuna yazılırsın|Beden ve disiplin kazandın.|health:3,discipline:3", "Evde kitap ve oyunla vakit geçirirsin|Hayal gücün gelişti.|intelligence:3,stress:-1"]]);
mk("ilk_telefon", 10, 16, any, ["Ailen sana ilk telefonunu veriyor."], [["Oyunlara dalarsın|Vaktin eridi ama eğlendin.|happiness:3,discipline:-3", "Videolardan bir şeyler öğrenirsin|Merakın yeni kapılar açtı.|intelligence:4", "Arkadaşlarla yazışırsın|Bağların sıklaştı.|social:4"]]);
mk("meslek_hayal", 12, 17, any, ["Okulda bir kariyer günü düzenlendi. Hangi mesleği düşündün?"], [["Doktor ya da mühendislik gibi güvenli bir yol|Aileni memnun eden bir hedef.|intelligence:3,stress:3", "Sanat, spor ya da müzik|Daha zor ama içten bir yol.|happiness:4,confidence:2,stress:2", "Henüz bilmiyorsun|Beklemek de bir seçimdir.|stress:-1"]]);
mk("arkadas_kavga", 11, 17, any, ["En yakın arkadaşınla bir yanlış anlaşılma yüzünden aran bozuldu."], [["İlk adımı sen atarsın|Barıştınız, bağınız güçlendi.|empathy:3,social:2", "Ondan özür beklersin|Mesafe uzun sürdü.|stress:3,social:-2", "Yeni bir gruba yönelirsin|Çevren değişti.|social:2,confidence:1"]]);
mk("yaz_isi", 15, 17, any, ["Yaz için bir işyerinde çalışma teklifi aldın."], [["Kabul edersin|İlk kazancın seni gururlandırdı.|money:300,discipline:3,stress:2", "Gönüllü bir yerde çalışırsın|Para yok ama deneyim var.|empathy:3,social:2", "Tatilin tadını çıkarırsın|Özgür bir yaz geçirdin.|happiness:4"]]);
mk("terfi", 22, 60, any, ["İş yerinde yeni bir sorumluluk teklifi geldi."], [["Kabul edersin|Maaş arttı, uyku azaldı.|money:700,stress:5,confidence:2", "Reddedersin|Kendi dengeni korudun.|happiness:2,stress:-2", "Şartlarını konuşursun|Pazarlık sonucu hem para hem zaman kazandın.|confidence:3,money:300"]], 1.2);
mk("dugun", 20, 50, any, ["Yakın bir arkadaşın düğün davetiyesi gönderdi."], [["Hediye alıp gidersin|Güzel bir gece oldu.|social:3,money:-150", "Dürüst bir mektup gönderirsin|İçten bir bağ kurdun.|empathy:3", "Mazeret bulursun|Bağın zayıfladı.|social:-3,money:100"]]);
mk("hobi_yeni", 18, 105, any, ["Hayatına renk katacak yeni bir hobi arıyorsun."], [["Müzik aleti öğrenirsin|Sabrını ve zevkini keşfettin.|happiness:4,discipline:2,money:-100", "Bir spor kulübüne girersin|Beden ve sosyal çevre güçlendi.|health:3,social:3", "Bahçe ya da el işi|Sessiz bir huzur buldun.|stress:-4,happiness:2"]]);
mk("tukenmislik", 22, 65, any, ["Aylardır yorgunsun ve hiçbir şeyden zevk almıyorsun."], [["İzin alıp dinlenirsin|Biraz toparlandın.|stress:-5,money:-300", "Profesyonel destek alırsın|Duygularını adlandırmayı öğrendin.|stress:-4,health:2,money:-200", "Hiçbir şey yokmuş gibi devam edersin|Yük birikti.|stress:5,health:-3"]], 1.1);
mk("komsu_sorun", 22, 105, any, ["Komşunla ortak alan yüzünden aranda gerginlik var."], [["Sakin sakin konuşursun|Sorun çözüldü, sen de saygı gördün.|empathy:2,social:2", "Yönetime şikâyet edersin|Kural kazandı, ilişki soğudu.|stress:2,social:-2", "Görmezden gelirsin|Gerginlik sessizce kaldı.|stress:3"]]);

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
