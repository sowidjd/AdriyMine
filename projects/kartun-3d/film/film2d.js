// Perender film LATAR 2D ILUSTRASI (shots.js: export const SET = { mode: '2d', ... }). Antarmuka sama dengan film.js
// (window.setTimeline, window.renderFrame), jadi render-film.mjs & rakit.py tetap dipakai.
// Shot: latar: 'halaman' | 'ruang' | ... (lihat dunia2d.js LATAR), kamera: ['wide'|'mw'|'medium'|'closeup'|'reaction'|'ots'|'bebas', a, b],
// cam2d: { x, h, z, f, hy } untuk 'bebas'. Benda depan: mobil: [x, z, arah], motor: [[x, z, warna, arah], ...] (di SET atau shot).
import { proyektor, LATAR, mobil, motor, DEPAN, W, H, setKertas } from './dunia2d.js';
import { draw as drawSisipan } from './sisipan.js';
import { drawHUD, hudState } from './hud.js';
import { drawCharacter, tinggiPapan, setGaya } from '../pustaka/tokoh2d.js';
import { KARAKTER } from '../pustaka/karakter.js';

const q = new URLSearchParams(location.search);
const EP = q.get('ep');
await document.fonts.load('900 40px Inter');
const { SHOTS, CAST, POS, SET } = await import(`../cerita/${EP}/shots.js`);
setGaya(SET?.gaya || 2);
// GAYA KERTAS POTONG (eksperimen): SET.kertas = true atau ?kertas=1. Tokoh berpinggir kertas putih + bayangan,
// latar berlapis kertas (bayangan tiap bidang, garis tipis), tekstur serat kertas, gerak stop motion 12 gambar/detik.
const KERTAS = !!(SET?.kertas || q.get('kertas')); setKertas(KERTAS);
const mkC = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
const [cutC, cutG] = mkC(), [wC, wG] = mkC(), [dilC, dilG] = mkC(), [seratC, seratG] = mkC();
if (KERTAS) { let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  seratG.fillStyle = '#f3ead8'; seratG.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { seratG.fillStyle = `rgba(${120 + rnd() * 60},${100 + rnd() * 50},${70 + rnd() * 40},${0.05 + rnd() * 0.12})`; seratG.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 3, 1 + rnd() * 3); }
  seratG.lineCap = 'round'; for (let i = 0; i < 700; i++) { const x = rnd() * W, y = rnd() * H, a = rnd() * 6.3, l = 8 + rnd() * 30; seratG.strokeStyle = `rgba(150,125,90,${0.08 + rnd() * 0.12})`; seratG.lineWidth = 0.8 + rnd(); seratG.beginPath(); seratG.moveTo(x, y); seratG.quadraticCurveTo(x + Math.cos(a + 0.5) * l / 2, y + Math.sin(a + 0.5) * l / 2, x + Math.cos(a) * l, y + Math.sin(a) * l); seratG.stroke(); } }
