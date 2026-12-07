// GAYA 2 (episode 04 ke atas): tokoh 2D proporsi manusia (kepala ±1/5 tinggi badan), garis tepi tipis-tegas,
// arsir dua nada (cel shading, cahaya dari kiri), wajah lebih detail (iris, hidung, telinga, rahang).
// Resep sama dengan gaya 1 (pustaka/karakter.js), jadi semua tokoh pustaka bisa digambar dengan gaya ini.
import { benda, tandaEkspresi, polaBaju, TANGAN } from './tokoh2d.js';

const INK = '#1b1512';
const LW = 7;
const PEREMPUAN = ['panjang', 'ikal', 'bob', 'kuda', 'sanggul', 'kepang', 'kuncir'];
const gelap = (hex, f = 0.78) => { if (!hex || hex[0] !== '#') return hex; const n = parseInt(hex.slice(1), 16); return `rgb(${((n >> 16) * f) | 0},${(((n >> 8) & 255) * f) | 0},${((n & 255) * f) | 0})`; };
const terang = (hex, f = 0.18) => { const n = parseInt(hex.slice(1), 16); const m = (c) => (c + (255 - c) * f) | 0; return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };
function garis(g, p, w = LW) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); }
// isi + bayangan cel di sisi kanan (cahaya dari kiri) + garis
function isi(g, p, warna, { x0 = 0, x1 = 700, bayang = 0.62, w = LW, pola = null } = {}) {
  g.fillStyle = pola || warna; g.fill(p);
  g.save(); g.clip(p); g.fillStyle = 'rgba(60,25,40,0.16)';
  g.beginPath(); g.moveTo(x0 + (x1 - x0) * bayang, -50); g.bezierCurveTo(x0 + (x1 - x0) * (bayang - 0.06), 400, x0 + (x1 - x0) * (bayang + 0.04), 800, x0 + (x1 - x0) * bayang, 1300); g.lineTo(2000, 1300); g.lineTo(2000, -50); g.fill();
  g.restore(); garis(g, p, w);
}
const oval = (x, y, rx, ry) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); return p; };
const cl = (x) => Math.max(26, Math.min(674, x));

// ---------------- bentuk kepala ----------------
const HX = 350, HY = 232;          // pusat wajah
function wajahPath(lx, cewek, tua) {
  const p = new Path2D(), x = HX + lx;
  const lebar = cewek ? 98 : 104, dagu = cewek ? 352 : 358, rahang = cewek ? 0.62 : 0.74;
  p.moveTo(x, 104);
  p.bezierCurveTo(x + lebar * 0.85, 104, x + lebar, 150, x + lebar, 220);
  p.bezierCurveTo(x + lebar, 285, x + lebar * rahang + 10, 320, x + 30, dagu - 6);
  p.quadraticCurveTo(x, dagu + 4, x - 30, dagu - 6);
  p.bezierCurveTo(x - lebar * rahang - 10, 320, x - lebar, 285, x - lebar, 220);
  p.bezierCurveTo(x - lebar, 150, x - lebar * 0.85, 104, x, 104);
  return p;
}

