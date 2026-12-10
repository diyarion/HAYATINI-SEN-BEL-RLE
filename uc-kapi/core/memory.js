/* ===== HAFIZA VE KELEBEK ETKİSİ ===== */
function calYear(L) { return L.birthYear + L.age; }

// rec: { tag, text, npc, origin, major, regret, win }
function remember(L, rec) {
  const m = {
    id: L.memSeq++, age: L.age, cal: calYear(L), tag: rec.tag || "olay", text: rec.text,
    npc: rec.npc || null, origin: rec.origin || null,
    major: !!rec.major, regret: !!rec.regret, win: !!rec.win
  };
  L.mem.push(m);
  return m;
}
function lastMem(L, tag) { const a = L.mem.filter(m => m.tag === tag); return a.length ? a[a.length - 1] : null; }
function npcMemory(L, npcId) { const a = L.mem.filter(m => m.npc === npcId); return a.length ? a[a.length - 1] : null; }
// Bir sonucun hangi geçmiş karardan geldiğini zincir olarak verir: [sonuç, kaynak, kaynağın kaynağı, ...]
function causeTrail(L, memId) {
  const out = []; let m = L.mem.find(x => x.id === memId), g = 0;
  while (m && g++ < 25) { out.push(m); m = m.origin ? L.mem.find(x => x.id === m.origin) : null; }
  return out;
}
function logEntry(L, kind, text, ref) { L.log.push({ age: L.age, cal: calYear(L), kind, text, ref: ref ?? null }); }