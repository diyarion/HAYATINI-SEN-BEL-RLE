/* ===== OYUN MOTORU: doğum, seçim, yıl ilerletme, ölüm, alternatif kader ===== */

// Kapı tanımı. fx: etkiler, result: sonuç metni, o: tag, regret, win, delay
const D = (label, fx, result, o = {}) => Object.assign({ label, fx: fx || {}, result }, o);

const SETUP = [
  (L, r) => ({ id: "s0", years: 0,
    text: "Henüz doğmadın. Henüz hiçbir şey yaşamadın. Ama birazdan vereceğin kararlar, yaşayacağın bütün hayatı değiştirecek.\n\nBu dünyada nerede doğmak isterdin?",
    doors: shuffle(COUNTRIES, r).slice(0, 3).map(c => D(c.name, { country: c.name }, `${c.name}'da dünyaya geldin.`)) }),
  () => ({ id: "s1", years: 0, text: "Ailenin ekonomik durumu nasıl?", doors: [
    D("Maddi açıdan rahat bir aile", { birth: { econ: 2 } }, "Büyürken ihtiyacın olan neredeyse her şey vardı."),
    D("Ortalama gelirli bir aile", { birth: { econ: 1 } }, "Ne lüks ne yoksulluk; dengeli bir evde büyüdün."),
    D("Maddi zorluklarla mücadele eden bir aile", { birth: { econ: 0 } }, "Erken yaşta paranın değerini öğrendin.")
  ] }),
  () => ({ id: "s2", years: 0, text: "Anne ve babanın eğitim seviyesi nasıl?", doors: [
    D("İkisi de üniversite mezunu", { birth: { pedu: 3 } }, "Evde kitaplar ve merak hep vardı."),
    D("Biri lise, diğeri ortaokul", { birth: { pedu: 2 } }, "Sorular soruluyor, cevaplar aranıyordu."),
    D("Eğitimleri kısa sürdü", { birth: { pedu: 0 } }, "Okul seni çoğu zaman kendi başına bıraktı.")
  ] }),
  () => ({ id: "s3", years: 0, text: "Yaşadığın yer büyük şehir mi, küçük bir yer mi?", doors: [
    D("Büyük şehir", { birth: { place: 2 } }, "Şehrin gürültüsü ve fırsatları hayatının parçası oldu."),
    D("Orta ölçekli şehir", { birth: { place: 1 } }, "Hem sakin hem hareketli bir yerdi."),
    D("Küçük bir kasaba", { birth: { place: 0 } }, "Herkesin birbirini tanıdığı bir yerde büyüdün.")
  ] }),
  () => ({ id: "s4", years: 0, text: "Kaç kardeşin var?", doors: [
    D("Yok, tek çocuğum", { birth: { sib: 0 } }, "Ev sadece sana ait gibiydi."),
    D("Bir ağabey ya da abla", { birth: { sib: 1 } }, "Büyük bir kardeşin seni yönlendirdi."),
    D("İki büyük kardeş", { birth: { sib: 2 } }, "Kalabalık ve gürültülü bir evde büyüdün.")
  ] })
];

function createLife(seed) {
  const sex = rngFor(seed, "sex")() < 0.5 ? "k" : "e";
  const r = rngFor(seed, "base");
  const L = {
    id: seed, seed, sex, name: null, surname: null, birthYear: rint(r, 1955, 2010), alt: null,
    alive: true, age: 0, turn: 0, setup: 0,
    birth: { econ: 1, pedu: 1, place: 1, sib: 0 },
    country: null, city: "", stats: {}, money: 0, edu: 0, job: null, jobHistory: [], countriesLived: [],
    flags: {}, npcs: [], npcSeq: 1, spouse: null,
    mem: [], memSeq: 1, sched: [], log: [], choices: [],
    lastSeen: {}, used: [], rareSeen: [], pendingRare: null,
    lastResult: null, deathAge: null, deathCause: null
  };
  STAT_KEYS.forEach(k => L.stats[k] = rint(r, 35, 65));
  L.stats.health = rint(r, 65, 85);
  L.stats.stress = rint(r, 20, 40);
  return L;
}

const STAT_KEYS = ["health", "happiness", "confidence", "intelligence", "discipline", "courage", "empathy", "social", "stress"];
const STAT_LABELS = { health: "Sağlık", happiness: "Mutluluk", confidence: "Özgüven", intelligence: "Zekâ", discipline: "Disiplin", courage: "Cesaret", empathy: "Empati", social: "Sosyal beceri", stress: "Stres" };
const EDU_LABELS = EDU;