// ---------------- wajah: alis, mata, hidung, mulut per ekspresi ----------------
const EKS = {   // alis: [naik dalam, naik luar], mata: buka (0..1.3), mulut
  senang:          { alis: [-4, -6],  mata: 0.0, senyumMata: true, mulut: 'senyum-buka' },
  sedih:           { alis: [16, -8],  mata: 0.75, mulut: 'cemberut', airmata: 'tetes' },
  marah:           { alis: [-20, 8],  mata: 0.6, mulut: 'gigi' },
  kesal:           { alis: [-12, 2],  mata: 0.55, kelopak: 0.45, mulut: 'datar-turun' },
  terkejut:        { alis: [16, 16],  mata: 1.3, pupil: 0.7, mulut: 'O' },
  takut:           { alis: [18, 4],   mata: 1.2, pupil: 0.7, mulut: 'gelombang-buka', keringat: true },
  bingung:         { alis: [12, -6], alisMiring: true, mata: 0.95, mulut: 'miring' },
  curiga:          { alis: [-12, 4], alisMiring: true, mata: 0.5, kelopak: 0.5, mulut: 'seringai' },
  'tidak-percaya': { alis: [10, 10],  mata: 0.8, kelopak: 0.35, mulut: 'datar-buka' },
  gugup:           { alis: [14, -2],  mata: 1.0, mulut: 'gelombang', keringat: true },
  menangis:        { alis: [18, -10], mata: 0.0, pejam: true, mulut: 'raung', airmata: 'aliran' },
};
function wajah(g, K, { expr, look, lookY, mulut: buka, kedip }, lx, cewek) {
  const E = EKS[expr] || EKS.gugup, A = K.wajah || {};
  const x = HX + lx * 1.15, ey = 228, px = look * 7, py = lookY * 6;
  const kulit = K.kulit || '#f1d7bd';
  g.lineCap = 'round'; g.lineJoin = 'round';
  // pipi merona
  if (A.pipi || cewek) { g.fillStyle = A.pipi || '#f08f86'; g.globalAlpha = 0.28; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * 62, 282, 24, 13, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
  // mata
  for (const s of [-1, 1]) {
    const mx = x + s * 42;
    if (kedip || E.pejam || E.senyumMata) {
      g.beginPath();
      if (E.senyumMata && !kedip) { g.moveTo(mx - 20, ey + 6); g.quadraticCurveTo(mx, ey - 14, mx + 20, ey + 6); }
      else { g.moveTo(mx - 20, ey); g.quadraticCurveTo(mx, ey + (E.pejam ? -6 : 10), mx + 20, ey); }
      g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
      if (A.bulumata || cewek) { g.lineWidth = 4; g.beginPath(); g.moveTo(mx + s * 18, ey + (E.senyumMata ? 2 : -2)); g.lineTo(mx + s * 27, ey - 6); g.stroke(); }
      continue;
    }
    const ry = 15 * E.mata + 2, rx = 21;
    const m = new Path2D(); m.ellipse(mx, ey, rx, ry, 0, 0, 7);
    g.fillStyle = '#fffdf8'; g.fill(m);
    g.save(); g.clip(m);
    const ir = 11 * (E.pupil || 1);
    g.fillStyle = K.mataWarna || '#4a2e1e'; g.beginPath(); g.arc(mx + px + lx * 0.15, ey + py + 1, ir, 0, 7); g.fill();
    g.fillStyle = '#120c0a'; g.beginPath(); g.arc(mx + px + lx * 0.15, ey + py + 1, ir * 0.55, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(mx + px + lx * 0.15 - 3, ey + py - 3, 3.2, 0, 7); g.fill();
    if (E.kelopak) { g.fillStyle = kulit; g.fillRect(mx - rx - 2, ey - ry - 2, rx * 2 + 4, ry * 2 * E.kelopak + 2); }
    g.restore();
    // garis kelopak atas tebal + bawah tipis
    g.lineWidth = 6; g.strokeStyle = INK; g.beginPath();
    const top = E.kelopak ? ey - ry + ry * 2 * E.kelopak : ey - ry;
    g.moveTo(mx - rx - 2, ey - 2); g.quadraticCurveTo(mx, top - (E.kelopak ? 0 : 6), mx + rx + 2, ey - 2); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.ellipse(mx, ey, rx, ry, 0, 0.25, Math.PI - 0.25); g.stroke();
    if (A.bulumata || cewek) { g.lineWidth = 4; for (const k of [0, 1]) { g.beginPath(); g.moveTo(mx + s * (rx - 2 - k * 7), ey - ry * 0.7 - k * 3); g.lineTo(mx + s * (rx + 7 - k * 6), ey - ry - 7 - k * 4); g.stroke(); } }
  }
  // alis
  const tebalAlis = cewek ? 7 : (K.wajah?.alisTebal ? 12 : 9);
  for (const s of [-1, 1]) {
    const bx = x + s * 42, miring = E.alisMiring && s === 1 ? -14 : 0;
    const yi = 190 - E.alis[0] + miring, yo = 192 - E.alis[1] + miring;
    g.lineWidth = tebalAlis; g.strokeStyle = K.rambut?.warna && K.rambut.gaya !== 'uban' ? gelap(K.rambut.warna, 0.8) : (K.rambut?.gaya === 'uban' ? '#9a948a' : '#2a1d16');
    if (K.rambut?.gaya === 'uban' || A.alisUban) g.strokeStyle = '#d8d2c6';
    g.beginPath(); g.moveTo(bx - s * 22, yi); g.quadraticCurveTo(bx, Math.min(yi, yo) - 7, bx + s * 22, yo); g.stroke();
    if (A.alisUban || K.rambut?.gaya === 'uban') { g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  }
  // hidung
  g.lineWidth = 4.5; g.strokeStyle = gelap(kulit, 0.55); g.beginPath(); g.moveTo(x + 4, 238); g.quadraticCurveTo(x + 12, 262, x + 2, 270); g.quadraticCurveTo(x - 6, 272, x - 10, 266); g.stroke();
  // kerutan
  if (A.kerutan) { g.lineWidth = 3; g.strokeStyle = 'rgba(80,45,30,0.6)'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 68, 222); g.lineTo(x + s * 80, 214); g.moveTo(x + s * 68, 232); g.lineTo(x + s * 80, 236); g.stroke(); g.beginPath(); g.moveTo(x + s * 26, 286); g.quadraticCurveTo(x + s * 38, 300, x + s * 34, 316); g.stroke(); } g.beginPath(); g.moveTo(x - 30, 160); g.quadraticCurveTo(x, 154, x + 30, 160); g.stroke(); }
  // mulut
  const my = 305 + (A.kumis ? 6 : 0);
  const ml = (fn, fill) => { g.beginPath(); fn(); if (fill) { g.closePath(); g.fillStyle = '#5e1f1f'; g.fill(); g.save(); g.clip(); g.fillStyle = '#d9776a'; g.beginPath(); g.ellipse(x, my + 22, 18, 9, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(x - 30, my - 14, 60, 9); g.restore(); } g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); };
  let jenis = E.mulut;
  if (buka > 0) jenis = 'bicara';
  switch (jenis) {
    case 'senyum-buka': ml(() => { g.moveTo(x - 30, my - 6); g.quadraticCurveTo(x, my - 2, x + 30, my - 6); g.quadraticCurveTo(x + 22, my + 28, x, my + 28); g.quadraticCurveTo(x - 22, my + 28, x - 30, my - 6); }, true); break;
    case 'cemberut': ml(() => { g.moveTo(x - 20, my + 10); g.quadraticCurveTo(x, my - 6, x + 20, my + 10); }); break;
    case 'gigi': ml(() => { g.moveTo(x - 30, my); g.lineTo(x + 30, my); g.lineTo(x + 26, my + 20); g.lineTo(x - 26, my + 20); }, false); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(x - 28, my + 10); g.lineTo(x + 28, my + 10); for (const k of [-14, 0, 14]) { g.moveTo(x + k, my); g.lineTo(x + k, my + 20); } g.stroke(); break;
    case 'datar-turun': ml(() => { g.moveTo(x - 20, my + 4); g.quadraticCurveTo(x, my, x + 20, my + 8); }); break;
    case 'O': ml(() => { g.ellipse(x, my + 8, 13, 17, 0, 0, 7); }, true); break;
    case 'gelombang-buka': ml(() => { g.moveTo(x - 24, my + 4); for (let i = 1; i <= 6; i++) g.lineTo(x - 24 + i * 8, my + (i % 2 ? -3 : 4)); g.lineTo(x + 20, my + 20); g.lineTo(x - 22, my + 20); }, true); break;
    case 'miring': ml(() => { g.moveTo(x - 18, my + 8); g.quadraticCurveTo(x, my + 2, x + 6, my + 6); g.quadraticCurveTo(x + 14, my + 10, x + 22, my); }); break;
    case 'seringai': ml(() => { g.moveTo(x - 20, my + 6); g.quadraticCurveTo(x + 4, my + 12, x + 24, my - 4); }); break;
    case 'datar-buka': ml(() => { g.moveTo(x - 18, my); g.lineTo(x + 18, my); g.lineTo(x + 16, my + 12); g.lineTo(x - 16, my + 12); }, true); break;
    case 'gelombang': ml(() => { g.moveTo(x - 20, my + 4); for (let i = 1; i <= 5; i++) g.lineTo(x - 20 + i * 8, my + (i % 2 ? -3 : 4)); }); break;
    case 'raung': ml(() => { g.moveTo(x - 28, my + 18); g.quadraticCurveTo(x, my - 10, x + 28, my + 18); g.quadraticCurveTo(x, my + 32, x - 28, my + 18); }, true); break;
    case 'bicara': { const h = 6 + buka * 22; ml(() => { g.moveTo(x - 22, my); g.quadraticCurveTo(x, my - 3, x + 22, my); g.quadraticCurveTo(x + 16, my + h, x, my + h); g.quadraticCurveTo(x - 16, my + h, x - 22, my); }, true); break; }
  }
  // kumis, jenggot
  if (A.kumis) { g.fillStyle = A.kumis; const k = new Path2D(); k.moveTo(x, my - 18); k.bezierCurveTo(x - 20, my - 28, x - 46, my - 18, x - 44, my - 2); k.quadraticCurveTo(x - 22, my - 10, x, my - 8); k.quadraticCurveTo(x + 22, my - 10, x + 44, my - 2); k.bezierCurveTo(x + 46, my - 18, x + 20, my - 28, x, my - 18); g.fill(k); garis(g, k, 3.5); }
  if (A.jenggot) { g.fillStyle = A.jenggot; const j = new Path2D(); j.moveTo(x - 60, 312); j.quadraticCurveTo(x - 50, 372, x, 384); j.quadraticCurveTo(x + 50, 372, x + 60, 312); j.quadraticCurveTo(x + 30, 344, x, 342); j.quadraticCurveTo(x - 30, 344, x - 60, 312); g.fill(j); garis(g, j, 3.5); }
  if (A.brewok) { g.fillStyle = A.brewok; g.globalAlpha = 0.3; g.beginPath(); g.moveTo(x - 100, 250); g.quadraticCurveTo(x - 80, 350, x, 358); g.quadraticCurveTo(x + 80, 350, x + 100, 250); g.quadraticCurveTo(x + 60, 330, x, 330); g.quadraticCurveTo(x - 60, 330, x - 100, 250); g.fill(); g.globalAlpha = 1; }
  // air mata, keringat
  if (E.airmata === 'tetes') { g.fillStyle = '#9fd6ff'; g.beginPath(); g.moveTo(x - 50, 246); g.quadraticCurveTo(x - 40, 266, x - 50, 274); g.quadraticCurveTo(x - 60, 266, x - 50, 246); g.fill(); garis(g, new Path2D(), 3); }
  if (E.airmata === 'aliran') for (const s of [-1, 1]) { g.fillStyle = 'rgba(150,210,255,0.85)'; g.beginPath(); g.moveTo(x + s * 30, 232); g.quadraticCurveTo(x + s * 40, 290, x + s * 34, 330); g.lineTo(x + s * 48, 330); g.quadraticCurveTo(x + s * 52, 290, x + s * 54, 232); g.fill(); }
  if (E.keringat) { const k = new Path2D(); k.moveTo(x + 96, 150); k.quadraticCurveTo(x + 112, 178, x + 96, 186); k.quadraticCurveTo(x + 80, 178, x + 96, 150); g.fillStyle = '#bfe6ff'; g.fill(k); garis(g, k, 3.5); }
  // kacamata
  if (A.kacamata || A.kacamataHitam) {
    for (const s of [-1, 1]) { const k = new Path2D(); k.roundRect(x + s * 42 - 29, ey - 21, 58, 40, 14);
      if (A.kacamataHitam) { g.fillStyle = '#121316'; g.fill(k); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(x + s * 42 - 18, ey - 14); g.lineTo(x + s * 42 - 6, ey - 14); g.lineTo(x + s * 42 - 20, ey + 8); g.closePath(); g.fill(); }
      g.lineWidth = 5; g.strokeStyle = A.kacamataHitam || A.kacamata; g.stroke(k); }
    g.beginPath(); g.moveTo(x - 13, ey - 4); g.quadraticCurveTo(x, ey - 10, x + 13, ey - 4); g.stroke();
  }
  if (A.tahiLalat) { g.fillStyle = '#3a2418'; g.beginPath(); g.arc(x + 46, 296, 4.5, 0, 7); g.fill(); }
}

// ---------------- rambut ----------------
function rambutBelakang(g, K, lx) {
  const R = K.rambut; if (!R) return; const c = R.warna, x = HX + lx * 0.5;
  const p = new Path2D();
  if (R.gaya === 'panjang' || R.gaya === 'gondrong' || R.gaya === 'ikal') {
    const bawah = R.gaya === 'gondrong' ? 430 : 560;
    p.moveTo(x - 118, 200); p.bezierCurveTo(x - 132, 80, x + 132, 80, x + 118, 200);
    p.bezierCurveTo(x + 130, 320, x + 140, bawah - 60, x + 120, bawah); p.quadraticCurveTo(x, bawah + 20, x - 120, bawah); p.bezierCurveTo(x - 140, bawah - 60, x - 130, 320, x - 118, 200);
  } else if (R.gaya === 'kuda') {   // kuncir kuda menjuntai ke belakang kanan
    const d = lx >= 0 ? -1 : 1;
    p.moveTo(x + d * 60, 120); p.bezierCurveTo(x + d * 190, 110, x + d * 200, 260, x + d * 150, 420); p.quadraticCurveTo(x + d * 130, 330, x + d * 100, 260); p.quadraticCurveTo(x + d * 90, 180, x + d * 40, 140); p.closePath();
  } else if (R.gaya === 'bob') {
    p.moveTo(x - 120, 200); p.bezierCurveTo(x - 132, 80, x + 132, 80, x + 120, 200); p.lineTo(x + 126, 330); p.quadraticCurveTo(x + 90, 346, x + 60, 330); p.lineTo(x - 60, 330); p.quadraticCurveTo(x - 90, 346, x - 126, 330); p.closePath();
  } else if (R.gaya === 'sanggul') { const s = oval(x, 92, 46, 40); isi(g, s, c, { x0: x - 46, x1: x + 46 }); return; }
  else if (R.gaya === 'kepang' || R.gaya === 'kuncir') { for (const s of [-1, 1]) { const k = new Path2D(); k.moveTo(x + s * 96, 230); k.quadraticCurveTo(x + s * 150, 300, x + s * 120, 420); k.lineTo(x + s * 96, 420); k.quadraticCurveTo(x + s * 116, 320, x + s * 80, 250); k.closePath(); isi(g, k, c, { x0: x - 150, x1: x + 150 }); } return; }
  else return;
  isi(g, p, c, { x0: x - 140, x1: x + 140 });
}
function rambutDepan(g, K, lx, adaTopi) {
  const R = K.rambut; if (!R) return; const c = R.warna, x = HX + lx;
  const p = new Path2D();
  switch (R.gaya) {
    case 'klimis': p.moveTo(x - 106, 210); p.bezierCurveTo(x - 118, 80, x + 118, 70, x + 108, 200); p.quadraticCurveTo(x + 96, 150, x + 40, 136); p.quadraticCurveTo(x - 50, 128, x - 92, 168); p.closePath(); break;
    case 'pendek': case 'samping': case 'belah': case 'jambul': case 'jabrik': case 'keriting': case 'cepak':
      p.moveTo(x - 106, 214); p.bezierCurveTo(x - 120, 72, x + 120, 72, x + 106, 214);
      if (R.gaya === 'jabrik') { for (let i = 0; i <= 6; i++) p.lineTo(x + 100 - i * 34, i % 2 ? 150 : 118); }
      else if (R.gaya === 'cepak') { p.quadraticCurveTo(x + 90, 140, x, 136); p.quadraticCurveTo(x - 90, 140, x - 106, 214); }
      else { p.quadraticCurveTo(x + 96, 156, x + 50, 150); p.quadraticCurveTo(x + 10, 170, x - 40, 146); p.quadraticCurveTo(x - 90, 150, x - 106, 214); }
      p.closePath(); break;
    case 'uban':   // botak tengah, uban di samping
      for (const s of [-1, 1]) { const u = new Path2D(); u.moveTo(x + s * 104, 250); u.quadraticCurveTo(x + s * 118, 170, x + s * 80, 138); u.quadraticCurveTo(x + s * 96, 190, x + s * 92, 250); u.closePath(); g.fillStyle = c; g.fill(u); garis(g, u, 4); }
      return;
    case 'panjang': case 'ikal': case 'gondrong': case 'kuda': case 'bob': case 'sanggul': case 'kepang': case 'kuncir':
      p.moveTo(x - 112, 236); p.bezierCurveTo(x - 124, 74, x + 124, 74, x + 112, 236);
      if (R.poni === 'rata' || R.gaya === 'bob') { p.lineTo(x + 100, 186); p.quadraticCurveTo(x, 178, x - 100, 186); }
      else { p.quadraticCurveTo(x + 100, 150, x + 34, 140); p.quadraticCurveTo(x - 40, 160, x - 96, 214); }   // poni menyapu
      p.closePath(); break;
    default: return;
  }
  if (adaTopi && R.gaya !== 'panjang' && R.gaya !== 'kuda' && R.gaya !== 'bob') return;
  isi(g, p, c, { x0: x - 120, x1: x + 120, bayang: 0.66, w: 6 });
  g.strokeStyle = terang(c, 0.25); g.lineWidth = 3; g.globalAlpha = 0.7;
  for (const [a, b] of [[-50, 20], [-10, 60], [30, 80]]) { g.beginPath(); g.moveTo(x + a, 112); g.quadraticCurveTo(x + (a + b) / 2, 126, x + b, 150); g.stroke(); }
  g.globalAlpha = 1;
  if (R.pita) { const bx = x - 70, by = 100; for (const s of [-1, 1]) { const w = new Path2D(); w.moveTo(bx, by); w.quadraticCurveTo(bx + s * 26, by - 34, bx + s * 46, by - 16); w.quadraticCurveTo(bx + s * 48, by + 14, bx + s * 40, by + 22); w.closePath(); g.fillStyle = R.pita; g.fill(w); garis(g, w, 4); } const k = oval(bx, by, 11, 11); g.fillStyle = gelap(R.pita, 0.85); g.fill(k); garis(g, k, 4); }
  if (R.jepit) { const j = new Path2D(); j.roundRect(x + 50, 146, 40, 13, 5); g.fillStyle = R.jepit; g.fill(j); garis(g, j, 3.5); }
  if (R.bando) { g.lineCap = 'butt'; for (const [w, col] of [[18, INK], [11, R.bando]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x, 214, 112, 108, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }
}
function penutupKepala(g, K, lx, d) {
  const P = K.penutup; if (!P || P.jenis === 'jilbab') return; const x = HX + lx, c = P.warna;
  const p = new Path2D();
  if (P.jenis === 'topi' || P.jenis === 'polisi') {
    p.moveTo(x - 110, 170); p.bezierCurveTo(x - 116, 60, x + 116, 60, x + 110, 170); p.quadraticCurveTo(x, 156, x - 110, 170); p.closePath();
    if (P.jenis === 'polisi') { p.moveTo(x - 118, 150); }
    isi(g, p, c, { x0: x - 116, x1: x + 116 });
    const lid = new Path2D();
    if (P.jenis === 'polisi') { lid.moveTo(x - 104, 168); lid.quadraticCurveTo(x, 196, x + 104, 168); lid.quadraticCurveTo(x, 182, x - 104, 168); }
    else { lid.moveTo(x + d * 10, 170); lid.quadraticCurveTo(x + d * 120, 160, x + d * 170, 178); lid.quadraticCurveTo(x + d * 110, 186, x - d * 60, 176); lid.closePath(); }
    g.fillStyle = P.lidah || gelap(c, 0.6); g.fill(lid); garis(g, lid, 6);
    if (P.jenis === 'polisi') { g.fillStyle = '#e8c45a'; const b = new Path2D(); b.moveTo(x, 104); b.lineTo(x + 16, 120); b.lineTo(x, 142); b.lineTo(x - 16, 120); b.closePath(); g.fill(b); garis(g, b, 3.5); g.fillStyle = gelap(c, 0.55); g.fillRect(x - 108, 152, 216, 12); }
  } else if (P.jenis === 'peci') {
    p.moveTo(x - 102, 168); p.lineTo(x - 92, 92); p.quadraticCurveTo(x, 80, x + 92, 92); p.lineTo(x + 102, 168); p.quadraticCurveTo(x, 156, x - 102, 168); p.closePath(); isi(g, p, c, { x0: x - 102, x1: x + 102 });
  } else if (P.jenis === 'helm') {
    p.moveTo(x - 128, 250); p.bezierCurveTo(x - 140, 40, x + 140, 40, x + 128, 250); p.quadraticCurveTo(x + 90, 200, x + 70, 170); p.lineTo(x - 70, 170); p.quadraticCurveTo(x - 90, 200, x - 128, 250); p.closePath(); isi(g, p, c, { x0: x - 140, x1: x + 140 });
    if (P.garis) { g.save(); g.clip(p); g.fillStyle = P.garis; g.fillRect(x - 14, 40, 28, 220); g.restore(); garis(g, p); }
    if (P.lampu) {   // helm tambang: pinggiran helm + lampu kepala di dahi
      const br = new Path2D(); br.moveTo(x - 138, 178); br.quadraticCurveTo(x, 150, x + 138, 178); br.quadraticCurveTo(x + 142, 196, x + 126, 198); br.quadraticCurveTo(x, 172, x - 126, 198); br.quadraticCurveTo(x - 142, 196, x - 138, 178); br.closePath();
      g.fillStyle = gelap(c, 0.82); g.fill(br); garis(g, br, 6);
      const lp = new Path2D(); lp.roundRect(x - 34, 96, 68, 52, 14); g.fillStyle = '#3a3a40'; g.fill(lp); garis(g, lp, 6);
      const nyala = P.lampu === 'mati' ? '#8a8a7a' : '#fff3b0'; const kc = oval(x, 122, 22, 18); g.fillStyle = nyala; g.fill(kc); garis(g, kc, 4);
      if (P.lampu !== 'mati') { const r = g.createRadialGradient(x, 122, 4, x, 122, 70); r.addColorStop(0, 'rgba(255,244,190,0.55)'); r.addColorStop(1, 'rgba(255,244,190,0)'); g.fillStyle = r; g.fillRect(x - 70, 52, 140, 140); }
    }
    if (P.retak) { g.save(); g.clip(p); g.strokeStyle = '#2a1d1a'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - 70, 60); g.lineTo(x - 44, 96); g.lineTo(x - 66, 120); g.lineTo(x - 30, 158); g.lineTo(x - 48, 180); g.stroke(); g.restore(); }
  }
}
function jilbab(g, K, lx, belakang) {
  const P = K.penutup, c = P.warna, x = HX + lx * 0.6, model = P.model || 'panjang';
  const bawah = model === 'pendek' ? 520 : model === 'pashmina' ? 600 : 700, lebar = model === 'pendek' ? 175 : 205;
  const p = new Path2D();
  p.moveTo(x, 80); p.bezierCurveTo(x + 140, 80, x + 150, 200, x + 132, 300);
  p.quadraticCurveTo(x + lebar, 380, x + lebar, bawah); p.quadraticCurveTo(x, bawah + 30, x - lebar, bawah);
  p.quadraticCurveTo(x - lebar, 380, x - 132, 300); p.bezierCurveTo(x - 150, 200, x - 140, 80, x, 80);
  isi(g, p, c, { x0: x - lebar, x1: x + lebar });
  if (!belakang) { g.strokeStyle = gelap(c, 0.6); g.lineWidth = 4; g.globalAlpha = 0.6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 60, 380); g.quadraticCurveTo(x + s * 110, 440, x + s * 140, bawah - 30); g.stroke(); } g.globalAlpha = 1; }
  if (P.bros && !belakang) { const b = oval(x, 372, 10, 10); g.fillStyle = P.bros; g.fill(b); garis(g, b, 4); }
}

