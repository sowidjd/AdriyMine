// Tokoh 2D bergaris tepi tebal, digambar di canvas lalu dipasang di dunia 3D.
// Ruang desain 700 x 1200 (kaki di bawah, y ke bawah). Cahaya datang dari KIRI.
//
// Pilihan tokoh:  { expr, look, lookY, pose, tilt, back }
//   expr : lihat EKSPRESI di bawah (10 emosi)
//   look : arah lirik -1 (kiri layar) .. 1 (kanan layar)
//   pose : lihat POSE di bawah (bahasa tubuh tangan)
//   tilt : kemiringan kepala dalam derajat (maks. ±8)
//   back : true = dilihat dari belakang (untuk over-the-shoulder)
import * as THREE from 'three';

export const EKSPRESI = ['senang', 'sedih', 'marah', 'kesal', 'terkejut', 'takut', 'bingung', 'curiga', 'tidak-percaya', 'gugup'];
export const POSE = ['diam', 'tunjuk', 'pinggang', 'angkat', 'dada', 'garuk'];

const INK = '#161414';
const LW = 11;               // tebal garis tepi (satuan desain)
export const DESIGN = { w: 700, h: 1200 };
const SCALE = 2;             // resolusi canvas = 2x desain
const SKIN = '#f3ebdd';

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
function face(g, fx, fy, expr, look, lookY = 0, skin = SKIN, mdy = 0) {
  const lx = look * 26;
  g.lineCap = 'round'; g.lineJoin = 'round';
  const L = fx - 64 + lx, R = fx + 64 + lx, ey = fy - 6;
  const mx = fx + lx * 1.1, my = fy + 82 + mdy;
  const px = look * 9, py = lookY * 9;

  const stroke = (w) => { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); };
  const sclera = (x, y, rx = 30, ry = 35) => { g.fillStyle = '#fffdf8'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); stroke(7); };
  const pupil = (x, y, r = 13, dx = px, dy = py) => {
    g.fillStyle = INK; g.beginPath(); g.arc(x + dx, y + dy + 3, r, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx - r * 0.35, y + dy - r * 0.2, Math.max(2.5, r * 0.32), 0, 7); g.fill();
  };
  // kelopak: tutup dari atas; tilt > 0 = sudut dalam lebih turun (marah), < 0 = sudut luar turun (sedih)
  const lid = (x, y, rx, ry, cover, side, slope = 0) => {
    const top = y - ry + ry * 2 * cover; const inner = slope * ry * 0.8 * (side < 0 ? 1 : -1);
    g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
    g.fillStyle = skin; g.beginPath(); g.moveTo(x - rx - 4, y - ry - 4); g.lineTo(x + rx + 4, y - ry - 4);
    g.lineTo(x + rx + 4, top - inner); g.lineTo(x - rx - 4, top + inner); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(x - rx - 4, top + inner); g.lineTo(x + rx + 4, top - inner); stroke(7);
    g.restore(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); stroke(7);
  };
  const brow = (x1, y1, x2, y2, bend = 0, w = 13) => { g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + bend, x2, y2); stroke(w); };
  const arcEye = (x, y, up = true) => { g.beginPath(); up ? g.arc(x, y + 14, 26, Math.PI * 1.1, Math.PI * 1.9) : g.arc(x, y - 14, 26, Math.PI * 0.1, Math.PI * 0.9); stroke(9); };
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
    case 'gugup': default:
      sclera(L, ey); sclera(R, ey); pupil(L, ey, 12); pupil(R, ey, 12);
      brow(L - 34, ey - 52, L + 26, ey - 72, -4); brow(R - 26, ey - 72, R + 34, ey - 52, -4);
      wavy(mx, my, 48, 7); sweat(fx + 150, fy - 70); blush(0.2); break;
  }
  if (!['senang', 'sedih', 'marah', 'gugup'].includes(expr)) blush(0.14);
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
function dotsPattern(g) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const p = c.getContext('2d');
  p.fillStyle = '#e8792f'; p.fillRect(0, 0, 64, 64); p.fillStyle = '#fff3e2';
  for (const [x, y] of [[16, 16], [48, 48]]) { p.beginPath(); p.arc(x, y, 6.5, 0, 7); p.fill(); }
  return g.createPattern(c, 'repeat');
}
function legs(g, cx, bodyBot) {
  for (const s of [-1, 1]) {
    const lp = new Path2D(); lp.roundRect(cx + s * 46 - 10, bodyBot - 20, 20, 1180 - bodyBot + 12, 10);
    g.fillStyle = '#2a2420'; g.fill(lp); ink(g, lp, 6);
    const shoe = ellipse(cx + s * 46 + s * 10, 1172, 38, 17);
    g.fillStyle = '#2f2824'; g.fill(shoe); shade(g, shoe, [cx - 100, 1150, cx + 100, 1190]); ink(g, shoe, 8);
  }
}
function limb(g, pts) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const [w, c] of [[34, INK], [22, '#2f2824']]) {
    g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.stroke();
  }
  const [hx, hy] = pts[pts.length - 1];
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

