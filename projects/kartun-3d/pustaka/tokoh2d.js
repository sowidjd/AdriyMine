// MESIN TOKOH 2D: menggambar tokoh dari resep di karakter.js, lalu memasangnya di dunia 3D.
// Ruang desain 700 x 1200 (kaki di bawah, y ke bawah). Cahaya datang dari KIRI.
//
// Pilihan tokoh:  { expr, look, lookY, pose, tilt, back }
//   expr : lihat EKSPRESI di bawah (10 emosi)
//   look : arah lirik -1 (kiri layar) .. 1 (kanan layar)
//   pose : lihat POSE di bawah (bahasa tubuh tangan)
//   tilt : kemiringan kepala dalam derajat (maks. ±8)
//   back : true = dilihat dari belakang (untuk over-the-shoulder)
import * as THREE from 'three';

export const EKSPRESI = ['senang', 'sedih', 'marah', 'kesal', 'terkejut', 'takut', 'bingung', 'curiga', 'tidak-percaya', 'gugup', 'menangis'];
export const POSE = ['diam', 'tunjuk', 'pinggang', 'angkat', 'dada', 'garuk', 'pegang', 'beri'];
export const BENDA = ['nampan', 'uang', 'botol', 'kaleng', 'receh', 'bungkus', 'bungkus2', 'koran', 'segitiga', 'toples', 'anakkucing', 'tas', 'hp', 'kandang', 'powerbank', 'kontrak', 'kunci', 'foto', 'kuda', 'kaset'];   // benda di tangan (opsi pegang)

const INK = '#161414';
const LW = 11;               // tebal garis tepi (satuan desain)
export const DESIGN = { w: 700, h: 1200 };
const SCALE = 2;             // resolusi canvas = 2x desain
const SKIN = '#f3ebdd';

// Proporsi umur: kepala SELALU sama besar (gaya chibi), badan & kaki makin pendek untuk anak kecil.
// skala = tinggi papan di dunia 3D dibanding dewasa (1.85 m). Tebal garis tetap sama di canvas.
export const UMUR = {
  dewasa: { top: 560, bot: 905, hw: 155, skala: 1 },      // 20 th ke atas
  remaja: { top: 600, bot: 935, hw: 145, skala: 0.95 },   // 13-17 th
  anak:   { top: 690, bot: 990, hw: 138, skala: 0.84 },   // ±10 th
  balita: { top: 800, bot: 1055, hw: 128, skala: 0.72 },  // ±5 th
};
export const tinggiPapan = (K) => K.tinggi ?? 1.85 * UMUR[K.umur || 'dewasa'].skala;

// arsiran SANGAT halus searah cahaya: terang di kiri, gelap di kanan, sedikit gelap di bawah
function shade(g, path, box, strength = 1) {
  const [x0, y0, x1, y1] = box;
  g.save(); g.clip(path);
  let gr = g.createLinearGradient(x0, 0, x1, 0);
  gr.addColorStop(0, `rgba(255,238,205,${0.16 * strength})`);
  gr.addColorStop(0.4, 'rgba(255,238,205,0)');
  gr.addColorStop(0.65, 'rgba(70,35,55,0)');
  gr.addColorStop(1, `rgba(70,35,55,${0.24 * strength})`);
  g.fillStyle = gr; g.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0.65, 'rgba(60,30,40,0)'); gr.addColorStop(1, `rgba(60,30,40,${0.12 * strength})`);
  g.fillStyle = gr; g.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  g.restore();
}
function ink(g, path, w = LW) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(path); }
function part(g, path, fill, box, strength) { g.fillStyle = fill; g.fill(path); shade(g, path, box, strength); ink(g, path); }
const ellipse = (cx, cy, rx, ry) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); return p; };

function eggPath(cx, top, bot, hw) {
  const p = new Path2D(); const mid = top + (bot - top) * 0.55;
  p.moveTo(cx, top);
  p.bezierCurveTo(cx + hw * 0.75, top, cx + hw, mid - (mid - top) * 0.45, cx + hw, mid);
  p.bezierCurveTo(cx + hw, mid + (bot - mid) * 0.55, cx + hw * 0.45, bot, cx, bot);
  p.bezierCurveTo(cx - hw * 0.45, bot, cx - hw, mid + (bot - mid) * 0.55, cx - hw, mid);
  p.bezierCurveTo(cx - hw, mid - (mid - top) * 0.45, cx - hw * 0.75, top, cx, top);
  return p;
}

// ================= WAJAH =================
// Setiap ekspresi = kombinasi alis + mata + mulut + tanda. Bentuk wajah tidak berubah.
function face(g, fx, fy, expr, look, lookY = 0, skin = SKIN, mdy = 0, anim = {}) {
  const blink = !!anim.kedip;   // animasi: mata terpejam sesaat
  const lx = look * 26;
  g.lineCap = 'round'; g.lineJoin = 'round';
  const L = fx - 64 + lx, R = fx + 64 + lx, ey = fy - 6;
  const mx = fx + lx * 1.1, my = fy + 82 + mdy;
  const px = look * 9, py = lookY * 9;

  const stroke = (w) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
  const shut = (x, y) => { g.beginPath(); g.moveTo(x - 28, y + 4); g.quadraticCurveTo(x, y + 18, x + 28, y + 4); stroke(9); };
  const sclera = (x, y, rx = 30, ry = 35) => { if (blink) return shut(x, y); g.fillStyle = '#fffdf8'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); stroke(7); };
  const pupil = (x, y, r = 13, dx = px, dy = py) => {
    if (blink) return;
    g.fillStyle = INK; g.beginPath(); g.arc(x + dx, y + dy + 3, r, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx - r * 0.35, y + dy - r * 0.2, Math.max(2.5, r * 0.32), 0, 7); g.fill();
  };
  // kelopak: tutup dari atas; tilt > 0 = sudut dalam lebih turun (marah), < 0 = sudut luar turun (sedih)
  const lid = (x, y, rx, ry, cover, side, slope = 0) => {
    if (blink) return;
    const top = y - ry + ry * 2 * cover; const inner = slope * ry * 0.8 * (side < 0 ? 1 : -1);
    g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
    g.fillStyle = skin; g.beginPath(); g.moveTo(x - rx - 4, y - ry - 4); g.lineTo(x + rx + 4, y - ry - 4);
    g.lineTo(x + rx + 4, top - inner); g.lineTo(x - rx - 4, top + inner); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x - rx - 4, top + inner); g.lineTo(x + rx + 4, top - inner); stroke(7);
    g.restore(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); stroke(7);
  };
  const brow = (x1, y1, x2, y2, bend = 0, w = 13) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + bend, x2, y2); stroke(w); };
  const arcEye = (x, y, up = true) => { if (blink) return shut(x, y); g.beginPath(); up ? g.arc(x, y + 14, 26, Math.PI * 1.1, Math.PI * 1.9) : g.arc(x, y - 14, 26, Math.PI * 0.1, Math.PI * 0.9); stroke(9); };
  const mouthLine = (x0, y0, x1, y1, bend) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + bend, x1, y1); stroke(7); };
  const mouthOpen = (pts, fill = '#6b2a2a', tongue = true) => {
    g.beginPath(); pts(); g.closePath(); g.fillStyle = fill; g.fill();
    if (tongue) { g.save(); g.clip(); g.fillStyle = '#e07a6e'; g.beginPath(); g.ellipse(mx, my + 34, 30, 16, 0, 0, 7); g.fill(); g.restore(); }
    stroke(7);
  };
  const wavy = (x, y, w, amp, n = 6) => { g.beginPath(); g.moveTo(x - w / 2, y); for (let i = 1; i <= n; i++) g.lineTo(x - w / 2 + (w / n) * i, y + (i % 2 ? -amp : 0)); stroke(7); };
  const sweat = (x, y, s = 1) => {
    g.fillStyle = '#bfe6ff'; g.beginPath(); g.moveTo(x, y - 30 * s);
    g.quadraticCurveTo(x + 20 * s, y, x, y + 12 * s); g.quadraticCurveTo(x - 20 * s, y, x, y - 30 * s); g.fill(); stroke(6);
  };
  const tear = (x, y) => { g.fillStyle = '#9fd6ff'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y + 30, x, y + 40); g.quadraticCurveTo(x - 14, y + 30, x, y); g.fill(); stroke(5); };
  const blush = (a) => { g.fillStyle = `rgba(240,140,120,${a})`; for (const x of [fx - 108 + lx, fx + 108 + lx]) { g.beginPath(); g.ellipse(x, fy + 52, 28, 15, 0, 0, 7); g.fill(); } };
  const lines = (x, y) => { g.strokeStyle = 'rgba(70,70,130,0.55)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x + i * 22, y); g.lineTo(x + i * 22, y + 60); g.stroke(); } };

  switch (expr) {
    case 'senang':
      arcEye(L, ey); arcEye(R, ey);
      brow(L - 34, ey - 58, L + 30, ey - 64, -10); brow(R - 30, ey - 64, R + 34, ey - 58, -10);
      mouthOpen(() => { g.moveTo(mx - 46, my - 6); g.quadraticCurveTo(mx, my - 14, mx + 46, my - 6); g.quadraticCurveTo(mx + 30, my + 52, mx, my + 52); g.quadraticCurveTo(mx - 30, my + 52, mx - 46, my - 6); });
      blush(0.32); break;
    case 'sedih':
      sclera(L, ey); sclera(R, ey); pupil(L, ey, 13, px, 9); pupil(R, ey, 13, px, 9);
      lid(L, ey, 30, 35, 0.22, -1, -0.5); lid(R, ey, 30, 35, 0.22, 1, -0.5);
      brow(L - 34, ey - 46, L + 28, ey - 70, -2); brow(R - 28, ey - 70, R + 34, ey - 46, -2);
      mouthLine(mx - 28, my + 14, mx + 28, my + 14, -22); tear(L - 22, ey + 36); blush(0.12); break;
    case 'marah':
      sclera(L, ey, 31, 30); sclera(R, ey, 31, 30); pupil(L, ey + 4, 10); pupil(R, ey + 4, 10);
      lid(L, ey, 31, 30, 0.32, -1, 0.9); lid(R, ey, 31, 30, 0.32, 1, 0.9);
      brow(L - 40, ey - 58, L + 30, ey - 26, 4, 17); brow(R - 30, ey - 26, R + 40, ey - 58, 4, 17);
      mouthOpen(() => { g.moveTo(mx - 40, my + 4); g.lineTo(mx + 40, my + 4); g.quadraticCurveTo(mx + 40, my + 34, mx, my + 34); g.quadraticCurveTo(mx - 40, my + 34, mx - 40, my + 4); }, '#fffdf8', false);
      g.beginPath(); g.moveTo(mx - 38, my + 18); g.lineTo(mx + 38, my + 18); stroke(4);
      blush(0.25); break;
    case 'kesal':
      sclera(L, ey, 31, 29); sclera(R, ey, 31, 29); pupil(L, ey + 4, 11); pupil(R, ey + 4, 11);
      lid(L, ey, 31, 29, 0.45, -1); lid(R, ey, 31, 29, 0.45, 1);
      brow(L - 38, ey - 50, L + 30, ey - 30, 2, 15); brow(R - 30, ey - 30, R + 38, ey - 50, 2, 15);
      mouthLine(mx - 20, my + 18, mx + 20, my + 18, -8); break;
    case 'terkejut':
      sclera(L, ey, 33, 40); sclera(R, ey, 33, 40); pupil(L, ey, 8); pupil(R, ey, 8);
      brow(L - 32, ey - 74, L + 30, ey - 82, -14); brow(R - 30, ey - 82, R + 32, ey - 74, -14);
      mouthOpen(() => g.ellipse(mx, my + 14, 20, 28, 0, 0, 7), '#6b2a2a', false); break;
    case 'takut':
      sclera(L, ey, 32, 38); sclera(R, ey, 32, 38); pupil(L, ey + 4, 7, px * 1.5); pupil(R, ey + 4, 7, px * 1.5);
      brow(L - 34, ey - 50, L + 28, ey - 76, 0); brow(R - 28, ey - 76, R + 34, ey - 50, 0);
      mouthOpen(() => { g.moveTo(mx - 40, my + 10); for (let i = 1; i <= 8; i++) g.lineTo(mx - 40 + i * 10, my + 10 + (i % 2 ? -7 : 0)); g.lineTo(mx + 34, my + 34); g.lineTo(mx - 34, my + 34); }, '#5a2626', false);
      sweat(fx + 150, fy - 70); sweat(fx - 158, fy - 30, 0.7); lines(fx - 60 + lx, fy - 175); break;
    case 'bingung':
      sclera(L, ey); sclera(R, ey, 26, 30); pupil(L, ey, 12, px, -8); pupil(R, ey, 10, px, -8);
      brow(L - 34, ey - 72, L + 28, ey - 80, -12); brow(R - 30, ey - 46, R + 34, ey - 52, 4);
      wavy(mx + 6, my + 14, 46, 8, 5);
      break;
    case 'curiga':
      sclera(L, ey, 31, 29); sclera(R, ey, 31, 29); pupil(L, ey + 4, 11); pupil(R, ey + 4, 11);
      lid(L, ey, 31, 29, 0.55, -1); lid(R, ey, 31, 29, 0.25, 1);
      brow(L - 38, ey - 42, L + 30, ey - 30, 0, 15); brow(R - 30, ey - 70, R + 38, ey - 58, -10, 15);
      g.beginPath(); g.moveTo(mx - 22, my + 16); g.lineTo(mx + 18, my + 8); stroke(7); break;
    case 'tidak-percaya':
      sclera(L, ey, 30, 36); sclera(R, ey, 30, 36); pupil(L, ey, 9, 0, 0); pupil(R, ey, 9, 0, 0);
      lid(L, ey, 30, 36, 0.3, -1); lid(R, ey, 30, 36, 0.3, 1);
      brow(L - 34, ey - 76, L + 28, ey - 72, -6); brow(R - 28, ey - 82, R + 34, ey - 88, -6);
      mouthOpen(() => { g.moveTo(mx - 30, my + 6); g.lineTo(mx + 26, my + 2); g.lineTo(mx + 24, my + 26); g.lineTo(mx - 28, my + 30); }, '#6b2a2a', false);
      break;
    case 'menangis': {   // mata terpejam rapat, alis naik di tengah, mulut gemetar terbuka, aliran air mata di kedua pipi
      for (const [x, s] of [[L, -1], [R, 1]]) {
        g.fillStyle = 'rgba(140,200,255,0.75)'; g.beginPath();   // aliran air mata dari ujung luar mata ke bawah
        g.moveTo(x + s * 12, ey + 10); g.quadraticCurveTo(x + s * 30, ey + 70, x + s * 22, ey + 128);
        g.lineTo(x + s * 4, ey + 128); g.quadraticCurveTo(x + s * 14, ey + 70, x - s * 2, ey + 12); g.closePath(); g.fill();
        g.strokeStyle = 'rgba(70,140,210,0.8)'; g.lineWidth = 4; g.stroke();
        g.beginPath(); g.moveTo(x - 30, ey - 2); g.quadraticCurveTo(x, ey + 16, x + 30, ey - 2); stroke(9);   // kelopak terpejam
        g.beginPath(); g.moveTo(x + s * 30, ey - 2); g.lineTo(x + s * 40, ey - 10); stroke(6);            // kerut di ujung mata
      }
      brow(L - 34, ey - 44, L + 28, ey - 72, 4); brow(R - 28, ey - 72, R + 34, ey - 44, 4);
      mouthOpen(() => { g.moveTo(mx - 44, my + 34); for (let i = 1; i <= 8; i++) g.lineTo(mx - 44 + i * 11, my + 10 + (i % 2 ? -6 : 2)); g.lineTo(mx + 44, my + 34); g.quadraticCurveTo(mx, my + 62, mx - 44, my + 34); }, '#6b2a2a', true);
      tear(L - 40, ey + 60); tear(R + 40, ey + 46); blush(0.38); break;
    }
    case 'gugup': default:
      sclera(L, ey); sclera(R, ey); pupil(L, ey, 12); pupil(R, ey, 12);
      brow(L - 34, ey - 52, L + 26, ey - 72, -4); brow(R - 26, ey - 72, R + 34, ey - 52, -4);
      wavy(mx, my, 48, 7); sweat(fx + 150, fy - 70); blush(0.2); break;
  }
  if (!['senang', 'sedih', 'marah', 'gugup', 'menangis'].includes(expr)) blush(0.14);
  if (anim.mulut > 0) {   // animasi bicara: mulut terbuka (0 = mulut ekspresi biasa, 1 = setengah, 2 = lebar)
    const a = Math.min(anim.mulut, 2) / 2;
    g.fillStyle = skin; g.beginPath(); g.ellipse(mx, my + 18, 58, 42, 0, 0, 7); g.fill();
    const rx = 22 + 12 * a, ry = 9 + 19 * a, cy = my + 16;
    g.beginPath(); g.ellipse(mx, cy, rx, ry, 0, 0, 7); g.fillStyle = '#6b2a2a'; g.fill();
    g.save(); g.clip();
    if (['marah', 'kesal'].includes(expr)) { g.fillStyle = '#fffdf8'; g.fillRect(mx - rx, cy - ry, rx * 2, ry * 0.55); }
    g.fillStyle = '#e07a6e'; g.beginPath(); g.ellipse(mx, cy + ry * 0.75, rx * 0.7, ry * 0.5, 0, 0, 7); g.fill(); g.restore();
    g.beginPath(); g.ellipse(mx, cy, rx, ry, 0, 0, 7); stroke(7);
  }
}