// ---------------- badan ----------------
function badan(g, K, cewek, duduk) {
  const B = K.baju || { warna: '#7a8aa0' }, c = B.warna;
  const pola = B.motif && B.motif !== 'polos' && B.motif !== 'garis' ? polaBaju(g, B.motif, c, B.warna2 || '#fff') : null;
  const bahu = cewek ? 128 : K.kurus ? 132 : 146, pinggang = cewek ? 100 : K.kurus ? 104 : 122, yB = 392, yP = 720;
  // leher
  const kulit = K.kulit || '#f1d7bd';
  const lh = new Path2D(); lh.rect(HX - 28, 340, 56, 70); g.fillStyle = gelap(kulit, 0.86); g.fill(lh); garis(g, lh, 5);
  const t = new Path2D();
  t.moveTo(HX - bahu + 24, yB); t.quadraticCurveTo(HX, yB - 16, HX + bahu - 24, yB);
  t.quadraticCurveTo(HX + bahu + 6, yB + 6, HX + bahu, yB + 70);
  t.bezierCurveTo(HX + bahu - 8, 520, HX + pinggang - (cewek ? 14 : 0), 600, HX + pinggang, yP);
  t.lineTo(HX - pinggang, yP);
  t.bezierCurveTo(HX - pinggang + (cewek ? 14 : 0), 600, HX - bahu + 8, 520, HX - bahu, yB + 70);
  t.quadraticCurveTo(HX - bahu - 6, yB + 6, HX - bahu + 24, yB); t.closePath();
  isi(g, t, c, { x0: HX - bahu, x1: HX + bahu, pola });
  g.save(); g.clip(t);
  const ln = (w = 4, col = gelap(c, 0.55)) => { g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; };
  if (B.motif === 'garis') { g.fillStyle = B.warna2; for (let y = yB + 40; y < yP; y += 60) g.fillRect(HX - 200, y, 400, 18); }
  switch (B.detail) {
    case 'jas': case 'blazer': {
      const dalam = B.dalam || '#f4f4f0';
      const v = new Path2D(); v.moveTo(HX - 50, yB - 8); v.lineTo(HX, yB + 170); v.lineTo(HX + 50, yB - 8); v.closePath(); g.fillStyle = dalam; g.fill(v);
      for (const s of [-1, 1]) { const l = new Path2D(); l.moveTo(HX + s * 50, yB - 8); l.lineTo(HX + s * 4, yB + 172); l.lineTo(HX + s * 30, yB + 120); l.lineTo(HX + s * 74, yB + 40); l.closePath(); g.fillStyle = gelap(c, 0.82); g.fill(l); garis(g, l, 4); }
      g.fillStyle = gelap(c, 0.5); for (const y of [yB + 200, yB + 250]) { g.beginPath(); g.arc(HX + 6, y, 6, 0, 7); g.fill(); }
      ln(4); g.beginPath(); g.moveTo(HX + 2, yB + 172); g.lineTo(HX + 2, yP); g.stroke();
      if (B.saku !== false) { g.fillStyle = '#f4f4f0'; g.beginPath(); g.moveTo(HX - 100, yB + 96); g.lineTo(HX - 74, yB + 88); g.lineTo(HX - 70, yB + 100); g.closePath(); g.fill(); ln(4); g.beginPath(); g.moveTo(HX - 108, yB + 100); g.lineTo(HX - 62, yB + 100); g.stroke(); }
      break; }
    case 'kemeja': case 'seragam': case 'koko': {
      for (const s of [-1, 1]) { const k = new Path2D(); k.moveTo(HX, yB + 24); k.lineTo(HX + s * 54, yB - 12); k.lineTo(HX + s * 48, yB + 40); k.closePath(); g.fillStyle = B.aksen || terang(c, 0.15); g.fill(k); garis(g, k, 4); }
      ln(4); g.beginPath(); g.moveTo(HX, yB + 24); g.lineTo(HX, yP); g.stroke();
      g.fillStyle = gelap(c, 0.5); for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(HX + 9, yB + 60 + i * 56, 4.5, 0, 7); g.fill(); }
      if (B.detail === 'seragam') { ln(4); for (const s of [-1, 1]) { g.strokeRect(HX + s * 62 - 30, yB + 80, 60, 50); g.beginPath(); g.moveTo(HX + s * 62 - 30, yB + 92); g.lineTo(HX + s * 62 + 30, yB + 92); g.stroke(); }
        for (const s of [-1, 1]) { g.fillStyle = gelap(c, 0.7); g.fillRect(HX + s * (bahu - 40) - 26, yB - 2, 52, 16); } }
      break; }
    case 'kaos': ln(5, INK); g.beginPath(); g.arc(HX, yB - 14, 36, 0.25, Math.PI - 0.25); g.stroke(); break;
    case 'hoodie': ln(5); g.beginPath(); g.roundRect(HX - 70, yB + 200, 140, 70, 18); g.stroke(); g.strokeStyle = '#eee'; g.lineWidth = 5; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(HX + s * 20, yB); g.lineTo(HX + s * 24, yB + 90); g.stroke(); } break;
    case 'jaket': ln(5); g.beginPath(); g.moveTo(HX, yB - 6); g.lineTo(HX, yP); g.stroke(); if (B.aksen) { g.fillStyle = B.aksen; g.fillRect(HX - 200, yB + 140, 400, 14); } break;
  }
  if (B.dasi) { const d = new Path2D(); d.moveTo(HX - 11, yB + 6); d.lineTo(HX + 11, yB + 6); d.lineTo(HX + 7, yB + 24); d.lineTo(HX + 17, yB + 150); d.lineTo(HX, yB + 172); d.lineTo(HX - 17, yB + 150); d.lineTo(HX - 7, yB + 24); d.closePath(); g.fillStyle = B.dasi; g.fill(d); garis(g, d, 3.5); }
  if (B.rompi) for (const s of [-1, 1]) { const v = new Path2D(); v.moveTo(HX + s * 30, yB - 10); v.lineTo(HX + s * 200, yB - 10); v.lineTo(HX + s * 200, yP + 10); v.lineTo(HX + s * 34, yP + 10); v.lineTo(HX + s * 22, yB + 110); v.closePath(); g.fillStyle = B.rompi; g.fill(v); garis(g, v, 4); g.fillStyle = '#eef1f3'; for (const y of [yB + 130, yB + 210]) g.fillRect(Math.min(HX + s * 30, HX + s * 200), y, 170, 16); }
  if (B.lencana) { const l = new Path2D(); l.moveTo(HX + 50, yB + 60); l.lineTo(HX + 76, yB + 60); l.lineTo(HX + 76, yB + 84); l.lineTo(HX + 63, yB + 96); l.lineTo(HX + 50, yB + 84); l.closePath(); g.fillStyle = B.lencana; g.fill(l); garis(g, l, 3.5); }
  if (B.papanNama) { g.fillStyle = '#20242a'; g.fillRect(HX - 92, yB + 64, 54, 14); g.fillStyle = '#eee'; g.fillRect(HX - 88, yB + 68, 40, 5); }
  if (B.celemek) { ln(6, gelap(B.celemek, 0.8)); g.beginPath(); g.moveTo(HX - 56, yB + 80); g.lineTo(HX - 34, yB - 6); g.moveTo(HX + 56, yB + 80); g.lineTo(HX + 34, yB - 6); g.stroke();
    const a = new Path2D(); a.moveTo(HX - 60, yB + 76); a.quadraticCurveTo(HX, yB + 66, HX + 60, yB + 76); a.quadraticCurveTo(HX + 72, yB + 200, HX + 96, yP + 10); a.lineTo(HX - 96, yP + 10); a.quadraticCurveTo(HX - 72, yB + 200, HX - 60, yB + 76); g.fillStyle = B.celemek; g.fill(a); garis(g, a, 4);
    const k = new Path2D(); k.roundRect(HX - 48, yB + 230, 96, 60, 10); garis(g, k, 3.5); }
  if (B.sabuk) { g.fillStyle = B.sabuk; g.fillRect(HX - 200, yP - 30, 400, 26); g.fillStyle = '#d9b24a'; g.fillRect(HX - 18, yP - 32, 36, 30); }
  if (B.peluit) { ln(5, B.peluit); g.beginPath(); g.moveTo(HX - 40, yB); g.quadraticCurveTo(HX - 30, yB + 80, HX - 6, yB + 96); g.moveTo(HX + 40, yB); g.quadraticCurveTo(HX + 24, yB + 76, HX - 6, yB + 96); g.stroke(); const w = new Path2D(); w.roundRect(HX - 26, yB + 90, 38, 22, 9); g.fillStyle = '#c9ced6'; g.fill(w); garis(g, w, 3.5); }
  if (B.stetoskop) { ln(7, B.stetoskop); g.beginPath(); g.moveTo(HX - 46, yB); g.quadraticCurveTo(HX - 56, yB + 120, HX - 20, yB + 140); g.moveTo(HX + 46, yB); g.quadraticCurveTo(HX + 56, yB + 100, HX + 30, yB + 120); g.lineTo(HX + 30, yB + 170); g.stroke(); }
  g.restore(); garis(g, t);
  return { bahu, yB, pinggang, yP };
}
let GERAK = { langkah: null, gestur: 0 };   // diisi drawPerson2 tiap gambar
const angkatKaki = (s) => GERAK.langkah == null ? 0 : Math.max(0, Math.sin(GERAK.langkah) * s) * 46;
function bawahan(g, K, cewek, duduk) {
  const b = K.bawah, kulit = K.kulit || '#f1d7bd', yP = 712, kaki = K.kaki || '#3b4254', sepatu = K.sepatu || '#2a2220';
  const yA0 = duduk ? 960 : 1150, yA = yA0;
  const tungkai = (warna, dari, sampai, lebarAtas = 50, lebarBawah = 34) => { for (const s of [-1, 1]) { const p = new Path2D(); const xa = HX + s * 54, xb = HX + s * 50, sp = sampai - angkatKaki(s); p.moveTo(xa - lebarAtas, dari); p.lineTo(xa + lebarAtas, dari); p.lineTo(xb + lebarBawah, sp); p.lineTo(xb - lebarBawah, sp); p.closePath(); isi(g, p, warna, { x0: HX - 120, x1: HX + 120, w: 6 }); } };
  const sepatuGbr = () => { for (const s of [-1, 1]) { const yA = yA0 - angkatKaki(s); const p = new Path2D(); p.moveTo(HX + s * 50 - 36, yA - 6); p.lineTo(HX + s * 50 + 36, yA - 6); p.quadraticCurveTo(HX + s * 50 + s * 62, yA + 4, HX + s * 50 + s * 58, yA + 36); p.lineTo(HX + s * 50 - s * 40, yA + 36); p.closePath(); isi(g, p, sepatu, { x0: HX - 120, x1: HX + 120, w: 6 }); } };
  const jenis = b?.jenis;
  if (jenis === 'rok' || jenis === 'celana') {
    tungkai(kulit, 860, yA - 4, 36, 28); sepatuGbr();
    const p = new Path2D(); const lebar = jenis === 'rok' ? 150 : 124, yb = jenis === 'rok' ? 900 : 880;
    if (jenis === 'rok') { p.moveTo(HX - 118, yP - 10); p.lineTo(HX + 118, yP - 10); p.lineTo(HX + lebar, yb); p.quadraticCurveTo(HX, yb + 14, HX - lebar, yb); p.closePath(); }
    else { for (const s of [-1, 1]) { p.moveTo(HX + s * 4, yP - 10); p.lineTo(HX + s * 122, yP - 10); p.lineTo(HX + s * 118, yb); p.lineTo(HX + s * 8, yb); p.closePath(); } }
    isi(g, p, b.warna, { x0: HX - lebar, x1: HX + lebar, pola: b.motif ? polaBaju(g, b.motif, b.warna, b.warna2 || '#fff') : null });
    return;
  }
  if (jenis === 'rok-panjang' || jenis === 'sarung') {
    tungkai(kulit, 1080, yA - 4, 30, 26); sepatuGbr();
    const p = new Path2D(); p.moveTo(HX - 120, yP - 10); p.lineTo(HX + 120, yP - 10); p.quadraticCurveTo(HX + 160, 900, HX + 150, 1110); p.quadraticCurveTo(HX, 1124, HX - 150, 1110); p.quadraticCurveTo(HX - 160, 900, HX - 120, yP - 10); p.closePath();
    isi(g, p, b.warna, { x0: HX - 160, x1: HX + 160, pola: b.motif ? polaBaju(g, b.motif, b.warna, b.warna2 || '#fff') : null });
    return;
  }
  tungkai(kaki, yP - 14, yA, 62, 38); sepatuGbr();
  const pw = K.kurus ? 106 : 118, s = new Path2D(); s.moveTo(HX - pw, yP - 16); s.lineTo(HX + pw, yP - 16); s.lineTo(HX + pw - 2, yP + 40); s.lineTo(HX - pw + 2, yP + 40); s.closePath(); isi(g, s, kaki, { x0: HX - 120, x1: HX + 120, w: 6 });
}