function drawIbu(g, { expr = 'gugup', look = 0.6, lookY = 0, pose = 'diam', tilt = 0, back = false }) {
  const cx = 350, teal = '#1f9e8f';
  const bodyTop = 600, bodyBot = 900, hw = 150;
  const d = look < 0 ? -1 : 1;
  legs(g, cx, bodyBot);
  const body = eggPath(cx, bodyTop, bodyBot, hw);
  g.fillStyle = dotsPattern(g); g.fill(body); shade(g, body, [cx - hw, bodyTop, cx + hw, bodyBot]); ink(g, body);
  withTilt(g, cx, 760, tilt * 0.4, () => {
    // jilbab: kerudung + jubah jadi SATU bentuk
    const R = 228, hy = 330, a0 = Math.PI * 0.8, a1 = Math.PI * 0.2;
    const jil = new Path2D();
    jil.moveTo(cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
    jil.ellipse(cx, hy, R, R * 1.04, 0, a1, a0, true);
    jil.bezierCurveTo(cx - 214, 560, cx - 228, 680, cx - 226, 762);
    jil.quadraticCurveTo(cx, 805, cx + 222, 760);
    jil.bezierCurveTo(cx + 228, 680, cx + 214, 560, cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
    jil.closePath();
    g.fillStyle = teal; g.fill(jil); shade(g, jil, [cx - 230, 90, cx + 230, 800], 1.1); ink(g, jil);
    g.strokeStyle = 'rgba(15,60,55,0.5)'; g.lineWidth = 6;
    for (const [x0, x1] of [[-95, -150], [95, 150]]) { g.beginPath(); g.moveTo(cx + x0, 640); g.quadraticCurveTo(cx + (x0 + x1) / 2, 710, cx + x1, 765); g.stroke(); }
    if (back) return;
    withTilt(g, cx, 520, tilt * 0.6, () => {
      const lx = look * 20;
      const fp = ellipse(cx + lx, 345, 172, 180);
      g.fillStyle = SKIN; g.fill(fp); shade(g, fp, [cx - 172 + lx, 165, cx + 172 + lx, 525], 0.7); ink(g, fp, 9);
      face(g, cx + lx, 345, expr, look, lookY);
    });
    if (!back) symbols(g, cx, 330, expr);
  });
  // tangan keluar dari bawah jubah
  arms(g, cx, 196, 712, back ? 'diam' : pose, d, 146);
}

function drawBapak(g, { expr = 'kesal', look = -0.6, lookY = 0, pose = 'diam', tilt = 0, back = false }) {
  const cx = 350, blue = '#2f6fd0', capBlue = '#2b55b5';
  const bodyTop = 560, bodyBot = 905, hw = 155;
  const d = look < 0 ? -1 : 1;
  legs(g, cx, bodyBot);
  const body = eggPath(cx, bodyTop, bodyBot, hw);
  g.fillStyle = blue; g.fill(body);
  g.save(); g.clip(body); g.fillStyle = '#f0a321'; g.fillRect(cx - 200, 690, 400, 34); g.restore();
  headShadowOnBody(g, body, cx, 548);
  shade(g, body, [cx - hw, bodyTop, cx + hw, bodyBot]); ink(g, body);
  const behind = ['diam', 'pinggang'].includes(pose) || back;
  if (behind) arms(g, cx, 138, 690, back ? 'diam' : pose, d);
  withTilt(g, cx, 540, tilt, () => {
    const lx = back ? 0 : look * 20;
    part(g, ellipse(cx - lx * 0.3, 345, 200, 196), '#4a3326', [cx - 200, 150, cx + 200, 540]);   // rambut
    if (!back) {
      part(g, ellipse(cx + lx, 352, 182, 186), SKIN, [cx - 182 + lx, 166, cx + 182 + lx, 538], 0.7);
      face(g, cx + lx, 368, expr, look, lookY, SKIN, 16);
      // kumis (ciri tetap bapak, di atas mulut)
      const mx = cx + lx + look * 26 * 1.1, my = 368 + 82;   // sama dengan posisi mulut di face()
      g.fillStyle = '#3b2a20'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
      g.moveTo(mx, my - 22); g.bezierCurveTo(mx - 30, my - 40, mx - 62, my - 24, mx - 66, my - 4);
      g.bezierCurveTo(mx - 40, my - 14, mx - 18, my - 8, mx, my - 12);
      g.bezierCurveTo(mx + 18, my - 8, mx + 40, my - 14, mx + 66, my - 4);
      g.bezierCurveTo(mx + 62, my - 24, mx + 30, my - 40, mx, my - 22); g.fill(); g.stroke();
    } else {
      const nape = new Path2D(); nape.moveTo(cx - 120, 470); nape.quadraticCurveTo(cx, 560, cx + 120, 470);
      g.strokeStyle = 'rgba(20,10,5,0.5)'; g.lineWidth = 6; g.stroke(nape);
    }
    const dome = new Path2D();
    dome.moveTo(cx - 205 + lx, 300); dome.bezierCurveTo(cx - 205 + lx, 120, cx + 205 + lx, 120, cx + 205 + lx, 300);
    dome.quadraticCurveTo(cx + lx, 270, cx - 205 + lx, 300); dome.closePath();
    part(g, dome, capBlue, [cx - 205, 140, cx + 205, 300]);
    g.strokeStyle = 'rgba(15,30,80,0.6)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(cx + lx, 160); g.quadraticCurveTo(cx + lx - 6, 230, cx + lx, 285); g.stroke();
    g.fillStyle = '#1d3f8f'; g.beginPath(); g.arc(cx + lx, 158, 13, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    if (!back) {
      const brim = new Path2D();
      brim.moveTo(cx - 150 + lx, 292); brim.quadraticCurveTo(cx + d * 120 + lx, 262, cx + d * 270 + lx, 296);
      brim.quadraticCurveTo(cx + d * 150 + lx, 332, cx - 150 + lx, 300); brim.closePath();
      part(g, brim, '#2a4fa8', [cx - 300, 260, cx + 300, 335]);
    }
    if (!back) symbols(g, cx, 352, expr);
  });
  if (!behind) arms(g, cx, 138, 690, pose, d);
}

const cache = new Map();
export function drawCharacter(g, who, opts) { (who === 'ibu' ? drawIbu : drawBapak)(g, opts); }
export function characterTexture(who, opts) {
  const key = who + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = DESIGN.w * SCALE; c.height = DESIGN.h * SCALE;
  const g = c.getContext('2d'); g.scale(SCALE, SCALE);
  drawCharacter(g, who, opts);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  cache.set(key, t); return t;
}

// pasang tokoh sebagai papan tegak di dunia 3D (selalu menghadap kamera secara horizontal)
export function makeCharacter(scene, who, opts, { x, z, height = 1.85, groundY = 0.2 }) {
  const tex = characterTexture(who, opts);
  const w = height * DESIGN.w / DESIGN.h;
  const geo = new THREE.PlaneGeometry(w, height); geo.translate(0, height / 2 - height * (10 / DESIGN.h), 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, alphaToCoverage: true, color: '#fff3e6', side: THREE.DoubleSide }));
  m.position.set(x, groundY, z); scene.add(m);
  // papan bayangan tak terlihat yang selalu menghadap matahari (lihat ATURAN-GAYA.md, catatan teknis)
  const caster = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  caster.position.copy(m.position); caster.castShadow = true; scene.add(caster);
  // bayangan kontak di bawah kaki
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.26), blobMat());
  blob.rotation.x = -Math.PI / 2; blob.position.set(x + 0.03, groundY + 0.004, z + 0.02); scene.add(blob);
  return {
    mesh: m,
    faceSun(sun) { caster.rotation.y = Math.atan2(sun.position.x - x, sun.position.z - z); },
    face(cam) { m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z); },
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