// Tanda bergambar di luar kepala (kanan atas), digambar paling akhir supaya tidak tertutup topi/kerudung
function symbols(g, hx, hy, expr) {
  const x = hx + 215, y = hy - 175;
  g.lineCap = 'round';
  if (expr === 'marah') {
    g.strokeStyle = INK; g.lineWidth = 17;
    const vein = () => { for (const [a, b] of [[[-26, -9], [-9, -26]], [[9, -26], [26, -9]], [[-26, 9], [-9, 26]], [[9, 26], [26, 9]]]) { g.beginPath(); g.moveTo(x + a[0], y + a[1]); g.quadraticCurveTo(x + (a[0] + b[0]) * 0.2, y + (a[1] + b[1]) * 0.2, x + b[0], y + b[1]); g.stroke(); } };
    vein(); g.strokeStyle = '#e0413a'; g.lineWidth = 9; vein();
  } else if (expr === 'bingung' || expr === 'tidak-percaya') {
    const t = expr === 'bingung' ? '?' : '...';
    g.font = `900 ${expr === 'bingung' ? 120 : 90}px Inter, DejaVu Sans, sans-serif`; g.textAlign = 'center';
    g.lineWidth = 12; g.strokeStyle = INK; g.lineJoin = 'round'; g.fillStyle = expr === 'bingung' ? '#ffd34a' : '#ffffff';
    g.strokeText(t, x, y + 40); g.fillText(t, x, y + 40);
  } else if (expr === 'terkejut') {
    g.strokeStyle = INK; g.lineWidth = 9;
    for (const [x0, y0, x1, y1] of [[-34, 30, -54, -12], [0, 14, 0, -36], [34, 30, 56, -8]]) { g.beginPath(); g.moveTo(x + x0, y + y0); g.lineTo(x + x1, y + y1); g.stroke(); }   // garis kaget
  }
}

// ================= BADAN & POSE =================
// Motif baju dibuat sebagai pola kecil yang diulang
function pattern(g, kind, c1, c2) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const p = c.getContext('2d');
  p.fillStyle = c1; p.fillRect(0, 0, 64, 64); p.fillStyle = c2; p.strokeStyle = c2;
  if (kind === 'titik') for (const [x, y] of [[16, 16], [48, 48]]) { p.beginPath(); p.arc(x, y, 6.5, 0, 7); p.fill(); }
  if (kind === 'kotak') { p.globalAlpha = 0.55; p.fillRect(0, 0, 64, 20); p.fillRect(0, 0, 20, 64); p.globalAlpha = 1; p.lineWidth = 3; p.strokeRect(0, 0, 64, 64); }
  if (kind === 'zigzag') { p.lineWidth = 7; p.beginPath(); p.moveTo(0, 40); p.lineTo(16, 24); p.lineTo(32, 40); p.lineTo(48, 24); p.lineTo(64, 40); p.stroke(); }
  if (kind === 'bunga') for (const [x, y] of [[16, 16], [48, 48]]) { for (let k = 0; k < 5; k++) { const a = k * 1.256; p.beginPath(); p.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 4.5, 0, 7); p.fill(); } }
  return g.createPattern(c, 'repeat');
}
function legs(g, cx, bodyBot, color = '#2a2420', duduk = false) {
  if (duduk) {   // duduk menghadap kamera: paha mengarah ke penonton (lutut bulat), betis turun ke lantai, kaki agak terbuka
    for (const s of [-1, 1]) {
      const kx = cx + s * 58, ky = bodyBot + 4;
      const lp = new Path2D(); lp.roundRect(kx - 12, ky, 24, 150, 12); g.fillStyle = color; g.fill(lp); ink(g, lp, 6);   // betis pendek (sisanya tertutup bangku)
      const lutut = ellipse(kx, ky + 4, 36, 30); g.fillStyle = color; g.fill(lutut); ink(g, lutut, 7);
      const shoe = ellipse(kx + s * 6, ky + 150, 40, 20); g.fillStyle = '#2f2824'; g.fill(shoe); shade(g, shoe, [cx - 110, 1150, cx + 110, 1192]); ink(g, shoe, 8);
    }
    return;
  }
  for (const s of [-1, 1]) {
    const lp = new Path2D(); lp.roundRect(cx + s * 46 - 10, bodyBot - 20, 20, 1180 - bodyBot + 12, 10);
    g.fillStyle = color; g.fill(lp); ink(g, lp, 6);
    const shoe = ellipse(cx + s * 46 + s * 10, 1172, 38, 17);
    g.fillStyle = '#2f2824'; g.fill(shoe); shade(g, shoe, [cx - 100, 1150, cx + 100, 1190]); ink(g, shoe, 8);
  }
}
const TANGAN = [];   // posisi tangan terakhir yang digambar (untuk benda di tangan)
function limb(g, pts) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [w, c] of [[34, INK], [22, '#2f2824']]) {
    g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.stroke();
  }
  const [hx, hy] = pts[pts.length - 1]; TANGAN.push([hx, hy]);
  g.fillStyle = '#2f2824'; g.beginPath(); g.arc(hx, hy, 19, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
}
// pose tangan: d = arah hadap (+1 kanan layar, -1 kiri layar)
function arms(g, cx, sx, sy, pose, d, hip = sx - 6) {
  const cl = (x) => Math.max(40, Math.min(DESIGN.w - 40, x));   // tangan tidak boleh keluar bidang gambar
  const sh = (s) => [cx + s * sx, sy];
  const rest = (s) => limb(g, [sh(s), [cx + s * (sx + 34), sy + 60], [cx + s * (sx + 40), sy + 112]]);
  switch (pose) {
    case 'tunjuk': rest(-d); limb(g, [sh(d), [cl(cx + d * (sx + 60)), sy - 4], [cl(cx + d * (sx + 130)), sy - 44]]); break;
    case 'pinggang': for (const s of [-1, 1]) limb(g, [sh(s), [cl(cx + s * (Math.max(sx, hip) + 70)), sy + 64], [cx + s * hip, sy + 128]]); break;
    case 'angkat': for (const s of [-1, 1]) limb(g, [sh(s), [cx + s * (sx + 62), sy - 56], [cx + s * (sx + 74), sy - 168]]); break;
    case 'dada': rest(d); limb(g, [sh(-d), [cx - d * (sx + 18), sy + 92], [cx - d * 20, sy + 48]]); break;
    case 'garuk': rest(-1); limb(g, [sh(1), [cx + sx + 100, sy - 120], [cx + 186, sy - 300]]); break;
    case 'pegang': for (const s of [-1, 1]) limb(g, [sh(s), [cx + s * (sx + 22), sy + 70], [cx + s * 62, sy + 118]]); break;   // dua tangan memegang benda di depan perut
    case 'beri': rest(-d); limb(g, [sh(d), [cl(cx + d * (sx + 70)), sy + 46], [cl(cx + d * (sx + 140)), sy + 40]]); break;     // menyodorkan benda
    default: rest(-1); rest(1);
  }
}
function headShadowOnBody(g, bodyPath, cx, y) {
  g.save(); g.clip(bodyPath); g.fillStyle = 'rgba(55,25,35,0.22)';
  g.beginPath(); g.ellipse(cx + 26, y, 210, 70, 0, 0, 7); g.fill(); g.restore();
}
function withTilt(g, cx, pivotY, deg, fn) {
  g.save(); g.translate(cx, pivotY); g.rotate((Math.max(-8, Math.min(8, deg)) * Math.PI) / 180); g.translate(-cx, -pivotY); fn(); g.restore();
}
const darker = (hex, f = 0.7) => { const n = parseInt(hex.slice(1), 16); const r = (n >> 16) * f, gg = ((n >> 8) & 255) * f, b = (n & 255) * f; return `rgb(${r | 0},${gg | 0},${b | 0})`; };