// ---------------- lengan & tangan ----------------
function lengan(g, K, pose, d, info) {
  const B = K.baju || {}, kulit = K.kulit || '#f1d7bd', c = B.warna || '#7a8aa0';
  const pendek = ['kaos'].includes(B.detail) || B.lengan === 'pendek';
  const jil = K.penutup?.jenis === 'jilbab' && (K.penutup.model || 'panjang') === 'panjang';
  const sh = (s) => [HX + s * (info.bahu - 22), info.yB + 34];
  const pos = (s) => {   // [siku, tangan] untuk sisi s (-1 kiri, 1 kanan)
    const [sx, sy] = sh(s), aktif = s === d;
    const turun = [[sx + s * 20, sy + 160], [sx + s * 14, sy + 318]];
    switch (pose) {
      case 'tunjuk': return aktif ? [[sx + s * 110, sy + 70], [sx + s * 230, sy + 30]] : turun;
      case 'pinggang': return [[sx + s * 92, sy + 150], [HX + s * (info.pinggang - 4), info.yP - 40]];
      case 'angkat': return [[sx + s * 110, sy - 40], [sx + s * 40, sy - 190]];
      case 'dada': return aktif ? [[sx + s * 30, sy + 170], [HX + s * 10, sy + 110]] : turun;
      case 'garuk': return aktif ? [[sx + s * 120, sy - 50], [HX + s * 90, 130]] : turun;
      case 'pegang': return [[sx + s * 40, sy + 170], [HX + s * 46, sy + 230]];
      case 'beri': return aktif ? [[sx + s * 70, sy + 160], [sx + s * 200, sy + 140]] : turun;
      default: return turun;
    }
  };
  TANGAN.length = 0;
  for (const s of [-1, 1]) {
    const S = sh(s); let [E, H0] = pos(s);
    if (pose === 'diam' || pose === 'bicara') {
      if (GERAK.langkah != null) { const a = Math.sin(GERAK.langkah) * -s * 0.32; const r = (P, ang) => { const dx = P[0] - S[0], dy = P[1] - S[1]; return [S[0] + dx * Math.cos(ang) - dy * Math.sin(ang) * 0.4, S[1] + dx * Math.sin(ang) * 0.4 + dy * Math.cos(ang)]; }; E = r(E, a * 0.6); H0 = r(H0, a); }
      else if (GERAK.gestur > 0 && s === d) { const k = GERAK.gestur; E = [E[0] + s * 70 * k, E[1] - 30 * k]; H0 = [H0[0] + s * (150 * k), H0[1] - 190 * k]; }
    }
    const H = [cl(H0[0]), H0[1]];
    if (jil && ['diam', 'pinggang'].includes(pose) && s !== d) { /* tetap digambar */ }
    // lengan baju (garis tebal bertepi)
    const p = new Path2D(); p.moveTo(...S); p.lineTo(...E);
    const lenganAtas = new Path2D(); lenganAtas.moveTo(...S); lenganAtas.lineTo(...E);
    const lenganBawah = new Path2D(); lenganBawah.moveTo(...E); lenganBawah.lineTo(...H);
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = INK; g.lineWidth = 58; g.stroke(lenganAtas); g.lineWidth = 50; g.stroke(lenganBawah);
    g.strokeStyle = c; g.lineWidth = 46; g.stroke(lenganAtas);
    g.strokeStyle = pendek ? kulit : c; g.lineWidth = 38; g.stroke(lenganBawah);
    if (pendek) { g.strokeStyle = c; g.lineWidth = 46; const m = [S[0] + (E[0] - S[0]) * 0.7, S[1] + (E[1] - S[1]) * 0.7]; g.beginPath(); g.moveTo(...S); g.lineTo(...m); g.stroke(); }
    else { g.strokeStyle = gelap(c, 0.75); g.lineWidth = 4; const m = [E[0] + (H[0] - E[0]) * 0.82, E[1] + (H[1] - E[1]) * 0.82]; const n = [-(H[1] - E[1]), H[0] - E[0]]; const L = Math.hypot(...n) || 1; g.beginPath(); g.moveTo(m[0] + n[0] / L * 19, m[1] + n[1] / L * 19); g.lineTo(m[0] - n[0] / L * 19, m[1] - n[1] / L * 19); g.stroke(); }
    // tangan
    const t = oval(H[0], H[1], 24, 26); g.fillStyle = kulit; g.fill(t); garis(g, t, 5);
    g.fillStyle = kulit; const jp = oval(H[0] - s * 18, H[1] - 8, 9, 13); g.fill(jp); garis(g, jp, 4);   // jempol
    if (pose === 'tunjuk' && s === d) { const f = new Path2D(); f.roundRect(H[0] + s * 14 - 9, H[1] - 14, 40 * 1, 15, 7); if (s < 0) { f.roundRect(H[0] - 44, H[1] - 14, 40, 15, 7); } g.fillStyle = kulit; g.fill(f); garis(g, f, 4); }
    TANGAN.push([H[0], H[1]]);
  }
}

