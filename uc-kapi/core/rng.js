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
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
// Her (seed, etiket) çifti kendi bağımsız rastgelelik akışını verir: aynı seed = aynı sonuç
function rngFor(seed, tag) { return mulberry32(hash(seed + "|" + tag)); }
const pick = (r, a) => a[Math.floor(r() * a.length)];
const rint = (r, a, b) => a + Math.floor(r() * (b - a + 1));
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const STAGES = [[0, 5, "Doğum"], [6, 12, "Çocukluk"], [13, 17, "Ergenlik"], [18, 25, "Gençlik"], [26, 40, "Yetişkinlik"], [41, 55, "Olgunluk"], [56, 79, "Yaşlılık"], [80, 999, "Son Kapı"]];
const stageOf = age => STAGES.find(s => age >= s[0] && age <= s[1])[2];