// ---------- badan (telur) + motif + detail baju ----------
function drawBody(g, cx, B) {
  const { top, bot, hw } = B.shape;
  const body = eggPath(cx, top, bot, hw);
  const b = B.baju;
  g.fillStyle = b.motif && b.motif !== 'polos' && b.motif !== 'garis' ? pattern(g, b.motif, b.warna, b.warna2) : b.warna; g.fill(body);
  g.save(); g.clip(body);
  if (b.motif === 'garis') g.fillStyle = b.warna2, g.fillRect(cx - 200, b.garisY ?? top + 130, 400, b.garisH ?? 34);
  const line = (w = 6, c = darker(b.warna, 0.55)) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = 'round'; };
  switch (b.detail) {
    case 'koko':      // kerah tegak + kancing
      line(); g.beginPath(); g.moveTo(cx, top + 10); g.lineTo(cx, top + 150); g.stroke();
      g.fillStyle = darker(b.warna, 0.6); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx + 14, top + 40 + i * 32, 6, 0, 7); g.fill(); }
      g.fillStyle = b.aksen || b.warna; g.fillRect(cx - 60, top - 4, 120, 22); line(5); g.strokeRect(cx - 60, top - 4, 120, 22); break;
    case 'seragam':   // kerah lipat + saku + lencana
      g.fillStyle = b.aksen || '#fff'; g.beginPath(); g.moveTo(cx - 80, top + 6); g.lineTo(cx, top + 70); g.lineTo(cx + 80, top + 6); g.lineTo(cx + 40, top - 4); g.lineTo(cx, top + 30); g.lineTo(cx - 40, top - 4); g.closePath(); g.fill(); line(5); g.stroke();
      line(5); g.strokeRect(cx + 40, top + 100, 60, 50);
      if (b.lencana) { g.fillStyle = b.lencana; g.beginPath(); g.moveTo(cx - 75, top + 95); g.lineTo(cx - 45, top + 95); g.lineTo(cx - 45, top + 125); g.lineTo(cx - 60, top + 140); g.lineTo(cx - 75, top + 125); g.closePath(); g.fill(); line(4, INK); g.stroke(); }
      break;
    case 'hoodie':    // kantong depan + tali
      line(6); g.beginPath(); g.roundRect(cx - 90, top + 170, 180, 80, 20); g.stroke();
      g.strokeStyle = '#e9e4da'; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 26, top + 10); g.lineTo(cx + s * 30, top + 110); g.stroke(); }
      break;
    case 'jaket':     // ritsleting + kerah + garis reflektif
      line(6); g.beginPath(); g.moveTo(cx, top); g.lineTo(cx, bot); g.stroke();
      if (b.aksen) { g.fillStyle = b.aksen; g.fillRect(cx - 200, top + 150, 400, 18); }
      break;
    case 'blazer':    // kerah V + kancing
      g.fillStyle = b.aksen || '#fff'; g.beginPath(); g.moveTo(cx - 50, top); g.lineTo(cx, top + 120); g.lineTo(cx + 50, top); g.closePath(); g.fill();
      line(6); g.beginPath(); g.moveTo(cx - 70, top + 4); g.lineTo(cx, top + 140); g.lineTo(cx + 70, top + 4); g.stroke();
      g.fillStyle = darker(b.warna, 0.5); for (const y of [top + 170, top + 215]) { g.beginPath(); g.arc(cx, y, 7, 0, 7); g.fill(); }
      break;
    case 'kaos':      // leher bulat
      line(6); g.beginPath(); g.arc(cx, top - 6, 46, 0.2, Math.PI - 0.2); g.stroke(); break;
    case 'kemeja':    // kerah lancip + kancing (pakai dasi: baju.dasi)
      g.fillStyle = b.aksen || b.warna;
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, top + 26); g.lineTo(cx + s * 70, top - 2); g.lineTo(cx + s * 62, top + 52); g.closePath(); g.fill(); line(5); g.stroke(); }
      line(5); g.beginPath(); g.moveTo(cx, top + 30); g.lineTo(cx, bot); g.stroke();
      g.fillStyle = darker(b.warna, 0.6); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cx + 12, top + 80 + i * 50, 5, 0, 7); g.fill(); }
      break;
    case 'jas':       // jas putih terbuka (dokter): baju dalam = baju.dalam
      g.fillStyle = b.dalam || '#7fb3d9'; g.beginPath(); g.moveTo(cx - 62, top - 4); g.lineTo(cx, top + 150); g.lineTo(cx + 62, top - 4); g.closePath(); g.fill();
      line(6); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 76, top + 2); g.lineTo(cx + s * 4, top + 160); g.lineTo(cx + s * 4, bot); g.stroke(); }
      line(5); for (const s of [-1, 1]) g.strokeRect(cx + s * 90 - 32, top + 200, 64, 46);
      break;
  }
  if (b.dasi) {        // dasi
    const t = new Path2D(); t.moveTo(cx - 16, top + 22); t.lineTo(cx + 16, top + 22); t.lineTo(cx + 10, top + 46); t.lineTo(cx + 24, top + 190); t.lineTo(cx, top + 215); t.lineTo(cx - 24, top + 190); t.lineTo(cx - 10, top + 46); t.closePath();
    g.fillStyle = b.dasi; g.fill(t); ink(g, t, 5); g.beginPath(); g.moveTo(cx - 10, top + 46); g.lineTo(cx + 10, top + 46); g.lineWidth = 5; g.stroke();
  }
  if (b.celemek) {     // celemek (penjual, ibu memasak)
    const a = new Path2D(); a.moveTo(cx - 80, top + 70); a.lineTo(cx + 80, top + 70); a.lineTo(cx + 92, top + 150); a.lineTo(cx + 120, bot); a.lineTo(cx - 120, bot); a.lineTo(cx - 92, top + 150); a.closePath();
    g.fillStyle = b.celemek; g.fill(a); ink(g, a, 6);
    g.lineWidth = 6; g.strokeStyle = INK; g.beginPath(); g.moveTo(cx - 74, top + 72); g.lineTo(cx - 46, top - 2); g.moveTo(cx + 74, top + 72); g.lineTo(cx + 46, top - 2); g.stroke();
    g.strokeStyle = darker(b.celemek, 0.6); g.lineWidth = 5; g.strokeRect(cx - 50, top + 190, 100, 54);
  }
  if (b.stetoskop) {   // stetoskop menggantung di leher
    g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = 'round';
    const tube = () => { g.beginPath(); g.moveTo(cx - 64, top + 6); g.quadraticCurveTo(cx - 70, top + 150, cx - 28, top + 175); g.moveTo(cx + 64, top + 6); g.quadraticCurveTo(cx + 74, top + 120, cx + 40, top + 150); g.lineTo(cx + 40, top + 215); g.stroke(); };
    tube(); g.strokeStyle = b.stetoskop; g.lineWidth = 8; tube();
    g.fillStyle = '#c9ced6'; g.beginPath(); g.arc(cx + 40, top + 228, 20, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  }
  if (b.rompi) {       // rompi parkir/proyek: dua panel depan terbuka + dua garis reflektif
    for (const s of [-1, 1]) {
      const v = new Path2D(); v.moveTo(cx + s * 34, top - 4); v.lineTo(cx + s * 230, top - 4); v.lineTo(cx + s * 230, bot + 10); v.lineTo(cx + s * 40, bot + 10); v.lineTo(cx + s * 26, top + 120); v.closePath();
      g.fillStyle = b.rompi; g.fill(v); ink(g, v, 6);
      g.fillStyle = '#e9edf0'; for (const y of [top + 150, top + 225]) { g.fillRect(Math.min(cx + s * 34, cx + s * 230), y, 196, 20); }
      g.strokeStyle = 'rgba(30,20,10,0.35)'; g.lineWidth = 3; for (const y of [top + 150, top + 225]) g.strokeRect(Math.min(cx + s * 34, cx + s * 230), y, 196, 20);
    }
  }
  if (b.peluit) {      // peluit dengan tali di leher
    g.strokeStyle = b.peluit; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(cx - 54, top + 4); g.quadraticCurveTo(cx - 40, top + 110, cx - 6, top + 128); g.moveTo(cx + 54, top + 4); g.quadraticCurveTo(cx + 30, top + 100, cx - 6, top + 128); g.stroke();
    const w = new Path2D(); w.roundRect(cx - 34, top + 118, 52, 30, 12); g.fillStyle = '#c9ced6'; g.fill(w); ink(g, w, 5);
    g.fillStyle = INK; g.beginPath(); g.arc(cx - 16, top + 133, 6, 0, 7); g.fill();
  }
  g.restore();
  if (B.headShadow) headShadowOnBody(g, body, cx, top - 12);
  shade(g, body, [cx - hw, top, cx + hw, bot]); ink(g, body);
}

// ---------- bawahan: sarung / rok ----------
function drawBawah(g, cx, b, { bot, hw }) {
  if (!b) return;
  const y0 = bot - 85, L = 1180 - bot, w0 = hw - 15;    // ikut ukuran badan (umur)
  if (b.jenis === 'celana') {          // celana pendek: dua pipa di atas kaki
    const y1 = bot + L * 70 / 275;
    const p = new Path2D(); p.moveTo(cx - w0, y0); p.lineTo(cx + w0, y0); p.lineTo(cx + w0 - 8, y1); p.lineTo(cx + 12, y1); p.lineTo(cx, bot - 5); p.lineTo(cx - 12, y1); p.lineTo(cx - w0 + 8, y1); p.closePath();
    g.fillStyle = b.motif ? pattern(g, b.motif, b.warna, b.warna2) : b.warna; g.fill(p); shade(g, p, [cx - w0, y0, cx + w0, y1]); ink(g, p); return;
  }
  const p = new Path2D();
  const f = { sarung: 185, rok: 95, 'rok-panjang': 240 }[b.jenis] ?? 95;
  const y1 = bot + L * f / 275, w1 = w0 + ({ sarung: 10, rok: 35, 'rok-panjang': 28 }[b.jenis] ?? 35);
  p.moveTo(cx - w0, y0); p.lineTo(cx + w0, y0); p.lineTo(cx + w1, y1); p.quadraticCurveTo(cx, y1 + 14, cx - w1, y1); p.closePath();
  g.fillStyle = b.motif ? pattern(g, b.motif, b.warna, b.warna2) : b.warna; g.fill(p);
  shade(g, p, [cx - w1, y0, cx + w1, y1]); ink(g, p);
}

