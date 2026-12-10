/* ===== DOĞUM SORULARI: her hayatta farklı kategoriler, farklı sıra, farklı üslup ===== */
const STYLES = ["soru", "hikaye", "kader"];

const INTRO_TEXT = {
  soru: "Henüz doğmadın. Henüz hiçbir şey yaşamadın. Ama birazdan vereceğin kararlar, yaşayacağın bütün hayatı değiştirecek.\n\nBu dünyada nerede doğmak isterdin?",
  hikaye: "Bir kapı aralanıyor. İçeride henüz kimse yok, yalnızca ne olacağını bilmeyen bir sessizlik.\n\nBu sessizliğin ardında hangi ülke seni bekliyor?",
  kader: "Yaşamın ilk anı, hiçbir hatıranın olmadığı bir yerden başlıyor.\n\nHangi topraklarda ilk nefesini almak istersin?"
};

// Her kategoride birden çok varyant var. q: üsluba göre metin. doors: D(...) kapıları.
const SETUP_VARIANTS = {
  econ: [
    { q: { soru: "Ailenin ekonomik durumu nasıl?", hikaye: "Evde para konuşulduğunda sesler nasıl değişirdi?", kader: "Kapının ardındaki hayat sana neyi öğretti?" }, doors: [
      D("Maddi açıdan rahat bir aile", { birth: { econ: 2 } }, "Büyürken ihtiyacın olan neredeyse her şey vardı."),
      D("Ortalama gelirli bir aile", { birth: { econ: 1 } }, "Ne lüks ne yoksulluk; dengeli bir evde büyüdün."),
      D("Maddi zorluklarla mücadele eden bir aile", { birth: { econ: 0 } }, "Erken yaşta paranın değerini öğrendin.")
    ] },
    { q: { soru: "Evde bütçe nasıl yönetiliyordu?", hikaye: "Ay sonu geldiğinde evde nasıl bir hava olurdu?", kader: "Her ay sonu, hayat sana hangi sınavı verirdi?" }, doors: [
      D("Her ay bir planları vardı, bütçe dengedeydi", { birth: { econ: 2 } }, "Planlı bir evde büyüdün; düzen sana sakinlik verdi."),
      D("Bazen eksik kalıyordu, ama idare ediliyordu", { birth: { econ: 1 } }, "Dengeler zaman zaman bozuldu, ama aile birlikte toparladı."),
      D("Her ay sonu bir kriz gibiydi", { birth: { econ: 0 } }, "Para kaygısı evin havasını sürekli etkiledi.")
    ] },
    { q: { soru: "Bayramlar evde nasıl geçerdi?", hikaye: "Yeni bir ayakkabı almak senin için ne anlama gelirdi?", kader: "Bir kapı açıldığında hayat seni nasıl karşılardı?" }, doors: [
      D("Bayramda her şey alınırdı", { birth: { econ: 2 } }, "Bayramlar bolluk ve neşe içindeydi."),
      D("Bütçe sınırlıydı ama mutluyduk", { birth: { econ: 1 } }, "Sınırlı imkânlarla bile güzel anılar biriktirdin."),
      D("Bayram bile sadelikle geçerdi", { birth: { econ: 0 } }, "Sade bayramlar sana değerin ne olduğunu öğretti.")
    ] }
  ],
  pedu: [
    { q: { soru: "Anne ve babanın eğitim seviyesi nasıl?", hikaye: "Evde ders çalışmak için kimden yardım isterdin?", kader: "Ailenin bilgisi sana hangi kapıyı aralardı?" }, doors: [
      D("İkisi de üniversite mezunu", { birth: { pedu: 3 } }, "Evde kitaplar ve merak hep vardı."),
      D("Biri lise, diğeri ortaokul", { birth: { pedu: 2 } }, "Sorular soruluyor, cevaplar aranıyordu."),
      D("Eğitimleri kısa sürdü", { birth: { pedu: 0 } }, "Okul seni çoğu zaman kendi başına bıraktı.")
    ] },
    { q: { soru: "Evde kitap ve okuma alışkanlığı nasıldı?", hikaye: "Akşam yemeğinde ne konuşulurdu?", kader: "Akşamları evde hangi sesler duyulurdu?" }, doors: [
      D("Her akşam kitap ve tartışma", { birth: { pedu: 3 } }, "Akşamlar fikir tartışmalarıyla geçerdi."),
      D("Ara sıra kitap, çoğunlukla televizyon", { birth: { pedu: 2 } }, "Bilgi ile eğlence dengeli bir yerde duruyordu."),
      D("Kitap pek yoktu, ama sohbet vardı", { birth: { pedu: 1 } }, "Sohbetler bazen sınırlıydı ama sıcaktı.")
    ] },
    { q: { soru: "Ebeveynlerin okul yılları nasıl geçti?", hikaye: "Ailende ilk diploma kimin eliyle alındı?", kader: "Geçmişin izleri bugün seni nasıl etkiliyor?" }, doors: [
      D("İkisi de üniversiteye gitti", { birth: { pedu: 3 } }, "Okul ailede önemli bir yerdi."),
      D("Biri lise, diğeri ortaokul", { birth: { pedu: 2 } }, "Her biri kendi imkânı kadar okudu."),
      D("Okulu erken bıraktılar", { birth: { pedu: 0 } }, "Okulu bırakmak zorunda kalmaları seni de etkiledi.")
    ] }
  ],
  place: [
    { q: { soru: "Yaşadığın yer büyük şehir mi, küçük bir yer mi?", hikaye: "Pencereden baktığında ne görürdün?", kader: "Hangi sokaklar seni büyüttü?" }, doors: [
      D("Büyük şehir", { birth: { place: 2 } }, "Şehrin gürültüsü ve fırsatları hayatının parçası oldu."),
      D("Orta ölçekli şehir", { birth: { place: 1 } }, "Hem sakin hem hareketli bir yerdi."),
      D("Küçük bir kasaba", { birth: { place: 0 } }, "Herkesin birbirini tanıdığı bir yerde büyüdün.")
    ] },
    { q: { soru: "Okula ya da işe nasıl giderdin?", hikaye: "Çocukken en sevdiğin yer neresiydi?", kader: "Her sabah hangi yoldan geçerdin?" }, doors: [
      D("Metroyla, kalabalığın içinde", { birth: { place: 2 } }, "Yolculuklar seni hızlı büyüttü."),
      D("Otobüsle, orta ölçekli şehirde", { birth: { place: 1 } }, "Şehir hem tanıdık hem canlıydı."),
      D("Yürüyerek, kasabanın içinde", { birth: { place: 0 } }, "Her yolda birini tanırdın.")
    ] },
    { q: { soru: "Sokakta kimi tanırdın?", hikaye: "Mahallende kimler seni selamlardı?", kader: "Yolda sana kim gülümserdi?" }, doors: [
      D("Hiç kimseyi; şehir çok kalabalıktı", { birth: { place: 2 } }, "Kalabalıkta kendi yolunu bulmayı öğrendin."),
      D("Birkaç tanıdığımız vardı", { birth: { place: 1 } }, "Küçük bir çevren vardı, ama geniş değildi."),
      D("Köyün herkesini tanırdım", { birth: { place: 0 } }, "Herkes birbirine bağlıydı; her şey bilinirdi.")
    ] }
  ],
  sib: [
    { q: { soru: "Kaç kardeşin var?", hikaye: "Evin kapısı çalındığında kim koşardı?", kader: "Hayatına kimler yön verdi?" }, doors: [
      D("Yok, tek çocuğum", { birth: { sib: 0 } }, "Ev sadece sana ait gibiydi."),
      D("Bir ağabey ya da abla", { birth: { sib: 1 } }, "Büyük bir kardeşin seni yönlendirdi."),
      D("İki büyük kardeş", { birth: { sib: 2 } }, "Kalabalık ve gürültülü bir evde büyüdün.")
    ] },
    { q: { soru: "Evde kaç kişi yaşardınız?", hikaye: "Kardeşlerinle yatak odasını nasıl paylaşırdın?", kader: "Kalabalık bir evde hangi sesi en çok duyardın?" }, doors: [
      D("Sadece ben ve anne-babam", { birth: { sib: 0 } }, "Sessiz ve düzenli bir evde büyüdün."),
      D("Bir kardeşle paylaşırdık", { birth: { sib: 1 } }, "Paylaşmak sana erken yaşta sabır öğretti."),
      D("İki büyük kardeşle kalabalıktık", { birth: { sib: 2 } }, "Evde hep bir sesin ve hareketin içindeydin.")
    ] },
    { q: { soru: "Evde sana en yakın kim olurdu?", hikaye: "Bir sır paylaşmak istediğinde kime giderdin?", kader: "Ailede ilk sözü kim söylerdi?" }, doors: [
      D("Yalnız büyüdüm, anne-babamla çok yakındım", { birth: { sib: 0 } }, "Anne-babanla kurduğun bağ çok güçlüydü."),
      D("Ağabeyim ya da ablam yol gösterdi", { birth: { sib: 1 } }, "Büyük kardeşin sana yol gösterdi."),
      D("İki büyük kardeşim vardı, hep bir arada", { birth: { sib: 2 } }, "Kardeşlerinle sürekli bir ekipti.")
    ] }
  ],
  temper: [
    { q: { soru: "Çocukken en çok hangi özelliğin öne çıkıyordu?", hikaye: "Tanıdıklar seni ilk gördüklerinde nasıl tarif ederdi?", kader: "Hangi duygu seni ilk önce yönlendirdi?" }, doors: [
      D("Cesurdun, her şeyi denerdin", { courage: 8 }, "Cesaretin çevrendekileri şaşırtıyordu."),
      D("Meraklıydın, sorular bitmezdi", { intelligence: 6 }, "Merakın seni öğrenmeye sürükledi."),
      D("Duygusaldın, herkesi kollardın", { empathy: 6, stress: 2 }, "Başkalarının duygularını hissetmek hem güzel hem yorucuydu.")
    ] },
    { q: { soru: "Okul bahçesinde ne yapardın?", hikaye: "Teneffüsü hangi köşede geçirirdin?", kader: "Kalabalığın içinde nerede durmayı severdin?" }, doors: [
      D("Herkesin ortasında olurdun", { social: 6 }, "Herkesle kolayca bağ kurardın."),
      D("Köşede bir kitapla otururdun", { intelligence: 4, social: -2 }, "Sessizlik sana düşünme alanı açtı."),
      D("Bir arkadaşınla sessizce oynardın", { empathy: 4 }, "Az ama derin bağların oldu.")
    ] },
    { q: { soru: "Bir oyunda kaybedince ne yapardın?", hikaye: "Bir yarışmadan sonra hangi tepkiyi verirdin?", kader: "Yenilgi seni nasıl sarsardı?" }, doors: [
      D("Hemen tekrar denerdin", { discipline: 5 }, "Her yenilgi seni daha kararlı yaptı."),
      D("Üzülür, bir süre kendini çekerdin", { stress: 5, happiness: -3 }, "Yenilgi uzun süre seni etkiledi."),
      D("Gülüp geçerdin", { happiness: 4 }, "Hayatı hafif tutmayı erken öğrendin.")
    ] }
  ],
  hobby: [
    { q: { soru: "İlk yeteneğin neydi?", hikaye: "Elinle yaptığın ilk şey neydi?", kader: "Kendini ilk kez nerede özgür hissettin?" }, doors: [
      D("Müzik: ritim ve notalar", { flag: "music", intelligence: 2 }, "Ritim hayatının içine girdi."),
      D("Spor: koşmak ve oynamak", { health: 6, courage: 3 }, "Bedenin hareket etmeyi sevdi."),
      D("Resim: renkler ve çizgiler", { flag: "art", empathy: 2 }, "Renkler ve çizgiler kendini anlatmanın yolu oldu.")
    ] },
    { q: { soru: "Boş zamanlarında ne yapardın?", hikaye: "Pazar öğleden sonrası nasıl geçerdi?", kader: "Hayal kurmak için nereye giderdin?" }, doors: [
      D("Kitap okurdum", { intelligence: 4 }, "Sayfalar arasında kendine bir dünya kurdun."),
      D("Dışarıda bisiklet ve oyun", { health: 4 }, "Hareket ve açık hava seni besledi."),
      D("Hayal kurar, çizerdim", { flag: "art" }, "Hayal gücün sanatla buluştu.")
    ] },
    { q: { soru: "Hangi dersi en çok beklerdin?", hikaye: "Zil çaldığında hangi dersin olmasını isterdin?", kader: "Hangi konu seni hiç yorulmadan dinletirdi?" }, doors: [
      D("Fen ve matematik", { intelligence: 5 }, "Mantık ve sayılar sana zevk verdi."),
      D("Beden eğitimi", { health: 5 }, "Hareket etmek seni canlı tuttu."),
      D("Sanat", { flag: "art", empathy: 3 }, "Sanat dersi sana kendini anlatma alanı açtı.")
    ] }
  ],
  health: [
    { q: { soru: "Çocukluğun sağlık açısından nasıl geçti?", hikaye: "Ailenin doktora gitme sıklığı nasıldı?", kader: "Bedenin sana hangi erken uyarıları verdi?" }, doors: [
      D("Neredeyse hiç hastalanmadın", { health: 8 }, "Sağlıklı bir çocukluk yaşadın."),
      D("Sık sık hastalanırdın", { health: -6, stress: 3 }, "Hastalıklar çocukluğunu gölgeledi.")
    ] },
    { q: { soru: "Ailen seni hangi konuda en çok uyarırdı?", hikaye: "Akşam yemeğinde hangi sözü hep duyardın?", kader: "Bedenine hangi kuralları öğrettiler?" }, doors: [
      D("Sağlıklı beslenme", { health: 4, discipline: 2 }, "Beslenme alışkanlıkların erken oturdu."),
      D("Fazla dışarıda kalma", { stress: 2, social: 2 }, "Dışarıda kalmak sana hem özgürlük hem yorgunluk getirdi.")
    ] }
  ],
  pet: [
    { q: { soru: "Evde bir hayvanın var mıydı?", hikaye: "Kapıda seni kim karşılardı?", kader: "Hangi canlı seni sessizce sakinleştirirdi?" }, doors: [
      D("Evet, bir köpek", { happiness: 5, empathy: 3, flag: "pet" }, "Köpeğin her gün seni karşıladı."),
      D("Evde hayvan yoktu", { stress: 1 }, "Sessiz bir evde büyüdün.")
    ] },
    { q: { soru: "Sokakta bir hayvana rastladığında ne yapardın?", hikaye: "Yaralı bir kuşu görsen ne yapardın?", kader: "Bir canlıya yardım etme isteği nereden gelirdi?" }, doors: [
      D("Yanına gider, ilgilenirdim", { empathy: 5 }, "Merhametin erken yaşta belirdi."),
      D("Uzak dururdum", { stress: 1 }, "Mesafeni korumayı tercih ettin.")
    ] }
  ],
  school: [
    { q: { soru: "Okul sana nasıl geldi?", hikaye: "Her sabah okul kapısına nasıl yaklaşırdın?", kader: "Okul seni nasıl dönüştürdü?" }, doors: [
      D("Sevdim, her gün heyecanla giderdim", { intelligence: 5, happiness: 3 }, "Okul senin için bir macera gibiydi."),
      D("Nefret ettim, zorunluluktu", { discipline: -4, stress: 4 }, "Okul bir yük gibi hissettirdi.")
    ] },
    { q: { soru: "Öğretmenlerinle ilişkin nasıldı?", hikaye: "Karne gününde kim seni yüreklendirirdi?", kader: "Bir öğretmenin sözü hayatına nasıl dokundu?" }, doors: [
      D("Bir öğretmenim beni yüreklendirdi", { confidence: 6 }, "O öğretmenin sözü seni güçlendirdi."),
      D("Kimse fark etmezdi", { confidence: -3 }, "Kendi başına yol bulmak zorunda kaldın.")
    ] }
  ],
  grand: [
    { q: { soru: "Büyükannen ya da büyükbaban seni nasıl büyüttü?", hikaye: "Onların evinde hangi kokuyu hatırlarsın?", kader: "Hangi bilgelik sana onlardan kaldı?" }, doors: [
      D("Sıcak ve sevgiyle", { empathy: 5, stress: -4 }, "Onların sevgisi seni hep sakinleştirdi."),
      D("Uzaktaydılar", { confidence: -2 }, "Uzaklık seni bağımsız ama yalnız büyüttü.")
    ] },
    { q: { soru: "Hafta sonları kimlerle vakit geçirirdin?", hikaye: "Ailenin büyük yemeklerinde kimler otururdu?", kader: "Ailenin geniş çevresi seni nasıl şekillendirdi?" }, doors: [
      D("Amcalarım ve halalarımla", { social: 4 }, "Geniş bir aile çevren vardı."),
      D("Sadece anne-babamla", { stress: 1 }, "Küçük ve sıcak bir çevrende büyüdün.")
    ] }
  ]
};
