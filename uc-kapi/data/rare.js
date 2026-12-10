/* ===== NADİR OLAYLAR ===== */
const RARE = [
  { id: "kayip_firsat", title: "Yıllar önce kaçırdığın bir fırsat yeniden önünde", minAge: 25, maxAge: 60,
    cond: L => L.mem.some(m => m.regret),
    build(L) {
      const m = L.mem.find(x => x.regret);
      return { text: `Yıllar önce "${m.text}" dediğin o fırsat yeniden önüne çıktı. Bu kez farklı bir kapı açılıyor.`, doors: [
        D("Fırsatı değerlendir", { money: 2000, confidence: 5, stress: 4 }, "Bu kez kendinden emin adım attın.", { tag: "ikinci_sans", win: true }),
        D("Geçmişi geride bırak", { happiness: 3 }, "Geçmişi bırakmak sana hafiflik getirdi.", { tag: "gecmis_birakti" })
      ] };
    } },

  { id: "yarisma", title: "Bölgesel bir yarışmada derece", minAge: 8, maxAge: 16,
    cond: L => L.stats.intelligence >= 55 || !!L.flags.music || !!L.flags.competition,
    build() { return { text: "Bölgesel bir yarışma için kayıt yaptırman isteniyor.", doors: [
      D("Yarışmaya katıl", { courage: 5, confidence: 6 }, "Yarışmada derece aldın. Bu başarı seni gururlandırdı.", { tag: "yarisma_derece", win: true }),
      D("Kayıt yaptırma", { stress: -2 }, "Yarışmaya girmedin. Bu kararın nedeni sana ait.", { tag: "yarisma_atla" })
    ] }; } },

  { id: "sanatci", title: "Sokakta tanınmış bir sanatçıyla tesadüfi karşılaşma", minAge: 18, maxAge: 35,
    cond: L => !!L.flags.music || !!L.flags.art,
    build(L, r) {
      const m = { ...person(L, r, "friend"), age: 40 };
      return { text: `Bir akşam, şehirde tanınan bir sanatçı ${m.name} seninle sohbet etmeye başladı ve bir atölyeye davet etti.`, doors: [
        D("Atölyeye katıl", { npc: { ...m, bond: 55, trust: 55, tag: "sanatci" }, confidence: 6, courage: 4 }, "Atölyede yeni bir çevre ve yeni fırsatlar buldun.", { tag: "atolye", win: true }),
        D("Teklifi nazikçe reddet", { stress: 1 }, "Teklifi reddettin. Bu kapı kapandı.", { tag: "atolye_red", regret: true })
      ] };
    } },

  { id: "kahramanlik", title: "Yangından birini kurtarma fırsatı", minAge: 18, maxAge: 60,
    cond: L => L.stats.courage >= 70,
    build() { return { text: "Komşu binada yangın çıktı ve içeride biri mahsur kaldı.", doors: [
      D("Hemen müdahale et", { courage: 8, health: -4, confidence: 8 }, "İnsanı kurtardın. Haberlerde adın geçti.", { tag: "kahraman", win: true }),
      D("İtfaiyeyi bekle", { stress: 4 }, "İtfaiye geldi. Sonunda herkes sağ kurtuldu.", { tag: "itfaiye" })
    ] }; } },

  { id: "miras", title: "Yurt dışından beklenmedik bir miras", minAge: 30, maxAge: 75,
    cond: L => L.country !== "Türkiye",
    build(L, r) { const amt = rint(r, 3000, 15000); return { text: "Hiç tanımadığın bir akraban yurt dışından bir miras bırakmış.", doors: [
      D("Mirası kabul et", { money: amt }, `${fmt(amt)} birimlik miras hesabına geçti.`, { tag: "miras_kabul", win: true }),
      D("Mirası paylaş", { money: Math.round(amt / 2), empathy: 6 }, "Yarısını aileyle paylaştın. Huzurun arttı.", { tag: "miras_paylas" })
    ] }; } },

  { id: "eski_ogretmen", title: "Eski bir öğretmenin iş önerisi", minAge: 25, maxAge: 55,
    cond: L => L.mem.some(m => m.tag === "ogretmen_ilgi"),
    build(L) { const t = npcsByRole(L, "teacher")[0]; const name = t ? t.name : "Eski öğretmenin"; return { text: `${name} seni hatırladı ve yeni bir iş önerisi getirdi.`, doors: [
      D("Öneriyi kabul et", { money: 900, confidence: 5, rel: { role: "teacher", bond: 10 } }, "Öğretmeninle yeniden bir araya geldin.", { tag: "ogretmen_is", win: true }),
      D("Düşüneceğini söyle", { stress: 2 }, "Düşünmek için zaman istedin.", { tag: "ogretmen_dusun" })
    ] }; } }
];