// ---------- jilbab (kerudung + jubah satu bentuk) ----------
// model: 'panjang' (sampai perut), 'pendek' (jilbab instan sebatas dada, ujung depan lancip), 'pashmina' (menjuntai miring)
function jilbabPath(cx, model = 'panjang') {
  const R = 228, hy = 330, a0 = Math.PI * 0.8, a1 = Math.PI * 0.2;
  const jil = new Path2D();
  jil.moveTo(cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  jil.ellipse(cx, hy, R, R * 1.04, 0, a1, a0, true);
  if (model === 'pendek') {
    jil.bezierCurveTo(cx - 214, 540, cx - 226, 600, cx - 214, 652);
    jil.quadraticCurveTo(cx - 90, 668, cx, 712); jil.quadraticCurveTo(cx + 90, 668, cx + 212, 650);
    jil.bezierCurveTo(cx + 226, 600, cx + 214, 540, cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  } else if (model === 'pashmina') {
    jil.bezierCurveTo(cx - 214, 560, cx - 232, 700, cx - 222, 812);
    jil.quadraticCurveTo(cx - 40, 790, cx + 218, 702);
    jil.bezierCurveTo(cx + 226, 640, cx + 214, 560, cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  } else {
    jil.bezierCurveTo(cx - 214, 560, cx - 228, 680, cx - 226, 762);
    jil.quadraticCurveTo(cx, 805, cx + 222, 760);
    jil.bezierCurveTo(cx + 228, 680, cx + 214, 560, cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  }
  jil.closePath(); return jil;
}

// ---------- rambut, penutup kepala, aksesori wajah ----------
function hairBack(g, cx, lx, K) {          // bagian rambut di BELAKANG kepala
  const c = K.rambut?.warna || '#4a3326';
  switch (K.rambut?.gaya) {
    case 'samping': part(g, ellipse(cx - lx * 0.3, 345, 200, 196), c, [cx - 200, 150, cx + 200, 540]); break;
    case 'kuncir':
      for (const s of [-1, 1]) { const t = ellipse(cx + s * 205, 380, 58, 74); part(g, t, c, [cx + s * 205 - 60, 300, cx + s * 205 + 60, 460]);
        g.fillStyle = K.rambut.ikat || '#e0413a'; g.beginPath(); g.arc(cx + s * 172, 350, 16, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
      part(g, ellipse(cx - lx * 0.3, 342, 196, 194), c, [cx - 196, 150, cx + 196, 536]); break;
    case 'keriting': {
      const p = new Path2D();
      for (let a = Math.PI * 0.95; a <= Math.PI * 2.05; a += Math.PI / 9) p.ellipse(cx - lx * 0.3 + Math.cos(a) * 178, 340 + Math.sin(a) * 178, 58, 58, 0, 0, 7);
      p.ellipse(cx - lx * 0.3, 340, 190, 190, 0, 0, 7);
      g.fillStyle = c; g.fill(p); shade(g, p, [cx - 240, 100, cx + 240, 540]); ink(g, p); break; }
    case 'uban': for (const s of [-1, 1]) part(g, ellipse(cx + s * 172 + lx, 400, 44, 60), c, [cx + s * 172 - 44, 340, cx + s * 172 + 44, 460]); break;
    case 'jabrik': {   // duri rambut menempel di kepala (digambar di belakang, pangkalnya tertutup rambut)
      const sp = new Path2D(); const x0 = cx - lx * 0.3;
      for (let i = 0; i < 5; i++) { const a = Math.PI * (1.15 + i * 0.175), bx = x0 + Math.cos(a) * 170, by = 345 + Math.sin(a) * 170;
        sp.moveTo(bx + Math.cos(a + 1.57) * 48, by + Math.sin(a + 1.57) * 48); sp.lineTo(x0 + Math.cos(a) * 262, 345 + Math.sin(a) * 262); sp.lineTo(bx - Math.cos(a + 1.57) * 48, by - Math.sin(a + 1.57) * 48); sp.closePath(); }
      part(g, sp, c, [cx - 260, 60, cx + 260, 300]);
      part(g, ellipse(x0, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]); break; }
    case 'pendek': case 'klimis': case 'belah': case 'panjang': case 'ikal': case 'gondrong':
      part(g, ellipse(cx - lx * 0.3, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]);
      if (['panjang', 'ikal', 'gondrong'].includes(K.rambut.gaya)) locks(g, cx - lx * 0.3, K.rambut.gaya, c);
      break;
    case 'jambul': {   // rambut pendek + jambul kecil di ubun-ubun (balita)
      const x0 = cx - lx * 0.3, t = new Path2D();
      t.moveTo(x0 - 40, 170); t.quadraticCurveTo(x0 - 30, 90, x0 + 30, 82); t.quadraticCurveTo(x0 + 10, 110, x0 + 24, 128); t.quadraticCurveTo(x0 + 50, 112, x0 + 70, 120); t.quadraticCurveTo(x0 + 50, 150, x0 + 50, 175); t.closePath();
      part(g, t, c, [x0 - 40, 80, x0 + 70, 175]);
      part(g, ellipse(x0, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]); break; }
    case 'bob': {      // bob sebatas dagu, bawahnya rata
      const x0 = cx - lx * 0.3, p = new Path2D();
      p.moveTo(x0 - 214, 520); p.lineTo(x0 - 206, 330); p.bezierCurveTo(x0 - 206, 118, x0 + 206, 118, x0 + 206, 330); p.lineTo(x0 + 214, 520);
      p.quadraticCurveTo(x0 + 190, 540, x0 + 150, 532); p.lineTo(x0 - 150, 532); p.quadraticCurveTo(x0 - 190, 540, x0 - 214, 520); p.closePath();
      part(g, p, c, [x0 - 214, 130, x0 + 214, 540]); break; }
    case 'kuda': {     // kuncir kuda: ekor rambut di sisi belakang (berlawanan arah lirik)
      const x0 = cx - lx * 0.3, s = lx >= 0 ? -1 : 1, p = new Path2D();
      p.moveTo(x0 + s * 120, 200); p.bezierCurveTo(x0 + s * 300, 170, x0 + s * 320, 420, x0 + s * 250, 580);
      p.quadraticCurveTo(x0 + s * 262, 440, x0 + s * 150, 330); p.closePath();
      part(g, p, c, [x0 - 320, 170, x0 + 320, 580]);
      part(g, ellipse(x0, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]);
      g.fillStyle = K.rambut.ikat || '#e0413a'; g.beginPath(); g.ellipse(x0 + s * 186, 238, 18, 26, s * 0.6, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); break; }
    case 'sanggul': {  // sanggul bulat di atas kepala
      const x0 = cx - lx * 0.3;
      part(g, ellipse(x0 + 10, 150, 86, 74), c, [x0 - 80, 76, x0 + 100, 224]);
      g.strokeStyle = darker(c, 0.55); g.lineWidth = 5; g.beginPath(); g.arc(x0 + 10, 150, 44, 3.6, 5.6); g.stroke();
      part(g, ellipse(x0, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]);
      if (K.rambut.ikat) { g.fillStyle = K.rambut.ikat; g.fillRect(x0 - 50, 196, 120, 18); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(x0 - 50, 196, 120, 18); }
      break; }
    case 'kepang': {   // kepang dua di depan bahu
      const x0 = cx - lx * 0.3;
      part(g, ellipse(x0, 345, 194, 192), c, [cx - 194, 150, cx + 194, 540]);
      for (const s of [-1, 1]) {
        for (let i = 0; i < 6; i++) { const y = 430 + i * 46, x = x0 + s * (176 + i * 3); part(g, ellipse(x, y, 34 - i * 1.5, 30), c, [x - 34, y - 30, x + 34, y + 30]); }
        const ty = 430 + 6 * 46 - 12, tx = x0 + s * 194;
        g.fillStyle = K.rambut.ikat || '#e0413a'; g.beginPath(); g.ellipse(tx, ty, 22, 13, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
        const tf = new Path2D(); tf.moveTo(tx - 20, ty + 10); tf.lineTo(tx + 20, ty + 10); tf.lineTo(tx + 26, ty + 52); tf.quadraticCurveTo(tx, ty + 40, tx - 26, ty + 52); tf.closePath(); part(g, tf, c, [tx - 26, ty, tx + 26, ty + 52]);
      }
      break; }
  }
}
// helai rambut panjang yang jatuh DI DEPAN bahu (membingkai wajah)
function locks(g, x0, gaya, c) {
  const yb = gaya === 'gondrong' ? 560 : gaya === 'ikal' ? 640 : 680;
  for (const s of [-1, 1]) {
    const p = new Path2D(); p.moveTo(x0 + s * 150, 290);
    p.quadraticCurveTo(x0 + s * 222, 330, x0 + s * 218, 450);
    if (gaya === 'ikal') wave(p, x0 + s * 218, 450, x0 + s * 214, yb, 3, 16 * s);
    else p.lineTo(x0 + s * 214, yb);
    p.quadraticCurveTo(x0 + s * 190, yb + 26, x0 + s * 168, yb - 6);
    p.quadraticCurveTo(x0 + s * 172, 420, x0 + s * 150, 290); p.closePath();
    part(g, p, c, [x0 + Math.min(s * 150, s * 222), 290, x0 + Math.max(s * 150, s * 222), yb + 26]);
  }
}
// garis bergelombang dari titik sekarang (x1,y1) ke (x2,y2): n gelombang, amp + = ke kanan arah jalan
function wave(p, x1, y1, x2, y2, n, amp) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = dy / L, ny = -dx / L;
  for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, tm = (t0 + t1) / 2;
    p.quadraticCurveTo(x1 + dx * tm + nx * amp * 2, y1 + dy * tm + ny * amp * 2, x1 + dx * t1, y1 + dy * t1); }
}
// rambut panjang di BELAKANG badan (digambar sebelum badan; dari belakang digambar sesudah badan)
function hairFar(g, cx, lx, K) {
  const st = K.rambut?.gaya, c = K.rambut?.warna || '#2b2018';
  if (!['panjang', 'ikal', 'gondrong'].includes(st)) return;
  const x0 = cx - lx * 0.3, yb = st === 'gondrong' ? 600 : st === 'ikal' ? 720 : 770, w = st === 'ikal' ? 236 : 214;
  const p = new Path2D();
  p.moveTo(x0 - 196, 340); p.bezierCurveTo(x0 - 196, 120, x0 + 196, 120, x0 + 196, 340);
  if (st === 'ikal') { wave(p, x0 + 196, 340, x0 + w, yb, 4, 14); wave(p, x0 + w, yb, x0 - w, yb, 6, 12); wave(p, x0 - w, yb, x0 - 196, 340, 4, 14); }
  else { p.bezierCurveTo(x0 + w, 450, x0 + w, 600, x0 + w - 8, yb); p.quadraticCurveTo(x0, yb + 34, x0 - w + 8, yb); p.bezierCurveTo(x0 - w, 600, x0 - w, 450, x0 - 196, 340); }
  p.closePath();
  part(g, p, c, [x0 - w, 120, x0 + w, yb + 30]);
}
function hairFront(g, cx, lx, K) {         // poni / bagian rambut di DEPAN kepala
  const c = K.rambut?.warna || '#4a3326';
  const g0 = K.rambut?.gaya;
  const PONI = { pendek: 'pendek', kuncir: 'pendek', jabrik: 'jabrik', keriting: 'keriting', jambul: 'pendek',
    panjang: 'tengah', ikal: 'tengah', gondrong: 'tengah', belah: 'tengah', sanggul: 'tengah',
    bob: 'rata', kepang: 'rata', kuda: 'samping', klimis: 'klimis' };
  const poni = K.rambut?.poni || PONI[g0];
  if (!poni) return;
  const hx = cx + lx;
  const p = new Path2D();
  p.moveTo(hx - 184, 300);
  p.bezierCurveTo(hx - 200, 150, hx + 200, 150, hx + 184, 300);
  if (poni === 'jabrik') { for (let i = 0; i <= 6; i++) { const x = hx + 186 - i * 62; p.lineTo(x - 31, i % 2 ? 236 : 205); } p.lineTo(hx - 184, 300); }
  else if (poni === 'keriting') { for (let i = 0; i < 6; i++) { const x0 = hx + 186 - i * 62; p.quadraticCurveTo(x0 - 31, 262, x0 - 62, 220); } }
  else if (poni === 'rata') { p.quadraticCurveTo(hx + 176, 250, hx + 140, 244); p.quadraticCurveTo(hx, 254, hx - 140, 244); p.quadraticCurveTo(hx - 176, 250, hx - 184, 300); }
  else if (poni === 'samping') { p.quadraticCurveTo(hx + 150, 205, hx + 60, 198); p.quadraticCurveTo(hx - 70, 205, hx - 140, 250); p.quadraticCurveTo(hx - 172, 272, hx - 184, 300); }
  else if (poni === 'sapu') { p.quadraticCurveTo(hx + 176, 236, hx + 112, 214); p.quadraticCurveTo(hx - 6, 232, hx - 118, 290); p.quadraticCurveTo(hx - 160, 304, hx - 184, 300); }   // poni menyapu ke samping (manis)
  else if (poni === 'tengah') { p.quadraticCurveTo(hx + 150, 212, hx + 8, 190); p.lineTo(hx - 8, 190); p.quadraticCurveTo(hx - 150, 212, hx - 184, 300); }
  else if (poni === 'klimis') { p.quadraticCurveTo(hx + 120, 196, hx - 58, 190); p.quadraticCurveTo(hx - 150, 214, hx - 184, 300); }
  else { p.quadraticCurveTo(hx + 120, 228, hx + 40, 218); p.quadraticCurveTo(hx - 40, 250, hx - 120, 214); p.quadraticCurveTo(hx - 170, 230, hx - 184, 300); }
  p.closePath();
  part(g, p, c, [hx - 200, 140, hx + 200, 330]);
  g.strokeStyle = darker(c, 0.5); g.lineWidth = 5; g.lineCap = 'round';
  if (poni === 'tengah') { g.beginPath(); g.moveTo(hx, 192); g.lineTo(hx - 4, 160); g.stroke(); }
  if (poni === 'klimis') { g.beginPath(); g.moveTo(hx - 58, 192); g.lineTo(hx - 72, 160); g.stroke(); }
  if (poni === 'sapu') for (const [x0, y0, x1, y1] of [[110, 222, -40, 262], [60, 214, -90, 274], [150, 240, 40, 236]]) { g.beginPath(); g.moveTo(hx + x0, y0); g.quadraticCurveTo(hx + (x0 + x1) / 2, (y0 + y1) / 2 - 10, hx + x1, y1); g.stroke(); }
  if (poni === 'rata') for (const x of [-90, -30, 40, 100]) { g.beginPath(); g.moveTo(hx + x, 246); g.lineTo(hx + x + 4, 222); g.stroke(); }
  // aksesori rambut
  const A = K.rambut || {};
  if (A.bando) { g.lineCap = 'butt';
    for (const [w, col] of [[30, INK], [18, A.bando]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(hx, 330, 186, 168, 0, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); } }
  if (A.jepit) { const j = new Path2D(); j.roundRect(hx + 96, 220, 58, 20, 8); g.fillStyle = A.jepit; g.fill(j); ink(g, j, 5); }
  if (A.pita) {        // pita di atas kepala
    const bx = hx - 118, by = 178;   // sisi kiri: kanan atas dipakai tanda ekspresi
    for (const s of [-1, 1]) { const w = new Path2D(); w.moveTo(bx, by); w.quadraticCurveTo(bx + s * 40, by - 52, bx + s * 70, by - 26); w.quadraticCurveTo(bx + s * 74, by + 22, bx + s * 64, by + 34); w.quadraticCurveTo(bx + s * 36, by + 30, bx, by); w.closePath(); g.fillStyle = A.pita; g.fill(w); ink(g, w, 7); }
    const k = ellipse(bx, by, 18, 18); g.fillStyle = darker(A.pita, 0.8); g.fill(k); ink(g, k, 7);
  }
}
function headwear(g, cx, lx, d, K, back) {
  const t = K.penutup?.jenis, col = K.penutup?.warna;
  if (t === 'topi') {
    const dome = new Path2D();
    dome.moveTo(cx - 205 + lx, 300); dome.bezierCurveTo(cx - 205 + lx, 120, cx + 205 + lx, 120, cx + 205 + lx, 300);
    dome.quadraticCurveTo(cx + lx, 270, cx - 205 + lx, 300); dome.closePath();
    part(g, dome, col, [cx - 205, 140, cx + 205, 300]);
    g.strokeStyle = 'rgba(15,30,80,0.6)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(cx + lx, 160); g.quadraticCurveTo(cx + lx - 6, 230, cx + lx, 285); g.stroke();
    g.fillStyle = darker(col, 0.7); g.beginPath(); g.arc(cx + lx, 158, 13, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    if (K.penutup.logo) { g.fillStyle = K.penutup.logo; g.beginPath(); g.moveTo(cx + lx - 22, 210); g.lineTo(cx + lx + 22, 210); g.lineTo(cx + lx + 22, 240); g.lineTo(cx + lx, 256); g.lineTo(cx + lx - 22, 240); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    if (!back) {
      const brim = new Path2D();
      brim.moveTo(cx - 150 + lx, 292); brim.quadraticCurveTo(cx + d * 120 + lx, 262, cx + d * 270 + lx, 296);
      brim.quadraticCurveTo(cx + d * 150 + lx, 332, cx - 150 + lx, 300); brim.closePath();
      part(g, brim, K.penutup.lidah || darker(col, 0.9), [cx - 300, 260, cx + 300, 335]);
    }
  } else if (t === 'peci') {
    const p = new Path2D(); const x = cx + lx;
    p.moveTo(x - 160, 262); p.lineTo(x - 146, 150); p.quadraticCurveTo(x, 128, x + 146, 150); p.lineTo(x + 160, 262); p.quadraticCurveTo(x, 240, x - 160, 262); p.closePath();
    part(g, p, col, [x - 160, 130, x + 160, 262], col === '#ffffff' || col === '#f4f1ea' ? 0.8 : 1.2);
    if (K.penutup.motif) { g.save(); g.clip(p); g.strokeStyle = darker(col, 0.8); g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(x - 160, 205 + k * 18); g.quadraticCurveTo(x, 185 + k * 18, x + 160, 205 + k * 18); g.stroke(); } g.restore(); }
  } else if (t === 'helm') {
    const p = new Path2D(); const x = cx + lx * 0.6;
    p.moveTo(x - 222, 360); p.bezierCurveTo(x - 232, 70, x + 232, 70, x + 222, 360); p.quadraticCurveTo(x + 150, 300, x + 120, 250); p.lineTo(x - 120, 250); p.quadraticCurveTo(x - 150, 300, x - 222, 360); p.closePath();
    part(g, p, col, [x - 230, 90, x + 230, 360]);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.ellipse(x - 90, 160, 50, 22, -0.4, 0, 7); g.fill();
    if (K.penutup.garis) { g.save(); g.clip(p); g.fillStyle = K.penutup.garis; g.fillRect(x - 20, 80, 40, 200); g.restore(); ink(g, p); }
    if (!back) { g.strokeStyle = INK; g.lineWidth = 6; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * 205, 360); g.quadraticCurveTo(x + s * 150, 520, x, 548); g.stroke(); } }
  }
}
function faceExtras(g, fx, fy, look, K, mdy) {
  const lx = look * 26, L = fx - 64 + lx, R = fx + 64 + lx, ey = fy - 6;
  const mx = fx + lx * 1.1, my = fy + 82;
  const A = K.wajah || {};
  if (A.pipi) { g.fillStyle = A.pipi; g.globalAlpha = 0.35; for (const x of [L - 16, R + 16]) { g.beginPath(); g.ellipse(x, ey + 66, 30, 17, 0, 0, 7); g.fill(); } g.globalAlpha = 1; }
  if (A.bulumata) {    // bulu mata lentik di sudut luar atas kedua mata
    g.strokeStyle = INK; g.lineWidth = 6; g.lineCap = 'round';
    for (const [x, s] of [[L, -1], [R, 1]]) for (const a of [0.55, 0.85, 1.15]) {
      const ang = -Math.PI / 2 + s * a, x0 = x + Math.cos(ang) * 31, y0 = ey + Math.sin(ang) * 36;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + Math.cos(ang) * 10, y0 + Math.sin(ang) * 14 - 4, x0 + Math.cos(ang) * 18 + s * 4, y0 + Math.sin(ang) * 18 - 8); g.stroke();
    }
  }
  if (A.brewok) {      // bakal janggut tipis (rahang)
    const p = new Path2D(); const x = fx + lx * 0.5;
    p.moveTo(x - 160, fy + 30); p.quadraticCurveTo(x - 130, fy + 205, x, fy + 212); p.quadraticCurveTo(x + 130, fy + 205, x + 160, fy + 30);
    p.quadraticCurveTo(x + 120, fy + 150, x, fy + 158); p.quadraticCurveTo(x - 120, fy + 150, x - 160, fy + 30); p.closePath();
    g.fillStyle = A.brewok; g.globalAlpha = 0.42; g.fill(p); g.globalAlpha = 1;
  }
  if (A.kerutan) { g.strokeStyle = 'rgba(80,50,40,0.55)'; g.lineWidth = 5; g.lineCap = 'round';
    for (const [x, s] of [[L - 44, -1], [R + 44, 1]]) for (const dy of [-10, 6]) { g.beginPath(); g.moveTo(x, ey + dy); g.lineTo(x + s * 18, ey + dy + 6); g.stroke(); }
    for (const dy of [0, 16]) { g.beginPath(); g.moveTo(fx - 50 + lx, fy - 112 + dy); g.quadraticCurveTo(fx + lx, fy - 120 + dy, fx + 50 + lx, fy - 112 + dy); g.stroke(); } }
  if (A.jenggot) {
    const p = new Path2D(); const x = fx + lx * 0.5;
    p.moveTo(x - 150, fy + 40); p.quadraticCurveTo(x - 120, fy + 190, x, fy + 210); p.quadraticCurveTo(x + 120, fy + 190, x + 150, fy + 40);
    p.quadraticCurveTo(x + 110, fy + 130, x + 40, fy + 140 + mdy); p.quadraticCurveTo(x, fy + 120 + mdy, x - 40, fy + 140 + mdy); p.quadraticCurveTo(x - 110, fy + 130, x - 150, fy + 40); p.closePath();
    g.fillStyle = A.jenggot; g.fill(p); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(p);
  }
  if (A.kumis) {
    const m = my;
    g.fillStyle = A.kumis; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
    g.moveTo(mx, m - 22); g.bezierCurveTo(mx - 30, m - 40, mx - 62, m - 24, mx - 66, m - 4);
    g.bezierCurveTo(mx - 40, m - 14, mx - 18, m - 8, mx, m - 12);
    g.bezierCurveTo(mx + 18, m - 8, mx + 40, m - 14, mx + 66, m - 4);
    g.bezierCurveTo(mx + 62, m - 24, mx + 30, m - 40, mx, m - 22); g.fill(); g.stroke();
  }
  if (A.kacamata) {
    g.strokeStyle = A.kacamata; g.lineWidth = 9;
    for (const x of [L, R]) { g.beginPath(); g.arc(x, ey, 48, 0, 7); g.stroke(); }
    g.beginPath(); g.moveTo(L + 48, ey - 4); g.quadraticCurveTo(fx + lx, ey - 18, R - 48, ey - 4); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.25)'; for (const x of [L, R]) { g.beginPath(); g.ellipse(x - 18, ey - 18, 12, 6, -0.6, 0, 7); g.fill(); }
  }
  if (A.tahiLalat) { g.fillStyle = INK; g.beginPath(); g.arc(mx + 52, my + 20, 5, 0, 7); g.fill(); }
}

// ================= MENGGAMBAR SATU TOKOH DARI RESEPNYA =================
function withBenda(g, K, o) {
  TANGAN.length = 0; drawPerson(g, K, { ...o, pegang: null });
  const hs = TANGAN.slice(-2); if (!hs.length) return;
  if (o.pose === 'pegang' && hs.length === 2) benda(g, o.pegang, (hs[0][0] + hs[1][0]) / 2, (hs[0][1] + hs[1][1]) / 2 + 10);
  else { const h = o.pose === 'beri' ? hs[hs.length - 1] : hs.reduce((a, b) => (b[1] < a[1] ? b : a)); benda(g, o.pegang, h[0], h[1] + 18); }
}
// benda kecil di tangan, digambar bergaris tebal seperti tokoh
function benda(g, jenis, x, y) {
  const BESAR = { kaset: 1.5, foto: 1.5, kuda: 1.5, hp: 1.3, tas: 1.3, powerbank: 1.4, kandang: 1.25, kontrak: 1.5, kunci: 1.6, bungkus: 1.5, bungkus2: 1.45, koran: 1.7, segitiga: 1.6, toples: 1.5, anakkucing: 1.5 }[jenis];   // benda kecil digambar lebih besar supaya terbaca
  if (BESAR) { g.save(); g.translate(x, y); g.scale(BESAR, BESAR); g.translate(-x, -y); bendaAsli(g, jenis, x, y); g.restore(); return; }
  bendaAsli(g, jenis, x, y);
}
function bendaAsli(g, jenis, x, y) {
  const garis = (p, w = 7) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(p); };
  if (jenis === 'hp') {   // ponsel
    const b = new Path2D(); b.roundRect(x - 26, y - 50, 52, 96, 10); g.fillStyle = '#23252b'; g.fill(b); garis(b, 6);
    g.fillStyle = '#7fc4e8'; g.fillRect(x - 18, y - 40, 36, 70); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(x - 14, y - 34, 8, 30); return;
  }
  if (jenis === 'foto') {   // foto lama sepia bergaris tepi putih (ep05)
    g.save(); g.translate(x, y - 20); g.rotate(-0.08); const b = new Path2D(); b.rect(-46, -36, 92, 72); g.fillStyle = '#f2ead6'; g.fill(b); garis(b, 6);
    g.fillStyle = '#a98a5e'; g.fillRect(-38, -28, 76, 50); g.fillStyle = '#5a4026'; for (const dx of [-24, -6, 12, 28]) { g.beginPath(); g.arc(dx, -10, 6, 0, 7); g.fill(); g.fillRect(dx - 6, -4, 12, 18); } g.restore(); return;
  }
  if (jenis === 'kaset') {   // kaset video lama berlabel
    const b = new Path2D(); b.roundRect(x - 40, y - 46, 80, 50, 6); g.fillStyle = '#2a2a2e'; g.fill(b); garis(b, 5); g.fillStyle = '#f2ead6'; g.fillRect(x - 30, y - 38, 60, 18); return;
  }
  if (jenis === 'kuda') {   // kuda-kudaan kayu lapuk (ep05)
    g.save(); g.translate(x, y - 10); const b = new Path2D(); b.moveTo(-40, 10); b.lineTo(-36, -18); b.lineTo(20, -18); b.lineTo(30, -44); b.lineTo(48, -40); b.lineTo(40, -14); b.lineTo(34, 10); b.lineTo(24, 10); b.lineTo(22, -4); b.lineTo(-26, -4); b.lineTo(-28, 10); b.closePath();
    g.fillStyle = '#9a6a3a'; g.fill(b); garis(b, 6); g.fillStyle = '#2a1d1a'; g.beginPath(); g.arc(38, -34, 3.5, 0, 7); g.fill(); g.strokeStyle = '#5a3a22'; g.lineWidth = 3; g.beginPath(); g.moveTo(-36, -16); g.lineTo(-52, 2); g.stroke(); g.restore(); return;
  }
  if (jenis === 'kunci') {   // kunci tua berkarat dengan tali merah
    g.lineWidth = 6; g.strokeStyle = INK; g.fillStyle = '#c9a64a'; g.beginPath(); g.arc(x, y - 50, 18, 0, 7); g.fill(); g.stroke();
    const b = new Path2D(); b.rect(x - 5, y - 34, 10, 46); g.fill(b); garis(b, 5); const t = new Path2D(); t.rect(x + 5, y, 14, 7); t.rect(x + 5, y - 12, 10, 6); g.fill(t); garis(t, 4);
    g.strokeStyle = '#d9483b'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y - 68); g.quadraticCurveTo(x - 20, y - 90, x - 8, y - 104); g.stroke(); return;
  }
  if (jenis === 'kontrak') {   // map kontrak putih + pena
    const b = new Path2D(); b.rect(x - 56, y - 92, 112, 84); g.fillStyle = '#fbf7ec'; g.fill(b); garis(b, 6);
    g.fillStyle = '#9a9488'; for (let i = 0; i < 4; i++) g.fillRect(x - 44, y - 80 + i * 14, 88 - (i % 2) * 24, 5);
    g.fillStyle = '#b3121f'; g.fillRect(x - 44, y - 24, 60, 7); g.fillStyle = '#1d2a4a'; g.save(); g.translate(x + 40, y - 30); g.rotate(-0.6); g.fillRect(-5, -40, 10, 56); g.restore(); return;
  }
  if (jenis === 'kandang') {   // kandang besi berisi Oyen
    const b = new Path2D(); b.roundRect(x - 95, y - 150, 190, 150, 12); g.fillStyle = '#3a3330'; g.fill(b);
    g.fillStyle = '#f0a040'; g.beginPath(); g.ellipse(x, y - 50, 62, 46, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x - 22, y - 92, 40, 34, 0, 0, 7); g.fill();
    g.fillStyle = INK; for (const k of [-1, 1]) { g.beginPath(); g.arc(x - 22 + k * 14, y - 96, 5, 0, 7); g.fill(); }
    g.strokeStyle = '#9aa0aa'; g.lineWidth = 7; for (let k = -75; k <= 75; k += 25) { g.beginPath(); g.moveTo(x + k, y - 148); g.lineTo(x + k, y - 2); g.stroke(); }
    garis(b, 7); const h = new Path2D(); h.moveTo(x - 30, y - 150); h.quadraticCurveTo(x, y - 200, x + 30, y - 150); garis(h, 8); return;
  }
  if (jenis === 'powerbank') {
    const b = new Path2D(); b.roundRect(x - 22, y - 60, 44, 80, 8); g.fillStyle = '#e8e8ea'; g.fill(b); garis(b, 6);
    g.fillStyle = '#34c759'; for (let i = 0; i < 4; i++) g.fillRect(x - 12 + i * 7, y - 46, 4, 6);
    g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y + 20); g.quadraticCurveTo(x + 30, y + 60, x + 10, y + 90); g.stroke(); return;
  }
  if (jenis === 'tas') {   // tas kerja jinjing (pulang kerja)
    const t = new Path2D(); t.moveTo(x - 30, y - 50); t.quadraticCurveTo(x, y - 96, x + 30, y - 50); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(t); g.lineWidth = 5; g.strokeStyle = '#6b3f26'; g.stroke(t);
    const b = new Path2D(); b.roundRect(x - 66, y - 54, 132, 92, 14); g.fillStyle = '#8a5434'; g.fill(b); garis(b, 6);
    g.fillStyle = '#6b3f26'; g.fillRect(x - 62, y - 30, 124, 8); g.fillStyle = '#e8c45a'; g.fillRect(x - 8, y - 36, 16, 18); return;
  }
  if (jenis === 'nampan') {
    const p = new Path2D(); p.ellipse(x, y - 8, 150, 34, 0, 0, 7); g.fillStyle = '#c9cdd2'; g.fill(p); garis(p);
    const cols = ['#e8792f', '#5fb37a', '#f0c24b', '#d9483b', '#b07cc6', '#f6d1dc'];
    for (let i = 0; i < 6; i++) { const k = new Path2D(); k.roundRect(x - 112 + i * 38, y - 40 - (i % 2) * 8, 34, 26, 7); g.fillStyle = cols[i]; g.fill(k); garis(k, 5); }
  } else if (jenis === 'uang' || jenis === 'uang2') {
    for (let i = 0; i < (jenis === 'uang2' ? 2 : 1); i++) {
      g.save(); g.translate(x + i * 10, y - 30 - i * 8); g.rotate(-0.25 + i * 0.15);
      const p = new Path2D(); p.rect(-52, -26, 104, 52); g.fillStyle = '#c9a274'; g.fill(p); garis(p, 6);
      g.fillStyle = '#7a5a3a'; g.font = '900 24px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('5000', 0, 2); g.restore();
    }
  } else if (jenis === 'botol') {
    const p = new Path2D(); p.roundRect(x - 28, y - 104, 56, 92, 10); g.fillStyle = '#7a3f2a'; g.fill(p); garis(p);
    const l = new Path2D(); l.rect(x - 22, y - 80, 44, 40); g.fillStyle = '#fffaf0'; g.fill(l); garis(l, 4);
    g.fillStyle = '#d9483b'; g.fillRect(x - 6, y - 72, 12, 24); g.fillRect(x - 12, y - 66, 24, 12);
    const c = new Path2D(); c.roundRect(x - 18, y - 124, 36, 24, 6); g.fillStyle = '#d9483b'; g.fill(c); garis(c, 6);
  } else if (jenis === 'kaleng') {
    const p = new Path2D(); p.roundRect(x - 84, y - 96, 168, 92, 14); g.fillStyle = '#2a5fae'; g.fill(p); garis(p);
    g.fillStyle = '#f0c24b'; g.fillRect(x - 80, y - 84, 160, 8); g.fillRect(x - 80, y - 22, 160, 8);
    g.fillStyle = '#ffffff'; g.font = '900 26px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BISKUIT', x, y - 50);
  } else if (jenis === 'bungkus' || jenis === 'bungkus2') {   // nasi bungkus kertas cokelat + karet merah
    for (let i = (jenis === 'bungkus2' ? 1 : 0); i >= 0; i--) {
      const bx = x + i * 16, by = y - i * 34;
      const p = new Path2D(); p.moveTo(bx - 70, by - 10); p.quadraticCurveTo(bx - 74, by - 64, bx - 30, by - 76); p.lineTo(bx + 30, by - 76); p.quadraticCurveTo(bx + 74, by - 64, bx + 70, by - 10); p.closePath();
      g.fillStyle = i ? '#b98a5a' : '#c99a66'; g.fill(p); garis(p, 6);
      g.strokeStyle = 'rgba(80,50,30,0.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(bx - 30, by - 76); g.lineTo(bx - 8, by - 40); g.lineTo(bx + 30, by - 76); g.stroke();
      g.strokeStyle = '#d9483b'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - 66, by - 40); g.quadraticCurveTo(bx, by - 30, bx + 66, by - 40); g.stroke();
    }
  } else if (jenis === 'koran') {   // tumpukan koran terlipat
    for (let i = 0; i < 3; i++) { const p = new Path2D(); p.rect(x - 70 + i * 4, y - 40 - i * 12, 140, 34); g.fillStyle = '#efece4'; g.fill(p); garis(p, 5);
      g.fillStyle = '#6b6b6b'; for (let k = 0; k < 4; k++) g.fillRect(x - 58 + i * 4 + k * 30, y - 32 - i * 12, 22, 4); }
    g.fillStyle = '#22201e'; g.font = '900 20px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KORAN', x + 8, y - 54);
  } else if (jenis === 'segitiga') {   // uang 5.000 dilipat segitiga kecil (ciri khas episode 04)
    segitiga(g, x, y - 34, 1);
  } else if (jenis === 'toples') {     // toples kaca berisi lipatan uang
    const p = new Path2D(); p.roundRect(x - 58, y - 120, 116, 118, 22); g.fillStyle = 'rgba(214,236,240,0.9)'; g.fill(p);
    for (let i = 0; i < 9; i++) segitiga(g, x - 34 + (i % 3) * 34, y - 30 - Math.floor(i / 3) * 26, 0.55, i);
    g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(x - 44, y - 108, 10, 90); garis(p, 7);
    const t = new Path2D(); t.roundRect(x - 62, y - 140, 124, 26, 8); g.fillStyle = '#d9483b'; g.fill(t); garis(t, 6);
  } else if (jenis === 'anakkucing') {  // anak kucing oren (kilas balik)
    const b = new Path2D(); b.ellipse(x, y - 30, 66, 44, 0, 0, 7); g.fillStyle = '#f0a040'; g.fill(b); garis(b, 6);
    const h = new Path2D(); h.moveTo(x - 46, y - 96); h.lineTo(x - 40, y - 140); h.lineTo(x - 14, y - 112); h.lineTo(x + 14, y - 112); h.lineTo(x + 40, y - 140); h.lineTo(x + 46, y - 96); h.quadraticCurveTo(x + 50, y - 52, x, y - 50); h.quadraticCurveTo(x - 50, y - 52, x - 46, y - 96); h.closePath();
    g.fillStyle = '#f0a040'; g.fill(h); garis(h, 6);
    g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(x + s * 18, y - 90, 6, 0, 7); g.fill(); }
    g.fillStyle = '#f28b9a'; g.beginPath(); g.moveTo(x - 6, y - 78); g.lineTo(x + 6, y - 78); g.lineTo(x, y - 71); g.closePath(); g.fill();
    g.strokeStyle = '#d27a24'; g.lineWidth = 5; for (const dx of [-12, 0, 12]) { g.beginPath(); g.moveTo(x + dx, y - 118); g.lineTo(x + dx, y - 104); g.stroke(); }
  } else if (jenis === 'receh') {
    for (let i = 0; i < 7; i++) { const c = new Path2D(); c.ellipse(x - 50 + (i % 4) * 32, y - 36 - Math.floor(i / 4) * 22, 18, 12, 0, 0, 7); g.fillStyle = i % 3 ? '#c9ccd0' : '#e0b84a'; g.fill(c); garis(c, 4); }
  }
}

