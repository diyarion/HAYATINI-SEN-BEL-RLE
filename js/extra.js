/* ===== DOĞUM SORULARI GENİŞLETME: engine.js'den SONRA yüklenir ===== */
(function () {

  const ANIMALS = [
    ["köpek", "Onu her sabah sen gezdirdin."],
    ["kedi", "Pencere kenarında uyumayı çok severdi."],
    ["kuş", "Sabahları ötüşüyle seni uyandırdı."],
    ["balık", "Akvaryumunu her hafta temizledin."],
    ["tavşan", "Marulunu sen topladın."],
    ["hamster", "Gece çarkında koştuğunu dinlerdin."],
    ["kaplumbağa", "Bahçede yavaş yavaş dolaşırdı."],
    ["keçi", "Köy yolunda onu sen otlatırdın."],
    ["tavuk", "Sabahları yumurtasını sen toplardın."],
    ["papağan", "Sana birkaç kelime öğretti."],
    ["kanarya", "Kafesini güneşli pencereye koyardın."],
    ["kertenkele", "Duvarda gizlenip seni izlerdi."],
    ["kuzu", "Bayramda ailecek ona bakmıştınız."],
    ["inek", "Sabahları sütünü birlikte sağardınız."],
    ["at", "Ahırda ona her gün sen bakardın."]
  ];

  SETUP_VARIANTS.pet = [{
    age: [1, 9],
    q: { soru: "Evde bir hayvanın var mıydı?", hikaye: "Eve geldiğinde seni kim karşılardı?", kader: "Hangi canlı seni sessizce sakinleştirirdi?" },
    pool: [
      ...ANIMALS.map(([a, res]) => D(`Evde bir ${a} vardı`, { happiness: 3, empathy: 2, flag: "pet" }, res)),
      D("Evde hayvan yoktu", { stress: 1 }, "Sessiz bir evde büyüdün.")
    ]
  }];

  const GRAND = [
    ["Büyükannenle mutfakta turşu kurardınız", { discipline: 3, empathy: 3 }, "Her kavanozun içinde bir hatıra vardı."],
    ["Büyükbabanla balığa giderdiniz", { courage: 2, happiness: 3 }, "Sabırlı olmayı ondan öğrendin."],
    ["Büyükannen sana kilim dokumayı öğretti", { discipline: 4 }, "Elin işine saygıyı orada öğrendin."],
    ["Büyükbaban sana harita okumayı öğretti", { intelligence: 4 }, "Yönünü bulmayı ondan öğrendin."],
    ["Büyükannenle pazar alışverişine giderdiniz", { social: 3 }, "Pazardaki herkes onu tanırdı."],
    ["Büyükbabanla bahçede ağaç budardınız", { health: 3, discipline: 2 }, "Toprağın dilini ondan öğrendin."],
    ["Büyükannen sana her akşam masal anlatırdı", { intelligence: 3, happiness: 2 }, "Masalları kendi kafanda yeniden kurardın."],
    ["Büyükbabanla maç izlerdiniz", { social: 2, happiness: 3 }, "Her maç sonrası uzun sohbetler ederdiniz."],
    ["Büyükannen sana dikiş dikmeyi öğretti", { discipline: 3 }, "Sabır ve dikkat gerektiren işlerde ustalaştın."],
    ["Büyükbabanla kumsala giderdiniz", { health: 3, happiness: 2 }, "Denizle ilk tanışman onunla oldu."]
  ];
  SETUP_VARIANTS.grand = [{
    age: [0, 9],
    q: { soru: "Büyükannen ya da büyükbaban seninle en çok ne yapardı?", hikaye: "Onlarla birlikte hangi işi yapardınız?", kader: "Onlardan kalan en güçlü alışkanlık hangisi?" },
    pool: GRAND.map(([l, fx, res]) => D(l, fx, res))
  }];

  const ITEMS = [
    ["ahşap bloklarla", "Kulenin dengesini ayarlamayı öğrendin."],
    ["pelüş bir ayıyla", "Her gece onunla uyudun."],
    ["eski bir bisikletle", "Mahalleyi ondan öğrendin."],
    ["lego kutusuyla", "Sabırla inşa etmeyi öğrendin."],
    ["tahta bir kılıçla", "Oyunlarda hep kahramandın."],
    ["yapboz setleriyle", "Parçaları eşleştirmek en sevdiğin şeydi."],
    ["kumbarayla", "Madeni paraları saymayı severdin."],
    ["renkli kalemlerle", "Defterlerin her sayfası resimle doluydu."],
    ["tahta bir trenle", "Raylarını evin her yerine dizerdin."],
    ["paten ve topla", "Sokakta kayıp top oynardın."],
    ["kukla setiyle", "Hikâyelerini kuklalarla anlatırdın."],
    ["küçük bir gitarla", "İlk akorlarını parmaklarınla çaldın."]
  ];
  SETUP_VARIANTS.items = [{
    age: [0, 9],
    q: { soru: "En çok neyle oynardın?", hikaye: "Elinden hiç bırakmadığın oyuncak neydi?", kader: "Bir oyuncak sana neyi öğretti?" },
    pool: ITEMS.map(([l, res]) => D(`En çok ${l} oynardın`, { intelligence: 2 }, res))
  }];

  const FOODS = [
    ["annenin çorbası", "Her hastalıkta o çorba iyi gelirdi."],
    ["babanın pazar köftesi", "Pazar günü mutfaktan gelen koku hâlâ aklında."],
    ["büyükannenin kurabiyeleri", "Her gelişinde bir tepsi hazırlanırdı."],
    ["sade bir kahvaltı", "Sade ve düzenli sabahlar sana güven verdi."],
    ["sokaktan alınan simit", "Okula giderken elinde hep bir simit olurdu."],
    ["bahçeden gelen sebzeler", "Sebzelerin tadını topraktan öğrendin."],
    ["pirinç ve mercimek", "Bolluk değil, paylaşmak sofranın asıl anlamıydı."],
    ["dışarıdan sipariş yemekler", "Hafta sonları sofra kalabalık ve neşeliydi."]
  ];
  SETUP_VARIANTS.food = [{
    age: [0, 9],
    q: { soru: "Akşam sofrasında çoğunlukla ne olurdu?", hikaye: "Sofraya oturduğunda ilk ne görürdün?", kader: "Hangi tat seni hep geri çağırırdı?" },
    pool: FOODS.map(([l, res]) => D(`Akşam sofrasında çoğunlukla ${l} olurdu`, { happiness: 2 }, res))
  }];

  const OWN_GIFTS = [
    ["bir kitap", "Okumayı seven biri olarak büyüdün."],
    ["bir bisiklet", "Mahalledeki en hızlı çocuk olmak istedin."],
    ["bir defter", "İlk günlüğünü o deftere yazdın."],
    ["bir saat", "Zamanı ciddiye almayı erken öğrendin."],
    ["bir müzik kutusu", "Melodisi sana hep huzur verdi."],
    ["bir bilgisayar oyunu", "Oyunların dünyasına ilk kez orada girdin."],
    ["bir top", "Okul bahçesinde hep en çok top oynardın."],
    ["bir çift paten", "Sokakta kaymayı orada öğrendin."]
  ];
  SETUP_VARIANTS.gifts = [{
    age: [3, 9],
    q: { soru: "En çok sevindiğin hediye neydi?", hikaye: "Bir doğum gününde ne almıştın?", kader: "Hangi hediye seni değiştirdi?" },
    pool: OWN_GIFTS.map(([l, res]) => D(`Doğum gününde ${l} aldın`, { happiness: 4 }, res))
  }];

  const PLAYS = [
    ["saklambaç", "Gizlenmeyi çok iyi öğrendin."],
    ["ip atlama", "Ritmi bedeninle tuttun."],
    ["yakan top", "Hızlı karar vermeyi orada öğrendin."],
    ["ebe", "Koşmaktan hiç yorulmazdın."],
    ["evcilik", "Her rolü büyük bir ciddiyetle oynardın."],
    ["bilye", "Sabrın ilk kez orada sınandı."],
    ["köprüden önce çömelme", "Arkadaşlarınla hep bir yarış vardı."],
    ["top koşturma", "Mahallenin tüm çocukları aynı sahadaydı."]
  ];
  SETUP_VARIANTS.play = [{
    age: [4, 9],
    q: { soru: "Mahallede hangi oyunu oynardınız?", hikaye: "Akşamüstü sokakta en çok ne oynanırdı?", kader: "Hangi oyun sana arkadaşlığın ne olduğunu öğretti?" },
    pool: PLAYS.map(([l, res]) => D(`Mahallede en çok ${l} oynardınız`, { social: 3 }, res))
  }];

  const TRANSPORT = [
    ["Okula yürüyerek giderdin", "Her köşeyi ayaklarınla öğrendin."],
    ["Okula otobüsle giderdin", "Yolculuk sırasında pencereden izlemeyi sevdin."],
    ["Babanın bisikletinin arkasında giderdin", "Rüzgârı yüzünde hissetmek seni sevindirirdi."],
    ["Dolmuşla giderdin", "Kalabalığın içinde yer bulmayı öğrendin."],
    ["Servisle giderdin", "Servis arkadaşlarınla hep sohbet ederdin."],
    ["Tramvayla giderdin", "Her durakta farklı bir hayatın kokusunu alırdın."],
    ["Annenle elele giderdin", "O yolu her gün birlikte yürürdünüz."],
    ["Bisikletle giderdin", "Kendi başına gitmek ilk özgürlüğündü."]
  ];
  SETUP_VARIANTS.transport = [{
    age: [4, 9],
    q: { soru: "Okula ya da parka nasıl giderdin?", hikaye: "Her sabah yolculuk nasıl başlardı?", kader: "Hangi yol sana dünyayı ilk gösterdi?" },
    pool: TRANSPORT.map(([l, res]) => D(l, { discipline: 1 }, res))
  }];

  // Yeni kategoriler plana dahil edilsin (her hayatta 2-3 tanesi rastgele seçilir)
  ["items", "food", "gifts", "play", "transport"].forEach(c => { if (!OPT.includes(c)) OPT.push(c); });

})();
