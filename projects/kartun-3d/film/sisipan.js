// GAMBAR SISIPAN 2D (layar penuh, tanpa 3D): close-up benda penting seperti isi kaleng atau kertas catatan.
// draw(nama, g, t, dur) menggambar ke kanvas 1080x1920. Kamera "mendorong" pelan selama shot.
const W = 1080, H = 1920, INK = '#161414';
let rnd; const seed = (s) => { let x = s; rnd = () => (x = (x * 16807) % 2147483647) / 2147483647; };

function kayu(g) {   // lantai/papan kayu gelap di bawah lampu kuning
  g.fillStyle = '#5a3a24'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(30,15,5,${rnd() * 0.3})`; g.lineWidth = 1 + rnd() * 4; const y = rnd() * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W / 3, y + (rnd() - 0.5) * 40, W * 2 / 3, y + (rnd() - 0.5) * 40, W, y + (rnd() - 0.5) * 30); g.stroke(); }
  for (let y = 0; y < H; y += 300) { g.fillStyle = 'rgba(20,10,0,0.5)'; g.fillRect(0, y, W, 6); }
}
function lampu(g, x, y, r, a = 0.55) {   // cahaya lampu kuning + sudut gelap
  const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, `rgba(255,214,150,${a * 0.5})`); c.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = c; g.fillRect(0, 0, W, H);
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
}
const garis = (g, p, w = 8) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p); };

function koin(g, x, y, r, emas) {
  const p = new Path2D(); p.ellipse(x, y, r, r * 0.92, 0, 0, 7);
  const c = g.createRadialGradient(x - r * 0.3, y - r * 0.3, 2, x, y, r); c.addColorStop(0, emas ? '#fff0b0' : '#ffffff'); c.addColorStop(1, emas ? '#c99a2a' : '#9ea3aa');
  g.fillStyle = c; g.fill(p); garis(g, p, 5);
  g.strokeStyle = emas ? 'rgba(120,80,10,0.6)' : 'rgba(80,80,90,0.5)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, r * 0.72, r * 0.66, 0, 0, 7); g.stroke();
  g.fillStyle = emas ? '#8a6410' : '#5a5f66'; g.font = `900 ${r * 0.6}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(emas ? '500' : '1000', x, y + 2);
}
function uangKertas(g, x, y, rot, nilai, warna) {
  g.save(); g.translate(x, y); g.rotate(rot);
  const p = new Path2D(); p.roundRect(-170, -78, 340, 156, 10); g.fillStyle = warna; g.fill(p); garis(g, p, 6);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.strokeRect(-150, -60, 300, 120);
  g.fillStyle = 'rgba(0,0,0,0.55)'; g.font = '900 54px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nilai, 40, 4);
  g.beginPath(); g.arc(-95, 0, 36, 0, 7); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); g.restore();
}

// --- isi kaleng biskuit: dilihat dari atas, tutup terbuka, uang receh + kertas terlipat ---
function kaleng(g) {
  seed(5); kayu(g);
  const cx = 540, cy = 960;
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.beginPath(); g.ellipse(cx + 30, cy + 40, 450, 450, 0, 0, 7); g.fill();
  const luar = new Path2D(); luar.arc(cx, cy, 430, 0, 7); g.fillStyle = '#2a5fae'; g.fill(luar); garis(g, luar, 12);
  g.strokeStyle = '#f0c24b'; g.lineWidth = 18; g.beginPath(); g.arc(cx, cy, 405, 0, 7); g.stroke();
  const dalam = new Path2D(); dalam.arc(cx, cy, 380, 0, 7); const dg = g.createRadialGradient(cx - 80, cy - 80, 20, cx, cy, 390); dg.addColorStop(0, '#e6e8ea'); dg.addColorStop(1, '#8e949b'); g.fillStyle = dg; g.fill(dalam); garis(g, dalam, 8);
  // kertas pembatas kue (cokelat bergelombang) di dasar
  g.fillStyle = '#c98b5a'; g.beginPath(); for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2, r = 340 + (i % 2) * 18; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill();
  // uang receh berserakan rapi (tumpukan)
  for (let i = 0; i < 46; i++) { const a = rnd() * Math.PI * 2, r = 60 + Math.sqrt(rnd()) * 240; koin(g, cx + Math.cos(a) * r, cy + 40 + Math.sin(a) * r, 46 + rnd() * 10, rnd() < 0.45); }
  uangKertas(g, cx - 60, cy - 170, -0.3, '2000', '#9aa6b4'); uangKertas(g, cx + 70, cy - 120, 0.25, '5000', '#c9a274');
  // kertas terlipat kecil di atas
  g.save(); g.translate(cx + 90, cy + 140); g.rotate(-0.18);
  const k = new Path2D(); k.rect(-150, -100, 300, 200); g.fillStyle = '#fffdf4'; g.fill(k); garis(g, k, 7);
  g.strokeStyle = 'rgba(120,150,210,0.6)'; g.lineWidth = 3; for (let y = -70; y < 100; y += 28) { g.beginPath(); g.moveTo(-140, y); g.lineTo(140, y); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -100); g.lineTo(0, 100); g.stroke();
  g.fillStyle = '#2b3a8a'; g.font = '44px "Patrick Hand"'; g.textAlign = 'center'; g.fillText('Buat Ibu', 0, 10);
  g.restore();
  // tutup kaleng di samping (sebagian keluar layar)
  const tt = new Path2D(); tt.arc(cx + 420, cy - 640, 300, 0, 7); g.fillStyle = '#2a5fae'; g.fill(tt); garis(g, tt, 12);
  g.fillStyle = '#ffffff'; g.font = '900 70px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('BISKUIT', cx + 380, cy - 620);
  lampu(g, 380, 700, 900);
}