export function drawPerson(g, K, { expr = 'gugup', look = 0.6, lookY = 0, pose = 'diam', tilt = 0, back = false, mulut = 0, kedip = false, pegang = null, duduk = false } = {}) {
  if (pegang) { const o = arguments[2]; return withBenda(g, K, o); }
  const anim = { mulut, kedip };
  const cx = 350, d = look < 0 ? -1 : 1;
  const skin = K.kulit || SKIN;
  const U = UMUR[K.umur || 'dewasa'], sh = U.top - 560;     // kepala hanya DIGESER (tidak diperkecil)
  const jil = K.penutup?.jenis === 'jilbab', model = K.penutup?.model || 'panjang';
  const shape = jil ? { top: U.top + 40, bot: U.bot - 5, hw: U.hw - 5 } : { top: U.top, bot: U.bot, hw: U.hw };
  const lxH = back ? 0 : look * 20;
  const headGroup = (fn) => { g.save(); g.translate(0, sh); fn(); g.restore(); };
  legs(g, cx, shape.bot, K.kaki || '#2a2420', duduk);
  drawBawah(g, cx, K.bawah, shape);
  if (!jil && !back) headGroup(() => withTilt(g, cx, 540, tilt, () => hairFar(g, cx, lxH, K)));
  drawBody(g, cx, { shape, baju: K.baju, headShadow: !jil });
  if (!jil && back) headGroup(() => hairFar(g, cx, 0, K));

  if (jil) {
    headGroup(() => withTilt(g, cx, 760, tilt * 0.4, () => {
      const p = jilbabPath(cx, model), col = K.penutup.warna;
      g.fillStyle = col; g.fill(p); shade(g, p, [cx - 230, 90, cx + 230, 820], 1.1); ink(g, p);
      g.strokeStyle = darker(col, 0.5); g.globalAlpha = 0.5; g.lineWidth = 6;
      if (model === 'panjang') for (const [x0, x1] of [[-95, -150], [95, 150]]) { g.beginPath(); g.moveTo(cx + x0, 640); g.quadraticCurveTo(cx + (x0 + x1) / 2, 710, cx + x1, 765); g.stroke(); }
      if (model === 'pendek') for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 70, 600); g.quadraticCurveTo(cx + s * 40, 650, cx + s * 8, 690); g.stroke(); }
      g.globalAlpha = 1;
      if (model === 'pashmina') {   // juntaian kain menyilang ke bahu kanan
        const t = new Path2D(); t.moveTo(cx - 150, 560); t.quadraticCurveTo(cx + 40, 620, cx + 222, 600); t.lineTo(cx + 226, 690); t.quadraticCurveTo(cx + 20, 700, cx - 120, 640); t.closePath();
        g.fillStyle = darker(col, 0.92); g.fill(t); ink(g, t, 7);
        g.strokeStyle = darker(col, 0.6); g.lineWidth = 5; g.beginPath(); g.moveTo(cx - 100, 600); g.quadraticCurveTo(cx + 40, 650, cx + 200, 645); g.stroke();
      }
      if (K.penutup.bros) { g.fillStyle = K.penutup.bros; g.beginPath(); g.arc(cx, 560, 14, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
      if (back) return;
      withTilt(g, cx, 520, tilt * 0.6, () => {
        const lx = look * 20;
        const fp = ellipse(cx + lx, 345, 172, 180);
        g.fillStyle = skin; g.fill(fp); shade(g, fp, [cx - 172 + lx, 165, cx + 172 + lx, 525], 0.7); ink(g, fp, 9);
        face(g, cx + lx, 345, expr, look, lookY, skin, 0, anim);
        faceExtras(g, cx + lx, 345, look, K, 0);
      });
      symbols(g, cx, 330, expr);
    }));
    if (model === 'pendek') arms(g, cx, shape.hw - 2, 668 + sh, back ? 'diam' : pose, d, shape.hw - 9);
    else arms(g, cx, 196, 712 + sh, back ? 'diam' : pose, d, shape.hw - 9);
    return;
  }

  const ax = shape.hw - 17, ay = shape.top + 130;
  const behind = ['diam', 'pinggang'].includes(pose) || back;
  if (behind) arms(g, cx, ax, ay, back ? 'diam' : pose, d);
  headGroup(() => withTilt(g, cx, 540, tilt, () => {
    const lx = lxH;
    hairBack(g, cx, lx, K);
    if (!back) {
      const mdy = K.wajah?.kumis ? 16 : 0;
      part(g, ellipse(cx + lx, 352, 182, 186), skin, [cx - 182 + lx, 166, cx + 182 + lx, 538], 0.7);
      face(g, cx + lx, 368, expr, look, lookY, skin, mdy, anim);
      faceExtras(g, cx + lx, 368, look, K, mdy);
      hairFront(g, cx, lx, K);
    } else {
      // dari belakang: kepala tertutup rambut (kalau ada), tengkuk
      if (K.rambut && K.rambut.gaya !== 'uban') part(g, ellipse(cx, 352, 186, 190), K.rambut.warna, [cx - 186, 166, cx + 186, 540]);
      else part(g, ellipse(cx, 352, 182, 186), skin, [cx - 182, 166, cx + 182, 538], 0.7);
    }
    headwear(g, cx, lx, d, K, back);
    if (!back) symbols(g, cx, 352, expr);
  }));
  if (!behind) arms(g, cx, ax, ay, pose, d);
}