function finalizeBirth(L, r) {
  const c = getCountry(L.country), B = L.birth, cult = cultureOf(L.country);
  L.name = randName(cult, L.sex, r);
  L.surname = randSurname(cult, r);
  L.city = `${pick(r, PLACES[B.place])}, ${L.country}`;
  L.countriesLived = [L.country];
  L.money = B.econ * 1200 + c.econ * 150;
  L.stats.stress = clamp(L.stats.stress + (1 - B.econ) * 8);
  L.stats.confidence = clamp(L.stats.confidence + (B.econ - 1) * 5);
  L.stats.intelligence = clamp(L.stats.intelligence + c.edu + B.pedu * 2);
  L.stats.social = clamp(L.stats.social + B.place * 3);
  L.stats.health = clamp(L.stats.health + c.stab - 5);
  makeNpc(L, { role: "parent", sex: "e", surname: L.surname, job: pick(r, jobsFor(B.pedu)).title, bond: rint(r, 55, 80), trust: rint(r, 55, 80), tag: "aile" });
  makeNpc(L, { role: "parent", sex: "k", surname: L.surname, job: pick(r, jobsFor(B.pedu)).title, bond: rint(r, 55, 80), trust: rint(r, 55, 80), tag: "aile" });
  for (let i = 0; i < B.sib; i++) makeNpc(L, { role: "sibling", age: rint(r, 3, 9), tag: "kardes" });
  const reveal = `Adın ${L.name} ${L.surname}. ${L.sex === "k" ? "Bir kız" : "Bir erkek"} olarak dünyaya geldin.`;
  remember(L, { tag: "dogum", text: reveal, major: true });
  logEntry(L, "olay", reveal);
  return reveal;
}

function applyFx(L, fx) {
  for (const k in fx) {
    const v = fx[k];
    if (STAT_KEYS.includes(k)) L.stats[k] = clamp(L.stats[k] + v);
    else if (k === "money") L.money += v;
    else if (k === "edu") L.edu = Math.max(L.edu, v);
    else if (k === "job") { if (v === "none") L.job = null; else { L.job = v; L.jobHistory.push(v.title); } }
    else if (k === "city") L.city = v;
    else if (k === "country") { L.country = v; if (!L.countriesLived.includes(v)) L.countriesLived.push(v); }
    else if (k === "birth") Object.assign(L.birth, v);
    else if (k === "flag") L.flags[v] = true;
    else if (k === "npc") makeNpc(L, v);
    else if (k === "rel") adjustRel(L, v);
    else if (k === "marry") { const p = activeOf(L, "partner")[0]; if (p) { p.role = "spouse"; L.spouse = p.id; } }
    else if (k === "split") { const n = activeOf(L, v)[0]; if (n) { n.status = "left"; if (L.spouse === n.id) L.spouse = null; } }
  }
}

function runSchedules(L) {
  const notes = [];
  L.sched = L.sched.filter(s => {
    if (s.at > L.age) return true;
    applyFx(L, s.fx || {});
    const m = remember(L, { tag: s.tag || "gecikmeli", text: s.text, origin: s.origin });
    logEntry(L, "etki", s.text, m.id);
    notes.push(s.text);
    return false;
  });
  return notes;
}

function pickEvent(L, r) {
  const ok = EVENTS.filter(e => L.age >= e.minAge && L.age <= e.maxAge
    && !(e.once && L.used.includes(e.id))
    && (L.lastSeen[e.id] === undefined || L.age - L.lastSeen[e.id] >= (e.cooldown ?? 3))
    && (!e.cond || e.cond(L)));
  const pool = ok.length ? ok : [FALLBACK];
  const total = pool.reduce((s, e) => s + (e.weight || 1), 0);
  let x = r() * total, ev = pool[0];
  for (const e of pool) { x -= (e.weight || 1); if (x <= 0) { ev = e; break; } }
  const sc = ev.build(L, r);
  return { id: ev.id, tag: ev.tag || ev.id, from: ev.from || null, once: !!ev.once, major: !!ev.major, years: ev.years, text: sc.text, doors: sc.doors };
}

function currentScene(L) {
  const inSetup = L.setup < SETUP.length;
  const r = rngFor(L.seed, inSetup ? "setup" + L.setup : "turn" + L.turn);
  if (inSetup) return SETUP[L.setup](L, r);
  if (L.pendingRare) {
    const rare = RARE.find(x => x.id === L.pendingRare);
    if (rare) { const sc = rare.build(L, r); return { id: rare.id, tag: rare.id, rare: true, once: true, major: true, text: sc.text, doors: sc.doors }; }
  }
  return pickEvent(L, r);
}

function rollRare(L, r) {
  if (L.pendingRare || r() > 0.05) return null;
  const pool = RARE.filter(x => L.age >= x.minAge && L.age <= x.maxAge && !L.rareSeen.includes(x.id) && (!x.cond || x.cond(L)));
  if (!pool.length) return null;
  const rare = pick(r, pool);
  L.pendingRare = rare.id;
  L.rareSeen.push(rare.id);
  const t = `Nadir bir fırsat ortaya çıktı: ${rare.title}`;
  logEntry(L, "nadir", t);
  return t;
}

