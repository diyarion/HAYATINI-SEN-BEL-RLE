const STYLES = ["soru", "hikaye", "kader"];

const INTRO_TEXT = {
  soru: "Henüz doğmadın. Henüz hiçbir şey yaşamadın. Ama birazdan vereceğin kararlar, yaşayacağın bütün hayatı değiştirecek.\n\nBu dünyada nerede doğmak isterdin?",
  hikaye: "Bir kapı aralanıyor. İçeride henüz kimse yok, yalnızca ne olacağını bilmeyen bir sessizlik.\n\nBu sessizliğin ardında hangi ülke seni bekliyor?",
  kader: "Yaşamın ilk anı, hiçbir hatıranın olmadığı bir yerden başlıyor.\n\nHangi topraklarda ilk nefesini almak istersin?"
};

// age: [en küçük, en büyük] yaş. Soru yalnızca bu aralıkta sorulur.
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
      D("Köşede tek başına inşa