// uang kertas dilipat jadi segitiga kecil (warna cokelat uang 5.000)
function segitiga(g, x, y, s = 1, seed = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate([-0.2, 0.3, 0.05, -0.35, 0.2, 0.4, -0.1, 0.25, -0.3][seed % 9]);
  const p = new Path2D(); p.moveTo(-40, 22); p.lineTo(40, 22); p.lineTo(0, -34); p.closePath();
  g.fillStyle = '#c9a274'; g.fill(p);
  g.strokeStyle = '#8f6c46'; g.lineWidth = 4; g.beginPath(); g.moveTo(-20, -6); g.lineTo(20, 22); g.moveTo(0, -34); g.lineTo(-6, 22); g.stroke();
  g.fillStyle = '#7a5a3a'; g.font = '900 15px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('5000', 8, 10);
  g.lineWidth = 6; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p); g.restore();
}

// ---------- KUCING (tokoh hewan, resep: jenis 'kucing') ----------
// Gaya sama dengan tokoh manusia: garis tebal, kepala besar, ekspresi dari face(). pegang 'segitiga' = uang di mulut.
function drawCat(g, K, { expr = 'senang', look = 0.4, lookY = 0, mulut = 0, kedip = false, back = false, pegang = null } = {}) {
  const cx = 350, bulu = K.bulu || '#f0a040', belang = K.belang || '#d27a24', krem = K.krem || '#fbe3bf';
  const d = look < 0 ? -1 : 1;
  // ekor melengkung di belakang badan
  const tail = new Path2D(); tail.moveTo(cx + d * 150, 1150); tail.bezierCurveTo(cx + d * 330, 1150, cx + d * 330, 900, cx + d * 270, 800);
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 78; g.stroke(tail); g.strokeStyle = bulu; g.lineWidth = 56; g.stroke(tail);
  g.strokeStyle = belang; g.lineWidth = 10; for (const [x, y] of [[cx + d * 300, 1000], [cx + d * 300, 900], [cx + d * 288, 840]]) { g.beginPath(); g.moveTo(x - 22, y); g.lineTo(x + 22, y + 6); g.stroke(); }
  // badan duduk
  const body = eggPath(cx, 600, 1190, 215);
  g.fillStyle = bulu; g.fill(body);
  g.save(); g.clip(body);
  if (!back) { const perut = new Path2D(); perut.ellipse(cx, 960, 115, 200, 0, 0, 7); g.fillStyle = krem; g.fill(perut); }
  g.strokeStyle = belang; g.lineWidth = 16; g.lineCap = 'round';
  for (const y of [760, 850, 940, 1030]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 215, y); g.quadraticCurveTo(cx + s * 170, y + 10, cx + s * 140, y + 34); g.stroke(); }
  if (back) for (const y of [700, 790, 880, 970]) { g.beginPath(); g.moveTo(cx - 60, y); g.quadraticCurveTo(cx, y + 24, cx + 60, y); g.stroke(); }
  g.restore();
  shade(g, body, [cx - 215, 600, cx + 215, 1190]); ink(g, body);
  // kaki depan
  if (!back) for (const s of [-1, 1]) { const p = new Path2D(); p.ellipse(cx + s * 70, 1160, 62, 36, 0, 0, 7); g.fillStyle = krem; g.fill(p); ink(g, p, 8);
    g.strokeStyle = INK; g.lineWidth = 4; for (const k of [-16, 16]) { g.beginPath(); g.moveTo(cx + s * 70 + k, 1172); g.lineTo(cx + s * 70 + k, 1190); g.stroke(); } }
  // kepala
  const lx = back ? 0 : look * 22, hy = 420;
  for (const s of [-1, 1]) {   // telinga
    const e = new Path2D(); e.moveTo(cx + lx + s * 205, 330); e.lineTo(cx + lx + s * 215, 150); e.lineTo(cx + lx + s * 80, 250); e.closePath();
    g.fillStyle = bulu; g.fill(e); ink(g, e, 10);
    if (!back) { const i = new Path2D(); i.moveTo(cx + lx + s * 185, 300); i.lineTo(cx + lx + s * 196, 196); i.lineTo(cx + lx + s * 112, 258); i.closePath(); g.fillStyle = '#f5a3ad'; g.fill(i); }
  }
  const head = ellipse(cx + lx, hy, 250, 205);
  g.fillStyle = bulu; g.fill(head);
  g.save(); g.clip(head); g.strokeStyle = belang; g.lineWidth = 16; g.lineCap = 'round';
  for (const dx of [-40, 0, 40]) { g.beginPath(); g.moveTo(cx + lx + dx, 222); g.lineTo(cx + lx + dx * 0.8, 290); g.stroke(); }
  for (const s of [-1, 1]) for (const y of [400, 450]) { g.beginPath(); g.moveTo(cx + lx + s * 250, y); g.lineTo(cx + lx + s * 196, y + 8); g.stroke(); }
  if (!back) { const m = new Path2D(); m.ellipse(cx + lx * 1.1, hy + 92, 128, 82, 0, 0, 7); g.fillStyle = krem; g.fill(m); }
  g.restore();
  shade(g, head, [cx - 250 + lx, hy - 205, cx + 250 + lx, hy + 205], 0.7); ink(g, head);
  // kalung merah + lonceng
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(cx - 150, 612); g.quadraticCurveTo(cx, 660, cx + 150, 612); g.stroke();
  g.strokeStyle = K.kalung || '#d9483b'; g.lineWidth = 20; g.stroke();
  const bell = ellipse(cx, 668, 26, 26); g.fillStyle = '#f2c14e'; g.fill(bell); ink(g, bell, 6);
  if (back) return;
  face(g, cx + lx, hy - 10, expr, look, lookY, bulu, 22, { mulut, kedip });
  // hidung + kumis kucing
  const n = new Path2D(); n.moveTo(cx + lx * 1.1 - 18, hy + 52); n.lineTo(cx + lx * 1.1 + 18, hy + 52); n.lineTo(cx + lx * 1.1, hy + 70); n.closePath();
  g.fillStyle = '#f28b9a'; g.fill(n); ink(g, n, 5);
  g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round';
  for (const s of [-1, 1]) for (const [dy, ey] of [[0, -14], [16, 10]]) { g.beginPath(); g.moveTo(cx + lx * 1.1 + s * 120, hy + 80 + dy); g.lineTo(cx + lx * 1.1 + s * 225, hy + 66 + ey + dy); g.stroke(); }
  if (pegang === 'segitiga') segitiga(g, cx + lx * 1.1 + d * 30, hy + 140, 1.5);
  symbols(g, cx, 330, expr);
}


