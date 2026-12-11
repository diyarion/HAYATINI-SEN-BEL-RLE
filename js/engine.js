/* ===== ÇEKİRDEK MOTOR ===== */
const $ = id => document.getElementById(id);
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const fmt = n => Math.round(n).toLocaleString("tr-TR");

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = (t + Math.imul(t ^ t >>> 7, t | 61)) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const rngFor = (seed, tag) => mulberry32(hash(seed + "|" + tag));
const pick = (r, a) => a[Math.floor(r() * a.length)];
const rint = (r, a, b) => a + Math.floor(r() * (b - a + 1));
function shuffle(arr, r) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const getCountry = n => COUNTRIES.find(c => c.name === n) || COUNTRIES[0];
const namesOf = n => NAMES_BY_COUNTRY[n] || NAMES_BY_COUNTRY["Türkiye"];
const calYear = L => L.birthYear + L.age;
const stageOf = age => (STAGES.find(s => age >= s[0] && age <= s[1]) || STAGES[STAGES.length - 1])[2];
const inSetup = L => L.setupIdx < L.plan.length - 1;
const activeOf = (L, role) => L.npcs.filter(n => n.role === role && n.status === "active");

function worldEcon(y) { let m = 1; WORLD.forEach(w => { if (w.econ && y >= w.y && y <= w.y + 3) m *= w.econ; }); return m; }
function worldTech(y) { let m = 1; WORLD.forEach(w => { if (w.tech && y >= w.y) m *= w.tech; }); return Math.min(m, 1.3); }

/* ----- Kayıt ----- */
const SAVE_KEY = "uc-kapi-v4";
let DB = loadDB();
function loadDB() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (d && Array.isArray(d.lives)) return d;
  } catch (e) {}
  return { activeId: null, lives: [], ach: {}, stats: { longest: 0, maxWealth: 0, maxHappy: 0 } };
}
function saveDB() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(DB)); } catch (e) {} }
const activeLife = () => DB.lives.find(l => l.id === DB.activeId) || null;
const findLife = id => DB.lives.find(l => l.id === id) || null;

/* ----- Hafıza ----- */
function remember(L, rec) {
  const age = rec.age ?? L.age;
  const m = {
    id: L.memSeq++, age, cal: L.birthYear + age, tag: rec.tag || "olay", text: rec.text,
    npc: rec.npc || null, origin: rec.origin ?? null,
    major: !!rec.major, regret: !!rec.regret, win: !!rec.win
  };
  L.mem.push(m);
  return m;
}
function lastMem(L, tag) { const a = L.mem.filter(m => m.tag === tag); return a.length ? a[a.length - 1] : null; }
function causeTrail(L, memId) {
  const out = [];
  let m = L.mem.find(x => x.id === memId), g = 0;
  while (m && g++ < 25) { out.push(m); m = m.origin != null ? L.mem.find(x => x.id === m.origin) : null; }
  return out;
}
function logEntry(L, kind, text, ref = null, age = L.age) {
  L.log.push({ age, cal: L.birthYear + age, kind, text, ref });
}

/* ----- NPC'ler ----- */
function person(L, r, role, sex) {
  const s = sex || (r() < 0.5 ? "k" : "e");
  return { role, sex: s, name: pick(r, namesOf(L.country)[s]) };
}

function makeNpc(L, spec) {
  const id = "n" + L.npcSeq++;
  const r = rngFor(L.seed, id);
  const N = namesOf(L.country);
  const sex = spec.sex || (r() < 0.5 ? "k" : "e");
  const n = {
    id, role: spec.role, sex,
    name: spec.name || pick(r, N[sex]),
    surname: spec.surname || pick(r, N.last),
    age: spec.age ?? (L.age + rint(r, -3, 3)),
    status: "active", leftAge: null, job: spec.job || null,
    warmth: rint(r, 20, 95), temper: rint(r, 10, 90), honesty: rint(r, 20, 95), ambition: rint(r, 10, 95),
    bond: spec.bond ?? rint(r, 45, 75), trust: spec.trust ?? rint(r, 40, 70),
    goal: pick(r, GOALS[spec.role] || GOALS.friend),
    life: spec.role === "parent" ? rint(r, 70, 92) : 999
  };
  L.npcs.push(n);
  if (spec.tag !== false) remember(L, { tag: spec.tag || "tanisma", text: `${n.name} hayatına girdi (${ROLE_LABEL[n.role] || "Kişi"}).`, npc: n.id });
  return n;
}
function leave(L, n) {
  n.status = "left";
  n.leftAge = L.age;
  if (L.spouse === n.id) L.spouse = null;
}
function adjustRel(L, v) {
  const n = activeOf(L, v.role)[0];
  if (!n) return;
  n.bond = clamp(n.bond + (v.bond || 0));
  n.trust = clamp(n.trust + (v.trust || 0));
}

