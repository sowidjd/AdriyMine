// PUSTAKA GAYA: 9 gaya gambar dari video lama (diambil apa adanya oleh ekstrak_gaya.py). Pakai: const GAYA = pakaiGaya('cat-air');
// Setiap gaya mengisi window.PAL (warna untuk adegan.js). Aturan §9: gaya tidak boleh sama dengan video sebelumnya.
const GAYA_PUSTAKA = {};
GAYA_PUSTAKA['cukil-kayu'] = () => {   // dari projects/gagak/
const INK = '#1A1714', PAPER = '#EFE6D2', RED = '#B5322B', WOOD = '#8C6A48';
let GRAIN = null;
const GAYA = {
  ink: INK, hi: '#E8B9A0', card: '#F7F0E0',
  init() { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 256; const q = GRAIN.getContext('2d'); q.strokeStyle = 'rgba(80,60,40,0.07)'; for (let i = 0; i < 260; i++) { q.lineWidth = 1 + hash(i) * 2; q.beginPath(); const y = hash(i * 3) * 256; q.moveTo(0, y); q.bezierCurveTo(80, y + 8 * Math.sin(i), 170, y - 8 * Math.cos(i), 256, y); q.stroke(); } },
  shape(pts, col, id, o = {}) {   // a carved block: flat ink colour, white gouge strokes on dark areas, ink hatch on light areas, thick edge
    const p = pathOf(pts), b = bbox(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p);
    const lum = (() => { const v = parseInt(col.slice(1), 16); return ((v >> 16) * .3 + ((v >> 8) & 255) * .59 + (v & 255) * .11) / 255; })();
    if (!o.text && o.carve !== false && (b[2] - b[0]) > 30) { ctx.save(); ctx.clip(p); ctx.strokeStyle = lum < .35 ? 'rgba(239,230,210,0.55)' : 'rgba(26,23,20,0.28)'; ctx.lineWidth = lum < .35 ? 2.5 : 2; ctx.beginPath();
      const gap = lum < .35 ? 14 : 18; for (let y = b[1] + (hash(id) * gap); y < b[3]; y += gap) { const x0 = b[0] + (b[2] - b[0]) * (.1 + .3 * hash(id + y)), x1 = b[2] - (b[2] - b[0]) * (.1 + .3 * hash(id * 3 + y)); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + 4 * Math.sin(y + id), x1, y + 2); } ctx.stroke(); ctx.restore(); }
    if (o.line !== false) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 5; ctx.lineJoin = 'round'; ctx.stroke(p); } },
  line(pts, lw, col = INK, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) {   // an ink roller sweeps down: the old print is rolled away
    const y = easeIn(k) * (H + 200); ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, H); ctx.clip(); drawPrev(); ctx.restore(); ctx.fillStyle = INK; ctx.fillRect(0, y - 30, W, 30); },
  post() { ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.strokeRect(30, 30, W - 60, H - 60); },
};
  return { GAYA, GRAIN, INK, PAPER, RED, WOOD };
};
GAYA_PUSTAKA['microgame'] = () => {   // dari projects/gratis-ongkir/
const INK = '#16121F', BG1 = '#2A1F4A', BG2 = '#3B2C6B';
const G = { yel: '#FFD23F', pink: '#FF5DA2', cyan: '#3EE6E0', green: '#6EE06A', red: '#FF4B4B', white: '#FFFFFF', orange: '#FF9F2E', brown: '#7A4A2A', violet: '#9B7BFF' };
let SCAN = null;
const GAYA = {
  ink: INK, hi: G.yel, card: '#FFFFFF',
  init() { SCAN = document.createElement('canvas'); SCAN.width = 4; SCAN.height = 6; const q = SCAN.getContext('2d'); q.fillStyle = 'rgba(0,0,0,0.12)'; q.fillRect(0, 0, 4, 2); },
  shape(pts, col, id, o = {}) { const p = pathOf(pts); if (!o.text && o.shadow !== false) { ctx.save(); ctx.translate(8, 8); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill(p); ctx.restore(); } ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line !== false) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 6; ctx.lineJoin = 'miter'; ctx.stroke(p); } },
  line(pts, lw, col = INK, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'square'; ctx.lineJoin = 'miter'; ctx.stroke(pathOf(pts, false)); },
  bg(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, BG1); g.addColorStop(1, BG2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(155,123,255,0.18)'; ctx.lineWidth = 2; const off = (T * 40) % 80; for (let x = -80 + off; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } },
  trans(k, drawPrev) {   // pixel dissolve: the old scene breaks into blocks that vanish
    const n = 18, bw = W / n, bh = H / (n * 1.78); ctx.save(); ctx.beginPath(); for (let i = 0; i < n; i++) for (let j = 0; j < n * 1.78; j++) if (hash(i * 97 + j * 13) > k) ctx.rect(i * bw, j * bh, bw + 1, bh + 1); ctx.clip(); drawPrev(); ctx.restore(); },
  post() { ctx.fillStyle = ctx.createPattern(SCAN, 'repeat'); ctx.fillRect(0, 0, W, H); },
};
  return { BG1, BG2, G, GAYA, INK, SCAN };
};
GAYA_PUSTAKA['flat-malam'] = () => {   // dari projects/kaca-berkabut/
const SKY1 = '#141B33', SKY2 = '#2B3561', ROAD = '#2A2D38', DASH = '#1C1E26', INK = '#11131A', AMB = '#FFB547', BLUE = '#5EC8FF', WARM = '#FF8A5B', MINT = '#7CE0B4', WHITE = '#F3F6FA';
let FOGTEX = null, FOGC = null;
const GAYA = {
  ink: '#1A1A22', hi: AMB, card: '#FFFFFF',
  init() { FOGTEX = document.createElement('canvas'); FOGTEX.width = 1080; FOGTEX.height = 900; const q = FOGTEX.getContext('2d'); q.fillStyle = 'rgba(225,232,240,0.86)'; q.fillRect(0, 0, 1080, 900);
    for (let i = 0; i < 500; i++) { const g = q.createRadialGradient(0, 0, 0, 0, 0, 60); const x = hash(i) * 1080, y = hash(i + 9) * 900, r = 20 + 80 * hash(i + 3); g.addColorStop(0, `rgba(255,255,255,${.25 * hash(i + 5)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); q.save(); q.translate(x, y); q.scale(r / 60, r / 60); q.fillStyle = g; q.fillRect(-60, -60, 120, 120); q.restore(); }
    FOGC = document.createElement('canvas'); FOGC.width = 1080; FOGC.height = 900; },
  shape(pts, col, id, o = {}) { const p = pathOf(pts); if (!o.text && o.shadow !== false) { ctx.save(); ctx.translate(0, 8); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill(p); ctx.restore(); } ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 3; ctx.stroke(p); } if (o.text) { ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 2; ctx.stroke(p); } },
  line(pts, lw, col = INK, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.fillStyle = '#0F1424'; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) { ctx.save(); ctx.globalAlpha = 1 - ease(k); drawPrev(); ctx.restore(); },   // a soft cross-fade, like a camera refocus
  post() {},
};
  return { AMB, BLUE, DASH, FOGC, FOGTEX, GAYA, INK, MINT, ROAD, SKY1, SKY2, WARM, WHITE };
};
GAYA_PUSTAKA['peta-bintang'] = () => {   // dari projects/kalender-kosmik/
const NAVY = '#0E1630', NAVY2 = '#1B2A55', GOLD = '#E8C36A', CREAM = '#F4EBD3', RED = '#E06A4F', TEAL = '#5FB7B0';
let STARS = null;
const GAYA = {
  ink: '#1A1430', hi: GOLD, card: '#F4EBD3',
  init() { STARS = []; for (let i = 0; i < 260; i++) STARS.push([hash(i) * W, hash(i + 7) * H, .6 + 2.2 * Math.pow(hash(i + 3), 3), hash(i + 11)]); },
  shape(pts, col, id, o = {}) { const p = pathOf(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line !== false) { ctx.strokeStyle = o.text ? '#3A2E1A' : GOLD; ctx.lineWidth = o.lw ?? (o.text ? 3 : 3.5); ctx.lineJoin = 'round'; ctx.stroke(p); } },
  line(pts, lw, col = GOLD, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg(t) { const g = ctx.createRadialGradient(540, 760, 100, 540, 900, 1400); g.addColorStop(0, NAVY2); g.addColorStop(1, NAVY); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const [x, y, r, ph] of STARS) { ctx.fillStyle = `rgba(244,235,211,${.35 + .45 * (0.5 + 0.5 * Math.sin(T * 2 + ph * 20))})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(232,195,106,0.10)'; ctx.lineWidth = 2; for (let r = 300; r < 1300; r += 260) { ctx.beginPath(); ctx.arc(540, 900, r, 0, TAU); ctx.stroke(); } },
  trans(k, drawPrev) {   // an astrolabe sweep: the new sky is revealed by a rotating sector
    const a = -Math.PI / 2 + easeOut(k) * TAU; ctx.save(); ctx.beginPath(); ctx.moveTo(540, 900); ctx.arc(540, 900, 2000, a, -Math.PI / 2 + TAU); ctx.closePath(); ctx.clip(); drawPrev(); ctx.restore();
    GAYA.line([[540, 900], [540 + Math.cos(a) * 1400, 900 + Math.sin(a) * 1400]], 4, GOLD, 1, .8); },
  post() {},
};
  return { CREAM, GAYA, GOLD, NAVY, NAVY2, RED, STARS, TEAL };
};
GAYA_PUSTAKA['sketchbook'] = () => {   // dari projects/lagu-nyangkut/
const GR = '#4A4744', ACC = '#E07A4F';
let GRAIN = null;
const GAYA = {
  ink: '#2E2C2A', hi: '#F4B183', card: '#FFFDF6',
  init() { GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 200; const q = GRAIN.getContext('2d'), im = q.createImageData(200, 200);
    for (let i = 0; i < 40000; i++) { const v = 225 + 30 * hash(i * .77 + 1); im.data[i * 4] = v; im.data[i * 4 + 1] = v; im.data[i * 4 + 2] = v - 4; im.data[i * 4 + 3] = 255; } q.putImageData(im, 0, 0); },
  shape(pts, col, id, o = {}) {   // light graphite hatch (or accent wash) + double sketchy contour that boils
    const p = pathOf(pts), b = bbox(pts), accent = col !== GR && !o.text;
    ctx.fillStyle = rgba(col, o.text ? .96 : accent ? .5 : .14); ctx.fill(p);
    if (!o.text && (o.hatch ?? true)) { ctx.save(); ctx.clip(p); ctx.strokeStyle = rgba(accent ? mixh(col, '#5A2A18', .3) : GR, accent ? .35 : .3); ctx.lineWidth = 2; ctx.beginPath();
      for (let x = b[0] - (b[3] - b[1]); x < b[2]; x += o.gap ?? 11) { ctx.moveTo(x, b[3]); ctx.lineTo(x + (b[3] - b[1]), b[1]); } ctx.stroke(); ctx.restore(); }
    for (let k = 0; k < (o.text ? 1 : 2); k++) sketch(pts, true, id * 3 + k, o.lw ?? 3, '#2E2C2A', k ? .35 : .85, k ? 2.2 : 1.1);
  },
  line(pts, lw, col = '#2E2C2A', id = 1, alpha = 1) { sketch(pts, false, id, lw, col, alpha, 1); },
  bg() {   // notebook page: blue rules + red margin
    ctx.fillStyle = '#FBF8EF'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(110,150,200,0.35)'; ctx.lineWidth = 2; for (let y = 200; y < H; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(220,90,90,0.4)'; ctx.beginPath(); ctx.moveTo(110, 0); ctx.lineTo(110, H); ctx.stroke();
  },
  trans(k, drawPrev) {   // page turn: the old page slides off to the left with a soft shadow at its edge
    const x = -easeIn(k) * (W + 80);
    ctx.save(); ctx.translate(x, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); drawPrev(); ctx.restore();
    const g = ctx.createLinearGradient(x + W, 0, x + W + 60, 0); g.addColorStop(0, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x + W, 0, 60, H);
  },
  post(t) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .35; ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; },
};
function sketch(pts, closed, id, lw, col, alpha, j) {   // a pencil stroke: jittered points, re-drawn 12×/s (line boil)
  const k = BOIL; ctx.strokeStyle = rgba(col, alpha); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const n = pts.length; pts.forEach(([x, y], i) => { const px = x + (hash(id * 31 + i * 7 + k * 101) - .5) * 2 * j, py = y + (hash(id * 17 + i * 5 + k * 59) - .5) * 2 * j; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  if (closed) ctx.closePath(); ctx.stroke();
}
  return { ACC, GAYA, GR, GRAIN };
};
GAYA_PUSTAKA['cat-air'] = () => {   // dari projects/paus-biru/
let GRAIN = null, BLOOM = null;
const INKW = '#2B3A4A';
const GAYA = {
  ink: INKW, hi: '#F2C26B', card: '#FFF9EE',
  init() {
    GRAIN = document.createElement('canvas'); GRAIN.width = GRAIN.height = 256; const q = GRAIN.getContext('2d'), im = q.createImageData(256, 256);
    for (let i = 0; i < 65536; i++) { const v = 215 + 40 * Math.pow(hash(i * .913 + 2), .7); im.data[i * 4] = v; im.data[i * 4 + 1] = v - 3; im.data[i * 4 + 2] = v - 8; im.data[i * 4 + 3] = 255; }
    q.putImageData(im, 0, 0);
    BLOOM = document.createElement('canvas'); BLOOM.width = W; BLOOM.height = H; const b = BLOOM.getContext('2d');   // pigment blooms (cauliflower marks) for the multiply pass
    for (let i = 0; i < 90; i++) { const x = hash(i) * W, y = hash(i + 7) * H, r = 60 + 220 * hash(i + 3), g = b.createRadialGradient(x, y, r * .6, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.85, `rgba(120,110,140,${.06 + .06 * hash(i + 5)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); b.fillStyle = g; b.fillRect(x - r, y - r, 2 * r, 2 * r); }
  },
  shape(pts, col, id, o = {}) {   // a wash: two offset translucent layers + darker pooled edge; no black outline
    const a = o.fill ?? .62, j = o.text ? 0 : 3;
    for (let k = 0; k < 2; k++) { const dx = (hash(id * 3 + k) - .5) * 2 * j, dy = (hash(id * 5 + k) - .5) * 2 * j;
      ctx.save(); ctx.translate(dx, dy); ctx.fillStyle = rgba(col, k ? a * .55 : a); ctx.fill(pathOf(pts)); ctx.restore(); }
    const p = pathOf(pts); ctx.strokeStyle = rgba(mixh(col, '#1B2638', .35), o.text ? .45 : .5); ctx.lineWidth = o.text ? 3 : 4; ctx.lineJoin = 'round'; ctx.stroke(p);
  },
  line(pts, lw, col = INKW, id, alpha = 1) { ctx.strokeStyle = rgba(col, alpha * .9); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.fillStyle = '#F7F2E7'; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) {   // a wet bloom spreads from the centre: the new scene bleeds in
    const r = easeOut(k) * 1400, P = []; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, rr2 = r * (1 + .08 * Math.sin(i * 3.7) + .05 * Math.sin(i * 7.1)); P.push([540 + Math.cos(a) * rr2, 900 + Math.sin(a) * rr2]); }
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip('evenodd'); drawPrev(); ctx.restore();
  },
  post(t) {
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .18; ctx.drawImage(BLOOM, 0, 0); ctx.globalAlpha = .55; ctx.fillStyle = ctx.createPattern(GRAIN, 'repeat'); ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  },
};
  return { BLOOM, GAYA, GRAIN, INKW };
};
GAYA_PUSTAKA['line-art'] = () => {   // dari projects/perut-bunyi/
const INK = '#28323C', PAPER = '#F6F4EE', GRID = 'rgba(70,110,150,0.10)';
const P = { pink: '#F4B7A8', pinkDk: '#E08A7A', mint: '#BFE3D0', sky: '#BFDDF2', sun: '#F7D98B', lilac: '#D7CCEB', red: '#E0605A', blue: '#5B8FC7', green: '#6DBE8A' };
const GAYA = {
  ink: INK, hi: '#F7D98B', card: '#FFFFFF',
  shape(pts, col, id, o = {}) { const p = pathOf(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line !== false) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 3.5; ctx.lineJoin = 'round'; ctx.stroke(p); } },
  line(pts, lw, col = INK, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = GRID; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } },
  trans(k, drawPrev) {   // a technical "section cut": the old drawing slides away along a dashed cut line
    const y = lerp(-100, H + 100, easeOut(k)); ctx.save(); ctx.beginPath(); ctx.rect(0, y, W, H); ctx.clip(); drawPrev(); ctx.restore();
    ctx.save(); ctx.setLineDash([22, 14]); GAYA.line([[0, y], [W, y]], 5, P.blue, 1, .9); ctx.restore();
  },
  post() {},
};
  return { GAYA, GRID, INK, P, PAPER };
};
GAYA_PUSTAKA['papan-gabus'] = () => {   // dari projects/post-it/
const CORK = '#C99A69', CORK2 = '#B7875A', INK = '#2B2420', YEL = '#FFE36E', YEL2 = '#F2CE4A', PINK = '#FF9EBB', BLUE = '#8FCFF5', GREEN = '#A6E3A0', RED = '#E5533D', WHITE = '#FFFCF4', SKIN = '#F2C29B', WOOD = '#8A5A3C';
let CORKTEX = null;
const GAYA = {
  ink: INK, hi: YEL, card: WHITE,
  init() { CORKTEX = document.createElement('canvas'); CORKTEX.width = 1080; CORKTEX.height = 1920; const q = CORKTEX.getContext('2d'); q.fillStyle = CORK; q.fillRect(0, 0, 1080, 1920);
    for (let i = 0; i < 9000; i++) { const x = hash(i) * 1080, y = hash(i + .5) * 1920, r = 1 + 3 * hash(i + .2); q.fillStyle = hash(i + .7) > .5 ? 'rgba(120,80,40,0.35)' : 'rgba(240,200,150,0.3)'; q.beginPath(); q.ellipse(x, y, r, r * .7, hash(i + .9) * 3, 0, TAU); q.fill(); }
    const g = q.createRadialGradient(540, 900, 300, 540, 900, 1200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,20,0,0.45)'); q.fillStyle = g; q.fillRect(0, 0, 1080, 1920); },
  shape(pts, col, id, o = {}) { const p = pathOf(pts); if (!o.text && o.shadow !== false) { ctx.save(); ctx.translate(4, 9); ctx.fillStyle = 'rgba(40,20,0,0.28)'; ctx.fill(p); ctx.restore(); } ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? 3; ctx.stroke(p); } if (o.text) { ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 2; ctx.stroke(p); } },
  line(pts, lw, col = INK, id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.drawImage(CORKTEX, 0, 0); },
  trans(k, drawPrev) { ctx.save(); const e = ease(k); ctx.translate(-W * e, 0); ctx.rotate(-.04 * e); drawPrev(); ctx.restore(); },   // the old sheet slides off the board
  post() {},
};
  return { BLUE, CORK, CORK2, CORKTEX, GAYA, GREEN, INK, PINK, RED, SKIN, WHITE, WOOD, YEL, YEL2 };
};
GAYA_PUSTAKA['manga'] = () => {   // dari projects/wkwk/
const INK = '#141414', PAPERC = '#FBFAF6';
let TONE = null, TONE2 = null;
const GAYA = {
  ink: INK, hi: '#F5C542', card: '#FFFFFF',
  init() {   // screentone patterns (dot grids), drawn once
    const mk = (sp, r) => { const c = document.createElement('canvas'); c.width = c.height = sp; const q = c.getContext('2d'); q.fillStyle = 'rgba(20,20,20,0.85)'; q.beginPath(); q.arc(sp / 2, sp / 2, r, 0, TAU); q.fill(); return ctx.createPattern(c, 'repeat'); };
    TONE = mk(12, 2.2); TONE2 = mk(9, 2.6);
  },
  shape(pts, col, id, o = {}) {
    const p = pathOf(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p);
    if (o.tone) { ctx.save(); ctx.clip(p); ctx.globalAlpha *= o.tone; ctx.fillStyle = TONE; ctx.fillRect(-3000, -3000, 6000, 6000); ctx.restore(); }
    if (o.line !== false) { ctx.strokeStyle = INK; ctx.lineWidth = o.lw ?? (o.text ? 4 : 5); ctx.lineJoin = 'round'; ctx.stroke(p); }
  },
  line(pts, lw, col = INK, id, alpha = 1) { ctx.strokeStyle = rgba(col, alpha); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { ctx.fillStyle = PAPERC; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) {   // manga page cut: a diagonal slash sweeps across; the old panel stays beyond it
    const x = lerp(-700, W + 700, easeOut(k)), P = [[x, -100], [W + 900, -100], [W + 900, H + 100], [x - 700, H + 100]];
    ctx.save(); ctx.clip(pathOf(P)); drawPrev(); ctx.restore();
    GAYA.line([[x, -100], [x - 700, H + 100]], 14, INK, 1, 1);
  },
  post(t) {},
};
  return { GAYA, INK, PAPERC, TONE, TONE2 };
};

GAYA_PUSTAKA['studio-gelap'] = () => {   // dari projects/anatomi-3d-contoh/
const INK = '#F4EDE6', BG1 = '#2B1E2A', BG2 = '#0F0B12';
const GAYA = {
  ink: '#22161E', hi: '#FFB36B', card: '#FFF4EA',
  shape(pts, col, id, o = {}) { const p = pathOf(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line !== false) { ctx.strokeStyle = '#22161E'; ctx.lineWidth = o.lw ?? 4; ctx.lineJoin = 'round'; ctx.stroke(p); } },
  line(pts, lw, col = '#22161E', id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg(t) { const g = ctx.createRadialGradient(540, 820, 80, 540, 900, 1200); g.addColorStop(0, BG1); g.addColorStop(1, BG2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) { ctx.save(); ctx.globalAlpha = 1 - ease(k); drawPrev(); ctx.restore(); },   // larut halus
  post() { const g = ctx.createRadialGradient(540, 960, 600, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
};
  return { GAYA };
};
GAYA_PUSTAKA['kosmik'] = () => {   // dari projects/cosmic-motion-contoh/
const GAYA = {
  ink: '#0A1030', hi: '#8FC8FF', card: '#EAF2FF',
  shape(pts, col, id, o = {}) { const p = pathOf(pts); ctx.fillStyle = rgba(col, o.fill ?? 1); ctx.fill(p); if (o.line !== false) { ctx.strokeStyle = '#0A1030'; ctx.lineWidth = o.lw ?? 4; ctx.lineJoin = 'round'; ctx.stroke(p); } },
  line(pts, lw, col = '#0A1030', id, a = 1) { ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(pathOf(pts, false)); },
  bg() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05081A'); g.addColorStop(1, '#0B0820'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  trans(k, drawPrev) { ctx.save(); ctx.globalAlpha = 1 - ease(k); drawPrev(); ctx.restore(); },
  post() { const g = ctx.createRadialGradient(540, 960, 650, 540, 960, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
};
  return { GAYA };
};

// ---------- palet standar per gaya (dipakai adegan.js & ikon.js) ----------
// aksen = warna utama penekanan, aksen2/aksen3 = pendamping, teks = warna teks tanpa kartu di atas latar, gelap = latar gelap?
const PAL_PUSTAKA = {
  'cukil-kayu':   { aksen: '#B5322B', aksen2: '#8C6A48', aksen3: '#E8B9A0', baik: '#5E7F4A', teks: '#1A1714', gelap: false },
  'microgame':    { aksen: '#FFD23F', aksen2: '#FF5DA2', aksen3: '#3EE6E0', baik: '#6EE06A', teks: '#FFFFFF', gelap: true },
  'flat-malam':   { aksen: '#FFB547', aksen2: '#5EC8FF', aksen3: '#FF8A5B', baik: '#7CE0B4', teks: '#FFFFFF', gelap: true },
  'peta-bintang': { aksen: '#E8C36A', aksen2: '#E06A4F', aksen3: '#5FB7B0', baik: '#5FB7B0', teks: '#F4EBD3', gelap: true },
  'sketchbook':   { aksen: '#E07A4F', aksen2: '#4F7FB8', aksen3: '#F4B183', baik: '#5E9E6E', teks: '#2E2C2A', gelap: false },
  'cat-air':      { aksen: '#E0786A', aksen2: '#5B93C7', aksen3: '#F2C26B', baik: '#6DAE8A', teks: '#2B3A4A', gelap: false },
  'line-art':     { aksen: '#E0605A', aksen2: '#5B8FC7', aksen3: '#F7D98B', baik: '#6DBE8A', teks: '#28323C', gelap: false },
  'papan-gabus':  { aksen: '#E5533D', aksen2: '#8FCFF5', aksen3: '#FFE36E', baik: '#A6E3A0', teks: '#2B2420', gelap: false },
  'manga':        { aksen: '#E0483E', aksen2: '#4A7BD0', aksen3: '#F5C542', baik: '#4FA36A', teks: '#141414', gelap: false },
  'studio-gelap': { aksen: '#FFB36B', aksen2: '#7FC8F8', aksen3: '#F4B7C5', baik: '#7CD992', teks: '#F4EDE6', gelap: true },
  'kosmik':       { aksen: '#8FC8FF', aksen2: '#C38BFF', aksen3: '#FFD27A', baik: '#7CE0B4', teks: '#EAF2FF', gelap: true },
};
// ---------- gaya dari pustaka skill (file .js dimuat otomatis saat dipilih) ----------
const _PC = { aksen: '#E2575B', aksen2: '#5B8FC7', aksen3: '#FFD36E', baik: '#6DBE8A', teks: '#2A1F2D', gelap: false };
const _MM = { aksen: '#E4572E', aksen2: '#3E7CB1', aksen3: '#F4D35E', baik: '#76B041', teks: '#1F1B1A', gelap: false };
const GAYA_SKILL = {   // nama: [file pustaka, () => GAYA, palet]
  'papercut-senja':  ['papercut', () => PC.gaya({ palet: 'senja' }), _PC],
  'papercut-laut':   ['papercut', () => PC.gaya({ palet: 'laut' }), _PC],
  'papercut-hutan':  ['papercut', () => PC.gaya({ palet: 'hutan' }), _PC],
  'papercut-permen': ['papercut', () => PC.gaya({ palet: 'permen' }), _PC],
  'papercut-malam':  ['papercut', () => PC.gaya({ palet: 'malam' }), { ..._PC, teks: '#FFF4E4', gelap: true }],
  'kolase-kraft':    ['campuran', () => MM.gaya({ latar: 'kraft' }), _MM],
  'kolase-koran':    ['campuran', () => MM.gaya({ latar: 'koran' }), _MM],
  'kolase-kotak':    ['campuran', () => MM.gaya({ latar: 'kotak' }), _MM],
  'kolase-garis':    ['campuran', () => MM.gaya({ latar: 'garis' }), _MM],
  'papan-tulis':     ['papantulis', () => WB.gaya(), { aksen: '#D93A3A', aksen2: '#1F5FBF', aksen3: '#F08A24', baik: '#2E9E4F', teks: '#222222', gelap: false }],
  'dokumenter-arsip':  ['dokumenter', () => DOK.gaya({ nada: 'arsip' }), { aksen: '#D8B26A', aksen2: '#B33A2E', aksen3: '#E9DFC8', baik: '#8FAF7A', teks: '#F3EFE6', gelap: true }],
  'dokumenter-modern': ['dokumenter', () => DOK.gaya({ nada: 'modern' }), { aksen: '#D8B26A', aksen2: '#B33A2E', aksen3: '#E9DFC8', baik: '#8FAF7A', teks: '#F3EFE6', gelap: true }],
  'infografis-gelap':  ['infografis', () => IG.gaya({ tema: 'gelap' }), { aksen: '#e76624', aksen2: '#338ced', aksen3: '#d28e05', baik: '#00a888', teks: '#F4F6FB', gelap: true }],
  'infografis-terang': ['infografis', () => IG.gaya({ tema: 'terang' }), { aksen: '#f47230', aksen2: '#257de0', aksen3: '#f2a600', baik: '#00b894', teks: '#1A1A22', gelap: false }],
  'kinetik':           ['kinetik', () => KT.gaya({ caption: true }), { aksen: '#FFD166', aksen2: '#EF476F', aksen3: '#7B5CFF', baik: '#06D6A0', teks: '#F5F2FF', gelap: true }],
};
GAYA_SKILL.papercut = GAYA_SKILL['papercut-senja'];
const SEMUA_GAYA = () => [...Object.keys(GAYA_PUSTAKA), ...Object.keys(GAYA_SKILL).filter(n => n !== 'papercut')];
function _muatSkrip(nama) { return new Promise((ok, gagal) => { const el = document.createElement('script'); el.src = (window.GAYA_DASAR || '../_bersama/') + nama + '.js';
  el.onload = ok; el.onerror = () => gagal(new Error('pustaka gaya tidak bisa dimuat: ' + el.src)); document.head.appendChild(el); }); }
let PAL = PAL_PUSTAKA['line-art'], GAYA_ISI = {};
// pakaiGaya('cat-air') → objek GAYA. Daftar semua gaya: SEMUA_GAYA(). Aturan §9: tidak boleh sama dengan video sebelumnya.
// Gaya skill (papercut-*, kolase-*, papan-tulis, dokumenter-*, infografis-*, kinetik) memuat file pustakanya sendiri;
// fungsi pustakanya (PC, MM, WB, DOK, IG, KT) bisa dipakai di adegan 'kustom' setelah window.ready.
function pakaiGaya(nama, o = {}) {
  if (GAYA_SKILL[nama]) {
    const [file, buat, pal] = GAYA_SKILL[nama]; PAL = { ...pal, ...o.pal };
    const wadah = { ink: '#222222', hi: pal.aksen3, card: '#FFFFFF', shape() {}, line() {}, bg() {}, post() {}, trans(k, lama) { lama(); } };
    window.ready = window.ready.then(async () => { const ada = { papercut: 'PC', campuran: 'MM', papantulis: 'WB', dokumenter: 'DOK', infografis: 'IG', kinetik: 'KT' }[file];
      if (!eval('typeof ' + ada + " !== 'undefined'")) await _muatSkrip(file); Object.assign(wadah, buat()); if (wadah.init) wadah.init(); return true; });
    return wadah;
  }
  if (!GAYA_PUSTAKA[nama]) throw new Error(`gaya "${nama}" tidak ada. Pilihan: ${SEMUA_GAYA().join(', ')}`);
  GAYA_ISI = GAYA_PUSTAKA[nama](); PAL = { ...PAL_PUSTAKA[nama], ...o.pal }; return GAYA_ISI.GAYA;
}
