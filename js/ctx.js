/* ===== ÜLKE BAĞLAMI, ŞEHİR TİPLERİ, EK ÜLKELER ===== */

// Ek ülkeler (data.js'e dokunmadan buradan ekleniyor)
COUNTRIES.push(
  { name: "Kuzey Kore", econ: 3, edu: 6, cost: 2, stab: 4, cult: "asian" },
  { name: "Amerika Birleşik Devletleri", econ: 9, edu: 8, cost: 9, stab: 7, cult: "western" }
);
Object.assign(NAMES_BY_COUNTRY, {
  "Kuzey Kore": { k: ["Hyon-ok", "Jong-hee", "Mi-ra", "Yong-hwa", "Sun-hui"], e: ["Chol-su", "Myong-ho", "Ryong-hak", "Song-ho", "Gwang-il"], last: ["Kim", "Ri", "Pak", "Jo", "Han"] },
  "Amerika Birleşik Devletleri": { k: ["Emily", "Jessica", "Ashley", "Maria", "Aaliyah", "Keisha"], e: ["James", "Michael", "Marcus", "Jamal", "Daniel", "Carlos"], last: ["Johnson", "Williams", "Brown", "Jones", "Washington", "Garcia"] }
});

// Deprem riski yüksek ülkeler
const QUAKE = ["Japonya", "Türkiye", "İran", "Şili", "Peru", "Endonezya", "Filipinler", "Meksika", "İtalya", "Kolombiya"];

// Şehir tipleri: word = kısa ad, lines = şehrin ekonomik durumu
const CITY_TYPES = {
  baskent: { word: "başkent", lines: ["Devlet kurumları ve büyük şirketler şehirde yoğun; iş bulmak kolay ama kira pahalı.", "Şehir hızlı akıyor; herkes bir yere yetişmeye çalışıyor."] },
  sanayi: { word: "sanayi", lines: ["Fabrikalar iş sağlıyor; vardiyalı çalışma ve sendikalar yaygın.", "Üretim siparişlere bağlı; iyi dönemde iş bol, kötü dönemde işten çıkarmalar başlıyor."] },
  liman: { word: "liman", lines: ["Ticaret ve nakliye işleri öne çıkıyor; limanın yoğunluğu gelir dalgalanması yaratıyor.", "Gemi ve depo işleri var; gece vardiyaları yaygın."] },
  turizm: { word: "turizm", lines: ["Turizm sezonu gelirleri belirliyor; kış aylarında iş azalıyor.", "Yaz aylarında kalabalık, kışın sessiz bir şehir."] },
  tarim: { word: "tarım", lines: ["Tarım geliri hava koşullarına bağlı; hasat dönemi her şeyin merkezinde.", "Köy pazarı ve kooperatifler günlük hayatın ortasında."] },
  universite: { word: "üniversite", lines: ["Öğrenci kiraları ve kısa süreli işler şehrin ekonomisini besliyor.", "Kütüphaneler ve kafeler gece geç saatlere kadar dolu."] },
  maden: { word: "maden", lines: ["Maden ve enerji sektörü iş sağlıyor; sektör çalkalanınca iş de çalkalanıyor.", "Uzun vardiyalar ve yüksek kazanç var, ama iş ortamı tehlikeli."] },
  teknoloji: { word: "teknoloji", lines: ["Yazılım ve yeni şirketler var; maaş yüksek ama rekabet de yüksek.", "Ofisler ve ortak çalışma alanları genç insanlarla dolu."] }
};
const CITY_BY_SIZE = {
  0: ["tarim", "turizm", "maden", "liman"],
  1: ["liman", "sanayi", "universite", "turizm", "tarim"],
  2: ["baskent", "sanayi", "teknoloji", "universite"]
};

