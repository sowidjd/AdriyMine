// Tokoh 2D bergaris tepi tebal, digambar di canvas lalu dipasang di dunia 3D.
// Ruang desain 700 x 1200 (kaki di bawah, y ke bawah). Cahaya datang dari KIRI.
import * as THREE from 'three';

const INK = '#161414';
const LW = 11;               // tebal garis tepi (satuan desain)
export const DESIGN = { w: 700, h: 1200 };
const SCALE = 2;             // resolusi canvas = 2x desain

// arsiran searah cahaya: terang di kiri, gelap di kanan, sedikit gelap di bawah
function shade(g, path, box, strength = 1) {
  const [x0, y0, x1, y1] = box;
  g.save(); g.clip(path);
  let gr = g.createLinearGradient(x0, 0, x1, 0);
  gr.addColorStop(0, `rgba(255,236,200,${0.22 * strength})`);
  gr.addColorStop(0.45, 'rgba(255,236,200,0)');
  gr.addColorStop(0.62, 'rgba(70,35,55,0)');
  gr.addColorStop(1, `rgba(70,35,55,${0.34 * strength})`);
  g.fillStyle = gr; g.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  gr = g.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0.6, 'rgba(60,30,40,0)'); gr.addColorStop(1, `rgba(60,30,40,${0.18 * strength})`);
  g.fillStyle = gr; g.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  g.restore();
}
// garis pantul cahaya tipis di sisi kiri (rim light)
function rim(g, path, cx, r) {
  g.save(); g.clip(path);
  g.strokeStyle = 'rgba(255,240,215,0.55)'; g.lineWidth = 10;
  g.beginPath(); g.arc(cx + 8, 0, 0, 0, 0); g.restore();
}
function ink(g, path, w = LW) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(path); }
function part(g, path, fill, box, strength) {
  g.fillStyle = fill; g.fill(path); shade(g, path, box, strength); ink(g, path);
}
const ellipse = (cx, cy, rx, ry) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); return p; };

// badan lonjong (telur)
function eggPath(cx, top, bot, hw) {
  const p = new Path2D(); const mid = top + (bot - top) * 0.55;
  p.moveTo(cx, top);
  p.bezierCurveTo(cx + hw * 0.75, top, cx + hw, mid - (mid - top) * 0.45, cx + hw, mid);
  p.bezierCurveTo(cx + hw, mid + (bot - mid) * 0.55, cx + hw * 0.45, bot, cx, bot);
  p.bezierCurveTo(cx - hw * 0.45, bot, cx - hw, mid + (bot - mid) * 0.55, cx - hw, mid);
  p.bezierCurveTo(cx - hw, mid - (mid - top) * 0.45, cx - hw * 0.75, top, cx, top);
  return p;
}

