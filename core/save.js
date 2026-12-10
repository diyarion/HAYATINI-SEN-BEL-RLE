/* ===== KAYIT: otomatik + manuel + dışa/içe aktarma (LocalStorage) ===== */
const SAVE_KEY = "uc-kapi-v2";

function loadDB() {
  try { const d = JSON.parse(localStorage.getItem(SAVE_KEY)); if (d && d.lives) return d; } catch (e) {}
  return { activeId: null, lives: [], ach: {}, stats: { longest: 0, maxWealth: 0, maxHappy: 0 } };
}
let DB = loadDB();

function saveDB() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(DB)); return true; } catch (e) { return false; }
}
const activeLife = () => DB.lives.find(l => l.id === DB.activeId) || null;
const findLife = id => DB.lives.find(l => l.id === id) || null;

function updateStats(L) {
  DB.stats.longest = Math.max(DB.stats.longest, L.age);
  DB.stats.maxWealth = Math.max(DB.stats.maxWealth, Math.round(L.money));
  DB.stats.maxHappy = Math.max(DB.stats.maxHappy, Math.round(L.stats.happiness));
}

function exportSave() {
  const blob = new Blob([JSON.stringify(DB)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "uc-kapi-kayit.json";
  a.click();
}
function importSave(text) {
  try { const d = JSON.parse(text); if (!d.lives) return false; DB = d; saveDB(); return true; } catch (e) { return false; }
}