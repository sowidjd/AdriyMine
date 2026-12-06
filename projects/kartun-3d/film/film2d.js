// Perender film LATAR 2D ILUSTRASI (shots.js: export const SET = { mode: '2d', ... }). Antarmuka sama dengan film.js
// (window.setTimeline, window.renderFrame), jadi render-film.mjs & rakit.py tetap dipakai.
// Shot: latar: 'halaman' | 'ruang' | ... (lihat dunia2d.js LATAR), kamera: ['wide'|'mw'|'medium'|'closeup'|'reaction'|'ots'|'bebas', a, b],
// cam2d: { x, h, z, f, hy } untuk 'bebas'. Benda depan: mobil: [x, z, arah], motor: [[x, z, warna, arah], ...] (di SET atau shot).
import { proyektor, LATAR, mobil, motor, W, H } from './dunia2d.js';
import { draw as drawSisipan } from './sisipan.js';
import { drawHUD, hudState } from './hud.js';
import { drawCharacter, tinggiPapan, setGaya } from '../pustaka/tokoh2d.js';
import { KARAKTER } from '../pustaka/karakter.js';

const q = new URLSearchParams(location.search);
const EP = q.get('ep');
await document.fonts.load('900 40px Inter');
const { SHOTS, CAST, POS, SET } = await import(`../cerita/${EP}/shots.js`);
setGaya(SET?.gaya || 2);
const kanvas = document.createElement('canvas'); kanvas.width = W; kanvas.height = H; const g = kanvas.getContext('2d');
const lapis = document.createElement('canvas'); lapis.width = W; lapis.height = H; const gl = lapis.getContext('2d');   // latar (untuk diburamkan)
document.body.append(kanvas);

let TL = null;
window.setTimeline = (tl) => { TL = tl; };
const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const seedOf = (k) => [...k].reduce((a, c) => a + c.charCodeAt(0), 0);
function bicara(k, T) { for (const L of TL.lines) if (L.char === k && T >= L.start - 0.1 && T < L.start + L.env.length / TL.fps + 0.15) return (T - L.start); return null; }
function mouthAt(k, T) { for (const L of TL.lines) if (L.char === k && T >= L.start && T < L.start + L.env.length / TL.fps) return L.env[Math.floor((T - L.start) * TL.fps)] || 0; return 0; }
const tinggi = (k) => tinggiPapan(KARAKTER[CAST[k]]);
const kucing = (k) => KARAKTER[CAST[k]].jenis === 'kucing';
const kepala = (k) => tinggi(k) * (1190 - (kucing(k) ? 420 : 232)) / 1200;   // tinggi pusat wajah di atas tanah (m)

function camFor(S, at) {
  const [tipe, a, b] = S.kamera || ['wide'];
  if (tipe === 'bebas') {
    if (S.cam2d) return { blur: 0, ...S.cam2d };
    const [px, py, pz, tx, ty, tz, fov = 40] = S.cam || [0, 1.6, 6, 0, 1, -2];   // ubah kamera 3D lama ke kamera 2D
    const f = 960 / Math.tan(fov * Math.PI / 360);
    return { x: px + (tx - px) * 0.3, h: py, z: pz, f, hy: 960 - f * (ty - py) / Math.max(0.5, pz - tz), blur: 0 };
  }
  const A = at[a], hy = a ? kepala(a) : 1.5;
  switch (tipe) {
    case 'closeup':  return { x: A[0] + 0.05, h: hy - 0.1, z: A[1] + 1.35, f: 1500, hy: 860, blur: 3 };
    case 'reaction': return { x: A[0] - 0.22, h: hy - 0.08, z: A[1] + 1.5, f: 1500, hy: 860, blur: 3 };
    case 'medium':   return { x: A[0] + 0.15, h: hy - 0.3, z: A[1] + 2.9, f: 1500, hy: 760, blur: 1.5 };
    case 'ots': {
      const B = at[b];
      if (B && B[1] < A[1] - 0.3) { const s = Math.sign(B[0] - A[0]) || 1; return { x: A[0] + s * 0.25, h: kucing(b) ? kepala(a) - 0.2 : kepala(b) - 0.15, z: A[1] + 1.1, f: 1350, hy: 820, blur: 1.5, punggung: a }; }
    } // jatuh ke mw bila b tidak di belakang a
    case 'mw': {
      const B = at[b] || A, mx = (A[0] + B[0]) / 2, d = Math.max(4.0, Math.abs(A[0] - B[0]) * 1.9 + 2.6);
      return { x: mx, h: 1.35, z: Math.max(A[1], B[1]) + d, f: 1500, hy: 840, blur: 0.8 };
    }
    default: {   // wide
      const ks = Object.keys(S.tokoh || {}).filter((k) => at[k]), xs = ks.map((k) => at[k][0]), zs = ks.map((k) => at[k][1]);
      const cx = S.pusat ?? (xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0);
      return { x: cx, h: 1.5, z: (zs.length ? Math.max(...zs) : -2) + 4.9, f: 1450, hy: 960, blur: 0 };
    }
  }
}

