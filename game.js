/* ===== ARAYÜZ ===== */
let busy = false;
let busyTimer = null;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const bar = v => `<div class="bar"><i style="width:${clamp(Math.round(v), 0, 100)}%"></i></div>`;
const ICON = { seçim: "▸", dünya: "🌍", nadir: "✦", etki: "↻", ölüm: "✝", olay: "•" };

function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id)); }
function toast(msg) { const t = $("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 3200); }

/* ----- Kilit: asla kalıcı olmaz ----- */
function unlock() {
  busy = false;
  clearTimeout(busyTimer);
  document.querySelectorAll(".door").forEach(d => d.disabled = false);
}

function pressDoor(btn, i) {
  if (busy) return;
  busy = true;
  busyTimer = setTimeout(unlock, 3000); // güvenlik kilidi
  btn.classList.add("opened");
  document.querySelectorAll(".door").forEach(d => d.disabled = true);
  setTimeout(() => choose(i), 380);
}

function choose(i) {
  try {
    const L = activeLife();
    if (!L || !L.alive || L.lastResult) return;
    const res = applyChoice(L, i);
    if (!res) return;
    const notes = [...res.notes];
    checkAchievements(L).forEach(u => notes.push(`🏆 Başarım açıldı: ${u}`));
    L.lastResult = { text: res.text, notes };
    if (!L.alive) updateStats(L);
    saveDB();
    renderGame();
  } catch (err) {
    console.error(err);
    toast("Hata: " + (err && err.message ? err.message : err));
  } finally {
    unlock();
  }
}

function continueTurn() {
  try {
    const L = activeLife();
    if (!L) return renderMenu();
    L.lastResult = null;
    saveDB();
    if (!L.alive) return renderReport(L);
    renderGame();
  } catch (err) {
    console.error(err);
    toast("Hata: " + (err && err.message ? err.message : err));
  } finally {
    unlock();
  }
}

/* ----- Ekranlar ----- */
function renderMenu() {
  show("menu");
  const L = activeLife();
  $("btn-continue").disabled = !(L && L.alive);
  $("menu-info").textContent = `Hayat sayısı: ${DB.lives.length} · En uzun: ${DB.stats.longest} yaş · En yüksek birikim: ${fmt(DB.stats.maxWealth)}`;
}

function newLife() {
  const seed = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const L = createLife(seed);
  DB.lives.push(L); DB.activeId = L.id;
  saveDB(); renderGame();
}

function renderGame() {
  const L = activeLife();
  if (!L) return renderMenu();
  if (!L.alive && !L.lastResult) return renderReport(L);
  show("game");
  $("g-age").textContent = `${L.age} yaş · ${calYear(L)}`;
  $("g-stage").textContent = inSetup(L) ? "Doğuş" : stageOf(L.age);
  renderSide(L);
  renderHistory(L);
  renderScene(L);
}

function renderSide(L) {
  const S = L.stats;
  const spouse = L.spouse ? ((L.npcs.find(n => n.id === L.spouse) || {}).name || "—") : "—";
  const fam = L.npcs.filter(n => (n.role === "parent" || n.role === "sibling") && n.status !== "dead")
    .map(n => `${n.role === "parent" ? (n.sex === "k" ? "Anne" : "Baba") : ROLE_LABEL[n.role]} (${n.age})`).join(", ");
  $("side").innerHTML = `
    <div class="card">
      <h3>${L.name ? esc(L.name + " " + L.surname) : "İsimsiz"}</h3>
      <p>Cinsiyet: ${L.sex === "k" ? "Kadın" : "Erkek"}</p>
      <p>${esc(L.country || "Ülke seçilmedi")} · ${esc(L.city || "—")}</p>
      <p>Eğitim: ${EDU[L.edu]} · Meslek: ${L.job ? esc(L.job.title) : (L.flags.retired ? "Emekli" : "Yok")}</p>
      <p>Birikim: ${fmt(L.money)}</p>
      <p>Aile: ${fam || "—"}</p>
      <p>Eş: ${esc(spouse)} · Çocuk: ${activeOf(L, "child").length}</p>
    </div>
    <div class="card" style="margin-top:12px">
      ${STAT_KEYS.map(k => `<div class="stat"><span>${STAT_LABELS[k]}</span>${bar(S[k])}<b>${Math.round(S[k])}</b></div>`).join("")}
    </div>`;
}

function renderHistory(L) {
  $("history").innerHTML = `<h3>Son olaylar</h3>` +
    (L.log.slice(-12).reverse().map(e => `<div class="h"><b>${e.age} yaş · ${e.cal}</b> ${ICON[e.kind] || "•"} ${esc(e.text)}</div>`).join("")
      || `<p class="muted">Henüz bir olay yok.</p>`);
}

function renderScene(L) {
  if (L.lastResult) {
    $("scene-text").textContent = "";
    $("doors").innerHTML = "";
    $("result").classList.remove("hidden");
    $("result-text").textContent = [L.lastResult.text, ...L.lastResult.notes].join(" ");
    $("btn-continue-turn").textContent = L.alive ? "Devam et" : "Hayatın özetini gör";
    return;
  }
  const sc = currentScene(L);
  $("result").classList.add("hidden");
  $("scene-text").textContent = (sc.rare ? "✦ NADİR FIRSAT\n" : "") + sc.text;
  $("doors").innerHTML = sc.doors.map((d, i) =>
    `<button type="button" class="door" data-i="${i}"><span class="door-num">KAPI ${i + 1}</span><span>${esc(d.label)}</span></button>`).join("");
}

function renderReport(L) {
  show("report");
  const sections = bioSections(L);
  const alts = DB.lives.filter(x => x.alt && x.alt.parent === L.id);
  $("report-body").innerHTML = `
    <h2>${L.name ? esc(L.name + " " + L.surname) : "İsimsiz"} · ${L.sex === "k" ? "Kadın" : "Erkek"}</h2>
    <p class="muted">${L.alive ? "Hayat devam ediyor" : `${L.deathAge} yaşında · ${esc(L.deathCause)}`}</p>
    ${sections.map(s => `<h3>${s.title}</h3><ul class="bio">${s.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`).join("")}
    ${L.alt ? `<h3>Ana hayatla karşılaştırma</h3>${compareWithParent(L)}` : ""}
    ${alts.length ? `<h3>Bu hayattan doğan alternatifler</h3><ul class="bio">${alts.map(a => `<li>${a.alt.fork + 1}. kararda farklı yol · ${a.age} yaşına kadar</li>`).join("")}</ul>` : ""}`;
}

function renderTimeline(L) {
  show("timeline");
  $("timeline-title").textContent = `${L.name ? L.name + " " + L.surname : "İsimsiz"} · Zaman çizelgesi`;
  $("timeline-body").innerHTML = L.log.map(e => {
    const trail = e.ref ? causeTrail(L, e.ref).slice(1) : [];
    const src = trail.map(t => `<div class="src">← ${t.age} yaş (${t.cal}): ${esc(t.text)}</div>`).join("");
    return `<div class="tl ${e.kind}"><b>${e.age} yaş · ${e.cal}</b><span class="kind">${e.kind}</span><div>${esc(e.text)}</div>${src}</div>`;
  }).join("") || `<p class="muted">Kayıt yok.</p>`;
}

function renderPeople(L) {
  show("people");
  $("people-body").innerHTML = L.npcs.map(n => {
    const last = npcMemory(L, n.id);
    return `<div class="card person">
      <h3>${esc(n.name)} ${esc(n.surname || "")} <small>${ROLE_LABEL[n.role]} · ${n.age} yaş · ${STATUS_TR[n.status] || n.status}</small></h3>
      <p>Karakter: sıcaklık ${Math.round(n.kind)}, mizaç ${Math.round(n.temper)}, dürüstlük ${Math.round(n.honesty)}, hırs ${Math.round(n.ambition)}</p>
      <p>Hedef: ${esc(n.goal)}</p>
      <p>Bağ ${Math.round(n.bond)}</p>${bar(n.bond)}
      <p>Güven ${Math.round(n.trust)}</p>${bar(n.trust)}
      ${last ? `<p class="muted">Son hatırladığı: ${esc(last.text)}</p>` : ""}
    </div>`;
  }).join("") || `<p class="muted">Henüz kimse yok.</p>`;
}

function renderFork(L) {
  show("fork");
  const picks = L.log.filter(e => e.kind === "seçim");
  $("fork-body").innerHTML = `<p class="muted">Bir kararı seç, o noktadan farklı bir kapı açarak alternatif hayat oluştur.</p>` +
    (picks.map((e, k) => `<button type="button" class="btn ghost fork-btn" data-k="${k}">${e.age} yaş · ${esc(e.text.split(" → ")[0])}</button>`).join("")
      || `<p class="muted">Henüz karar yok.</p>`);
  $("fork-body").querySelectorAll("button[data-k]").forEach(b => b.onclick = () => renderForkDoors(L, +b.dataset.k));
}

function renderForkDoors(L, k) {
  try {
    const t = replayTo(L, k);
    const sc = currentScene(t);
    $("fork-body").innerHTML = `<p>${esc(sc.text)}</p>` + sc.doors.map((d, i) =>
      `<button type="button" class="btn fork-btn" data-i="${i}">${esc(d.label)}</button>`).join("");
    $("fork-body").querySelectorAll("button[data-i]").forEach(b => b.onclick = () => {
      const nt = forkLife(L, k, +b.dataset.i);
      if (!nt) return toast("Bu noktada hayat sona ermişti.");
      DB.lives.push(nt); DB.activeId = nt.id;
      saveDB(); toast("Alternatif hayat oluşturuldu");
      renderGame();
    });
  } catch (err) {
    console.error(err);
    toast("Hata: " + (err && err.message ? err.message : err));
  }
}

function compareWithParent(L) {
  const p = findLife(L.alt.parent);
  return p ? compareTable(p, L) : "<p class='muted'>Ana hayat bulunamadı.</p>";
}
function compareTable(a, b) {
  const lastJob = x => x.jobHistory.slice(-1)[0] || "—";
  const sp = x => ((x.npcs.find(n => n.id === x.spouse) || {}).name || "—");
  const row = (k, va, vb) => `<tr><td>${k}</td><td>${esc(va)}</td><td>${esc(vb)}</td></tr>`;
  return `<table class="cmp"><tr><th></th><th>Ana hayat</th><th>Alternatif</th></tr>
    ${row("Yaş", a.deathAge ?? a.age, b.deathAge ?? b.age)}
    ${row("Ülke", a.country || "—", b.country || "—")}
    ${row("Son meslek", lastJob(a), lastJob(b))}
    ${row("Birikim", fmt(a.money), fmt(b.money))}
    ${row("Mutluluk", Math.round(a.stats.happiness), Math.round(b.stats.happiness))}
    ${row("Eş", sp(a), sp(b))}</table>`;
}

function renderLives() {
  show("panel");
  $("panel-title").textContent = "Hayatların";
  $("panel-body").innerHTML = DB.lives.slice().reverse().map(l => `
    <div class="row">
      <span>${esc(l.name ? l.name + " " + l.surname : "İsimsiz")} · ${l.age} yaş · ${esc(l.country || "—")}
        ${l.alt ? " · <i>alternatif</i>" : ""} ${l.alive ? " · <b>devam ediyor</b>" : ""}</span>
      <button type="button" class="btn small" data-id="${l.id}">${l.alive ? "Devam et" : "İncele"}</button>
    </div>`).join("") || `<p class="muted">Henüz hayat yok.</p>`;
  $("panel-body").querySelectorAll("button[data-id]").forEach(b => b.onclick = () => {
    DB.activeId = b.dataset.id; saveDB();
    const L = activeLife();
    L.alive ? renderGame() : renderReport(L);
  });
}

function renderAch() {
  show("panel");
  $("panel-title").textContent = "Başarımlar";
  $("panel-body").innerHTML = ACHIEVEMENTS.map(a => {
    const got = !!DB.ach[a.id];
    const label = a.secret && !got ? "??? (gizli başarım)" : a.t;
    return `<div class="row ${got ? "on" : ""}">${got ? "✔" : "🔒"} ${label}</div>`;
  }).join("");
}

/* ----- Bağlantılar ----- */
// Kapılar tek bir dinleyiciyle yönetilir: her yeni render'da yeniden bağlama gerekmez
$("doors").addEventListener("click", e => {
  const b = e.target.closest(".door");
  if (!b || b.disabled || busy) return;
  pressDoor(b, +b.dataset.i);
});

$("btn-new").onclick = newLife;
$("btn-continue").onclick = () => renderGame();
$("btn-lives").onclick = renderLives;
$("btn-ach").onclick = renderAch;
$("btn-save").onclick = () => { saveDB(); toast("Kaydedildi"); };
$("btn-game-save").onclick = () => { saveDB(); toast("Kaydedildi"); };
$("btn-export").onclick = exportSave;
$("btn-import").onclick = () => $("import-file").click();
$("import-file").onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const rd = new FileReader();
  rd.onload = () => { toast(importSave(rd.result) ? "Kayıt yüklendi" : "Dosya okunamadı"); renderMenu(); };
  rd.readAsText(f);
};
$("btn-continue-turn").onclick = continueTurn;
$("btn-game-menu").onclick = () => { saveDB(); renderMenu(); };
$("btn-people").onclick = () => renderPeople(activeLife());
$("btn-timeline").onclick = () => renderTimeline(activeLife());
$("btn-rep-timeline").onclick = () => renderTimeline(activeLife());
$("btn-rep-people").onclick = () => renderPeople(activeLife());
$("btn-rep-fork").onclick = () => renderFork(activeLife());
$("btn-report-new").onclick = newLife;
$("btn-report-menu").onclick = renderMenu;
document.querySelectorAll(".back").forEach(b => b.onclick = () => { const L = activeLife(); L && L.alive ? renderGame() : renderMenu(); });
window.addEventListener("beforeunload", () => saveDB());

renderMenu();
