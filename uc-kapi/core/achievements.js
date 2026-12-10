/* ===== BAŞARIMLAR (gizliler "???" olarak görünür) ===== */
const ACHIEVEMENTS = [
  { id: "first", t: "İlk hayatını tamamladın", test: L => !L.alive },
  { id: "reach80", t: "80 yaşına ulaştın", test: L => L.age >= 80 },
  { id: "long", t: "100 yaşını gördün", test: L => L.age >= 100 },
  { id: "short", t: "Hayatını 30 yaşın altında tamamladın", test: L => !L.alive && L.age < 30 },
  { id: "countries3", t: "Üç farklı ülkede yaşadın", test: L => L.countriesLived.length >= 3 },
  { id: "business", t: "Kendi işini kurdun", test: L => !!L.flags.business },
  { id: "rich", t: "Büyük servet elde ettin", test: L => L.money >= 50000 },
  { id: "family", t: "Ailenle güçlü bir bağ kurdun", test: L => activeOf(L, "parent").some(n => n.trust >= 85) },
  { id: "solo", t: "Hiç evlenmeden hayatını tamamladın", test: L => !L.alive && !L.spouse },
  { id: "rare", t: "Nadir bir olayla karşılaştın", test: L => L.rareSeen.length > 0 },
  { id: "ten", t: "On hayat yaşadın", test: () => DB.lives.length >= 10 },
  { id: "hard", t: "Zor koşullardan başarıya ulaştın", secret: true, test: L => L.birth.econ === 0 && L.money >= 20000 },
  { id: "loyal", t: "Üç yakın dost edindin", secret: true, test: L => activeOf(L, "friend").filter(n => n.trust >= 80).length >= 3 },
  { id: "hero", t: "Bir kahramanlık yaptın", secret: true, test: L => L.mem.some(m => m.tag === "kahraman") },
  { id: "alt", t: "Alternatif bir kader yarattın", secret: true, test: L => !!L.alt }
];

function checkAchievements(L) {
  const newly = [];
  ACHIEVEMENTS.forEach(a => {
    if (!DB.ach[a.id] && a.test(L)) { DB.ach[a.id] = true; newly.push(a.t); }
  });
  return newly;
}