function gambarTokoh(P, k, x, z, opts, naik = 0, goyang = 0) {
  const q = P.pt(x, 0, z); if (!q) return;
  const h = tinggi(k), s = P.s(z) * h / 1200;   // px layar per px desain
  if (s * 1200 > H * 8) return;
  g.save(); g.fillStyle = 'rgba(30,20,30,0.28)'; g.beginPath(); g.ellipse(q[0], q[1], 260 * s, 45 * s, 0, 0, 7); g.fill();
  g.translate(q[0], q[1] - naik * P.s(z)); g.rotate(goyang); g.scale(s, s); g.translate(-350, -1190);
  drawCharacter(g, CAST[k], opts); g.restore();
}

const latarOf = (S) => S.latar || (S.tempat === 'rumah' ? 'ruang' : SET.latar || 'halaman');
window.renderFrame = (idx, t) => {
  const S = SHOTS[idx], info = TL.shots[idx], T = info.start + t;
  if (S.sisipan) { drawSisipan(S.sisipan, g, t, info.dur, S); return kanvas.toDataURL('image/jpeg', 0.92); }
  const base = { ...POS[S.pos] };
  const tokoh = { ...(S.tokoh || {}) };
  const [tipe, ka, kb] = S.kamera || [];
  if (tipe === 'ots' && ka && kb) {   // dari balik bahu ka, menghadap kb: ka di depan kamera (punggung), kb di seberangnya
    if (!tokoh[ka]) tokoh[ka] = { expr: 'gugup' };
    const A = base[ka], B = base[kb];
    if (B[1] > A[1] - 1.2) { const s = Math.sign(B[0] - A[0]) || 1; base[kb] = [A[0] + s * 0.95, A[1] - 1.7]; }
  }
  const at = {}, hop = {}, wob = {}, jln = {};
  for (const k of Object.keys(tokoh)) {
    let [x, z] = base[k]; let h = 0, w = 0, lk = null; const gr = S.gerak?.[k];
    if (gr) {
      const [t0, t1] = gr.t, e = ease((t - t0) / Math.max(0.01, Math.min(t1, info.dur) - t0));
      const jalan = t >= t0 && t <= Math.min(t1, info.dur);
      if (gr.dari) { x = gr.dari[0] + (x - gr.dari[0]) * e; z = gr.dari[1] + (z - gr.dari[1]) * e; }
      if (gr.ke) { x = x + (gr.ke[0] - x) * e; z = z + (gr.ke[1] - z) * e; }
      if (jalan) { const f = gr.lari ? 9 : 6; h = Math.abs(Math.sin(t * f)) * (gr.lari ? 0.07 : 0.035); w = Math.sin(t * f) * (gr.lari ? 0.05 : 0.025); lk = t * f; }
    }
    at[k] = [x, z]; hop[k] = h; wob[k] = w; jln[k] = lk;
  }
  const cam = camFor(S, { ...base, ...at });
  cam.f *= 1 + 0.04 * (t / Math.max(info.dur, 0.1));                       // dorong pelan
  if (S.fx?.includes('zoom')) cam.f *= 1 + 0.22 * ease(t / 0.22);
  if (S.fx?.includes('goyang')) { const s = 0.02 * Math.max(0, 1 - t / 0.9); cam.x += Math.sin(t * 61) * s; cam.h += Math.cos(t * 53) * s; }
  // latar (diburamkan sedikit untuk shot dekat)
  const Pl = proyektor(gl, cam); Pl.opsi = SET || {};
  LATAR[latarOf(S)](Pl, S.waktu || 'sore');
  g.filter = cam.blur ? `blur(${cam.blur}px)` : 'none'; g.drawImage(lapis, 0, 0); g.filter = 'none';
  // benda depan + tokoh, diurutkan dari jauh ke dekat
  const P = proyektor(g, cam); const isi = [];
  const mb = S.mobil ?? SET.mobil; if (mb && latarOf(S) === 'halaman') isi.push([mb[1], () => mobil(P, mb[0], mb[1], mb[2] ?? 1)]);
  for (const m of S.motor ?? SET.motor ?? []) if (latarOf(S) === 'halaman') isi.push([m[1], () => motor(P, m[0], m[1], m[2], m[3] ?? 1)]);
  for (const k of Object.keys(at)) {
    const st = tokoh[k];
    let look = st.look; if (look === undefined) { const spk = info.speaker, sp = spk && spk !== k && at[spk] ? at[spk] : null; look = sp ? Math.sign(sp[0] - at[k][0]) * 0.6 : 0.3; }
    const m = S.diam ? 0 : mouthAt(k, T), sd = seedOf(k), blink = !st.kedip && ((T + sd * 0.37) % 3.4) < 0.13;
    const tb = S.diam ? null : bicara(k, T);
    let gestur = 0, tilt = st.tilt || 0;
    if (tb != null) { gestur = st.tangan === false ? 0 : Math.max(0, Math.sin(tb * 2.2 + sd) * 0.6 + 0.35) * Math.min(1, tb * 3); tilt += Math.sin(tb * 6.5) * 3.2; }
    else tilt += Math.sin(T * 0.9 + sd) * 1.6;
    if (st.look === undefined && tb == null) look += Math.sin(T * 0.5 + sd) * 0.15;   // melirik pelan
    const opts = { langkah: jln[k], gestur, expr: st.expr || 'gugup', pose: st.pose || 'diam', look, lookY: st.lookY || 0, tilt, back: !!st.back || cam.punggung === k, mulut: m, kedip: st.kedip || blink, ...(st.pegang ? { pegang: st.pegang } : {}) };
    const napas = Math.sin(T * 2.1 + sd) * 0.006;
    const goy = wob[k] + (jln[k] == null ? Math.sin(T * 1.3 + sd) * 0.012 + (tb != null ? Math.sin(tb * 3.1) * 0.015 : 0) : 0);
    isi.push([at[k][1], () => gambarTokoh(P, k, at[k][0], at[k][1], opts, hop[k] + napas, goy)]);
  }
  isi.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  // warna senja + sudut gelap halus
  if ((S.waktu || 'sore') === 'sore') { g.fillStyle = 'rgba(255,150,90,0.06)'; g.fillRect(0, 0, W, H); }
  if (S.waktu === 'malam') { g.fillStyle = 'rgba(30,40,90,0.28)'; g.fillRect(0, 0, W, H); }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(20,10,20,0)'); v.addColorStop(1, 'rgba(20,10,20,0.35)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  if (S.fx?.includes('kenang')) { g.filter = 'sepia(0.85)'; g.drawImage(kanvas, 0, 0); g.filter = 'none'; }
  const hs = hudState(SHOTS, TL, idx, t); if (hs) drawHUD(g, hs);
  return kanvas.toDataURL('image/jpeg', 0.92);
};
window.__ready = true;
