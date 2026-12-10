/* ===== BİYOGRAFİ: yalnızca gerçekten yaşanmış kayıtlardan ===== */
function bioSections(L) {
  const c = getCountry(L.country);
  const line = m => {
    let s = `${m.age} yaş (${m.cal}): ${m.text}`;
    if (m.origin != null) {
      const o = L.mem.find(x => x.id === m.origin);
      if (o) s += ` [sebep: ${o.age} yaşında "${o.text}"]`;
    }
    return s;
  };
  const range = (a, b) => L.mem.filter(m => m.age >= a && m.age <= b).map(line).slice(0, 14);
  const orMsg = (arr, msg) => arr.length ? arr : [msg];

  const fam = L.npcs.filter(n => n.role === "parent" || n.role === "sibling").map(n =>
    `${n.name} ${n.surname} — ${ROLE_LABEL[n.role]} (${n.status === "dead" ? "vefat etti" : n.age + " yaşında"})`);
  const rel = L.npcs.filter(n => ["friend", "partner", "spouse", "child", "teacher"].includes(n.role)).map(n => {
    const last = L.mem.filter(m => m.npc === n.id).slice(-1)[0];
    return `${n.name} — ${ROLE_LABEL[n.role]} (${STATUS_TR[n.status] || n.status}), güven ${Math.round(n.trust)}${last ? ". Son anı: " + last.text : ""}`;
  });
  const q = (L.stats.happiness + L.stats.health) / 2;
  const quality = q >= 70 ? "yüksek" : q >= 45 ? "orta" : "düşük";

  return [
    { title: "Doğum yeri ve ailen", lines: [`${c.name} · ${L.city}`, `${L.birthYear} yılında doğdun.`, ...orMsg(fam, "Aile kaydı yok.")] },
    { title: "Çocukluk", lines: orMsg(range(0, 12), "Kayıt yok.") },
    { title: "Ergenlik ve gençlik", lines: orMsg(range(13, 25), "Kayıt yok.") },
    { title: "Yetişkinlik", lines: orMsg(range(26, 55), "Kayıt yok.") },
    { title: "Sonraki yıllar", lines: orMsg(range(56, 999), "Kayıt yok.") },
    { title: "İlişkilerin", lines: orMsg(rel, "Kalıcı bir ilişki kaydı yok.") },
    { title: "Eğitim ve kariyer", lines: [`Eğitim: ${EDU[L.edu]}`, `Meslekler: ${L.jobHistory.join(", ") || "—"}`] },
    { title: "Maddi durum ve çevre", lines: [`Son birikim: ${fmt(L.money)}`, `Yaşadığın ülkeler: ${L.countriesLived.join(", ")}`] },
    { title: "Dönüm noktaları", lines: orMsg(L.mem.filter(m => m.major).map(line).slice(0, 10), "Kayıt yok.") },
    { title: "Pişmanlıkların", lines: orMsg(L.mem.filter(m => m.regret).map(line).slice(0, 8), "Belirgin bir pişmanlık kaydı yok.") },
    { title: "Başarıların", lines: orMsg(L.mem.filter(m => m.win).map(line).slice(0, 8), "Öne çıkan bir başarı kaydı yok.") },
    { title: "Son yıllar ve ölüm", lines: L.alive ? ["Hayat hâlâ sürüyor."] : [`${L.deathAge} yaşında hayatını tamamladın.`, `Ölüm nedeni: ${L.deathCause}.`] },
    { title: "Değerlendirme", lines: [`Mutluluk: ${Math.round(L.stats.happiness)} · Sağlık: ${Math.round(L.stats.health)}`, `Yaşam kalitesi: ${quality}`] }
  ];
}