function deathCause(L) {
  if (L.stats.health < 40) return "uzun süren sağlık sorunları";
  if (L.age >= 80) return "yaşlılığa bağlı doğal nedenler";
  return "beklenmedik bir hastalık";
}

function advanceYears(L, years) {
  const notes = [];
  for (let k = 0; k < years && L.alive; k++) {
    L.age++;
    const rng = rngFor(L.seed, "yr" + L.age);
    const cal = calYear(L);

    const w = worldOfYear(cal);
    if (w) { notes.push(w.text); logEntry(L, "dünya", w.text); if (w.happy) L.stats.happiness = clamp(L.stats.happiness + w.happy); }

    notes.push(...updateNpcs(L, rng));

    const c = getCountry(L.country);
    const kids = activeOf(L, "child").length;
    const mult = worldEcon(cal) * (c.econ / 5) * worldTech(cal);
    if (L.job) L.money += L.job.base * mult;
    L.money -= c.cost * 250 + 200 + kids * 300;
    if (L.money < 0) { L.stats.stress = clamp(L.stats.stress + 4); L.stats.happiness = clamp(L.stats.happiness - 3); }

    if (L.age === 65 && L.job) { L.job = null; L.flags.retired = true; notes.push("Emekli oldun."); logEntry(L, "olay", "Emekli oldun."); }

    L.stats.health = clamp(L.stats.health - (L.age > 50 ? 1 : 0) - (L.stats.stress > 70 ? 1 : 0) + (L.stats.stress < 30 ? 1 : 0));
    L.stats.stress = clamp(L.stats.stress + (40 - L.stats.stress) * 0.05 + (rng() - 0.5) * 4);
    L.stats.happiness = clamp(L.stats.happiness + (rng() - 0.5) * 3 + (L.stats.health - 50) / 50);

    notes.push(...runSchedules(L));

    const rare = rollRare(L, rng);
    if (rare) notes.push(rare);

    if (L.age >= 80) {
      const p = Math.min(1, (L.age - 79) * 0.02 + (100 - L.stats.health) / 300);
      if (L.age >= 105 || rng() < p) {
        L.alive = false; L.deathAge = L.age; L.deathCause = deathCause(L);
        notes.push("Hayatın sona erdi.");
        logEntry(L, "ölüm", `${L.age} yaşında hayatını tamamladın (${L.deathCause}).`);
      }
    }
  }
  return notes;
}

// Bir seçimi uygular. Hem oyun hem alternatif kader replay'i bu fonksiyonu kullanır.
function applyChoice(L, idx) {
  const inSetup = L.setup < SETUP.length;
  const tag = inSetup ? "setup" + L.setup : "turn" + L.turn;
  const sc = currentScene(L);
  const door = sc.doors[idx];
  if (!door) return null;
  const rd = rngFor(L.seed, tag + "-do");
  L.choices.push(idx);

  const origin = sc.from ? lastMem(L, sc.from) : null;
  applyFx(L, door.fx);
  const m = remember(L, { tag: door.tag || sc.tag, text: door.result, origin: origin ? origin.id : null, major: sc.major, regret: door.regret, win: door.win });
  if (door.delay) L.sched.push({ at: L.age + door.delay.after, text: door.delay.text, fx: door.delay.fx || {}, tag: door.delay.tag, origin: m.id });
  logEntry(L, "seçim", `${door.label} → ${door.result}`, m.id);

  let notes = [];
  if (inSetup) {
    L.setup++;
    if (L.setup === SETUP.length) notes.push(finalizeBirth(L, rngFor(L.seed, "birth")));
  } else {
    if (sc.rare) L.pendingRare = null;
    else if (sc.id) L.lastSeen[sc.id] = L.age;
    if (sc.once && sc.id) L.used.push(sc.id);
    L.turn++;
    notes = advanceYears(L, sc.years != null ? sc.years : rint(rd, 1, 2));
  }
  return { text: door.result, notes };
}

// Alternatif kader: k. seçime kadar aynı yolu tekrar oynar, sonra farklı kapıyı seçer
function replayTo(L, k) {
  const t = createLife(L.seed);
  for (let i = 0; i < k && t.alive; i++) applyChoice(t, L.choices[i]);
  return t;
}
function forkLife(L, k, idx) {
  const t = replayTo(L, k);
  if (!t.alive) return null;
  applyChoice(t, idx);
  t.id = L.seed + "-alt" + k + "-" + Date.now().toString(36);
  t.alt = { parent: L.id, fork: k };
  remember(t, { tag: "alternatif", text: `Alternatif kader: ${k + 1}. kararda farklı bir yol seçtin.`, major: true });
  return t;
}