// ---------- wajah ----------
function face(g, fx, fy, expr, look, lookY = 0) {
  const lx = look * 26;
  g.lineCap = 'round'; g.lineJoin = 'round';
  const ex = [fx - 64 + lx, fx + 64 + lx], ey = fy - 6;
  const pupil = (x, y, r = 13) => {
    g.fillStyle = INK; g.beginPath(); g.arc(x + look * 9, y + lookY * 8 + 3, r, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x + look * 9 - 4, y + lookY * 8 - 2, r * 0.3, 0, 7); g.fill();
  };
  const sclera = (x, y, rx = 30, ry = 35) => {
    g.fillStyle = '#fffdf8'; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
    g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  };
  const lid = (x, y, rx, ry, cover, skin) => {   // kelopak turun (cover 0..1)
    g.save(); g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.clip();
    g.fillStyle = skin; g.fillRect(x - rx - 2, y - ry - 2, rx * 2 + 4, ry * 2 * cover + 2); g.restore();
    g.lineWidth = 7; g.strokeStyle = INK; g.beginPath();
    const ly = y - ry + ry * 2 * cover; const half = Math.sqrt(Math.max(0, 1 - ((ly - y) / ry) ** 2)) * rx;
    g.moveTo(x - half - 3, ly); g.lineTo(x + half + 3, ly); g.stroke();
  };
  const brow = (x1, y1, x2, y2, bend = 0, w = 13) => {
    g.lineWidth = w; g.strokeStyle = INK; g.beginPath(); g.moveTo(x1, y1);
    g.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + bend, x2, y2); g.stroke();
  };
  const skin = '#f3ebdd';
  const mx = fx + lx * 1.1, my = fy + 82;

  if (expr === 'cemas') {
    for (const x of ex) { sclera(x, ey); pupil(x, ey, 12); }
    brow(ex[0] - 34, ey - 52, ex[0] + 26, ey - 72, -4);     // alis naik di tengah
    brow(ex[1] - 26, ey - 72, ex[1] + 34, ey - 52, -4);
    g.lineWidth = 7; g.beginPath(); g.moveTo(mx - 24, my);    // mulut bergelombang
    for (let i = 1; i <= 6; i++) g.lineTo(mx - 24 + i * 8, my + (i % 2 ? -7 : 0));
    g.stroke();
    // tetes keringat
    g.fillStyle = '#bfe6ff'; g.strokeStyle = INK; g.lineWidth = 6;
    const sx = fx + 150, sy = fy - 70; g.beginPath(); g.moveTo(sx, sy - 30);
    g.quadraticCurveTo(sx + 20, sy, sx, sy + 12); g.quadraticCurveTo(sx - 20, sy, sx, sy - 30); g.fill(); g.stroke();
  } else if (expr === 'kesal' || expr === 'curiga') {
    const cover = expr === 'kesal' ? [0.45, 0.45] : [0.55, 0.25];
    ex.forEach((x, i) => { sclera(x, ey, 31, 29); pupil(x, ey + 4, 11); lid(x, ey, 31, 29, cover[i], skin); });
    if (expr === 'kesal') {
      brow(ex[0] - 38, ey - 50, ex[0] + 30, ey - 30, 2, 15);
      brow(ex[1] - 30, ey - 30, ex[1] + 38, ey - 50, 2, 15);
    } else {
      brow(ex[0] - 38, ey - 42, ex[0] + 30, ey - 30, 0, 15);
      brow(ex[1] - 30, ey - 70, ex[1] + 38, ey - 58, -10, 15);
    }
    // kumis
    g.fillStyle = '#3b2a20'; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
    g.moveTo(mx, my - 22); g.bezierCurveTo(mx - 30, my - 40, mx - 62, my - 24, mx - 66, my - 4);
    g.bezierCurveTo(mx - 40, my - 14, mx - 18, my - 8, mx, my - 12);
    g.bezierCurveTo(mx + 18, my - 8, mx + 40, my - 14, mx + 66, my - 4);
    g.bezierCurveTo(mx + 62, my - 24, mx + 30, my - 40, mx, my - 22); g.fill(); g.stroke();
    g.lineWidth = 7; g.beginPath();
    if (expr === 'kesal') { g.moveTo(mx - 20, my + 18); g.quadraticCurveTo(mx, my + 10, mx + 20, my + 18); }
    else { g.moveTo(mx - 22, my + 14); g.lineTo(mx + 16, my + 8); }
    g.stroke();
  } else if (expr === 'kaget') {
    for (const x of ex) { sclera(x, ey, 33, 39); pupil(x, ey, 8); }
    brow(ex[0] - 32, ey - 72, ex[0] + 30, ey - 80, -14);
    brow(ex[1] - 30, ey - 80, ex[1] + 32, ey - 72, -14);
    g.fillStyle = '#5a2626'; g.beginPath(); g.ellipse(mx, my + 6, 16, 22, 0, 0, 7); g.fill();
    g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  }
  // pipi merona tipis
  g.fillStyle = 'rgba(240,140,120,0.18)';
  for (const x of [fx - 108 + lx, fx + 108 + lx]) { g.beginPath(); g.ellipse(x, fy + 52, 26, 14, 0, 0, 7); g.fill(); }
}

// ---------- pola kain ----------
function dotsPattern(g) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const p = c.getContext('2d');
  p.fillStyle = '#e8792f'; p.fillRect(0, 0, 64, 64); p.fillStyle = '#fff3e2';
  for (const [x, y] of [[16, 16], [48, 48]]) { p.beginPath(); p.arc(x, y, 6.5, 0, 7); p.fill(); }
  return g.createPattern(c, 'repeat');
}

