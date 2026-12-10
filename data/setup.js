/* ===== DOĞUM SORULARI: her soru kendi yaş aralığında, mantıklı ve farklı üslupta ===== */
const STYLES = ["soru", "hikaye", "kader"];

const INTRO_TEXT = {
  soru: "Henüz doğmadın. Henüz hiçbir şey yaşamadın. Ama birazdan vereceğin kararlar, yaşayacağın bütün hayatı değiştirecek.\n\nBu dünyada nerede doğmak isterdin?",
  hikaye: "Bir kapı aralanıyor. İçeride henüz kimse yok, yalnızca ne olacağını bilmeyen bir sessizlik.\n\nBu sessizliğin ardında hangi ülke seni bekliyor?",
  kader: "Yaşamın ilk anı, hiçbir hatıranın olmadığı bir yerden başlıyor.\n\nHangi topraklarda ilk nefesini almak istersin?"
};

// age: [en küçük yaş, en büyük yaş]. Soru yalnızca o yaş aralığında sorulur.
const SETUP_VARIANTS = {
  econ: [
    { age: [0, 3], q: { soru: "Ailenin ekonomik durumu nasıl?", hikaye: "Evde para konuşulduğunda sesler nasıl değişirdi?", kader: "Kapının ardındaki hayat sana neyi öğretti?" }, doors: [
      D("Maddi açıdan rahat bir aile", { birth: { econ: 2 } }, "Büyürken ihtiyacın olan neredeyse her şey vardı."),
      D("Ortalama gelirli bir aile", { birth: { econ: 1 } }, "Ne lüks ne yoksulluk; dengeli bir evde büyüdün."),
      D("Maddi zorluklarla mücadele eden bir aile", { birth: { econ: 0 } }, "Erken yaşta paranın değerini öğrendin.")
    ] },
    { age: [0, 6], q: { soru: "Evde bütçe nasıl yönetiliyordu?", hikaye: "Ay sonu geldiğinde evde nasıl bir hava olurdu?", kader: "Her ay sonu, hayat sana hangi sınavı verirdi?" }, doors: [
      D("Her ay bir planları vardı, bütçe dengedeydi", { birth: { econ: 2 } }, "Planlı bir evde büyüdün; düzen sana sakinlik verdi."),
      D("Bazen eksik kalıyordu, ama idare ediliyordu", { birth: { econ: 1 } }, "Dengeler zaman zaman bozuldu, ama aile birlikte toparladı."),
      D("Her ay sonu bir kriz gibiydi", { birth: { econ: 0 } }, "Para kaygısı evin havasını sürekli etkiledi.")
    ] },
    { age: [3, 6], q: { soru: "Bayramlarda ne alınırdı?", hikaye: "Bayram sabahı en çok neyi beklerdin?", kader: "Bir bayram hediyesi sana neyi hatırlatırdı?" }, doors: [
      D("Bayramda her şey alınırdı", { birth: { econ: 2 } }, "Bayramlar bolluk ve neşe içindeydi."),
      D("Bütçe sınırlıydı ama mutluyduk", { birth: { econ: 1 } }, "Sınırlı imkânlarla bile güzel anılar biriktirdin."),
      D("Bayram bile sadelikle geçerdi", { birth: { econ: 0 } }, "Sade bayramlar sana değerin ne olduğunu öğretti.")
    ] }
  ],
  pedu: [
    { age: [0, 2], q: { soru: "Anne ve babanın eğitim seviyesi nasıl?", hikaye: "Evde bir soruyu kime sorardın?", kader: "Ailenin bilgisi sana hangi kapıyı aralardı?" }, doors: [
      D("İkisi de üniversite mezunu", { birth: { pedu: 3 } }, "Evde kitaplar ve merak hep vardı."),
      D("Biri lise, diğeri ortaokul", { birth: { pedu: 2 } }, "Sorular soruluyor, cevaplar aranıyordu."),
      D("Eğitimleri kısa sürdü", { birth: { pedu: 0 } }, "Sorularının çoğu cevapsız kaldı; yine de merakın sönmedi.")
    ] },
    { age: [3, 6], q: { soru: "Akşamları sana kitap ya da masal okuyan kimdi?", hikaye: "Yatmadan önce evde hangi sesler olurdu?", kader: "Uykudan önce hangi hikâyeyi dinlerdin?" }, doors: [
      D("Her akşam kitap okunurdu", { birth: { pedu: 3 } }, "Akşamlar hikâyelerle geçerdi."),
      D("Ara sıra, çoğu zaman yorgun ailem okurdu", { birth: { pedu: 2 } }, "Bazen masal, bazen sadece sessizlik vardı."),
      D("Kitap pek yoktu, ama sohbet vardı", { birth: { pedu: 1 } }, "Sohbetler sıcaktı; kitaplar biraz azdı.")
    ] },
    { age: [0, 4], q: { soru: "Ebeveynlerin okul yılları nasıl geçti?", hikaye: "Ailende ilk diploma kimin eliyle alındı?", kader: "Geçmişin izleri bugün seni nasıl etkiliyor?" }, doors: [
      D("İkisi de üniversiteye gitti", { birth: { pedu: 3 } }, "Okul ailede önemli bir yerdi."),
      D("Biri lise, diğeri ortaokul", { birth: { pedu: 2 } }, "Her biri kendi imkânı kadar okudu."),
      D("Okulu erken bıraktılar", { birth: { pedu: 0 } }, "Okulu bırakmak zorunda kalmaları seni de etkiledi.")
    ] }
  ],
  place: [
    { age: [0, 2], q: { soru: "Yaşadığın yer büyük şehir mi, küçük bir yer mi?", hikaye: "Pencereden baktığında ne görürdün?", kader: "Hangi sokaklar seni büyüttü?" }, doors: [
      D("Büyük şehir", { birth: { place: 2 } }, "Şehrin gürültüsü ve fırsatları hayatının parçası oldu."),
      D("Orta ölçekli şehir", { birth: { place: 1 } }, "Hem sakin hem hareketli bir yerdi."),
      D("Küçük bir kasaba", { birth: { place: 0 } }, "Herkesin birbirini tanıdığı bir yerde büyüdün.")
    ] },
    { age: [3, 6], q: { soru: "Mahallende seni kimler tanırdı?", hikaye: "Mahallende kimler seni selamlardı?", kader: "Yolda sana kim gülümserdi?" }, doors: [
      D("Kimse tanımazdı; şehir çok kalabalıktı", { birth: { place: 2 } }, "Kalabalıkta kendi yerini bulmayı öğrendin."),
      D("Birkaç tanıdığımız vardı", { birth: { place: 1 } }, "Küçük bir çevren vardı, ama geniş değildi."),
      D("Mahallenin herkesini tanırdım", { birth: { place: 0 } }, "Herkes birbirine bağlıydı; her şey bilinirdi.")
    ] },
    { age: [4, 6], q: { soru: "Parkta en çok nereye giderdin?", hikaye: "Hafta sonu nereye götürülmek isterdin?", kader: "Hangi yerde kendini en çok evinde hissederdin?" }, doors: [
      D("Şehrin büyük parkı, kalabalık", { birth: { place: 2 } }, "Kalabalık parkta koşmayı ve insan izlemeyi sevdin."),
      D("Mahallenin küçük bahçesi", { birth: { place: 1 } }, "Küçük bahçede komşu çocuklarla oynardın."),
      D("Köy meydanı", { birth: { place: 0 } }, "Meydanda herkes birbirini tanırdı.")
    ] }
  ],
  sib: [
    { age: [0, 2], q: { soru: "Kaç kardeşin var?", hikaye: "Evin kapısı çalındığında kim koşardı?", kader: "Hayatına kimler yön verdi?" }, doors: [
      D("Yok, tek çocuğum", { birth: { sib: 0 } }, "Ev sadece sana ait gibiydi."),
      D("Bir ağabey ya da abla", { birth: { sib: 1 } }, "Büyük bir kardeşin seni yönlendirdi."),
      D("İki büyük kardeş", { birth: { sib: 2 } }, "Kalabalık ve gürültülü bir evde büyüdün.")
    ] },
    { age: [3, 6], q: { soru: "Kardeşinle oda paylaşıyor muydunuz?", hikaye: "Kardeşinle en çok ne zaman oynardın?", kader: "Evde seni en çok kim korurdu?" }, doors: [
      D("Ayrı bir odam vardı", { birth: { sib: 0 } }, "Kendi köşen sana huzur verdi."),
      D("Bir kardeşle aynı odadaydık", { birth: { sib: 1 } }, "Paylaşmak sana erken yaşta sabır öğretti."),
      D("İki büyük kardeşle aynı odadaydık", { birth: { sib: 2 } }, "Evde hep bir sesin ve hareketin içindeydin.")
    ] },
    { age: [3, 6], q: { soru: "Evde sana en yakın kim olurdu?", hikaye: "Bir sır paylaşmak istediğinde kime giderdin?", kader: "Ailede ilk sözü kim söylerdi?" }, doors: [
      D("Anne ya da babamla çok yakındım", { birth: { sib: 0 } }, "Anne-babanla kurduğun bağ çok güçlüydü."),
      D("Ağabeyim ya da ablam yol gösterdi", { birth: { sib: 1 } }, "Büyük kardeşin sana yol gösterdi."),
      D("İki büyük kardeşim vardı, hep bir aradaydık", { birth: { sib: 2 } }, "Kardeşlerinle sürekli bir ekipti.")
    ] }
  ],
  temper: [
    { age: [0, 6], q: { soru: "Çocukken en çok hangi özelliğin öne çıkıyordu?", hikaye: "Tanıdıklar seni ilk gördüklerinde nasıl tarif ederdi?", kader: "Hangi duygu seni ilk önce yönlendirdi?" }, doors: [
      D("Cesurdun, her şeyi denerdin", { courage: 8 }, "Cesaretin çevrendekileri şaşırtıyordu."),
      D("Meraklıydın, sorular bitmezdi", { intelligence: 6 }, "Merakın seni öğrenmeye sürükledi."),
      D("Duygusaldın, herkesi kollardın", { empathy: 6, stress: 2 }, "Başkalarının duygularını hissetmek hem güzel hem yorucuydu.")
    ] },
    { age: [3, 6], q: { soru: "Oyun parkında ne yapardın?", hikaye: "Kum havuzunda en çok ne yapmayı severdin?", kader: "Kalabalığın içinde nerede durmayı severdin?" }, doors: [
      D("Herkesin ortasında oyun kurardın", { social: 6 }, "Arkadaş bulmak sana kolay gelirdi."),
      D("Köşede tek başına inşa ederdin", { intelligence: 4, social: -2 }, "Sessiz oyunlar sana düşünme alanı açtı."),
      D("Bir arkadaşınla sessizce oynardın", { empathy: 4 }, "Az ama derin bir arkadaşlığın oldu.")
    ] },
    { age: [4, 6], q: { soru: "Bir oyunda kaybedince ne yapardın?", hikaye: "Bir yarıştan sonra hangi tepkiyi verirdin?", kader: "Yenilgi seni nasıl sarsardı?" }, doors: [
      D("Hemen tekrar denerdin", { discipline: 5 }, "Her yenilgi seni daha kararlı yaptı."),
      D("Üzülür, bir süre kendini çekerdin", { stress: 5, happiness: -3 }, "Yenilgi uzun süre seni etkiledi."),
      D("Gülüp geçerdin", { happiness: 4 }, "Hayatı hafif tutmayı erken öğrendin.")
    ] }
  ],
  hobby: [
    { age: [0, 6], q: { soru: "İlk yeteneğin neydi?", hikaye: "Elinle yaptığın ilk şey neydi?", kader: "Kendini ilk kez nerede özgür hissettin?" }, doors: [
      D("Müzik: ritim ve şarkılar", { flag: "music", intelligence: 2 }, "Ritim hayatının içine girdi."),
      D("Spor: koşmak ve zıplamak", { health: 6, courage: 3 }, "Bedenin hareket etmeyi sevdi."),
      D("Resim: renkler ve çizgiler", { flag: "art", empathy: 2 }, "Renkler ve çizgiler kendini anlatmanın yolu oldu.")
    ] },
    { age: [3, 6], q: { soru: "Boş zamanlarında ne yapardın?", hikaye: "Pazar öğleden sonrası nasıl geçerdi?", kader: "Hayal kurmak için nereye giderdin?" }, doors: [
      D("Masal kitaplarına bakardım", { intelligence: 4 }, "Sayfaların arasında kendine bir dünya kurdun."),
      D("Dışarıda koşmak ve oynamak", { health: 4 }, "Hareket ve açık hava seni besledi."),
      D("Hayal kurar, çizerdim", { flag: "art" }, "Hayal gücün sanatla buluştu.")
    ] },
    { age: [4, 6], q: { soru: "Hangi oyunu en çok sevdin?", hikaye: "Hangi oyunda hiç yorulmadan oynardın?", kader: "Hangi oyun seni en çok heyecanlandırırdı?" }, doors: [
      D("Yapboz ve blok oyunları", { intelligence: 5 }, "Parçaları yerine koymak sana zevk verdi."),
      D("Koşmaca ve top oyunları", { health: 5 }, "Hareket etmek seni canlı tuttu."),
      D("Boyama ve resim", { flag: "art", empathy: 3 }, "Renklerle oynamak kendini anlatmanı kolaylaştırdı.")
    ] }
  ],
  health: [
    { age: [0, 6], q: { soru: "Çocukluğun sağlık açısından nasıl geçti?", hikaye: "Ailenin doktora gitme sıklığı nasıldı?", kader: "Bedenin sana hangi erken uyarıları verdi?" }, doors: [
      D("Neredeyse hiç hastalanmadın", { health: 8 }, "Sağlıklı bir çocukluk yaşadın."),
      D("Sık sık hastalanırdın", { health: -6, stress: 3 }, "Hastalıklar çocukluğunu gölgeledi.")
    ] },
    { age: [0, 6], q: { soru: "Ailen seni hangi konuda en çok uyarırdı?", hikaye: "Akşam yemeğinde hangi sözü hep duyardın?", kader: "Bedenine hangi kuralları öğrettiler?" }, doors: [
      D("Sağlıklı yemek yemek", { health: 4, discipline: 2 }, "Beslenme alışkanlıkların erken oturdu."),
      D("Dışarıda çok uzun kalmamak", { stress: 2, social: 2 }, "Dışarıda kalmak sana hem özgürlük hem yorgunluk getirdi.")
    ] }
  ],
  pet: [
    { age: [1, 6], q: { soru: "Evde bir hayvanın var mıydı?", hikaye: "Kapıda seni kim karşılardı?", kader: "Hangi canlı seni sessizce sakinleştirirdi?" }, doors: [
      D("Evet, bir köpek", { happiness: 5, empathy: 3, flag: "pet" }, "Köpeğin her gün seni karşıladı."),
      D("Evde hayvan yoktu", { stress: 1 }, "Sessiz bir evde büyüdün.")
    ] },
    { age: [2, 6], q: { soru: "Sokakta bir hayvana rastladığında ne yapardın?", hikaye: "Yaralı bir kuşu görsen ne yapardın?", kader: "Bir canlıya yardım etme isteği nereden gelirdi?" }, doors: [
      D("Yanına gider, ilgilenirdim", { empathy: 5 }, "Merhametin erken yaşta belirdi."),
      D("Uzak dururdum", { stress: 1 }, "Mesafeni korumayı tercih ettin.")
    ] }
  ],
  grand: [
    { age: [0, 6], q: { soru: "Büyükannen ya da büyükbaban seni nasıl büyüttü?", hikaye: "Onların evinde hangi kokuyu hatırlarsın?", kader: "Hangi bilgelik sana onlardan kaldı?" }, doors: [
      D("Sıcak ve sevgiyle", { empathy: 5, stress: -4 }, "Onların sevgisi seni hep sakinleştirdi."),
      D("Uzakta yaşıyorlardı", { confidence: -2 }, "Uzaklık seni bağımsız ama biraz yalnız büyüttü.")
    ] },
    { age: [0, 6], q: { soru: "Hafta sonları kimlerle vakit geçirirdin?", hikaye: "Ailenin büyük yemeklerinde kimler otururdu?", kader: "Ailenin geniş çevresi seni nasıl şekillendirdi?" }, doors: [
      D("Amcalarım ve halalarımla", { social: 4 }, "Geniş bir aile çevren vardı."),
      D("Sadece anne-babamla", { stress: 1 }, "Küçük ve sıcak bir çevrende büyüdün.")
    ] }
  ]
};
