// Dünya olayları takvim yılına göre çalışır. econ: geçici ekonomi çarpanı (4 yıl), tech: kalıcı teknoloji çarpanı.
const WORLD_EVENTS = [
  { y: 1999, text: "Dünya genelinde ekonomik dalgalanmalar baş gösterdi.", econ: 0.95 },
  { y: 2001, text: "Küresel bir kriz piyasaları sarstı.", econ: 0.9 },
  { y: 2008, text: "Büyük bir finans krizi dünyayı etkiledi.", econ: 0.85 },
  { y: 2010, text: "Akıllı telefonlar ve internet hayatın her alanına girdi.", tech: 1.05 },
  { y: 2020, text: "Küresel bir salgın hayatları ve işleri değiştirdi.", econ: 0.88, happy: -3 },
  { y: 2024, text: "Yapay zekâ işlerin çalışma biçimini değiştirmeye başladı.", tech: 1.08 },
  { y: 2030, text: "Yeni enerji ve dijital ekonomi büyümeye başladı.", econ: 1.05 }
];
function worldOfYear(y) { return WORLD_EVENTS.find(w => w.y === y) || null; }
function worldEcon(y) { let m = 1; WORLD_EVENTS.forEach(w => { if (w.econ && y >= w.y && y <= w.y + 3) m *= w.econ; }); return m; }
function worldTech(y) { let m = 1; WORLD_EVENTS.forEach(w => { if (w.tech && y >= w.y) m *= w.tech; }); return Math.min(m, 1.3); }