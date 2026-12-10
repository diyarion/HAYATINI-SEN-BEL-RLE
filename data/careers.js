const EDU = ["İlkokul", "Ortaokul", "Lise", "Üniversite", "Yüksek lisans / Doktora"];

// edu: gereken eğitim seviyesi (0-4). base: yıllık temel maaş (ülke ekonomisiyle çarpılır).
const JOBS = [
  { title: "Çiftçi", base: 600, edu: 0 },
  { title: "Tezgâhtar", base: 700, edu: 0 },
  { title: "Şoför", base: 850, edu: 1 },
  { title: "Aşçı", base: 800, edu: 1 },
  { title: "Usta", base: 900, edu: 1 },
  { title: "Kuaför", base: 900, edu: 1 },
  { title: "Sporcu", base: 1000, edu: 1 },
  { title: "Sekreter", base: 1000, edu: 2 },
  { title: "Satış temsilcisi", base: 1100, edu: 2 },
  { title: "Müzisyen", base: 900, edu: 2 },
  { title: "Oyuncu", base: 1000, edu: 2 },
  { title: "Fotoğrafçı", base: 900, edu: 2 },
  { title: "Polis", base: 1200, edu: 2 },
  { title: "Öğretmen", base: 1200, edu: 3 },
  { title: "Hemşire", base: 1400, edu: 3 },
  { title: "Yazılımcı", base: 2000, edu: 3 },
  { title: "Mühendis", base: 1800, edu: 3 },
  { title: "Mimar", base: 1700, edu: 3 },
  { title: "Gazeteci", base: 1300, edu: 3 },
  { title: "Tasarımcı", base: 1500, edu: 3 },
  { title: "Muhasebeci", base: 1300, edu: 3 },
  { title: "Kütüphaneci", base: 1000, edu: 3 },
  { title: "Pilot", base: 3000, edu: 4 },
  { title: "Doktor", base: 2800, edu: 4 },
  { title: "Avukat", base: 2500, edu: 4 },
  { title: "Eczacı", base: 2200, edu: 4 }
];

// Eğitim seviyesine uygun meslekler (bir üst seviyeye kadar açılır)
const jobsFor = edu => JOBS.filter(j => j.edu <= edu + 1);