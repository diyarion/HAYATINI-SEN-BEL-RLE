/* ===== BAĞIMSIZ KİŞİLİKLİ NPC'LER ===== */
const ROLE_LABEL = { parent: "Ebeveyn", sibling: "Kardeş", friend: "Arkadaş", teacher: "Öğretmen", partner: "Sevgili", spouse: "Eş", child: "Çocuk", colleague: "İş arkadaşı" };
const GOALS = {
  parent: ["Çocuğunun güvende olmasını istiyor", "Ailenin geçimini sağlamak istiyor", "Sana başarılı olmanı istiyor"],
  sibling: ["Kendi yolunu bulmak istiyor", "Ailede kabul görmek istiyor"],
  friend: ["Birlikte bir şey başarmak istiyor", "Sadık bir dost olmak istiyor", "Kendi hayatında yükselmek istiyor"],
  teacher: ["Öğrencilerinin potansiyelini açığa çıkarmak istiyor"],
  partner: ["İlişkinin ciddi bir yere gelmesini istiyor", "Özgür kalmak istiyor"],
  spouse: ["Ortak bir ev ve düzen kurmak istiyor"],
  child: ["Sevilmek ve anlaşılmak istiyor"],
  colleague: ["Terfi almak istiyor"]
};
const STATUS_TR = { active: "yanında", left: "ayrıldı", dead: "vefat etti", retired: "emekli" };

const activeOf = (L, role) => L.npcs.filter(n => n.role === role && n.status === "active");
const npcsByRole = (L, role) => L.npcs.filter(n => n.role === role);

function person(L, r, role, sex) {
  const s = sex || (r() < 0.5 ? "k" : "e");
  return { role, sex: s, name: randName(cultureOf(L.country), s, r) };
}

function defaultAge(L, role, r) {
  switch (role) {
    case "parent": return L.age + rint(r, 26, 40);
    case "teacher": return rint(r, 25, 55);
    case "child": return 0;
    case "partner": case "spouse": return Math.max(14, L.age + rint(r, -3, 3));
    case "colleague": return rint(r, 25, 55);
    default: return L.age + rint(r, -2, 2);
  }
}

// spec: { role, sex, name, surname, age, job, bond, trust, tag }
function makeNpc(L, spec) {
  const id = "n" + L.npcSeq++;
  const r = rngFor(L.seed, "npc" + id);
  const sex = spec.sex || (r() < 0.5 ? "k" : "e");
  const cult = cultureOf(L.country);
  const n = {
    id, role: spec.role, sex,
    name: spec.name || randName(cult, sex, r),
    surname: spec.surname || L.surname || randSurname(cult, r),
    age: spec.age != null ? spec.age : defaultAge(L, spec.role, r),
    status: "active", job: spec.job || null, metAge: L.age,
    kind: rint(r, 20, 95), temper: rint(r, 10, 90), honesty: rint(r, 20, 95), ambition: rint(r, 10, 95),
    bond: spec.bond != null ? spec.bond : rint(r, 45, 75),
    trust: spec.trust != null ? spec.trust : rint(r, 40, 70),
    goal: pick(r, GOALS[spec.role] || GOALS.friend),
    lifespan: spec.role === "parent" ? rint(r, 70, 92) : 999
  };
  L.npcs.push(n);
  remember(L, { tag: spec.tag || "tanisma", text: `${n.name} hayatına girdi (${ROLE_LABEL[n.role]}).`, npc: n.id });
  return n;
}

function adjustRel(L, v) {
  const n = activeOf(L, v.role)[0];
  if (!n) return;
  n.bond = clamp(n.bond + (v.bond || 0));
  n.trust = clamp(n.trust + (v.trust || 0));
}

// Her yıl NPC'ler yaşlanır, tartışır, barışır, ayrılır, vefat eder
function updateNpcs(L, rng) {
  const notes = [];
  L.npcs.forEach(n => {
    if (n.status !== "active") return;
    n.age++;
    if (n.role === "parent" && n.age > n.lifespan) {
      n.status = "dead";
      const t = `${n.name} hayatını kaybetti.`;
      remember(L, { tag: "kayip", text: t, npc: n.id, major: true });
      notes.push(t); return;
    }
    if (n.role === "teacher" && n.age > 68) { n.status = "retired"; return; }
    n.bond = clamp(n.bond + (n.kind - 50) / 200);
    if (n.temper > 60 && n.bond < 45 && rng() < 0.08) {
      n.trust = clamp(n.trust - rint(rng, 5, 12));
      const t = `${n.name} ile bir tartışma yaşadın.`;
      remember(L, { tag: "tartisma", text: t, npc: n.id }); notes.push(t);
    }
    if (n.kind > 60 && n.trust < 60 && rng() < 0.05) {
      n.trust = clamp(n.trust + 6);
      const t = `${n.name} ile aranızdaki gerginlik yumuşadı.`;
      remember(L, { tag: "barisma", text: t, npc: n.id }); notes.push(t);
    }
    if (n.role === "friend" && n.bond < 15) {
      n.status = "left";
      const t = `${n.name} ile arkadaşlık sona erdi.`;
      remember(L, { tag: "dostluk_bitti", text: t, npc: n.id }); notes.push(t);
    }
    if (n.role === "partner" && n.trust < 20 && rng() < 0.1) {
      n.status = "left";
      const t = `${n.name} ile ilişkin bitti.`;
      remember(L, { tag: "ayrilik", text: t, npc: n.id }); notes.push(t);
    }
    if (n.role === "spouse" && n.trust < 15 && rng() < 0.06) {
      n.status = "left";
      if (L.spouse === n.id) L.spouse = null;
      const t = `${n.name} ile evliliğin sona erdi.`;
      remember(L, { tag: "bosanma", text: t, npc: n.id, major: true }); notes.push(t);
    }
  });
  return notes;
}