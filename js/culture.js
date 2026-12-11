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
function mkDoor(x, id, L, r, fill = s => s) {
  const [a, b, c, k] = x.split("|"), fx = {};
  (c || "").split(",").filter(Boolean).forEach(p => { const [q, v] = p.split(":"); fx[q] = +v; });
  let res = fill(b);
  if (fx.move) { delete fx.move; fx.city = cityFor(L.country, r, L.city); res = `${fx.city.split(",")[0]} şehrine taşındın. ${res}`; }
  const o = { tag: id };
  if (k) { const [p, cause, text] = k.split(";"); o.risk = { p: +p, cause, text: fill(text) }; }
  return D(fill(a), fx, res, o);
}
function mk(id, min, max, match, texts, sets, w = 1.5) {
  EVENTS.push({ id, min, max, w, cond: match, build(L, r) {
    const P = probOf(L, r);
    const fill = s => s.replace(/\{c\}/g, L.country).replace(/\{s\}/g, cityName(L)).replace(/\{p\}/g, P);
    return { text: fill(pick(r, texts)), doors: pick(r, sets).map(x => mkDoor(x, id, L, r, fill)) };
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


/* ===== ÇOCUKLUK: kısa, hızlı sorular (kombinasyonla binlerce sahne) ===== */
const lc = s => s.charAt(0).toLocaleLowerCase("tr") + s.slice(1);
const KOP = ["", "Bugün ", "Hafta sonu ", "Yağmurlu bir gün ", "Sabah "];
const KWHO = ["Arkadaşın", "Kuzenin", "Komşunun çocuğu", "Sınıf arkadaşın", "Mahalleden bir çocuk", "Yeni gelen bir çocuk", "Okuldan bir arkadaşın", "Oyun arkadaşın", "Yan sıradaki çocuk", "Takım arkadaşın", "Büyük kuzenin", "Eski dostun"];
const KID = {
  y: { min: 2, max: 7, pl: ["Parkta", "Bahçede", "Evinizin önünde", "Dedenin evinde", "Sokakta", "Pazar yerinde"], s: [
    ["sana en sevdiği oyuncağı uzattı.", ["Paylaşırsın|Ortak oyun uzun sürdü.|social:3,happiness:2", "Reddedersin|Oyuncaksız kaldı, sen de yalnız.|social:-2", "Kendi oyuncağını verirsin|Takas yaptınız.|empathy:3"]],
    ["seni saklambaca çağırıyor.", ["Hemen katılırsın|Kahkahayla geçen bir oyun oldu.|happiness:4,health:2", "Biraz izlersin|Önce izleyip sonra karıştın.|confidence:1", "Annenin yanında kalırsın|Güvende kaldın.|stress:-1"]],
    ["ağlayarak yanına geldi.", ["Sarılırsın|Onu rahatlattın.|empathy:4", "Büyük birini çağırırsın|Doğru kişiye haber verdin.|intelligence:2,empathy:1", "Uzaklaşırsın|Ne yapacağını bilemedin.|stress:2"]],
    ["bir böcek bulup sana gösterdi.", ["Yakından bakarsın|Meraklı gözlerin açıldı.|intelligence:3", "Korkup kaçarsın|Kalbin hızlı attı.|courage:-1", "Onu bahçeye bırakırsın|Canlılara şefkati öğrendin.|empathy:4"]],
    ["sana annenin yasakladığı bir şekeri uzattı.", ["Yersin|Tadı güzeldi, vicdanın sıkıştı.|happiness:2,discipline:-2", "Almazsın|Sözünü tuttun.|discipline:3", "Annene söylersin|Annen sana gurur duydu.|confidence:2"]],
    ["seni yüksek bir yere tırmanmaya çağırdı.", ["Tırmanırsın|Düştün ama kalkıp güldün.|courage:4,health:-1", "Altta beklersin|Güvenli tarafta kaldın.|stress:-1", "Büyüklere haber verirsin|Zarar görmeden indiniz.|discipline:2"]],
    ["seninle resim yapmak istiyor.", ["Birlikte çizersiniz|Duvara asılan bir eser oldu.|happiness:3,empathy:2", "Kendi resmini çizersin|Kendi dünyan renklendi.|confidence:2", "Boyaları saklarsın|Bu seni yalnız bıraktı.|social:-2"]],
    ["senin kaleminin ucunu kırdı.", ["Kızarsın|Aranız bir süre soğudu.|stress:3", "Güler geçersin|Sakinliğin dikkat çekti.|empathy:3", "Yenisini isteyip ona da verirsin|Cömertliğin hatırlandı.|social:3,money:-20"]]] },
  m: { min: 8, max: 12, pl: ["Okul bahçesinde", "Sınıfta", "Kantinde", "Parkta", "Yaz kampında", "Sokakta"], s: [
    ["sınavda sana cevabını göstermeyi teklif etti.", ["Reddedersin|Kendi kâğıdına odaklandın.|discipline:4", "Bakarsın|Not geldi, vicdan kaldı.|stress:4,intelligence:-1", "Öğretmene söylersin|Dürüstlüğün seni yalnız bıraktı.|courage:3,social:-3"]],
    ["bir sır verip kimseye söylememeni istedi.", ["Sözünü tutarsın|Güvenin arttı.|empathy:3,social:2", "Başkasına anlatırsın|Sır çabuk yayıldı.|social:-4", "Bir yetişkine danışırsın|Doğru bir karar almış oldun.|intelligence:2"]],
    ["bir kavgaya karışmak için senden destek istiyor.", ["Yanında durursun|Kavga büyüdü.|courage:3,stress:5", "Ayırmaya çalışırsın|Barışmayı sen sağladın.|empathy:4,courage:2", "Uzaklaşırsın|Kendini korudun.|stress:-1"]],
    ["yerde bir cüzdan buldu.", ["Sahibini ararsınız|Dürüstlüğünüz övüldü.|discipline:3,social:2", "Parayı paylaşırsınız|Vicdanın sızladı.|money:30,stress:3", "Öğretmene verirsiniz|Sorumluluk aldın.|confidence:2"]],
    ["grup oyununa sensiz başlamış.", ["Katılmak istersin|Kabul gördün.|social:3", "Kendi oyununu kurarsın|Liderlik yaptın.|confidence:4", "Küsüp ayrılırsın|Kırgınlığın uzun sürdü.|stress:3"]],
    ["seni yeni bir kulübe çağırıyor.", ["Katılırsın|Yeni dostlar kazandın.|social:4,intelligence:1", "Düşüneceğim dersin|Karar vermeyi erteledin.|stress:1", "Reddedersin|Kendi tercihini seçtin.|discipline:1"]],
    ["seni alay edenlere karşı savundu.", ["Teşekkür edersin|Bir dostluk doğdu.|social:4,empathy:2", "Sen de onu savunursun|Karşılıklı güven oluştu.|courage:3", "Hiçbir şey demezsin|Fırsat geçti.|stress:2"]],
    ["senin başarını kıskanıyor.", ["Başarını anlatırsın|Fazla kibirlenmeden güven verdin.|confidence:3", "Ona yardım edersin|İki taraf da kazandı.|empathy:4", "Mesafe koyarsın|Bağ zayıfladı.|social:-2"]]] },
  t: { min: 13, max: 17, pl: ["Okul çıkışında", "Sokakta", "Kafede", "Parkta", "Evinizde", "Okul bahçesinde"], s: [
    ["seni geç saate kadar dışarıda kalmaya çağırıyor.", ["Gidersin|Eğlenceli, ama ailen endişelendi.|social:4,stress:4", "Erken dönersin|Hem eğlendin hem güvendeydin.|discipline:3", "Gitmezsin|Evde kalıp kitap okudun.|intelligence:2,social:-2"]],
    ["sana elektronik sigara uzattı.", ["Reddedersin|Kendi sınırını çizdin.|discipline:4,confidence:2", "Denersin|Merak yüzünden sağlığın etkilendi.|health:-3,stress:2", "Tartışırsın|Tartışma uzadı.|courage:2,social:-1"]],
    ["hakkında bir dedikodu yaymış.", ["Yüzüne söylersin|Hesaplaşma gerginleşti.|courage:4,stress:3", "Görmezden gelirsin|Dedikodu zamanla söndü.|discipline:2", "Sen de karşı bir şey yayarsın|Daha da büyüdü.|stress:5,social:-4"]],
    ["sana ilk kez hoşlandığını söyledi.", ["Sen de söylersin|İlk heyecan yaşandı.|happiness:5,social:2", "Zaman istersin|Bekledin, biraz da kaygılandın.|stress:2", "Dostluğunuzu korumak istersin|Dürüst bir cevap verdin.|empathy:3"]],
    ["seni sınav öncesi bir geziye çağırıyor.", ["Gezi seçersin|Anılar kazandın, notun düştü.|happiness:4,intelligence:-3", "Sınava çalışırsın|Notun yükseldi.|intelligence:4,stress:3", "İkisini de dengelersin|Zamanını iyi yönettin.|discipline:4"]],
    ["sana gizli bir iş teklif etti.", ["Kabul edersin|Cebine para girdi.|money:200,stress:4", "Reddedersin|Temiz kaldın.|discipline:3", "Ailene danışırsın|Bu işin riskini gördüler.|intelligence:2"]],
    ["ailesinin ona baskı yaptığını anlattı.", ["Dinlersin|Yanında olduğunu gösterdin.|empathy:5", "Çözüm önerirsin|Birlikte plan yaptınız.|intelligence:3", "Karışmazsın|Mesafeni korudun.|stress:-1"]],
    ["seninle gelecek planları yapmak istiyor.", ["Heyecanla katılırsın|Hayaller paylaşıldı.|happiness:4,social:2", "Gerçekçi konuşursun|İkiniz de ayakları yere bastı.|intelligence:3", "Kendi yolunu seçersin|Ayrı yollar çizildi.|confidence:3"]]] }
};
Object.entries(KID).forEach(([k, b]) => { for (let i = 0; i < 4; i++) EVENTS.push({ id: `kc_${k}${i}`, min: b.min, max: b.max, w: 2.4, build(L, r) {
  const [pred, doors] = pick(r, b.s), op = pick(r, KOP), pl = pick(r, b.pl), who = pick(r, KWHO);
  const head = op ? op + lc(pl) : pl;
  return { text: `${head} ${lc(who) === "arkadaşın" || true ? who.charAt(0).toLocaleLowerCase("tr") + who.slice(1) : who} ${pred}`.replace(/^./, m => m.toLocaleUpperCase("tr")), doors: shuffle(doors, r).map(x => mkDoor(x, `kc_${k}`, L, r)) };
} }); });

/* ===== 35+ RİSKLİ GECELER: tehlike en başta söylenir, her kapı ölüm riski taşır ===== */
const RT = ["Cuma gecesi", "Hafta sonu", "Yılbaşı gecesi", "Bayram öncesi", "Yağmurlu bir akşam", "Gece yarısına doğru", "Pazar sabahı", "Maaş günü"];
const RW = ["En yakın arkadaşın", "Kardeşin", "İş arkadaşın", "Eski sınıf arkadaşın", "Komşun", "Eşin ya da sevgilin", "Patronun", "Çocukluk dostun", "Kuzenin", "Mahalle arkadaşın"];
const RO = ["bir partiye", "yeni açılan bir mekâna", "şehir dışında bir kamp ateşine", "eski dostların toplandığı bir geceye", "bir düğün sonrası eğlenceye", "iş sonrası bir buluşmaya", "kısa bir yolculuğa", "bir festivale", "bir doğum günü kutlamasına", "gece yarısı bir sürprize"];
// [tehlike, ölüm nedeni, risk, riskli kapı, temkinli kapı, güvenli kapı, ölüm metni]
const RD = [
  ["Yola çıkacak sürücü içki içmiş.", "trafik kazası", .2, "Onunla arabaya binersin", "Taksi çağırırsın", "Gitmezsin", "Yolda araç kontrolden çıktı ve hayatın bir anda sona erdi."],
  ["Yollar buz tutmuş ve sürücü hızlı gitmeyi seviyor.", "trafik kazası", .15, "Yine de gidersin", "Yavaş gitmesini şart koşarsın", "Yolculuğu ertelersin", "Buzlu yolda araç savruldu ve geri dönemedin."],
  ["Sürücü iki gündür uyumadı.", "trafik kazası", .15, "Arkada uyursun", "Direksiyonu sen alırsın", "Otobüsle gidersin", "Sürücü direksiyonda daldı; araç yoldan çıktı."],
  ["Tekne fazla kalabalık ve can yeleği yok.", "boğulma", .18, "Tekneye binersin", "Kıyıdan izlersin", "Gitmezsin", "Tekne alabora oldu ve sudan çıkamadın."],
  ["Karanlıkta bilmediğiniz bir koyda denize girmek istiyorlar.", "boğulma", .15, "Sen de girersin", "Kıyıda beklersin", "Hiç yaklaşmazsın", "Akıntı seni açığa çekti ve geri dönemedin."],
  ["Gece yarısı uçurum kenarında fotoğraf çekmek istiyorlar.", "yüksekten düşme", .16, "Sen de kenara gidersin", "Güvenli noktadan çekersin", "Aşağıda beklersin", "Ayağın kaydı ve düşerken hayatın sona erdi."],
  ["Mekân eski bir bina, çıkışlar kapalı ve çok kalabalık.", "yangın", .14, "İçeri girersin", "Kapının yanında durursun", "İçeri girmezsin", "Bir kıvılcım büyüdü, çıkışı bulamadın."],
  ["Dağ yolunda fırtına uyarısı var ama yola devam etmek istiyorlar.", "dağda mahsur kalma", .14, "Yola çıkarsın", "Erken dönersin", "Hiç çıkmazsın", "Fırtına sizi yolda yakaladı ve geri dönemedin."],
  ["Sokak köşesinde bir kavga çıkmak üzere ve kalabalık sertleşiyor.", "bıçaklı saldırı", .14, "Araya girersin", "Uzaklaşıp polisi ararsın", "Hemen eve dönersin", "Kavga büyüdü, bir bıçak darbesi hayatını aldı."],
  ["Biri sadece bir tane diyerek bilmediğin bir hap uzatıyor.", "aşırı doz", .16, "Denersin", "Reddedip yanında beklersin", "Hemen ayrılırsın", "İçtiğin madde vücudunun kaldıramayacağı kadar ağırdı."],
  ["Göğsünde bir süredir sıkışma var ama kimseye söylemedin.", "kalp krizi", .15, "Önemsemeden gidersin", "Gidip erken dönersin", "Doktora gidersin", "Eğlence sırasında kalbin dayanamadı."],
  ["Motosiklet sahibi kask takmıyor ve seni de arkaya çağırıyor.", "trafik kazası", .17, "Arkaya binersin", "Kendi kaskınla binersin", "Yürüyerek gidersin", "Motosiklet kayarak devrildi."],
  ["Evde gaz kokusu var ama ev sahibi geçer diyor.", "gaz zehirlenmesi", .15, "Uyuyup yatarsın", "Pencereleri açıp beklersin", "Evi hemen terk edersin", "Gece gaz odaya yayıldı ve uyanamadın."],
  ["Sel uyarısı verilmiş ama yol hâlâ açık görünüyor.", "sel", .15, "Yola çıkarsın", "Yüksek bir yerde beklersin", "Evde kalırsın", "Su yolu bastı ve araçla birlikte sürüklendin."],
  ["Sokak satıcısından alınan yemek bozuk kokuyor.", "gıda zehirlenmesi", .1, "Yersin", "Az bir şey yersin", "Yemezsin", "Zehirlenme ağırlaştı, hastaneye yetişemedin."],
  ["Tanımadığın biri gece yarısı seni arabasına çağırıyor.", "saldırı", .13, "Binersin", "Bir arkadaşınla birlikte binersin", "Başka yol ararsın", "Yolculuk kötü bitti ve geri dönemedin."]
];
const R_OK = {
  r: ["Şans yanındaydı; atlattın ama içinde bir korku kaldı.|stress:6,courage:2", "Kıl payı kurtuldun; bunu uzun süre unutamadın.|stress:5,discipline:-1"],
  m: ["Önlem aldın; sağ salim döndün ama gerginsin.|stress:2,discipline:2", "Temkinli davrandın ve sorun çıkmadı.|discipline:3,stress:1"],
  s: ["Güvende kaldın; ertesi gün olanları duyunca iyi ki dedin.|discipline:3,social:-2", "Eğlenceyi kaçırdın ama kendini korudun.|stress:-1,social:-1"]
};
for (let i = 0; i < 2; i++) EVENTS.push({ id: `risk${i}`, min: 35, max: 90, w: 0.55, build(L, r) {
  const T = pick(r, RT), W = pick(r, RW), O = pick(r, RO), d = pick(r, RD), fmtI = rint(r, 0, 2);
  const text = fmtI === 0 ? `${T}, ${W.toLowerCase() === "" ? W : W} seni ${O} çağırıyor. ${d[0]}`
    : fmtI === 1 ? `${W} ${lc(T)} seni ${O} götürmek istiyor. ${d[0]}` : `${d[0]} Yine de ${lc(W)} seni ${O} çağırıyor.`;
  const mk3 = (label, p, kind) => { const [res, fx] = pick(r, R_OK[kind]).split("|"); return `${label}|${res}|${fx}|${p};${d[1]};${d[6]}`; };
  const raw = [mk3(d[3], d[2], "r"), mk3(d[4], Math.max(.02, d[2] * .3), "m"), mk3(d[5], .01, "s")];
  return { text, doors: shuffle(raw, r).map(x => mkDoor(x, `risk${i}`, L, r)) };
} });
const SCENE_COMBOS = () => Object.values(KID).reduce((n, b) => n + b.s.length * b.pl.length * KWHO.length * KOP.length, 0) + RT.length * RW.length * RO.length * RD.length * 3;
