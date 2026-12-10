/* ===== ARAYÜZ ===== */
let busy = false;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bar = v => `<div class="bar"><i style="width:${clamp(Math.round(v))}%"></i></div>`;
const ICON = { seçim: "▸", dünya: "🌍", nadir: "✦", etki: "↻", ölüm: "✝", ilişki: "♥", olay: "•" };

function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id)); }
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove("show"), 4000);
}
function sub(title, html) { $("sub-title").textContent = title; $("sub-body").innerHTML = html; show("sub"); }

/* ----- Hata gösterimi: hata olursa ekranda metin çıkar, menüye dönülebilir ----- */
function showError(err) {
  const msg = err && err.message ? err.message : String(err);
  console.error(err);
  busy = false;
  show("game");
  $("g-age").textContent = "";
  $("g-stage").textContent = "";
  $("side").innerHTML = "";
  $("history").innerHTML = "";
  $("result").classList.add("hidden");
  $("scene").textContent = "Bir hata oluştu: " + msg;
  $("doors").innerHTML = `<button class="btn ghost" data-act="menu">Menüye dön</button>`;
  toast("Hata: " + msg);
}

/* ----- Ekranlar ----- */
function renderMenu() {
  show("menu");
  const L = activeLife();
  $("btn-continue").disabled = !(L && L.alive);
  $("menu-info").textContent = `Hayat sayısı: ${DB.lives.length} · En uzun: ${DB.stats.longest} yaş · En yüksek birikim: ${fmt(DB.stats.maxWealth)}`;
}

function renderGame() {
  try {
    const L = activeLife();
    if (!L) return renderMenu();
    if (!L.alive && !L.lastResult) return renderReport(L);
    show("game");
    $("g-age").textContent = `${L.age} yaş · ${L.birthYear + L.age}`;
    $("g-stage").textContent = inSetup(L) ? "Doğuş" : stageOf(L.age);
    renderSide(L);
    renderHistory(L);
    renderScene(L);
  } catch (err) { showError(err); }
}

function renderSide(L) {
  const S = L.stats;
  const spouse = L.spouse ? (L.npcs.find(n => n.id === L.spouse) || {}).name : null;
  const fam = L.npcs.filter(n => (n.role === "parent" || n.role === "sibling") && n.status === "active")
    .map(n => `${n.role === "parent" ? (n.sex === "k" ? "Anne" : "Baba") : "Kardeş"} (${n.age})`).join(", ");
  $("side").innerHTML = `
    <div class="card">
      <h3>${esc(L.name ? L.name + " " + L.surname : "İsimsiz")}</h3>
      <p>${L.sex === "k" ? "Kadın" : "Erkek"} · ${esc(L.country || "Ülke seçilmedi")}</p>
      <p>${esc(L.city || "—")}</p>
      <p>Eğitim: ${EDU[L.edu]} · Meslek: ${esc(L.job ? L.job.title : (L.flags.retired ? "Emekli" : "Yok"))}</p>
      <p>Birikim: ${fmt(L.money)}</p>
      <p>Aile: ${esc(fam || "—")}</p>
      <p>Eş: ${esc(spouse || "—")} · Çocuk: ${activeOf(L, "child").length}</p>
    </div>
    <div class="card">${STAT_KEYS.map(k => `<div class="stat"><span>${STAT_LABELS[k]}</span>${bar(S[k])}<b>${Math.round(S[k])}</b></div>`).join("")}</div>`;
}

function renderHistory(L) {
  $("history").innerHTML = `<h3>Son olaylar</h3>` +
    (L.log.slice(-14).reverse().map(e => `<div class="h"><b>${e.age} yaş · ${e.cal}</b> ${ICON[e.kind] || "•"} ${esc(e.text)}</div>`).join("")
      || `<p class="muted">Henüz bir olay yok.</p>`);
}

function renderScene(L) {
  if (L.lastResult) {
    $("scene").textContent = "";
    $("doors").innerHTML = "";
    $("result").classList.remove("hidden");
    $("result-text").textContent = [L.lastResult.text, ...L.lastResult.notes].join(" ");
    $("result").querySelector("button").textContent = L.alive ? "Devam et" : "Hayatın özetini gör";
    return;
  }
  $("result").classList.add("hidden");
  const sc = sceneFor(L);
  $("scene").textContent = (sc.rare ? "✦ NADİR FIRSAT\n" : "") + sc.text;
  $("doors").innerHTML = sc.doors.map((d, i) =>
    `<button class="door" data-door="${i}"><span class="door-num">KAPI ${i + 1}</span><span>${esc(d.label)}</span></button>`).join("");
}