// --- kertas catatan Dinda: tulisan tangan anak + gambar krayon Ibu di pojok ---
function tulisTangan(g, teks, x, y, size, warna = '#22308a', miring = 0.02) {
  g.save(); g.translate(x, y); g.rotate(miring); g.fillStyle = warna; g.font = `${size}px "Patrick Hand"`; g.textBaseline = 'alphabetic';
  let dx = 0; for (const ch of teks) { g.save(); g.translate(dx, Math.sin(dx * 0.05) * 3 + (rnd() - 0.5) * 4); g.rotate((rnd() - 0.5) * 0.08); g.fillText(ch, 0, 0); g.restore(); dx += g.measureText(ch).width * (0.98 + rnd() * 0.06); }
  g.restore(); return dx;
}
function kertas(g) {
  seed(9); kayu(g);
  g.save(); g.translate(540, 960); g.rotate(-0.035);
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(-440 + 24, -640 + 30, 880, 1280);
  const p = new Path2D(); p.moveTo(-440, -640); for (let x = -440; x <= 440; x += 22) p.lineTo(x, -640 + (x / 22 % 2 ? 9 : 0)); p.lineTo(440, 640); p.lineTo(-440, 640); p.closePath();   // tepi atas sobek dari buku
  g.fillStyle = '#fffdf4'; g.fill(p); garis(g, p, 6);
  g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-440, 0); g.lineTo(440, 0); g.moveTo(0, -640); g.lineTo(0, 640); g.stroke();   // bekas lipatan
  g.strokeStyle = 'rgba(120,150,210,0.55)'; g.lineWidth = 3; for (let y = -540; y < 620; y += 66) { g.beginPath(); g.moveTo(-440, y); g.lineTo(440, y); g.stroke(); }
  g.strokeStyle = 'rgba(220,90,90,0.55)'; g.beginPath(); g.moveTo(-340, -640); g.lineTo(-340, 640); g.stroke();
  // tulisan
  tulisTangan(g, 'Obat batuk Ibu =', -320, -430, 74);
  tulisTangan(g, 'Rp 45.000', -150, -350, 84);
  tulisTangan(g, 'Udah kekumpul =', -320, -220, 74);
  const w = tulisTangan(g, 'Rp 35.000', -150, -140, 84);
  g.strokeStyle = '#22308a'; g.lineWidth = 5; g.beginPath(); g.ellipse(-150 + w / 2, -165, w / 2 + 30, 56, -0.04, 0, 7); g.stroke();   // dilingkari
  tulisTangan(g, 'Kurang 2 hari lagi!', -320, 0, 74);
  tulisTangan(g, 'JANGAN BILANG IBU!!', -320, 150, 78, '#c8323a', -0.03);
  g.strokeStyle = '#c8323a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-320, 175); g.quadraticCurveTo(0, 162, 300, 172); g.stroke();
  // gambar krayon Ibu tersenyum (pojok kanan bawah)
  const gx = 200, gy = 440;
  g.lineWidth = 9; g.lineCap = 'round';
  g.strokeStyle = '#1f9e8f'; g.fillStyle = 'rgba(31,158,143,0.35)'; g.beginPath(); g.ellipse(gx, gy - 10, 120, 130, 0, 0, 7); g.fill(); g.stroke();   // kerudung tosca
  g.fillStyle = 'rgba(255,230,200,0.9)'; g.beginPath(); g.ellipse(gx, gy, 78, 84, 0, 0, 7); g.fill(); g.strokeStyle = '#5a3a24'; g.lineWidth = 6; g.stroke();
  g.fillStyle = '#3a2a1a'; for (const s of [-1, 1]) { g.beginPath(); g.arc(gx + s * 28, gy - 14, 8, 0, 7); g.fill(); }
  g.strokeStyle = '#d9483b'; g.lineWidth = 7; g.beginPath(); g.arc(gx, gy + 14, 34, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = 'rgba(240,120,120,0.5)'; for (const s of [-1, 1]) { g.beginPath(); g.arc(gx + s * 48, gy + 14, 13, 0, 7); g.fill(); }
  g.strokeStyle = '#e8792f'; g.lineWidth = 9; g.beginPath(); g.moveTo(gx - 90, gy + 130); g.quadraticCurveTo(gx, gy + 90, gx + 90, gy + 130); g.lineTo(gx + 100, gy + 190); g.moveTo(gx - 90, gy + 130); g.lineTo(gx - 100, gy + 190); g.stroke();   // badan oranye
  for (const [hx, hy] of [[gx - 200, gy - 60], [gx - 160, gy + 60]]) { g.fillStyle = '#e8526a'; g.beginPath(); g.moveTo(hx, hy + 18); g.bezierCurveTo(hx - 40, hy - 14, hx - 10, hy - 40, hx, hy - 12); g.bezierCurveTo(hx + 10, hy - 40, hx + 40, hy - 14, hx, hy + 18); g.fill(); }   // hati
  tulisTangan(g, 'Ibu', gx - 40, gy + 260, 64, '#1f9e8f');
  g.restore();
  lampu(g, 500, 760, 1000, 0.5);
}