// ---------- KUCING GAYA 2: rangka gerak (SUTRADARA.md §2) ----------
// opts: pose 'duduk'|'takut'|'berdiri'|'jalan'|'lari'|'regang', fase (siklus langkah, rad), t (detik, untuk gerak susulan),
// ekor: 'tegak'|'goyang'|'kibas'|'kembang'|'rendah'|'lilit', telinga: { rebah 0..1, putar -1..1, kedut 0..1 }, sq (squash + / stretch -),
// desis (mulut terbuka bertaring), expr/look/lookY/mulut/kedip seperti tokoh lain, pegang 'segitiga'.
function ekorKucing(g, K, x, y, d, o) {
  const bulu = K.bulu || '#f0a040', belang = K.belang || '#d27a24', t = o.t || 0, gaya = o.ekor || 'goyang';
  const P = { tegak: [-1.45, 0.9, 0.10, 2.0], goyang: [-1.1, 1.2, 0.22, 2.4], kibas: [-1.0, 0.5, 0.75, 7], kembang: [-1.35, 0.35, 0.08, 9], rendah: [-0.15, 0.6, 0.12, 1.6], lilit: [0.35, 2.4, 0.05, 1.2] }[gaya] || [-1.1, 1.2, 0.22, 2.4];
  const [a0, curl, amp, w] = P, n = 9, L = (gaya === 'lilit' ? 380 : 430) / n;
  let px = x, py = y, a = a0; const pts = [[px, py]];
  for (let i = 1; i <= n; i++) {   // ujung ekor tertinggal (follow through): fase bergeser per ruas
    const k = i / n; a = a0 + curl * k * k + Math.sin(t * w - i * 0.55) * amp * k;
    px += Math.cos(a) * L * -d; py += Math.sin(a) * L; pts.push([px, py]);
  }
  const p = new Path2D(); p.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; p.quadraticCurveTo(...pts[i], ...m); } p.lineTo(...pts[n]);
  const tebal = gaya === 'kembang' ? 96 : 56;
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = tebal + 22; g.stroke(p); g.strokeStyle = bulu; g.lineWidth = tebal; g.stroke(p);
  g.strokeStyle = belang; g.lineWidth = 10; for (const i of [3, 5, 7]) { const [qx, qy] = pts[i], [rx, ry] = pts[i + 1], an = Math.atan2(ry - qy, rx - qx) + Math.PI / 2, r = tebal * 0.42; g.beginPath(); g.moveTo(qx + Math.cos(an) * r, qy + Math.sin(an) * r); g.lineTo(qx - Math.cos(an) * r, qy - Math.sin(an) * r); g.stroke(); }
}
function kepalaKucing(g, K, hx, hy, s, o) {
  const bulu = K.bulu || '#f0a040', belang = K.belang || '#d27a24', krem = K.krem || '#fbe3bf';
  const { expr = 'senang', look = 0.4, lookY = 0, mulut = 0, kedip = false, back = false, t = 0 } = o, tl = o.telinga || {};
  const d = look < 0 ? -1 : 1, lx = back ? 0 : look * 22;
  g.save(); g.translate(hx, hy); g.scale(s, s); g.rotate((o.miring || 0) * Math.PI / 180); g.translate(-350, -420);
  const cx = 350, y0 = 420;
  for (const sd of [-1, 1]) {   // telinga: rebah (takut/marah), putar (mendengar), kedut (berkedut sesaat)
    const ang = sd * (tl.rebah || 0) * 1.05 + (tl.putar || 0) * 0.35 + sd * (tl.kedut || 0) * 0.3 * Math.sin(t * 40);
    const bx = cx + lx + sd * 150, by = 290;
    g.save(); g.translate(bx, by); g.rotate(ang); g.translate(-bx, -by);
    const e = new Path2D(); e.moveTo(cx + lx + sd * 205, 330); e.lineTo(cx + lx + sd * 215, 150); e.lineTo(cx + lx + sd * 80, 250); e.closePath();
    g.fillStyle = bulu; g.fill(e); ink(g, e, 10);
    if (!back) { const i = new Path2D(); i.moveTo(cx + lx + sd * 185, 300); i.lineTo(cx + lx + sd * 196, 196); i.lineTo(cx + lx + sd * 112, 258); i.closePath(); g.fillStyle = '#f5a3ad'; g.fill(i); }
    g.restore();
  }
  const head = ellipse(cx + lx, y0, 250, 205); g.fillStyle = bulu; g.fill(head);
  g.save(); g.clip(head); g.strokeStyle = belang; g.lineWidth = 16; g.lineCap = 'round';
  for (const dx of [-40, 0, 40]) { g.beginPath(); g.moveTo(cx + lx + dx, 222); g.lineTo(cx + lx + dx * 0.8, 290); g.stroke(); }
  for (const sd of [-1, 1]) for (const y of [400, 450]) { g.beginPath(); g.moveTo(cx + lx + sd * 250, y); g.lineTo(cx + lx + sd * 196, y + 8); g.stroke(); }
  if (!back) { const m = new Path2D(); m.ellipse(cx + lx * 1.1, y0 + 92, 128, 82, 0, 0, 7); g.fillStyle = krem; g.fill(m); }
  g.restore();
  shade(g, head, [cx - 250 + lx, y0 - 205, cx + 250 + lx, y0 + 205], 0.7); ink(g, head);
  if (!back) {
    face(g, cx + lx, y0 - 10, o.desis ? 'marah' : expr, look, lookY, bulu, 22, { mulut: o.desis ? 0 : mulut, kedip });
    const mx = cx + lx * 1.1;
    if (o.desis) {   // mulut mendesis: terbuka lebar, dua taring
      const m = new Path2D(); m.moveTo(mx - 70, y0 + 96); m.quadraticCurveTo(mx, y0 + 70, mx + 70, y0 + 96); m.quadraticCurveTo(mx + 50, y0 + 170, mx, y0 + 172); m.quadraticCurveTo(mx - 50, y0 + 170, mx - 70, y0 + 96); m.closePath();
      g.fillStyle = '#7a1f2a'; g.fill(m); ink(g, m, 7);
      for (const sd of [-1, 1]) { const f = new Path2D(); f.moveTo(mx + sd * 44, y0 + 88); f.lineTo(mx + sd * 30, y0 + 88); f.lineTo(mx + sd * 37, y0 + 120); f.closePath(); g.fillStyle = '#fff'; g.fill(f); ink(g, f, 4); }
    }
    const n = new Path2D(); n.moveTo(mx - 18, y0 + 52); n.lineTo(mx + 18, y0 + 52); n.lineTo(mx, y0 + 70); n.closePath();
    g.fillStyle = '#f28b9a'; g.fill(n); ink(g, n, 5);
    g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round';
    const kk = o.desis ? -12 : 0;
    for (const sd of [-1, 1]) for (const [dy, ey] of [[0, -14], [16, 10]]) { g.beginPath(); g.moveTo(mx + sd * 120, y0 + 80 + dy); g.lineTo(mx + sd * 225, y0 + 66 + ey + dy + kk); g.stroke(); }
    if (o.pegang === 'segitiga') segitiga(g, mx + d * 30, y0 + 140, 1.5);
    symbols(g, cx, 330, o.desis ? 'marah' : expr);
  }
  g.restore();
}
function kalungKucing(g, K, x0, y0, x1, y1, xm, ym) {
  g.strokeStyle = INK; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(xm, ym, x1, y1); g.stroke();
  g.strokeStyle = K.kalung || '#d9483b'; g.lineWidth = 20; g.stroke();
  const bx = (x0 + x1) / 4 + xm / 2, by = (y0 + y1) / 4 + ym / 2 + 26; const bell = ellipse(bx, by, 26, 26); g.fillStyle = '#f2c14e'; g.fill(bell); ink(g, bell, 6);
}
function drawCat2(g, K, o = {}) {
  const pose = o.pose && ['duduk', 'takut', 'berdiri', 'jalan', 'lari', 'regang'].includes(o.pose) ? o.pose : 'duduk';
  const bulu = K.bulu || '#f0a040', belang = K.belang || '#d27a24', krem = K.krem || '#fbe3bf';
  const look = o.look ?? 0.4, d = (o.arah ?? (look < 0 ? -1 : 1)) < 0 ? -1 : 1, t = o.t || 0, fase = o.fase ?? t * 6;
  const sq = (o.sq || 0) + (pose === 'takut' ? 0.12 : 0) + (pose === 'duduk' ? Math.sin(t * 2.2) * 0.012 : 0);   // napas
  g.save(); g.translate(350, 1190); g.scale(1 + sq * 0.6, 1 - sq); g.translate(-350, -1190);
  const cx = 350;
  if (pose === 'duduk' || pose === 'takut') {
    const takut = pose === 'takut', top = takut ? 740 : 600, hy = takut ? 600 : 420;
    ekorKucing(g, K, cx - d * 150, 1140, d, { ...o, ekor: o.ekor || (takut ? 'kembang' : 'goyang') });
    const body = eggPath(cx, top, 1190, takut ? 235 : 215);
    g.fillStyle = bulu; g.fill(body); g.save(); g.clip(body);
    if (!o.back) { const perut = new Path2D(); perut.ellipse(cx, 960 + (takut ? 60 : 0), 115, 200, 0, 0, 7); g.fillStyle = krem; g.fill(perut); }
    g.strokeStyle = belang; g.lineWidth = 16; g.lineCap = 'round';
    for (const y of [760, 850, 940, 1030]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 215, y + (takut ? 60 : 0)); g.quadraticCurveTo(cx + s * 170, y + 10, cx + s * 140, y + 34); g.stroke(); }
    g.restore(); shade(g, body, [cx - 215, top, cx + 215, 1190]); ink(g, body);
    if (!o.back) for (const s of [-1, 1]) { const p = new Path2D(); p.ellipse(cx + s * 70, 1160, 62, 36, 0, 0, 7); g.fillStyle = krem; g.fill(p); ink(g, p, 8);
      g.strokeStyle = INK; g.lineWidth = 4; for (const k of [-16, 16]) { g.beginPath(); g.moveTo(cx + s * 70 + k, 1172); g.lineTo(cx + s * 70 + k, 1190); g.stroke(); } }
    kalungKucing(g, K, cx - 150, top + 12, cx + 150, top + 12, cx, top + 60);
    const tl = { rebah: takut ? 0.9 : 0, ...(o.telinga || {}) };
    kepalaKucing(g, K, cx, hy + (o.angguk || 0), 1, { ...o, telinga: tl, expr: o.expr || (takut ? 'takut' : 'senang') });
  } else {
    // badan samping menghadap d; kepala menoleh ke kamera (gaya kartun)
    const lari = pose === 'lari', regang = pose === 'regang', jalan = pose === 'jalan';
    const ayun = lari ? 0.75 : jalan ? 0.38 : 0, bob = lari ? Math.abs(Math.sin(fase)) * -40 : jalan ? Math.abs(Math.sin(fase)) * -10 : 0;
    const by = 900 + bob + (regang ? 40 : 0), rot = regang ? d * 0.22 : lari ? d * Math.sin(fase) * 0.06 : 0;
    const rx = lari ? 265 + Math.sin(fase * 2) * 18 : 245, ry = lari ? 118 - Math.sin(fase * 2) * 8 : 132;   // badan memanjang-memendek saat lari
    const kaki = (sisi, depan, jauh) => {   // sisi: fase offset; jauh: kaki di balik badan (lebih gelap)
      const hx = cx + d * (depan ? 150 : -165), hy = by + 40;
      let a = Math.sin(fase + sisi) * ayun; if (regang && depan) a = -d * 0.9;
      const panjang = 1180 - hy, px = hx + Math.sin(a) * panjang * d * (regang && depan ? -1 : 1), py = hy + Math.cos(a) * panjang - Math.max(0, Math.sin(fase + sisi + 1.2)) * (ayun ? 46 : 0);
      const p = new Path2D(); p.moveTo(hx, hy); p.lineTo(px, py);
      g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 78; g.stroke(p); g.strokeStyle = jauh ? belang : bulu; g.lineWidth = 56; g.stroke(p);
      const paw = ellipse(px + d * 14, py + 4, 44, 26); g.fillStyle = jauh ? belang : krem; g.fill(paw); ink(g, paw, 8);
    };
    g.save(); g.translate(cx, by); g.rotate(rot); g.translate(-cx, -by);
    kaki(Math.PI, true, true); kaki(0, false, true);
    ekorKucing(g, K, cx - d * 225, by - 40, d, { ...o, ekor: o.ekor || (lari ? 'rendah' : jalan ? 'tegak' : 'goyang') });
    const body = ellipse(cx, by, rx, ry); g.fillStyle = bulu; g.fill(body);
    g.save(); g.clip(body); const perut = new Path2D(); perut.ellipse(cx + d * 30, by + ry * 0.75, rx * 0.7, ry * 0.45, 0, 0, 7); g.fillStyle = krem; g.fill(perut);
    g.strokeStyle = belang; g.lineWidth = 16; g.lineCap = 'round'; for (const k of [-0.5, -0.15, 0.2]) { const x = cx + d * k * rx; g.beginPath(); g.moveTo(x, by - ry); g.quadraticCurveTo(x + d * 14, by - ry * 0.5, x - d * 6, by - ry * 0.1); g.stroke(); }
    g.restore(); shade(g, body, [cx - rx, by - ry, cx + rx, by + ry]); ink(g, body);
    kaki(0, true, false); kaki(Math.PI, false, false);
    const hx = cx + d * (rx - 20), hy = by - ry - (regang ? -40 : 90) + (o.angguk || 0);
    kalungKucing(g, K, hx - 110, hy + 160, hx + 110, hy + 160, hx, hy + 200);
    g.restore();
    const hp = [cx + (hx - cx) * Math.cos(rot) - (hy - by) * Math.sin(rot), by + (hx - cx) * Math.sin(rot) + (hy - by) * Math.cos(rot)];
    kepalaKucing(g, K, hp[0], hp[1] - 300 * 0.72 + 300 * 0.72, 0.72, { ...o, look: o.look ?? d * 0.5, expr: o.expr || 'senang', telinga: { rebah: lari ? 0.35 : 0, ...(o.telinga || {}) } });
  }
  g.restore();
}