function renderReport(L) {
  try {
    show("report");
    const alts = DB.lives.filter(x => x.alt && x.alt.parent === L.id);
    const parent = L.alt ? findLife(L.alt.parent) : null;
    $("report-body").innerHTML = `
      <h2>${esc(L.name ? L.name + " " + L.surname : "İsimsiz")} · ${L.sex === "k" ? "Kadın" : "Erkek"}</h2>
      <p class="muted">${L.alive ? "Hayat devam ediyor" : `${L.deathAge} yaşında · ${esc(L.deathCause)}`}</p>
      ${bioSections(L).map(s => `<h3>${s.title}</h3><ul class="bio">${s.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`).join("")}
      ${parent ? `<h3>Ana hayatla karşılaştırma</h3>${compareTable(parent, L)}` : ""}
      ${alts.length ? `<h3>Bu hayattan doğan alternatifler</h3><ul class="bio">${alts.map(a => `<li>${a.alt.fork + 1}. kararda farklı yol · ${a.age} yaşına kadar</li>`).join("")}</ul>` : ""}`;
  } catch (err) { showError(err); }
}

function compareTable(a, b) {
  const lastJob = x => x.jobHistory.slice(-1)[0] || "—";
  const sp = x => (x.npcs.find(n => n.id === x.spouse) || {}).name || "—";
  const row = (k, va, vb) => `<tr><td>${k}</td><td>${esc(va)}</td><td>${esc(vb)}</td></tr>`;
  return `<table class="cmp"><tr><th></th><th>Ana hayat</th><th>Alternatif</th></tr>
    ${row("Yaş", a.deathAge ?? a.age, b.deathAge ?? b.age)}
    ${row("Ülke", a.country || "—", b.country || "—")}
    ${row("Son meslek", lastJob(a), lastJob(b))}
    ${row("Birikim", fmt(a.money), fmt(b.money))}
    ${row("Mutluluk", Math.round(a.stats.happiness), Math.round(b.stats.happiness))}
    ${row("Eş", sp(a), sp(b))}</table>`;
}

/* ----- Alt ekranlar ----- */
function openTimeline(L) {
  const name = L.name ? L.name + " " + L.surname : "İsimsiz";
  sub(`${name} · Zaman çizelgesi`, L.log.map(e => {
    const trail = e.ref != null ? causeTrail(L, e.ref).slice(1) : [];
    return `<div class="tl ${e.kind}"><b>${e.age} yaş · ${e.cal}</b><span class="kind">${esc(e.kind)}</span>
      <div>${esc(e.text)}</div>${trail.map(t => `<div class="src">← ${t.age} yaş: ${esc(t.text)}</div>`).join("")}</div>`;
  }).join("") || "<p class='muted'>Kayıt yok.</p>");
}

function openPeople(L) {
  sub("Kişiler", L.npcs.map(n => {
    const last = L.mem.filter(m => m.npc === n.id).slice(-1)[0];
    return `<div class="card person">
      <h3>${esc(n.name)} ${esc(n.surname)} <small>${ROLE_LABEL[n.role]} · ${n.age} yaş · ${STATUS_TR[n.status] || n.status}</small></h3>
      <p>Mizaç: sıcaklık ${Math.round(n.warmth)}, öfke eğilimi ${Math.round(n.temper)}, dürüstlük ${Math.round(n.honesty)}, hırs ${Math.round(n.ambition)}</p>
      <p>Hedef: ${esc(n.goal)}</p>
      <p>Bağ ${Math.round(n.bond)}</p>${bar(n.bond)}
      <p>Güven ${Math.round(n.trust)}</p>${bar(n.trust)}
      ${last ? `<p class="muted">Son anı: ${esc(last.text)}</p>` : ""}
    </div>`;
  }).join("") || "<p class='muted'>Henüz kimse yok.</p>");
}

function openFork(L) {
  sub("Alternatif kader", `<p class="muted">Bir kararı seç; o noktadan farklı bir kapı açılır.</p>` +
    (L.choices.map((c, k) => `<button class="btn ghost fork-btn" data-act="fork-k" data-k="${k}">${c.age} yaş · ${esc(c.label)}</button>`).join("")
      || "<p class='muted'>Henüz karar yok.</p>"));
}

function openForkDoors(L, k) {
  const t = replayTo(L, k);
  if (!t.alive) return toast("O noktada hayat zaten bitmişti.");
  const sc = sceneFor(t);
  sub("Farklı bir kapı seç", `<p>${esc(sc.text)}</p>` + sc.doors.map((d, i) =>
    `<button class="btn fork-btn" data-act="fork-do" data-k="${k}" data-i="${i}">${esc(d.label)}</button>`).join(""));
}

function openLives() {
  sub("Hayatlarım", DB.lives.slice().reverse().map(l => `
    <div class="row">
      <span>${esc(l.name ? l.name + " " + l.surname : "İsimsiz")} · ${l.age} yaş · ${esc(l.country || "—")}
        ${l.alt ? " · <i>alternatif</i>" : ""} ${l.alive ? " · <b>devam ediyor</b>" : ""}</span>
      <button class="btn small" data-act="open" data-id="${l.id}">${l.alive ? "Devam et" : "İncele"}</button>
    </div>`).join("") || "<p class='muted'>Henüz hayat yok.</p>");
}

function openAch() {
  sub("Başarımlar", ACHIEVEMENTS.map(a => {
    const got = !!DB.ach[a.id];
    const label = a.secret && !got ? "??? (gizli başarım)" : a.t;
    return `<div class="row ${got ? "on" : ""}">${got ? "✔" : "🔒"} ${label}</div>`;
  }).join(""));
}

/* ----- Seçim ----- */
function onDoor(i) {
  if (busy) return;
  const L = activeLife();
  if (!L || !L.alive || L.lastResult) return;
  busy = true;
  const btn = document.querySelector(`[data-door="${i}"]`);
  if (btn) btn.classList.add("opened");
  setTimeout(() => {
    try {
      const res = applyChoice(L, i);
      const notes = [...res.notes];
      ACHIEVEMENTS.forEach(a => {
        if (!DB.ach[a.id] && a.test(L)) { DB.ach[a.id] = true; notes.push(`🏆 Başarım açıldı: ${a.t}`); }
      });
      L.lastResult = { text: res.text, notes };
      if (!L.alive) updateStats(L);
      saveDB();
      busy = false;
      renderGame();
    } catch (err) {
      showError(err);
    }
  }, 320);
}

function continueTurn() {
  try {
    const L = activeLife();
    if (!L) return renderMenu();
    L.lastResult = null;
    saveDB();
    if (!L.alive) return renderReport(L);
    renderGame();
  } catch (err) { showError(err); }
}

function updateStats(L) {
  DB.stats.longest = Math.max(DB.stats.longest, L.age);
  DB.stats.maxWealth = Math.max(DB.stats.maxWealth, Math.round(L.money));
  DB.stats.maxHappy = Math.max(DB.stats.maxHappy, Math.round(L.stats.happiness));
}

/* ----- Dışa ve içe aktarma ----- */
function exportSave() {
  const blob = new Blob([JSON.stringify(DB)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "uc-kapi-kayit.json";
  a.click();
}
function importSave(text) {
  try {
    const d = JSON.parse(text);
    if (!Array.isArray(d.lives)) return false;
    DB = d;
    saveDB();
    return true;
  } catch (e) { return false; }
}

/* ----- Eylemler ----- */
function act(name, d) {
  const L = activeLife();
  switch (name) {
    case "new": newLife(); return renderGame();
    case "continue": return renderGame();
    case "menu": saveDB(); return renderMenu();
    case "save": saveDB(); return toast("Kaydedildi");
    case "lives": return openLives();
    case "ach": return openAch();
    case "export": return exportSave();
    case "import": return $("import-file").click();
    case "continue-turn": return continueTurn();
    case "back": return L && L.alive ? renderGame() : renderMenu();
    case "open": {
      DB.activeId = d.id;
      saveDB();
      const X = activeLife();
      return X && X.alive ? renderGame() : renderReport(X);
    }
    case "people": return L && openPeople(L);
    case "timeline": return L && openTimeline(L);
    case "fork": return L && openFork(L);
    case "fork-k": return L && openForkDoors(L, +d.k);
    case "fork-do": {
      const nt = L && forkLife(L, +d.k, +d.i);
      if (!nt) return toast("Bu kapı açılamadı.");
      DB.lives.push(nt);
      DB.activeId = nt.id;
      saveDB();
      toast("Alternatif hayat oluşturuldu");
      return renderGame();
    }
  }
}

document.addEventListener("click", e => {
  const door = e.target.closest("[data-door]");
  if (door) return onDoor(+door.dataset.door);
  const btn = e.target.closest("[data-act]");
  if (btn) {
    try { act(btn.dataset.act, btn.dataset); }
    catch (err) { showError(err); }
  }
});

$("import-file").addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => { toast(importSave(rd.result) ? "Kayıt yüklendi" : "Dosya okunamadı"); renderMenu(); };
  rd.readAsText(f);
});

window.addEventListener("beforeunload", saveDB);
document.addEventListener("visibilitychange", () => { if (document.hidden) saveDB(); });

renderMenu();