function npcYear(L, rng) {
  const notes = [];
  const say = (t, tag, npc, extra = {}) => {
    remember(L, { tag, text: t, npc, ...extra });
    logEntry(L, "ilişki", t);
    notes.push(t);
  };
  L.npcs.forEach(n => {
    if (n.status !== "active") return;
    if (n.role === "parent" && n.age > n.life) {
      n.status = "dead";
      say(`${n.name} hayatını kaybetti.`, "kayip", n.id, { major: true });
      return;
    }
    if (n.role === "teacher" && n.age > 68) { n.status = "retired"; return; }
    n.bond = clamp(n.bond + (n.warmth - 50) / 200);
    if (n.temper > 60 && n.bond < 45 && rng() < 0.08) {
      n.trust = clamp(n.trust - rint(rng, 5, 12));
      say(`${n.name} ile tartıştınız.`, "tartisma", n.id);
    } else if (n.warmth > 60 && n.trust < 60 && rng() < 0.05) {
      n.trust = clamp(n.trust + 6);
      say(`${n.name} ile aranız yumuşadı.`, "barisma", n.id);
    }
    if (n.role === "friend" && n.bond < 15) { leave(L, n); say(`${n.name} ile arkadaşlığınız sona erdi.`, "dost_bitti", n.id); }
    if (n.role === "partner" && n.trust < 20 && rng() < 0.1) { leave(L, n); say(`${n.name} ile ilişkin bitti.`, "ayrilik", n.id); }
    if (n.role === "spouse" && n.trust < 15 && rng() < 0.06) { leave(L, n); say(`${n.name} ile evliliğin sona erdi.`, "bosanma", n.id, { major: true }); }
  });
  return notes;
}

/* ----- Doğum planı ----- */
const REQ = ["econ", "pedu", "place", "sib"];
const OPT = ["temper", "hobby", "health", "pet", "grand"];
const eligible = (cat, age) => (SETUP_VARIANTS[cat] || []).map((v, i) => i).filter(i => age >= SETUP_VARIANTS[cat][i].age[0] && age <= SETUP_VARIANTS[cat][i].age[1]);

function makePlan(seed) {
  const r = rngFor(seed, "plan");
  const left = shuffle([...REQ, ...shuffle(OPT, r).slice(0, rint(r, 2, 3))], r);
  const plan = [{ cat: "country", age: 0 }];
  let age = 0, asked = 0, bump = rint(r, 1, 2), guard = 0;
  while (left.length && guard++ < 300) {
    const idx = left.findIndex(c => eligible(c, age).length > 0);
    if (idx < 0) { age++; asked = 0; bump = rint(r, 1, 2); continue; }
    const cat = left.splice(idx, 1)[0];
    plan.push({ cat, age, v: pick(r, eligible(cat, age)) });
    if (++asked >= bump) { age++; asked = 0; bump = rint(r, 1, 2); }
  }
  plan.push({ cat: "end", age });
  return plan;
}

/* ----- Hayat oluşturma ----- */
function createLife(seed) {
  const r = rngFor(seed, "base");
  const L = {
    id: seed, seed,
    sex: rngFor(seed, "sex")() < 0.5 ? "k" : "e",
    name: null, surname: null, birthYear: rint(r, 1955, 2010),
    style: pick(rngFor(seed, "style"), STYLES),
    plan: makePlan(seed), setupIdx: 0,
    age: 0, turn: 0, alive: true, alt: null,
    birth: { econ: 1, pedu: 1, place: 1, sib: 0 },
    country: null, city: "", cityType: null, countriesLived: [],
    stats: {}, money: 0, edu: 0, job: null, jobHistory: [],
    flags: {}, npcs: [], npcSeq: 1, spouse: null,
    mem: [], memSeq: 1, log: [], choices: [], sched: [],
    lastSeen: {}, used: [], rareSeen: [], pendingRare: null,
    sinceBump: 0, bumpAt: 1,
    lastResult: null, deathAge: null, deathCause: null
  };
  STAT_KEYS.forEach(k => L.stats[k] = rint(r, 35, 65));
  L.stats.health = rint(r, 65, 85);
  L.stats.stress = rint(r, 20, 40);
  return L;
}