// ================= PUSTAKA & 3D =================
import { KARAKTER } from './karakter.js';
import { drawPerson2 } from './tokoh2d-v2.js';
export { symbols as tandaEkspresi, pattern as polaBaju, TANGAN, benda };
// gaya gambar tokoh: 1 = gaya lama (badan telur), 2 = proporsi manusia (episode 04 ke atas). Diatur per episode lewat SET.gaya
export let GAYA = 1;
export function setGaya(n) { GAYA = n || 1; clearTextureCache(); }
const cache = new Map();
export function drawCharacter(g, id, opts) {
  const K = KARAKTER[id]; if (!K) throw new Error('Tokoh tidak ada di pustaka: ' + id);
  if (K.jenis === 'kucing') return (K.gaya || GAYA) === 2 ? drawCat2(g, K, opts || {}) : drawCat(g, K, opts);
  if ((K.gaya || GAYA) === 2) return drawPerson2(g, K, opts || {});
  drawPerson(g, K, opts);
}
export function clearTextureCache() { for (const t of cache.values()) t.dispose(); cache.clear(); }
export function characterTexture(id, opts) {
  const key = id + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = DESIGN.w * SCALE; c.height = DESIGN.h * SCALE;
  const g = c.getContext('2d'); g.scale(SCALE, SCALE);
  drawCharacter(g, id, opts);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  cache.set(key, t); return t;
}

// pasang tokoh sebagai papan tegak di dunia 3D (selalu menghadap kamera secara horizontal)
export function makeCharacter(scene, id, opts, { x, z, groundY = 0.2, height }) {
  const tex = characterTexture(id, opts);
  const h = height ?? tinggiPapan(KARAKTER[id]);
  const w = h * DESIGN.w / DESIGN.h;
  const geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - h * (10 / DESIGN.h), 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, alphaToCoverage: true, color: '#fff3e6', side: THREE.DoubleSide }));
  m.position.set(x, groundY, z); scene.add(m);
  // papan bayangan tak terlihat yang selalu menghadap matahari (lihat ATURAN-GAYA.md, catatan teknis)
  const caster = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  caster.position.copy(m.position); caster.castShadow = true; scene.add(caster);
  // bayangan kontak di bawah kaki (ukuran ikut tinggi tokoh)
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.62 * h / 1.85, 0.26 * h / 1.85), blobMat());
  blob.rotation.x = -Math.PI / 2; blob.position.set(x + 0.03, groundY + 0.004, z + 0.02); scene.add(blob);
  const blobOff = new THREE.Vector3(0.03, 0.004, 0.02);
  return {
    mesh: m, caster, blob, height: h,
    faceSun(sun) { caster.rotation.y = Math.atan2(sun.position.x - m.position.x, sun.position.z - m.position.z); },
    face(cam) { m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); },
    // animasi: ganti gambar tokoh (ekspresi/pose/mulut/kedip)
    set(o) { const t = characterTexture(id, o); m.material.map = t; caster.material.map = t; },
    // animasi: pindah posisi (y = lompatan kecil), kontak bayangan tetap di tanah
    place(nx, nz, hop = 0) { m.position.set(nx, groundY + hop, nz); caster.position.copy(m.position); blob.position.set(nx + blobOff.x, groundY + blobOff.y, nz + blobOff.z); blob.scale.setScalar(1 - Math.min(hop, 0.3)); },
    visible(v) { m.visible = caster.visible = blob.visible = v; },
  };
}
let _blobMat;
function blobMat() {   // bayangan kontak: lonjong gelap yang memudar ke tepi (dihitung di shader)
  return _blobMat ??= new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 vUv; void main(){ float d = length((vUv - 0.5) * 2.); float a = pow(clamp(1. - d, 0., 1.), 1.3) * 0.9; gl_FragColor = vec4(0.12, 0.06, 0.04, a); }',
  });
}