const GAMBAR = { kaleng, kertas };
// fokus kamera per sisipan: [x, y, skala awal, skala akhir] (titik yang didekati)
const FOKUS = { kaleng: [540, 960, 1.0, 1.12], kertas: [540, 900, 1.0, 1.1], 'kertas-gambar': [770, 1440, 1.7, 1.95] };
const cache = {};

// --- bocoran isi kaleng (akhir Part 1): tutup bergeser, isi buram, hanya potongan "JANGAN BILANG…" yang terbaca ---
const ez = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
function intip(g, t, dur) {
  if (!cache.kaleng) { const c = document.createElement('canvas'); c.width = W; c.height = H; kaleng(c.getContext('2d')); cache.kaleng = c; }
  const cx = 540, cy = 960, z = 1 + 0.12 * (t / dur);
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  g.filter = 'blur(26px) brightness(0.8)'; g.drawImage(cache.kaleng, 0, 0); g.filter = 'none';
  const p = ez((t - 0.35) / 1.5);   // tutup bergeser
  // potongan kertas yang terbaca
  if (p > 0.25) {
    g.save(); g.globalAlpha = ez((p - 0.25) / 0.4); g.translate(cx + 20, cy + 90); g.rotate(-0.08); g.scale(1.3, 1.3);
    const k = new Path2D(); k.moveTo(-300, -90); for (let i = 0; i <= 12; i++) k.lineTo(-300 + i * 50, -90 + (i % 2 ? 14 : 0)); k.lineTo(300, 90); for (let i = 12; i >= 0; i--) k.lineTo(-300 + i * 50, 90 - (i % 2 ? 12 : 0)); k.closePath();
    g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 30; g.fillStyle = '#fffdf4'; g.fill(k); g.shadowBlur = 0; garis(g, k, 6);
    g.strokeStyle = 'rgba(120,150,210,0.6)'; g.lineWidth = 3; for (let y = -55; y < 80; y += 34) { g.beginPath(); g.moveTo(-285, y); g.lineTo(285, y); g.stroke(); }
    seed(9); tulisTangan(g, 'JANGAN BILANG…', -250, 22, 82, '#d23a2a', 0.03);
    g.restore();
  }
  // tutup kaleng
  g.save(); g.translate(cx + p * 760, cy - p * 980); g.rotate(p * 0.6);
  g.fillStyle = 'rgba(0,0,0,0.4)'; g.beginPath(); g.arc(20, 30, 450, 0, 7); g.fill();
  const tt = new Path2D(); tt.arc(0, 0, 445, 0, 7); g.fillStyle = '#2a5fae'; g.fill(tt); garis(g, tt, 12);
  g.strokeStyle = '#f0c24b'; g.lineWidth = 22; g.beginPath(); g.arc(0, 0, 400, 0, 7); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '900 120px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BISKUIT', 0, 0);
  g.restore(); g.restore();
  lampu(g, 380, 700, 1000, 0.5);
  if (t > dur - 0.3) { g.fillStyle = `rgba(0,0,0,${ez((t - dur + 0.3) / 0.25)})`; g.fillRect(0, 0, W, H); }
}