/* ----- Doğum duyurusu ----- */
function announceBirth(L) {
  if (L.name) return null;
  const r = rngFor(L.seed, "name");
  const N = namesOf(L.country);
  L.name = pick(r, N[L.sex]);
  L.surname = pick(r, N.last);
  const text = `Adın ${L.name} ${L.surname}. ${L.sex === "k" ? "Kadın" : "Erkek"} olarak ${L.country} topraklarında doğdun.`;
  remember(L, { age: 0, tag: "dogum", text, major: true });
  logEntry(L, "olay", text, null, 0);
  return text;
}

/* ----- Yedek günlük olay ----- */
const ACTS = [
  "kitap okudun", "bir arkadaşınla yürüyüşe çıktın", "ailenle uzun bir sohbet ettin", "eski bir albüme baktın",
  "şehirde uzun bir yürüyüş yaptın", "bir mektup yazdın", "bahçede vakit geçirdin", "yeni bir kurs aradın",
  "bir film izledin", "pazara gidip taze sebze aldın", "yeni bir tarif denedin", "sahilde oturup denizi izledin",
  "eski bir arkadaşını aradın", "dolabını düzenledin"
];
function genericDay(L, r) {
  const a = pick(r, ACTS);
  const b = pick(r, ACTS.filter(x => x !== a));
  const who = person(L, r, "friend");
  return {
    id: "gun" + L.turn, tag: "gunluk", major: false,
    text: `${who.name} ile ${a}. Sonra ${b}.`,
    doors: [
      D("Arkadaşınla bir plan yap", { social: 3 }, `${who.name} ile yeni bir plan yaptınız.`),
      D("Kendi başına düşün", { intelligence: 2, stress: -2 }, "Sessiz bir gün seni yeniden toparladı."),
      D("Hiç beklemeden bir şey dene", { courage: 3, confidence: 2 }, "Denemek sana beklemediğin bir kapı açtı.")
    ]
  };
}

/* ----- Kapı doğrulama ----- */
function goodDoors(doors) {
  if (!Array.isArray(doors)) return null;
  const ok = doors.filter(d => d && typeof d.label === "string" && typeof d.result === "string" && d.label && d.result);
  return ok.length >= 2 ? ok.slice(0, 3) : null;
}

/* ----- Kardeş kapılarını düzelt: etiket ile cinsiyet uyuşur ----- */
function fixSibDoors(L, doors) {
  return doors.map((d, i) => {
    const bi = d.fx && d.fx.birth;
    if (!bi || !("sib" in bi)) return d;
    const r = rngFor(L.seed, "sibdoor" + L.setupIdx + "-" + i);
    if (/ağabey|abla/i.test(d.label)) {
      const sex = r() < 0.5 ? "e" : "k";
      const isBro = sex === "e";
      return {
        ...d,
        label: isBro ? "Bir ağabey" : "Bir abla",
        result: isBro ? "Büyük bir ağabeyin seni yönlendirdi." : "Büyük bir ablan seni yönlendirdi.",
        fx: { birth: { ...bi, sibSex: sex, sibYoung: false } }
      };
    }
    if (/küçük kardeş/i.test(d.label)) {
      return { ...d, fx: { birth: { ...bi, sibSex: r() < 0.5 ? "e" : "k", sibYoung: true } } };
    }
    return { ...d, fx: { birth: { ...bi, sibSex: r() < 0.5 ? "e" : "k", sibYoung: false } } };
  });
}

/* ----- Sahne üretimi ----- */
function sceneFor(L) {
  if (inSetup(L)) {
    const step = L.plan[L.setupIdx];
    const r = rngFor(L.seed, "setup" + L.setupIdx);
    if (step.cat === "country") {
      return {
        tag: "ulke", setup: true, text: INTRO[L.style] || INTRO.soru,
        doors: shuffle(COUNTRIES, r).slice(0, 3).map(c => D(c.name, { country: c.name }, `Yolculuğun ${c.name} topraklarında başladı.`))
      };
    }
    const list = SETUP_VARIANTS[step.cat] || [];
    const v = list[step.v] || list[0];
    if (!v) return { tag: step.cat, setup: true, text: "Hayat sessizce devam ediyor.", doors: [D("Devam et", {}, "Bir sonraki adıma geçtin.")] };
    let doors = shuffle(v.pool, r).slice(0, 3);
    if (step.cat === "sib") doors = fixSibDoors(L, doors);
    return { tag: step.cat, setup: true, text: v.q[L.style] || v.q.soru, doors };
  }
  const r = rngFor(L.seed, "turn" + L.turn);
  if (L.pendingRare) {
    const rare = RARE.find(x => x.id === L.pendingRare);
    if (rare) {
      try {
        const s = rare.build(L, r);
        const doors = goodDoors(s.doors);
        if (doors) return { id: rare.id, tag: rare.id, rare: true, once: true, major: true, text: s.text, doors };
      } catch (e) { console.error("rare:", e); }
      L.pendingRare = null;
    }
  }
  return pickEvent(L, r);
}

