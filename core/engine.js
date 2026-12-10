/* ===== OYUN MOTORU: doğum planı, seçim, yıl ilerletme, ölüm, alternatif kader ===== */

// Kapı tanımı. fx: etkiler, result: sonuç metni. o: tag, regret, win, delay
const D = (label, fx, result, o = {}) => Object.assign({ label, fx: fx || {}, result }, o);

const STAT_KEYS = ["health", "happiness", "confidence", "intelligence", "discipline", "courage", "empathy", "social", "stress"];
const STAT_LABELS = { health: "Sağlık", happiness: "Mutluluk", confidence: "Özgüven", intelligence: "Zekâ", discipline: "Disiplin", courage: "Cesaret", empathy: "Empati", social: "Sosyal beceri", stress: "Stres" };

// Hayata özgü doğum planı: ülke her zaman ilk; diğerleri seed'e göre karışır
function makeSetupPlan(seed) {
  const r = rngFor(seed, "plan");
  const left = shuffle([...REQUIRED_SETUP, ...shuffle(OPTIONAL_SETUP, r).slice(0, rint(r, 2, 3))], r);
  const steps = [{ cat: "country", age: 0, v: 0 }];
  let age = 0, asked = 0, bump = rint(r, 2, 3), guard = 0;
  while (left.length && guard++ < 200) {
    const idx = left.findIndex(c => eligible(c, age).length > 0);
    if (idx === -1) { age++; asked = 0; bump = rint(r, 2, 3); continue; }
    const cat = left.splice(idx, 1)[0];
    steps.push({ cat, age, v: pick(r, eligible(cat, age)) });
    if (++asked >= bump) { age++; asked = 0; bump = rint(r, 2, 3); }
  }
  steps.push({ cat: "end", age });
  return steps;
}
const planOf = L => L.setupPlan || (L.setupPlan = makeSetupPlan(L.seed));
const inSetup = L => L.setup < planOf(L).length;

function createLife(seed) {
  const sex = rngFor(seed, "sex")() < 0.5 ? "k" : "e";
  const r = rngFor(seed, "base");
  const L = {
    id: seed, seed, sex, name: null, surname: null, birthYear: rint(r, 1955, 2010), alt: null,
    style: pick(rngFor(seed, "style"), STYLES),
    setupPlan: makeSetupPlan(seed),
    alive: true, age: 0, turn: 0, setup: 0,
    birth: { econ: 1, pedu: 1, place: 1, sib: 0 },
    country: null, city: "", stats: {}, money: 0, edu: 0, job: null, jobHistory: [], countriesLived: [],
    flags: {}, npcs: [], npcSeq: 1, spouse: null,
    mem: [], memSeq: 1, sched: [], log: [], choices: [],
    lastSeen: {}, used: [], rareSeen: [], pendingRare: null, recent: [],
    lastResult: null, deathAge: null, deathCause: null
  };
  STAT_KEYS.forEach(k => L.stats[k] = rint(r, 35, 65));
  L.stats.health = rint(r, 65, 85);
  L.stats.stress = rint(r, 20, 40);
  return L;
}

// Doğum sahnesi: plandaki adıma göre üretilir. Aynı seed her zaman aynı sahneyi verir.
function setupScene(L, idx) {
  const step = planOf(L)[idx];
  const r = rngFor(L.seed, "setup" + idx);
  if (step.cat === "country") {
    const intro = INTRO_TEXT[L.style] || INTRO_TEXT.soru;
    return { id: "s_country", tag: "ulke", years: 0, text: intro,
      doors: shuffle(COUNTRIES, r).slice(0, 3).map(c => D(c.name, { country: c.name }, `${c.name}'da dünyaya geldin.`)) };
  }
  const v = SETUP_VARIANTS[step.cat][step.v];
  return { id: "s_" + step.cat, tag: step.cat, years: 0,
    text: v.q[L.style] || v.q.soru,
    doors: shuffle(v.doors, r) };
}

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

// Olay seçimi. Son 5 olay tekrar gelmez; mümkünse yeni bir olay seçilir.
function pickEvent(L, r) {
  const recent = L.recent || [];
  const base = EVENTS.filter(e => L.age >= e.minAge && L.age <= e.maxAge
    && !(e.once && L.used.includes(e.id))
    && (L.lastSeen[e.id] === undefined || L.age - L.lastSeen[e.id] >= (e.cooldown ?? 3))
    && (!e.cond || e.cond(L)));
  const fresh = base.filter(e => !recent.includes(e.id));
  const ok = fresh.length ? fresh : base;
  const pool = ok.length ? ok : [FALLBACK];
  const total = pool.reduce((s, e) => s + (e.weight || 1), 0);
  let x = r() * total, ev = pool[0];
  for (const e of pool) { x -= (e.weight || 1); if (x <= 0) { ev = e; break; } }
  const sc = ev.build(L, r);
  return { id: ev.id, tag: ev.tag || ev.id, from: ev.from || null, once: !!ev.once, major: !!ev.major, years: ev.years, text: sc.text, doors: sc.doors };
}

function currentScene(L) {
  if (inSetup(L)) return setupScene(L, L.setup);
  const r = rngFor(L.seed, "turn" + L.turn);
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

// Bir seçimi uygular. Oyun ve alternatif kader aynı fonksiyonu kullanır.
function applyChoice(L, idx) {
  const setupStep = inSetup(L);
  const tag = setupStep ? "setup" + L.setup : "turn" + L.turn;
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
  if (setupStep) {
    L.setup++;
    if (!inSetup(L)) notes.push(finalizeBirth(L, rngFor(L.seed, "birth")));
  } else {
    if (sc.rare) L.pendingRare = null;
    else if (sc.id) { L.lastSeen[sc.id] = L.age; L.recent = [...(L.recent || []), sc.id].slice(-5); }
    if (sc.once && sc.id) L.used.push(sc.id);
    L.turn++;
    notes = advanceYears(L, sc.years != null ? sc.years : rint(rd, 1, 2));
  }
  return { text: door.result, notes };
}

// Alternatif kader: k. seçime kadar aynı yolu oynar, sonra farklı kapıyı seçer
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