// --- layar penutup ajakan ---
function hati(g, x, y, s) { g.beginPath(); g.moveTo(x, y + s * 0.3); g.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3); g.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); g.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); g.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.3); g.fill(); }
function pop(g, t, t0, x, y, f) { const a = ez((t - t0) / 0.18); if (a <= 0) return; const s = a < 1 ? 0.6 + 0.55 * a - 0.15 * Math.sin(a * Math.PI) : 1; g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); f(); g.restore(); }
function teks(g, s, size, warna, w = 900) { g.font = `${w} ${size}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * 0.16; g.strokeStyle = '#000'; g.strokeText(s, 0, 0); g.fillStyle = warna; g.fillText(s, 0, 0); }
function pil(g, s, size, bg) { g.font = `900 ${size}px Inter, sans-serif`; const w = g.measureText(s).width + size * 1.4, h = size * 1.7; g.fillStyle = bg; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 4); }
function latar(g, t) { const r = g.createRadialGradient(540, 900, 50, 540, 960, 1200); r.addColorStop(0, '#3a2418'); r.addColorStop(1, '#0c0807'); g.fillStyle = r; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { const x = (i * 397) % W, y = (i * 733 + t * 60 * (1 + i % 3)) % H; g.fillStyle = `rgba(255,210,120,${0.08 + (i % 4) * 0.04})`; g.beginPath(); g.arc(x, H - y, 6 + (i % 5) * 3, 0, 7); g.fill(); } }
function penutup1(g, t) {
  latar(g, t);
  pop(g, t, 0.05, 540, 640, () => teks(g, 'PART 2', 230, '#FFDC2E'));
  pop(g, t, 0.3, 540, 860, () => teks(g, '→ CEK PROFIL', 110, '#ffffff'));
  pop(g, t, 0.6, 540, 1120, () => pil(g, 'FOLLOW', 80, '#e0303a'));
  pop(g, t, 0.8, 540, 1290, () => teks(g, 'biar nggak ketinggalan', 62, '#ffffff', 800));
}
function penutup2(g, t, dur, kepada = 'kakak / adikmu') {
  latar(g, t);
  pop(g, t, 0.05, 540, 560, () => { g.fillStyle = '#ff5a6e'; hati(g, 0, -110, 220); });
  pop(g, t, 0.3, 540, 820, () => teks(g, 'Kirim ke', 110, '#ffffff'));
  pop(g, t, 0.4, 540, 950, () => teks(g, kepada, kepada.length > 12 ? 96 : 120, '#FFDC2E'));
  pop(g, t, 0.7, 540, 1190, () => pil(g, 'FOLLOW', 80, '#e0303a'));
  pop(g, t, 0.9, 540, 1360, () => teks(g, 'buat cerita berikutnya', 62, '#ffffff', 800));
}
import { LAYAR } from './hud.js';
import { SISIPAN05 } from './sisipan05.js';
import { SISIPAN06 } from './sisipan06.js';
import { SISIPAN07 } from './sisipan07.js';
const KHUSUS = { ...LAYAR, ...SISIPAN05, ...SISIPAN06, ...SISIPAN07, intip, penutup1, penutup2, penutup3: (g, t, d) => penutup2(g, t, d, 'orang tersayang') };   // penutup3: ep03
export function draw(nama, g, t, dur, S) {
  if (KHUSUS[nama]) { g.save(); KHUSUS[nama](g, t, dur, S); g.restore(); return; }
  const base = nama.startsWith('kertas') ? 'kertas' : nama;
  if (!cache[base]) { const c = document.createElement('canvas'); c.width = W; c.height = H; GAMBAR[base](c.getContext('2d')); cache[base] = c; }
  const [fx, fy, s0, s1] = FOKUS[nama]; const e = t / Math.max(dur, 0.1), s = s0 + (s1 - s0) * e;
  g.save(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.translate(W / 2, H / 2); g.scale(s, s); g.translate(-fx, -fy); g.drawImage(cache[base], 0, 0); g.restore();
}