function weighted(list, r) {
  const total = list.reduce((s, e) => s + (e.w || 1), 0);
  let x = r() * total;
  for (const e of list) { x -= e.w || 1; if (x <= 0) return e; }
  return list[list.length - 1];
}

/* ----- Bileşik olay: hata verirse null döner ----- */
function safeCompose(L, r) {
  try {
    const c = composeEvent(L, r);
    if (!c) return null;
    const doors = goodDoors(c.doors);
    return doors ? { ...c, doors } : null;
  } catch (e) {
    console.error("compose:", e);
    return null;
  }
}

/* ----- Olay seçimi: bileşik (%80), elle yazılmış, yedek ----- */
function pickEvent(L, r) {
  if (r() < 0.8) {
    const c = safeCompose(L, r);
    if (c) return { id: c.key, tag: "olay", from: null, once: false, major: false, text: c.text, doors: c.doors };
  }
  try {
    const all = [...EVENTS, ...(typeof MOMENTS !== "undefined" ? MOMENTS : [])];
    const fresh = all.filter(e => L.age >= e.min && L.age <= e.max && !L.used.includes(e.id) && (!e.cond || e.cond(L)));
    if (fresh.length) {
      const ev = weighted(fresh, r);
      const s = ev.build(L, r);
      const doors = goodDoors(s.doors);
      if (doors) return { id: ev.id, tag: ev.tag || ev.id, from: ev.from || null, once: !!ev.once, major: !!ev.major, text: s.text, doors };
    }
  } catch (e) {
    console.error("event:", e);
  }
  const c2 = safeCompose(L, r);
  if (c2) return { id: c2.key, tag: "olay", from: null, once: false, major: false, text: c2.text, doors: c2.doors };
  const g = genericDay(L, r);
  return { id: g.id, tag: g.tag, from: null, once: false, major: false, text: g.text, doors: g.doors };
}

/* ----- Gecikmeli etkiler ----- */
function runSchedules(L) {
  const notes = [];
  L.sched = L.sched.filter(s => {
    if (s.at > L.age) return true;
    applyFx(L, s.fx || {});
    const m = remember(L, { tag: s.tag, text: s.text, origin: s.origin });
    logEntry(L, "etki", s.text, m.id);
    notes.push(s.text);
    return false;
  });
  return notes;
}

/* ----- Etki uygulama ----- */
function applyFx(L, fx) {
  for (const k in fx) {
    const v = fx[k];
    if (STAT_KEYS.includes(k)) L.stats[k] = clamp(L.stats[k] + v);
    else if (k === "money") L.money += v;
    else if (k === "edu") L.edu = Math.max(L.edu, v);
    else if (k === "job") {
      if (v === "none") L.job = null;
      else if (v && v.title) { L.job = v; L.jobHistory.push(v.title); }
    }
    else if (k === "country") {
      L.country = v;
      if (!L.countriesLived.includes(v)) L.countriesLived.push(v);
    }
    else if (k === "birth") Object.assign(L.birth, v);
    else if (k === "flag") L.flags[v] = true;
    else if (k === "npc" && v) makeNpc(L, v);
    else if (k === "rel") adjustRel(L, v);
    else if (k === "marry") { const p = activeOf(L, "partner")[0]; if (p) { p.role = "spouse"; L.spouse = p.id; } }
    else if (k === "split") { const p = activeOf(L, v)[0]; if (p) leave(L, p); }
    else if (k === "revive") {
      const n = L.npcs.find(x => x.id === v.id);
      if (n && n.status === "left") {
        n.status = "active";
        n.age += L.age - (n.leftAge ?? L.age);
        n.leftAge = null;