function seratKertas() { if (!KERTAS) return; g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.8; g.drawImage(seratC, 0, 0); g.restore(); }
let gc = null;   // kanvas tujuan gambarTokoh (kanvas potongan saat gaya kertas)
let goyKertas = [0, 0, 0];   // getaran stop motion per gambar
const kanvas = document.createElement('canvas'); kanvas.width = W; kanvas.height = H; const g = kanvas.getContext('2d'); window.__g = g;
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
    case 'ecu':      return { x: A[0], h: hy - 0.02, z: A[1] + (kucing(a) ? 0.42 : 0.62), f: 1500, hy: 900, blur: 5 };
    case 'closeup':  return { x: A[0] + 0.05, h: hy - 0.1, z: A[1] + 1.35, f: 1500, hy: 860, blur: 3 };
    case 'reaction': return { x: A[0] - 0.22, h: hy - 0.08, z: A[1] + 1.5, f: 1500, hy: 860, blur: 3 };
    case 'medium':   return { x: A[0] + 0.15, h: hy - 0.3, z: A[1] + 2.9, f: 1500, hy: 760, blur: 1.5 };
    case 'ots': {
      const B = at[b];
      if (B && B[1] < A[1] - 0.3) { const s = Math.sign(B[0] - A[0]) || 1; const dB = A[1] + 1.1 - B[1], cx = B[0] - s * 110 * dB / 1350; return { x: A[0] + s * Math.min(0.38, Math.max(0.28, (cx - A[0]) * s)), h: kucing(b) ? kepala(a) - 0.2 : kepala(b) - 0.15, z: A[1] + 1.1, f: 1350, hy: 820, blur: 1.5, punggung: a }; }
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

function gambarTokoh(P, k, x, z, opts, naik = 0, goyang = 0, sq = 0) {
  const g = gc || window.__g; const q = P.pt(x, 0, z); if (!q) return;
  const h = tinggi(k), s = P.s(z) * h / 1200;   // px layar per px desain
  if (s * 1200 > H * 8) return;
  g.save(); if (!KERTAS) { g.fillStyle = 'rgba(30,20,30,0.28)'; g.beginPath(); g.ellipse(q[0], q[1], 260 * s * (1 + sq), 45 * s, 0, 0, 7); g.fill(); }
  g.translate(q[0] + goyKertas[0], q[1] - naik * P.s(z) + goyKertas[1]); g.rotate(goyang + goyKertas[2]); g.scale(s * (1 + sq * 0.5), s * (1 - sq)); g.translate(-350, -1190);   // squash (+) & stretch (-) bertumpu di kaki
  drawCharacter(g, CAST[k], opts); g.restore();
}
// rata-rata selubung suara tokoh k dalam jendela [T-w, T] (0..1): tenaga bicara untuk gestur & anggukan
function tenaga(k, T, w = 0.35) {
  for (const L of TL.lines) {
    if (L.char !== k) continue; const i1 = Math.floor((T - L.start) * TL.fps), i0 = Math.floor((T - w - L.start) * TL.fps);
    if (i1 < 0 || i0 >= L.env.length) continue;
    let s = 0, n = 0; for (let i = Math.max(0, i0); i <= Math.min(L.env.length - 1, i1); i++) { s += L.env[i]; n++; } return n ? s / n / 2 : 0;
  }
  return 0;
}
// kunci gerak: S.kunci = { nisa: [[detik, {expr, pose, look, ...}], ...] } -> keadaan tokoh pada detik t, plus waktu sejak kunci terakhir
function keadaan(S, k, t, dasar) {
  let st = { ...dasar }, sejak = 99, look0 = null, tl = 0;
  for (const [tk, ub] of S.kunci?.[k] || []) if (t >= tk) { if (ub.look !== undefined) { look0 = st.look; tl = tk; } st = { ...st, ...ub }; sejak = t - tk; }
  if (look0 !== null && look0 !== undefined && st.look !== undefined) { const e = ease((t - tl) / 0.35); st.look = look0 + (st.look - look0) * e; }   // kepala menoleh dengan ease
  return [st, sejak];
}
// pantulan berpegas setelah suatu kejadian (overlap/follow through): 0 -> puncak -> meredam
const pegas = (dt, kuat = 1, f = 14, redam = 6) => (dt < 0 || dt > 1.2 ? 0 : Math.sin(dt * f) * Math.exp(-dt * redam) * kuat);

const latarOf = (S) => S.latar || (S.tempat === 'rumah' ? 'ruang' : SET.latar || 'halaman');
window.renderFrame = (idx, t) => {
  if (KERTAS) t = Math.floor(t * 12 + 1e-6) / 12;   // stop motion: tiap gambar ditahan 2 frame
  const S = SHOTS[idx], info = TL.shots[idx], T = info.start + t;
  if (S.sisipan) { drawSisipan(S.sisipan, g, t, info.dur, S); seratKertas(); return kanvas.toDataURL('image/jpeg', 0.92); }
  const base = { ...POS[S.pos] };
  const tokoh = { ...(S.tokoh || {}) };
  const [tipe, ka, kb] = S.kamera || [];
  if (tipe === 'ots' && ka && kb) {   // dari balik bahu ka, menghadap kb: ka di depan kamera (punggung), kb di seberangnya
    if (!tokoh[ka]) tokoh[ka] = { expr: 'gugup' };
    const A = base[ka], B = base[kb];
    const s = Math.sign(B[0] - A[0]) || 1;
    if (B[1] > A[1] - 1.2) base[kb] = [A[0] + s * 0.62, A[1] - 1.6];
    else if (Math.abs(B[0] - A[0]) > 0.9) base[kb] = [A[0] + s * 0.7, B[1]];   // rapatkan supaya keduanya masuk bingkai
  }
  const at = {}, hop = {}, wob = {}, jln = {}, sqs = {}, arah = {}, lajuOf = {};
  for (const k of Object.keys(tokoh)) {
    let [x, z] = base[k]; let h = 0, w = 0, lk = null, sq = 0, ar = 0, laju = 0;
    const segs = S.gerak?.[k] ? [].concat(S.gerak[k]) : [];   // satu gerak atau rangkaian gerak berurutan
    if (segs.length) {
      const x0 = x, z0 = z;
      const p = (tt) => { let c = [x0, z0]; for (const sg of segs) { const D = Math.max(0.01, Math.min(sg.t[1], info.dur) - sg.t[0]), e = ease((tt - sg.t[0]) / D);
        if (sg.dari) c = [sg.dari[0] + (c[0] - sg.dari[0]) * e, sg.dari[1] + (c[1] - sg.dari[1]) * e]; if (sg.ke) c = [c[0] + (sg.ke[0] - c[0]) * e, c[1] + (sg.ke[1] - c[1]) * e]; } return c; };
      const now = p(t), nxt = p(t + 0.04); laju = (nxt[0] - now[0]) / 0.04; ar = Math.sign(laju) || Math.sign((nxt[1] - now[1]) * 0);
      [x, z] = now;
      const aktif = segs.find((sg) => t >= sg.t[0] && t <= Math.min(sg.t[1], info.dur));
      const habis = segs.filter((sg) => t > Math.min(sg.t[1], info.dur) && Math.min(sg.t[1], info.dur) < info.dur).pop();
      const mulai = segs.find((sg) => t < sg.t[0] && t > sg.t[0] - 0.22);
      if (aktif) { const f = aktif.lari ? 9 : 6, t0 = aktif.t[0]; h = Math.abs(Math.sin((t - t0) * f)) * (aktif.lari ? 0.07 : 0.035); lk = (t - t0) * f; w = Math.sin((t - t0) * f) * (aktif.lari ? 0.03 : 0.015) + Math.max(-0.12, Math.min(0.12, laju * (aktif.lari ? 0.03 : 0.02))); jln[k + ':seg'] = aktif; }
      else if (mulai) sq = 0.07 * Math.sin((t - mulai.t[0] + 0.22) / 0.22 * Math.PI);   // ancang-ancang: merendah sebelum berangkat
      else if (habis) { const te = Math.min(habis.t[1], info.dur), arahLalu = Math.sign(p(te)[0] - p(te - 0.1)[0]); sq = pegas(t - te, 0.06, 13, 5); w += -arahLalu * pegas(t - te, 0.05, 9, 5); }   // mengerem: memantul & condong balik
    }
    at[k] = [x, z]; hop[k] = h; wob[k] = w; jln[k] = lk; sqs[k] = sq; arah[k] = ar; lajuOf[k] = laju;
  }
  const posKam = { ...base };   // kamera dibingkai dari posisi tetap: posisi akhir 'dari', atau pindah seketika (gerak <= 0.05 dtk)
  for (const k of Object.keys(tokoh)) for (const sg of S.gerak?.[k] ? [].concat(S.gerak[k]) : []) if (sg.ke && sg.t[1] - sg.t[0] <= 0.05) posKam[k] = sg.ke;
  const cam = camFor(S, S.ikut ? { ...base, ...at } : posKam);   // kamera dibingkai dari posisi akhir (stabil), kecuali S.ikut
  cam.f *= 1 + 0.04 * (t / Math.max(info.dur, 0.1));                       // dorong pelan
  if (S.fx?.includes('zoom')) cam.f *= 1 + 0.22 * ease(t / 0.22);
  if (S.fx?.includes('goyang')) { const s = 0.02 * Math.max(0, 1 - t / 0.9); cam.x += Math.sin(t * 61) * s; cam.h += Math.cos(t * 53) * s; }
  const Pl = proyektor(gl, cam); Pl.opsi = { ...(SET || {}), ...(S.opsi || {}) }; Pl.t = t; Pl.dur = info.dur;
  LATAR[latarOf(S)](Pl, S.waktu || 'sore');
  g.filter = cam.blur ? `blur(${cam.blur}px)` : 'none'; g.drawImage(lapis, 0, 0); g.filter = 'none';
  const P = proyektor(g, cam); const isi = [];
  const mb = S.mobil ?? SET.mobil; if (mb && latarOf(S) === 'halaman') isi.push([mb[1], () => mobil(P, mb[0], mb[1], mb[2] ?? 1)]);
  for (const m of S.motor ?? SET.motor ?? []) if (latarOf(S) === 'halaman') isi.push([m[1], () => motor(P, m[0], m[1], m[2], m[3] ?? 1)]);
  for (const [jenis, ...arg] of S.depan || []) isi.push([arg[jenis === 'jemuran' ? 2 : 1], () => DEPAN[jenis](P, ...arg)]);   // benda yang bisa menutupi tokoh
  const spk = info.speaker;
  for (const k of Object.keys(at)) {
    if (k.includes(':')) continue;
    const [st, sejak] = keadaan(S, k, t, tokoh[k]), sd = seedOf(k), kc = kucing(k);
    if (st.hilang) continue;   // tokoh keluar bingkai / masuk lubang
    let look = st.look; if (look === undefined) { const sp = spk && spk !== k && at[spk] ? at[spk] : null; look = sp ? Math.sign(sp[0] - at[k][0]) * 0.6 : 0.3; }
    const m = S.diam ? 0 : mouthAt(k, T), blink = !st.kedip && ((T + sd * 0.37) % 3.4) < 0.13;
    const tb = S.diam ? null : bicara(k, T), en = tb != null ? tenaga(k, T) : 0, en2 = tb != null ? tenaga(k, T, 0.12) : 0;
    let gestur = 0, tilt = st.tilt || 0, sq = sqs[k] + pegas(sejak, 0.05, 15, 7);   // ganti ekspresi/pose = sentakan kecil (reaksi)
    if (tb != null) { gestur = st.tangan === false ? 0 : Math.min(1, Math.max(0, (en - 0.12) * 2.6)); tilt += (en2 - en) * 14 + Math.sin(tb * 1.7 + sd) * 1.5; }   // tangan naik pada kata bertenaga, kepala mengangguk pada tekanan
    else tilt += Math.sin(T * 0.9 + sd) * 1.4;
    if (st.look === undefined && tb == null) look += Math.sin(T * 0.5 + sd) * 0.12;
    let opts;
    if (kc) {   // Oyen: perilaku kucing otomatis
      const gr = jln[k + ':seg'] || {}, gerak = jln[k] != null;
      let pose = st.pose && st.pose !== 'diam' ? st.pose : 'duduk';
      if (gerak) pose = gr.mundur ? 'takut' : gr.lari ? 'lari' : 'jalan';
      const dengar = spk && spk !== k && at[spk] ? Math.sign(at[spk][0] - at[k][0]) * 0.7 : 0;
      const kedut = ((T * 0.7 + sd) % 4.1) < 0.18 ? 1 : 0;
      opts = { pose, t: T, fase: jln[k] ?? 0, arah: gerak && !gr.mundur ? arah[k] || look : (st.arah ?? look), look: gerak ? (arah[k] || 1) * 0.5 : look, lookY: st.lookY || 0,
        expr: st.expr || 'senang', ekor: st.ekor, desis: !!st.desis, telinga: { putar: st.telinga?.putar ?? dengar, kedut, rebah: st.telinga?.rebah ?? (st.desis ? 1 : 0) },
        miring: tilt * 1.5, angguk: 0, sq: st.sq || 0, mulut: m, kedip: st.kedip || blink, back: !!st.back || cam.punggung === k, ...(st.pegang ? { pegang: st.pegang } : {}) };
      if (st.desis) sq += 0.04 + Math.sin(T * 30) * 0.01;
    } else {
      opts = { langkah: jln[k], gestur, expr: st.expr || 'gugup', pose: st.pose || 'diam', look, lookY: st.lookY || 0, tilt, back: !!st.back || cam.punggung === k, mulut: m, kedip: st.kedip || blink, ...(st.pegang ? { pegang: st.pegang } : {}), ...(st.duduk ? { duduk: true } : {}) };
    }
    const napas = Math.sin(T * 2.1 + sd) * 0.006;
    const goy = wob[k] + (st.condong || 0) + (jln[k] == null ? Math.sin(T * 1.3 + sd) * 0.01 : 0) + (st.gemetar ? Math.sin(T * 47) * 0.012 : 0);
    const alfa = st.alpha;   // tokoh samar (bayangan/arwah)
    const turun = st.turun || 0;
    isi.push([at[k][1], () => {
      const tg = KERTAS ? cutG : g; if (KERTAS) { cutG.setTransform(1, 0, 0, 1, 0, 0); cutG.clearRect(0, 0, W, H); const n = Math.floor(T * 12) + sd * 7; goyKertas = [Math.sin(n * 12.9898) * 2.2, Math.cos(n * 78.233) * 2.2, Math.sin(n * 3.7) * 0.006]; }
      gc = tg; tg.save(); if (turun) { const q0 = P.pt(at[k][0], 0, at[k][1]); if (q0) { tg.beginPath(); tg.rect(0, 0, W, q0[1] + 6); tg.clip(); } }
      if (!KERTAS && alfa != null) tg.globalAlpha = alfa;
      gambarTokoh(P, k, at[k][0], at[k][1], opts, hop[k] + napas - (st.turun || 0) * tinggi(k), goy, sq + (st.sq && !kc ? st.sq : 0)); tg.restore(); gc = null; goyKertas = [0, 0, 0];
      if (KERTAS) {   // potongan kertas: siluet putih yang dilebarkan + bayangan jatuh, lalu tokoh di atasnya
        const sk = Math.max(3, Math.min(10, P.s(at[k][1]) * 0.012));
        wG.globalCompositeOperation = 'copy'; wG.drawImage(cutC, 0, 0); wG.globalCompositeOperation = 'source-in'; wG.fillStyle = '#fbf6ea'; wG.fillRect(0, 0, W, H); wG.globalCompositeOperation = 'source-over';
        dilG.clearRect(0, 0, W, H); for (let a = 0; a < 12; a++) dilG.drawImage(wC, Math.cos(a / 12 * 6.283) * sk, Math.sin(a / 12 * 6.283) * sk);
        g.save(); if (alfa != null) g.globalAlpha = alfa; g.shadowColor = 'rgba(40,25,10,0.45)'; g.shadowBlur = sk * 1.6; g.shadowOffsetX = sk * 1.1; g.shadowOffsetY = sk * 1.6; g.drawImage(dilC, 0, 0); g.shadowColor = 'transparent'; g.drawImage(cutC, 0, 0); g.restore();
      }
    }]);
  }
  isi.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  if ((S.waktu || 'sore') === 'sore') { g.fillStyle = 'rgba(255,150,90,0.06)'; g.fillRect(0, 0, W, H); }
  if (S.waktu === 'malam') { g.fillStyle = 'rgba(30,40,90,0.28)'; g.fillRect(0, 0, W, H); }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(20,10,20,0)'); v.addColorStop(1, 'rgba(20,10,20,0.35)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  if (S.fx?.includes('putih')) { g.fillStyle = `rgba(255,252,240,${ease((t - (info.dur - 1.6)) / 1.4)})`; g.fillRect(0, 0, W, H); }
  if (S.fx?.includes('kenang')) { g.filter = 'sepia(0.85)'; g.drawImage(kanvas, 0, 0); g.filter = 'none'; }
  if (S.live) {   // siaran langsung pemuda: lencana LIVE + penonton naik (popularitas Oyen)
    const n = Math.round(S.live[0] + (S.live[1] - S.live[0]) * ease(t / info.dur)), x = 600, y = 440;
    g.save(); g.fillStyle = '#ff2d55'; g.beginPath(); g.roundRect(x, y, 150, 64, 14); g.fill(); g.fillStyle = 'rgba(0,0,0,0.6)'; g.beginPath(); g.roundRect(x + 160, y, 260, 64, 14); g.fill();
    g.fillStyle = '#fff'; g.font = '900 38px Inter, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText('● LIVE', x + 75, y + 33); g.fillText('👁 ' + n.toLocaleString('id-ID'), x + 290, y + 33); g.restore();
  }
  if (S.komentar) {   // komentar live/video muncul satu per satu (kiri, di atas subtitle): [mulai, nama, isi, sorot]
    const tampil = S.komentar.filter((c) => t >= c[0]).slice(-4);
    tampil.forEach(([t0, nama, isi, sorot], i) => {
      const a = Math.min(1, (t - t0) / 0.25), y = 1180 - (tampil.length - 1 - i) * 118 + (1 - a) * 30;
      g.save(); g.globalAlpha = a; g.font = '800 32px Inter, sans-serif'; const w = Math.min(820, Math.max(g.measureText(isi).width, 200) + 130);
      g.fillStyle = sorot ? 'rgba(255,214,60,0.96)' : 'rgba(0,0,0,0.55)'; g.beginPath(); g.roundRect(50, y, w, 100, 50); g.fill();
      if (sorot) { g.lineWidth = 6; g.strokeStyle = '#111'; g.stroke(); }
      g.fillStyle = ['#ff6fa8', '#5fa8d3', '#f08a24', '#7dcf7d'][i % 4]; g.beginPath(); g.arc(100, y + 50, 32, 0, 7); g.fill();
      g.textBaseline = 'middle'; g.textAlign = 'left';
      g.fillStyle = sorot ? '#5a3a00' : '#ffd34a'; g.font = '700 24px Inter, sans-serif'; g.fillText(nama, 148, y + 30);
      g.fillStyle = sorot ? '#111' : '#fff'; g.font = `800 ${sorot ? 32 : 30}px Inter, sans-serif`; g.fillText(isi, 148, y + 68, w - 170);
      g.restore();
    });
  }
  seratKertas();
  const hs = hudState(SHOTS, TL, idx, t); if (hs) drawHUD(g, hs);
  return kanvas.toDataURL('image/jpeg', 0.92);
};
window.__ready = true;