// ---------------- gambar tokoh lengkap ----------------
export function drawPerson2(g, K, o = {}) {
  const { expr = 'gugup', look = 0.5, lookY = 0, pose = 'diam', tilt = 0, back = false, mulut = 0, kedip = false, pegang = null, duduk = false, langkah = null, gestur = 0 } = o;
  GERAK = { langkah, gestur };
  const R = K.rambut, jil = K.penutup?.jenis === 'jilbab';
  const cewek = jil || (R && PEREMPUAN.includes(R.gaya)) || !!K.perempuan;
  const d = look < 0 ? -1 : 1, lx = back ? 0 : look * 16;
  const kulit = K.kulit || '#f1d7bd';
  g.save();
  if (!jil) rambutBelakang(g, K, lx);
  if (jil) jilbab(g, K, lx, true);
  bawahan(g, K, cewek, duduk);
  const info = badan(g, K, cewek, duduk);
  // kepala
  g.save(); g.translate(HX, 380); g.rotate(tilt * Math.PI / 180); g.translate(-HX, -380);
  if (!back) {
    for (const s of [-1, 1]) if (!jil) { const e = oval(HX + lx * 0.7 + s * 104, 236, 16, 26); isi(g, e, kulit, { x0: HX - 130, x1: HX + 130, w: 5 }); }
    const f = wajahPath(lx * 0.7, cewek);
    if (jil) { // jilbab membingkai wajah
      const P = K.penutup; const fr = new Path2D(); const x = HX + lx * 0.6; fr.moveTo(x, 84); fr.bezierCurveTo(x + 150, 84, x + 150, 360, x, 384); fr.bezierCurveTo(x - 150, 360, x - 150, 84, x, 84);
      isi(g, fr, P.warna, { x0: x - 150, x1: x + 150 });
    }
    isi(g, f, kulit, { x0: HX - 106, x1: HX + 106, bayang: 0.7 });
    wajah(g, K, { expr, look, lookY, mulut, kedip }, lx * 0.7, cewek);
    if (jil) { const x = HX + lx * 0.6; g.fillStyle = K.penutup.warna; const top = new Path2D(); top.moveTo(x - 110, 200); top.bezierCurveTo(x - 120, 70, x + 120, 70, x + 110, 200); top.quadraticCurveTo(x + 80, 136, x, 132); top.quadraticCurveTo(x - 80, 136, x - 110, 200); top.closePath(); isi(g, top, K.penutup.warna, { x0: x - 120, x1: x + 120 }); }
    rambutDepan(g, K, lx * 0.7, !!K.penutup && !jil);
    penutupKepala(g, K, lx * 0.7, d);
    tandaEkspresi(g, HX - 10, 330, expr);
  } else {
    const h = oval(HX, 220, 110, 130); isi(g, h, R && R.gaya !== 'uban' ? R.warna : (jil ? K.penutup.warna : kulit), { x0: HX - 110, x1: HX + 110 });
    penutupKepala(g, K, 0, d);
  }
  g.restore();
  lengan(g, K, back ? 'diam' : pose, d, info);
  if (pegang && TANGAN.length && !back) {
    if (pose === 'pegang') benda(g, pegang, (TANGAN[0][0] + TANGAN[1][0]) / 2, (TANGAN[0][1] + TANGAN[1][1]) / 2 + 10);
    else { const h = pose === 'beri' || pose === 'tunjuk' ? TANGAN[d > 0 ? 1 : 0] : TANGAN.reduce((a, b) => (b[1] < a[1] ? b : a)); benda(g, pegang, h[0], h[1] + 18); }
  }
  g.restore();
}