// Her ülke için 4 bağlam cümlesi. Olay metninin başına rastgele biri eklenir.
const CTX = {
  "Japonya": ["Yoğun iş temposu ve uzun mesai aile hayatını zorlayabiliyor.", "Yaşlı nüfus artıyor; gençlerin üzerindeki sorumluluk büyüyor.", "Okul sınavları çocuklar için ciddi bir baskı kaynağı.", "Deprem hazırlığı her evin gündeminde yer alıyor."],
  "Norveç": ["Yüksek yaşam standardı var, ama şehirler arası mesafe büyük.", "Kış uzun sürüyor; açık hava aktiviteleri hayatın önemli bir parçası.", "Eğitim parasız ve kaliteli; gençler erken kendi kararını veriyor.", "Petrol geliri ekonomiyi büyük ölçüde belirliyor."],
  "Brezilya": ["Gelir eşitsizliği büyük; büyük şehirlerde yoksul mahalleler ile zengin semtler yan yana.", "Futbol ve samba günlük hayatın ayrılmaz parçası.", "Gıda ve barınma fiyatları bazı dönemlerde hızla yükseliyor.", "Kayıt dışı çalışma yaygın; sosyal güvenlik kapsamı sınırlı kalabiliyor."],
  "Almanya": ["Mesleki eğitim sistemi güçlü; işçi ve işveren ilişkileri düzenli.", "Konut fiyatları büyük şehirlerde hızla yükseliyor.", "Göçmen topluluklar ve dil öğrenimi toplumsal tartışmaların parçası.", "Kış aylarında gün ışığı kısa; ruh hali çoğu kişide etkileniyor."],
  "Kanada": ["Geniş topraklar var ama büyük şehirlerde konut fiyatları çok yüksek.", "Sağlık hizmetleri kamusal ama bekleme süreleri uzun olabiliyor.", "Çok dilli bir toplum; Fransızca ve İngilizce günlük hayatta yan yana.", "Kış sporları ve doğa gezileri sık yapılıyor."],
  "Hindistan": ["Büyük şehirler çok kalabalık; ulaşım ve konut zorlu.", "Aile bağları ve evlilik gelenekleri kararlarda çok etkili.", "Bilişim sektörü genç nüfus için önemli bir iş alanı.", "Kırsal kesimde tarım geliri yağışa bağlı kalıyor."],
  "Mısır": ["Enflasyon ve döviz kurundaki dalgalanmalar günlük harcamaları etkiliyor.", "Genç nüfus büyük; iş bulmak zor olabiliyor.", "Nil kenarındaki kentler tarih ve turizm açısından öne çıkıyor.", "Aile dayanışması maddi zorlukları hafifletmede önemli."],
  "Nijerya": ["Petrol geliri ekonomiyi belirliyor; gelir dalgalanması yaşanıyor.", "Müzik ve film endüstrisi genç insanlara yeni yollar açıyor.", "Büyük şehirlerde elektrik kesintileri günlük planları etkiliyor.", "Dini ve etnik çeşitlilik toplumsal hayatın zengin bir parçası."],
  "Arjantin": ["Enflasyon yüksek seyrediyor; birikim değer kaybedebiliyor.", "Tango ve futbol kültürü günlük sohbetlerde öne çıkıyor.", "Büyük aileler hafta sonları bir araya gelip yemek yapıyor.", "Tarım ihracatı ülkenin ekonomisinde önemli yer tutuyor."],
  "Güney Kore": ["Sınav baskısı çocukluktan itibaren hayatın merkezinde.", "Teknoloji şirketleri yüksek maaş ama yoğun mesai sunuyor.", "Konut fiyatları ve kiralar büyük şehirlerde çok yüksek.", "Yaşlı nüfus hızla artıyor; gençler ailelerine destek olmak zorunda kalabiliyor."],
  "İsveç": ["Sosyal güvenlik güçlü; iş kaybı durumunda destek var.", "Kış karanlığı uzun; insanlar iç mekânda vakit geçirmeyi seviyor.", "Eşitlik ve çevre konuları toplumsal tartışmaların başında.", "Konut kıtlığı büyük şehirlerde genç insanları zorluyor."],
  "Meksika": ["Gelir eşitsizliği büyük; kırsal ve kentsel hayat çok farklı.", "Aileler kalabalık sofralar kurar, komşular birbirini tanır.", "Göç ve uzak ülkelerde çalışan aile üyeleri yaygın.", "Güvenlik sorunları bazı bölgelerde günlük kararları etkiliyor."],
  "Kenya": ["Mobil para ve dijital ödemeler gündelik hayata girdi.", "Kırsal ve kentsel gelir farkı büyük.", "Tarım ve çay ihracatı ekonomide önemli yer tutuyor.", "Aile ve topluluk dayanışması zor dönemlerde belirleyici."],
  "Vietnam": ["Hızlı büyüyen sanayi, gençleri şehre çekiyor.", "Motosikletle şehir içi ulaşım günlük hayatın ayrılmaz parçası.", "Aile geleneği ve büyükler için saygı kararlarda etkili.", "Pirinç tarlaları kırsal ekonominin temelini oluşturuyor."],
  "Fransa": ["Kamu hizmetleri güçlü ama grev ve protestolar sık görülüyor.", "Yaz tatili ve uzun öğle molaları yaşam tarzının parçası.", "Konut ve kira fiyatları büyük şehirlerde yüksek.", "Felsefe ve sanat tartışmaları günlük sohbetlerde yer buluyor."],
  "İtalya": ["Aile işletmeleri ekonominin önemli bir parçası.", "Genç işsizlik bazı bölgelerde yüksek.", "Yemek ve aile yemekleri toplumsal hayatın merkezinde.", "Güney ile kuzey arasında ekonomik fark büyük."],
  "İspanya": ["Turizm ekonomiyi belirliyor; yaz sezonu iş getiriyor.", "Genç işsizlik yüksek; geçici işler yaygın.", "Geç saatlere kadar yemek ve sohbet kültürü var.", "Bölgesel kimlikler ve dil tartışmaları sürüyor."],
  "Portekiz": ["Turizm ve tarım ekonominin temel kaynakları arasında.", "Küçük ölçekli işletmeler ve kafeler şehrin ruhunu oluşturuyor.", "Göç veren bir ülke; çok sayıda aile yurt dışında çalışıyor.", "Kıyı kasabalarında balıkçılık hâlâ yaşayan bir gelenek."],
  "Polonya": ["Hızlı büyüyen bir ekonomi; yabancı yatırım iş sağlıyor.", "Kilise ve aile gelenekleri hayatın belirgin bir parçası.", "Emek göçü nedeniyle birçok aile yurt dışında yaşıyor.", "Kış aylarında kömür ve enerji fiyatları aileleri etkiliyor."],
  "Yeni Zelanda": ["Tarım ihracatı ekonominin ana gücü.", "Doğa turizmi ve açık hava yaşamı öne çıkıyor.", "Yerli kültür ve Maori dili eğitimde görünür biçimde yer alıyor.", "Konut fiyatları büyük şehirlerde yüksek."],
  "Avustralya": ["Maden ihracatı ekonomiyi ayakta tutuyor.", "Plaj kültürü ve açık hava etkinlikleri yaygın.", "Büyük mesafeler nedeniyle şehirler arası yolculuk zaman alıyor.", "Yaz aylarında yangın riski insanların planlarını etkiliyor."],
  "Endonezya": ["Büyük adalardan oluşan ülkede şehirler arası ulaşım zor.", "Dini gelenekler ve topluluk etkinlikleri günlük hayatta belirleyici.", "Tarım ve turizm yerel ekonomide önemli bir yer tutuyor.", "Deprem ve sel riski bazı bölgelerde sürekli gündemde."],
  "Peru": ["And Dağları'nda kırsal yaşam ile Lima'nın kalabalığı arasında büyük fark var.", "Tarım ve madencilik ekonominin temelini oluşturuyor.", "Yerli kültür ve yemek gelenekleri çok güçlü.", "Kayıt dışı iş ve esnaf kültürü yaygın."],
  "Şili": ["Maden ihracatı, özellikle bakır, ekonomide çok önemli.", "Kıyı kentleri ile çöl bölgeleri arasında yaşam tarzı çok farklı.", "Eğitim maliyetleri aileler için ciddi bir yük olabiliyor.", "Deprem bilinci okulda ve evde öğretiliyor."],
  "Finlandiya": ["Sosyal eşitlik güçlü; eğitim herkes için büyük ölçüde parasız.", "Uzun kış geceleri sauna ve iç mekân etkinlikleri ile geçiyor.", "Teknoloji ve oyun sektörü genç nüfusa iş imkânı sağlıyor.", "Göl ve orman kültürü günlük yaşamın parçası."],
  "Güney Afrika": ["Gelir eşitsizliği büyük; yoksul ve zengin mahalleler iç içe.", "Dil ve kültür çeşitliliği toplumsal hayatı zenginleştiriyor.", "İşsizlik yüksek; genç insanlar iş bulmakta zorlanabiliyor.", "Madencilik ekonominin önemli bir dayanağı."],
  "Filipinler": ["Yurt dışında çalışan aileler, evdeki gelirin büyük kısmını sağlıyor.", "Büyük aile toplantıları ve kutlamalar sık yapılıyor.", "Tayfun ve sel riski bazı bölgelerde yaşamı etkiliyor.", "Küçük esnaf ve sokak satıcıları şehirlerin ana damarı."],
  "Tayland": ["Turizm sektörü gelirlerin büyük kısmını belirliyor.", "LGBT bireyler son yıllarda daha görünür; iş ortamları da bu değişime uyum sağlıyor.", "Büyük şehirlerle kırsal alan arasında gelir uçurumu var.", "Budist gelenekleri ve aile saygısı günlük ilişkilerde öne çıkıyor."],
  "İran": ["Ekonomik yaptırımlar ithalatı ve fiyatları etkiliyor.", "Eğitimli genç nüfus yurt dışında iş aramaya yöneliyor.", "Aile ve misafirperverlik gelenekleri çok güçlü.", "Bazı bölgelerde deprem riski günlük planlara yansıyor."],
  "Türkiye": ["Enflasyon ve kira artışları aileleri zorluyor.", "Büyük aileler ve mahalle ilişkileri günlük kararlarda etkili.", "Kayıt dışı iş ve esnaf kültürü yaygın.", "Üniversite sınavı gençlerin en büyük gündemi."],
  "Etiyopya": ["Tarım ekonominin büyük kısmını oluşturuyor; kuraklık gelirleri etkileyebiliyor.", "Başkent hızla büyüyor; yeni iş fırsatları genç insanları çekiyor.", "Kahve kültürü ve aile törenleri toplumsal hayatın merkezinde.", "Kırsal bölgelerde eğitim ve sağlık hizmetine erişim sınırlı."],
  "Macaristan": ["Otomotiv ve sanayi yatırımları iş sağlıyor.", "Aile ve tarih bilinci çok güçlü.", "Genç insanlar daha iyi maaş için batı ülkelerine gidebiliyor.", "Termal kaplıcalar sosyal hayatın önemli bir parçası."],
  "Romanya": ["Emek göçü nedeniyle birçok aile uzun süre ayrı yaşıyor.", "Kırsal alanda tarım hâlâ büyük önem taşıyor.", "Sanayi ve hizmet sektörü büyük şehirlerde iş sağlıyor.", "Kış aylarında ısınma maliyetleri aileleri zorlayabiliyor."],
  "Kolombiya": ["Kahve ve çiçek ihracatı ekonomiye katkı sağlıyor.", "Müzik ve dans günlük sosyal hayatın önemli bir parçası.", "Büyük şehirlerde kırsaldan gelen göç konut sorunları yaratıyor.", "Yıllarca süren iç çatışmanın etkileri bazı bölgelerde hâlâ hissediliyor."],
  "Danimarka": ["Sosyal güvenlik güçlü; işsizlik dönemlerinde destek var.", "Bisiklet ulaşımı ve açık hava yaşamı günlük alışkanlık.", "Yüksek vergi ve yüksek yaşam standardı birlikte var.", "Eğitim ve iş hayatında denge ve iş-yaşam dengesi önemli."],
  "Kuzey Kore": ["İnternet ve yabancı yayınlara erişim resmi olarak çok sınırlı.", "Devlet kurumları hayatın birçok alanını yakından düzenliyor.", "Gıda ve enerji kıtlığı dönem dönem hissediliyor.", "Dışarıdan gizlice giren film ve kitaplar bazı evlerde saklanıyor."],
  "Amerika Birleşik Devletleri": ["Irk temelli ayrımcılık ve polis şiddeti toplumda sürekli tartışılan konular.", "Sağlık sigortası maliyetleri aileleri ciddi biçimde etkileyebiliyor.", "Eyaletler arasında eğitim ve iş fırsatları çok farklılaşıyor.", "Göçmen topluluklar ve dil engelleri günlük hayatı şekillendiriyor."]
};