// ---------- penyusun tokoh ----------
function legsAndArms(g, cx, bodyBot, armY, hw) {
  const legC = '#2a2420';
  for (const s of [-1, 1]) {
    const lp = new Path2D(); lp.roundRect(cx + s * 46 - 10, bodyBot - 20, 20, 1180 - bodyBot + 12, 10);
    g.fillStyle = legC; g.fill(lp); ink(g, lp, 6);
    const shoe = ellipse(cx + s * 46 + s * 10, 1172, 38, 17);
    g.fillStyle = '#2f2824'; g.fill(shoe); shade(g, shoe, [cx - 100, 1150, cx + 100, 1190]); ink(g, shoe, 8);
  }
}
function arm(g, x0, y0, x1, y1) {
  g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 34; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = '#2f2824'; g.lineWidth = 22; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
}
// bayangan kepala yang jatuh di badan
function headShadowOnBody(g, bodyPath, cx, y) {
  g.save(); g.clip(bodyPath); g.fillStyle = 'rgba(55,25,35,0.28)';
  g.beginPath(); g.ellipse(cx + 26, y, 210, 70, 0, 0, 7); g.fill(); g.restore();
}

function drawIbu(g, { expr = 'cemas', look = 0.6, back = false }) {
  const cx = 350;
  const teal = '#1f9e8f';
  const bodyTop = 600, bodyBot = 900, hw = 150;
  legsAndArms(g, cx, bodyBot);
  const body = eggPath(cx, bodyTop, bodyBot, hw);
  g.fillStyle = dotsPattern(g); g.fill(body); shade(g, body, [cx - hw, bodyTop, cx + hw, bodyBot]); ink(g, body);
  arm(g, cx - hw + 20, 720, cx - hw - 26, 820); arm(g, cx + hw - 20, 720, cx + hw + 26, 820);
  // jilbab: kerudung + jubah jadi SATU bentuk (tidak ada sambungan bertangga)
  const R = 228, hy = 330, a0 = Math.PI * 0.8, a1 = Math.PI * 0.2;   // titik lepas dari lingkaran kepala
  const jil = new Path2D();
  jil.moveTo(cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  jil.ellipse(cx, hy, R, R * 1.04, 0, a1, a0, true);                  // lewat atas kepala
  jil.bezierCurveTo(cx - 214, 560, cx - 228, 680, cx - 226, 762);       // sisi kiri melebar ke bawah
  jil.quadraticCurveTo(cx, 805, cx + 222, 760);                          // bawah membulat
  jil.bezierCurveTo(cx + 228, 680, cx + 214, 560, cx + Math.cos(a1) * R, hy + Math.sin(a1) * R * 1.04);
  jil.closePath();
  g.fillStyle = teal; g.fill(jil);
  shade(g, jil, [cx - 230, 90, cx + 230, 800], 1.1);
  ink(g, jil);
  // lipatan kain
  g.strokeStyle = 'rgba(15,60,55,0.55)'; g.lineWidth = 6;
  for (const [x0, x1] of [[-95, -150], [95, 150]]) { g.beginPath(); g.moveTo(cx + x0, 640); g.quadraticCurveTo(cx + (x0 + x1) / 2, 710, cx + x1, 765); g.stroke(); }
  if (back) return;
  const lx = look * 20;
  const fp = ellipse(cx + lx, 345, 172, 180);
  g.fillStyle = '#f3ebdd'; g.fill(fp); shade(g, fp, [cx - 172 + lx, 165, cx + 172 + lx, 525], 0.8); ink(g, fp, 9);
  face(g, cx + lx, 345, expr, look);
}

function drawBapak(g, { expr = 'kesal', look = -0.6, back = false }) {
  const cx = 350;
  const blue = '#2f6fd0', capBlue = '#2b55b5';
  const bodyTop = 560, bodyBot = 905, hw = 155;
  legsAndArms(g, cx, bodyBot);
  const body = eggPath(cx, bodyTop, bodyBot, hw);
  g.fillStyle = blue; g.fill(body);
  g.save(); g.clip(body); g.fillStyle = '#f0a321'; g.fillRect(cx - 200, 690, 400, 34); g.restore();
  headShadowOnBody(g, body, cx, 548);
  shade(g, body, [cx - hw, bodyTop, cx + hw, bodyBot]); ink(g, body);
  arm(g, cx - hw + 20, 690, cx - hw - 30, 790); arm(g, cx + hw - 20, 690, cx + hw + 30, 790);
  const lx = back ? 0 : look * 20;
  // rambut belakang
  const hair = ellipse(cx - lx * 0.3, 345, 200, 196);
  part(g, hair, '#4a3326', [cx - 200, 150, cx + 200, 540]);
  if (!back) {
    const head = ellipse(cx + lx, 352, 182, 186);
    part(g, head, '#f3ebdd', [cx - 182 + lx, 166, cx + 182 + lx, 538], 0.8);
    face(g, cx + lx, 368, expr, look);
  } else {
    // dari belakang: rambut menutup kepala, ada tengkuk
    const nape = new Path2D(); nape.moveTo(cx - 120, 470); nape.quadraticCurveTo(cx, 560, cx + 120, 470);
    g.strokeStyle = 'rgba(20,10,5,0.5)'; g.lineWidth = 6; g.stroke(nape);
  }
  // topi: kubah + lidah topi ke arah hadap
  const dome = new Path2D();
  dome.moveTo(cx - 205 + lx, 300); dome.bezierCurveTo(cx - 205 + lx, 120, cx + 205 + lx, 120, cx + 205 + lx, 300);
  dome.quadraticCurveTo(cx + lx, 270, cx - 205 + lx, 300); dome.closePath();
  part(g, dome, capBlue, [cx - 205, 140, cx + 205, 300]);
  g.strokeStyle = 'rgba(15,30,80,0.6)'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(cx + lx, 160); g.quadraticCurveTo(cx + lx - 6, 230, cx + lx, 285); g.stroke();
  g.fillStyle = '#1d3f8f'; g.beginPath(); g.arc(cx + lx, 158, 13, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  if (!back) {
    const dir = look < 0 ? -1 : 1;
    const brim = new Path2D();
    brim.moveTo(cx - 150 + lx, 292); brim.quadraticCurveTo(cx + dir * 120 + lx, 262, cx + dir * 270 + lx, 296);
    brim.quadraticCurveTo(cx + dir * 150 + lx, 332, cx - 150 + lx, 300); brim.closePath();
    part(g, brim, '#2a4fa8', [cx - 300, 260, cx + 300, 335]);
  }
}

const cache = new Map();
export function characterTexture(who, opts) {
  const key = who + JSON.stringify(opts);
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = DESIGN.w * SCALE; c.height = DESIGN.h * SCALE;
  const g = c.getContext('2d'); g.scale(SCALE, SCALE);
  (who === 'ibu' ? drawIbu : drawBapak)(g, opts);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  cache.set(key, t); return t;
}

// pasang tokoh sebagai papan tegak di dunia 3D (selalu menghadap kamera secara horizontal)
export function makeCharacter(scene, who, opts, { x, z, height = 1.85, groundY = 0.2 }) {
  const tex = characterTexture(who, opts);
  const w = height * DESIGN.w / DESIGN.h;
  const geo = new THREE.PlaneGeometry(w, height); geo.translate(0, height / 2 - height * (10 / DESIGN.h), 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, alphaToCoverage: true, color: '#fff3e6', side: THREE.DoubleSide });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, groundY, z); m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
  scene.add(m);
  // papan bayangan tak terlihat yang selalu menghadap matahari, supaya bayangan siluet utuh
  const caster = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, colorWrite: false, depthWrite: false, side: THREE.DoubleSide }));
  caster.position.copy(m.position); caster.castShadow = true; caster.customDepthMaterial = m.customDepthMaterial;
  scene.add(caster); m.castShadow = false;
  // bayangan kontak di bawah kaki
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.26), blobMat());
  blob.rotation.x = -Math.PI / 2; blob.position.set(x + 0.03, groundY + 0.004, z + 0.02); scene.add(blob);
  return { mesh: m, faceSun(sun) { caster.rotation.y = Math.atan2(sun.position.x - x, sun.position.z - z); }, face(cam) { m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); } };
}
let _blobMat;
function blobMat() {   // bayangan kontak: lonjong gelap yang memudar ke tepi (dihitung di shader)
  return _blobMat ??= new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 vUv; void main(){ float d = length((vUv - 0.5) * 2.); float a = pow(clamp(1. - d, 0., 1.), 1.3) * 0.9; gl_FragColor = vec4(0.12, 0.06, 0.04, a); }',
  });
}
