// SISIPAN EPISODE 05 "Semua Orang Mengenal Saya, Kecuali Saya Sendiri" (layar penuh 1080x1920).
// Dipanggil lewat sisipan.js (KHUSUS). S = shot (parameter tambahan: S.rekaman, S.part).
import { drawCharacter } from '../pustaka/tokoh2d.js';
const W = 1080, H = 1920, INK = '#161414';
const ez = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
let r0 = 1; const seed = (s) => { r0 = s; }; const rnd = () => ((r0 = (r0 * 9301 + 49297) % 233280) / 233280);
const garis = (g, p, w = 8) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p); };
function tulis(g, s, x, y, size, warna, { w = 900, align = 'center', stroke = 0, font = 'Inter, sans-serif' } = {}) {
  g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = '#000'; g.strokeText(s, x, y); } g.fillStyle = warna; g.fillText(s, x, y);
}
const TANGAN = '"Segoe Print", "Comic Sans MS", "DejaVu Sans", cursive';
function vignet(g, a = 0.6) { const v = g.createRadialGradient(W / 2, H / 2, H * 0.22, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function papanKayu(g, warna = '#6e5038') { g.fillStyle = warna; g.fillRect(0, 0, W, H); seed(4); for (let x = 0; x < W; x += 120) { g.fillStyle = 'rgba(20,10,4,0.45)'; g.fillRect(x, 0, 6, H); for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(30,15,5,${rnd() * 0.25})`; g.lineWidth = 1 + rnd() * 3; const xx = x + 10 + rnd() * 100; g.beginPath(); g.moveTo(xx, 0); g.bezierCurveTo(xx + 10, H / 3, xx - 10, H * 2 / 3, xx + 4, H); g.stroke(); } } }
// gambar tokoh kecil (kaki di x,y; tinggi tokoh = h px)
function orang(g, id, x, y, h, opts = {}) { g.save(); g.translate(x, y); const s = h / 1200; g.scale(s, s); g.translate(-350, -1190); drawCharacter(g, id, { expr: 'senang', look: 0, ...opts }); g.restore(); }
const kanvasCache = {};
function cache(key, w, h, fn) { if (!kanvasCache[key]) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); kanvasCache[key] = c; } return kanvasCache[key]; }
// foto kelompok: Aril (berganti baju zaman) di tengah orang kampung yang sama. gaya: 'warna' | 'sepia' | 'bw'
function fotoKelompok(aril, gaya, w = 600, h = 450) {
  return cache(`fk-${aril}-${gaya}-${w}`, w, h, (g) => {
    const L = g.createLinearGradient(0, 0, 0, h); L.addColorStop(0, '#c9d8e4'); L.addColorStop(1, '#e8dcc0'); g.fillStyle = L; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b07a4a'; g.fillRect(0, h * 0.18, w, h * 0.62); g.fillStyle = '#8a5a36'; g.fillRect(0, h * 0.18, w, h * 0.05); g.fillStyle = '#bfb3a0'; g.fillRect(0, h * 0.8, w, h * 0.2);
    const k = h * 0.66, y = h * 0.97;
    [['mbah-sri', 0.1], ['darto', 0.26], ['bu-narti', 0.42], [aril, 0.58], ['tante', 0.75], ['anak-perempuan', 0.9]].forEach(([id, fx], i) => orang(g, id, w * fx, y, id === 'anak-perempuan' ? k * 0.72 : k, { look: (i % 2 ? -0.2 : 0.2), expr: 'senang' }));
    if (gaya !== 'warna') { const d = g.getImageData(0, 0, w, h), a = d.data; for (let i = 0; i < a.length; i += 4) { const l = a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11; if (gaya === 'sepia') { a[i] = Math.min(255, l * 1.07 + 20); a[i + 1] = Math.min(255, l * 0.88 + 12); a[i + 2] = l * 0.66; } else { a[i] = a[i + 1] = a[i + 2] = l; } } g.putImageData(d, 0, 0);
      seed(w + aril.length); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${gaya === 'sepia' ? '90,60,30' : '40,40,40'},${rnd() * 0.25})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
      g.strokeStyle = 'rgba(255,250,235,0.35)'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 40, h); g.stroke(); } }
  });
}
function bingkai(g, img, x, y, w, h, rot, warna = '#3a2418', tepi = 18) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-w / 2 - tepi + 10, -h / 2 - tepi + 14, w + tepi * 2, h + tepi * 2);
  const b = new Path2D(); b.rect(-w / 2 - tepi, -h / 2 - tepi, w + tepi * 2, h + tepi * 2); g.fillStyle = warna; g.fill(b); garis(g, b, 6); g.drawImage(img, -w / 2, -h / 2, w, h); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(-w / 2, -h / 2, w, h); g.restore(); }

export const SISIPAN05 = {
  // kopi hitam, gula setengah sendok, sendok mengaduk 3 kali ke kiri
  kopi: (g, t, dur) => {
    g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, W, H); seed(3); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(40,20,5,${rnd() * 0.3})`; g.lineWidth = 1 + rnd() * 4; const y = rnd() * H; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W / 3, y + 20, W * 2 / 3, y - 20, W, y); g.stroke(); }
    const s = 1 + 0.05 * t / Math.max(dur, 0.1); g.save(); g.translate(540, 1000); g.scale(s, s);
    const tat = new Path2D(); tat.ellipse(0, 180, 360, 120, 0, 0, 7); g.fillStyle = '#f2ece0'; g.fill(tat); garis(g, tat, 8);
    const gel = new Path2D(); gel.moveTo(-230, -260); gel.lineTo(230, -260); gel.lineTo(190, 190); gel.quadraticCurveTo(0, 230, -190, 190); gel.closePath(); g.fillStyle = 'rgba(230,240,245,0.9)'; g.fill(gel); garis(g, gel, 8);
    const isi = new Path2D(); isi.ellipse(0, -200, 218, 62, 0, 0, 7); g.fillStyle = '#2a1408'; g.fill(isi); g.fillStyle = '#1c0d05'; g.fillRect(-210, -200, 420, 380); g.fill(isi);
    // pusaran (berputar ke kiri)
    const a = -t * 4.2; g.strokeStyle = 'rgba(140,90,50,0.6)'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(0, -200, 60 + k * 45, 17 + k * 13, 0, a + k, a + k + 2.2); g.stroke(); }
    // sendok mengaduk: 3 putaran ke kiri lalu berhenti
    const put = Math.min(t / Math.max(0.1, dur - 0.6), 1) * Math.PI * 2 * 3, sx = Math.cos(-put + 1.5) * 120, sy = -200 + Math.sin(-put + 1.5) * 34;
    g.save(); g.translate(sx, sy); g.rotate(-0.35); const sp = new Path2D(); sp.roundRect(-10, -420, 20, 420, 8); g.fillStyle = '#c9ced6'; g.fill(sp); garis(g, sp, 5); g.restore();
    const uap = (k) => { g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 10; g.beginPath(); const x = -80 + k * 80, o = Math.sin(t * 2 + k) * 20; g.moveTo(x, -290); g.bezierCurveTo(x + 40 + o, -360, x - 40 - o, -420, x + o, -500); g.stroke(); }; [0, 1, 2].forEach(uap);
    g.restore(); vignet(g, 0.55);
    // hitungan putaran ke kiri
    const n = Math.min(3, Math.floor(put / (Math.PI * 2)) + (put > 0.3 ? 1 : 0)); if (n) tulis(g, '↺ ' + n, 540, 330, 120, '#FFDC2E', { stroke: 16 });
  },
  // dinding warung penuh foto: Aril di setiap foto, baju dari zaman yang berbeda, orang-orangnya sama dan tidak menua
  'foto-dinding': (g, t, dur) => {
    papanKayu(g, '#b07a4a'); const s = 1.0 + 0.08 * ez(t / Math.max(dur, 0.1)); g.save(); g.translate(540, 900); g.scale(s, s); g.translate(-540, -900);
    const F = [['aril', 'warna', 540, 470, 760, 570, -0.03], ['aril-nelayan', 'warna', 300, 1110, 520, 390, 0.05], ['aril-pejuang', 'bw', 800, 1180, 520, 390, -0.04], ['aril-1931', 'sepia', 560, 1660, 560, 420, 0.03]];
    for (const [id, gy, x, y, w, h, r] of F) bingkai(g, fotoKelompok(id, gy), x, y, w, h, r);
    g.restore(); vignet(g, 0.5);
  },
  // foto paling lama: depan (sepia, Aril 1931) lalu dibalik: tulisan tangan "Aril — 1931"
  'foto-lama': (g, t, dur) => {
    g.fillStyle = '#3a2418'; g.fillRect(0, 0, W, H); const l = g.createRadialGradient(540, 900, 50, 540, 900, 1000); l.addColorStop(0, 'rgba(255,210,150,0.3)'); l.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = l; g.fillRect(0, 0, W, H);
    const tb = dur * 0.42, fl = Math.min(1, Math.max(0, (t - tb) / 0.5)), sx = Math.cos(fl * Math.PI), s = 1 + 0.06 * t / dur;
    g.save(); g.translate(540, 900); g.scale(s * Math.max(0.02, Math.abs(sx)), s); g.rotate(-0.03);
    const w = 820, h = 615; g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(-w / 2 - 20, -h / 2 - 10, w + 60, h + 60);
    if (sx >= 0) { g.fillStyle = '#efe4c8'; g.fillRect(-w / 2 - 30, -h / 2 - 30, w + 60, h + 100); g.drawImage(fotoKelompok('aril-1931', 'sepia', 820, 615), -w / 2, -h / 2, w, h); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(-w / 2 - 30, -h / 2 - 30, w + 60, h + 100); }
    else { g.scale(-1, 1); g.fillStyle = '#e8dcc0'; g.fillRect(-w / 2 - 30, -h / 2 - 30, w + 60, h + 100); seed(9); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(120,90,50,${rnd() * 0.2})`; g.fillRect(-w / 2 + rnd() * w, -h / 2 + rnd() * h, 2 + rnd() * 5, 2 + rnd() * 5); }
      g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(-w / 2 - 30, -h / 2 - 30, w + 60, h + 100);
      const a = ez((t - tb - 0.5) / 0.6); g.globalAlpha = a; g.rotate(-0.06); tulis(g, 'Aril', -40, -90, 130, '#2a2a5a', { w: 700, font: TANGAN }); tulis(g, '1931', 60, 90, 150, '#2a2a5a', { w: 700, font: TANGAN });
      g.strokeStyle = '#2a2a5a'; g.lineWidth = 6; g.beginPath(); g.moveTo(-200, 200); g.quadraticCurveTo(0, 230, 230, 190); g.stroke(); }
    g.restore(); vignet(g, 0.45);
  },
  // ajakan lanjut part berikutnya
  lanjut: (g, t, dur, S) => {
    const r = g.createRadialGradient(540, 900, 50, 540, 960, 1200); r.addColorStop(0, '#2a2a32'); r.addColorStop(1, '#08080b'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { const x = (i * 397) % W, y = (i * 733 + t * 40 * (1 + i % 3)) % H; g.fillStyle = `rgba(240,240,236,${0.04 + (i % 4) * 0.02})`; g.beginPath(); g.arc(x, y, 30 + (i % 5) * 20, 0, 7); g.fill(); }
    const pop = (t0, f) => { const a = ez((t - t0) / 0.2); if (a <= 0) return; g.save(); g.globalAlpha = a; f(0.7 + 0.3 * a); g.restore(); };
    pop(0.1, (k) => { g.translate(540, 620); g.scale(k, k); tulis(g, S?.part || 'PART 2', 0, 0, 210, '#FFDC2E', { stroke: 30 }); });
    pop(0.45, (k) => { g.translate(540, 830); g.scale(k, k); tulis(g, '→ CEK PROFIL', 0, 0, 96, '#fff', { stroke: 16 }); });
    pop(0.8, (k) => { const p = 1 + 0.05 * Math.sin(t * 7); g.translate(540, 1080); g.scale(k * p, k * p); g.fillStyle = '#fe2c55'; g.beginPath(); g.roundRect(-300, -75, 600, 150, 75); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); tulis(g, '➕ FOLLOW', 0, 4, 76, '#fff'); });
  },
  // rekaman kamera di TV tabung pos ronda: kabut, gapura, Aril berjalan masuk (S.rekaman = { id, tgl, jam, warna })
  rekaman: (g, t, dur, S) => {
    const R = S?.rekaman || { id: 'aril-lumpur', tgl: '07-12-2026', jam: '03:12' };
    g.fillStyle = '#1a1612'; g.fillRect(0, 0, W, H);
    const sx = 90, sy = 520, sw = 900, sh = 900;   // layar
    const bz = new Path2D(); bz.roundRect(40, 440, 1000, 1060, 70); g.fillStyle = '#3a3a40'; g.fill(bz); garis(g, bz, 10);
    g.save(); const lyr = new Path2D(); lyr.roundRect(sx, sy, sw, sh, 60); g.clip(lyr);
    // adegan: kabut + gapura dari dalam pos
    const L = g.createLinearGradient(0, sy, 0, sy + sh); L.addColorStop(0, '#d8dcdc'); L.addColorStop(1, '#9a9a8a'); g.fillStyle = L; g.fillRect(sx, sy, sw, sh);
    g.fillStyle = '#6a5a4a'; g.fillRect(sx, sy + sh * 0.72, sw, sh * 0.28);
    for (const s of [-1, 1]) { g.fillStyle = '#5a3a30'; g.fillRect(540 + s * 250 - 40, sy + 210, 80, 470); } g.fillStyle = '#6a6058'; g.fillRect(540 - 300, sy + 200, 600, 60);
    const kab = g.createLinearGradient(0, sy + 260, 0, sy + 700); kab.addColorStop(0, 'rgba(245,245,240,0.95)'); kab.addColorStop(1, 'rgba(245,245,240,0.4)'); g.fillStyle = kab; g.fillRect(540 - 210, sy + 260, 420, 420);
    // tokoh berjalan mendekat dari kabut
    const p = ez(t / Math.max(dur * 0.8, 0.1)), hh = 260 + 380 * p, fy = sy + 640 + 170 * p, kabut = 1 - p * 0.85;
    orang(g, R.id, 540 + Math.sin(t * 1.3) * 10, fy, hh, { expr: R.expr || 'bingung', look: 0.1, langkah: t * 6, gestur: 0 });
    g.fillStyle = `rgba(240,240,236,${kabut * 0.7})`; g.fillRect(sx, sy, sw, sh);
    // efek video lama: hitam-putih kehijauan, garis, bintik
    const d = g.getImageData(sx, sy, sw, sh), a = d.data; for (let i = 0; i < a.length; i += 4) { const l = a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11; a[i] = l * (R.warna === 'sepia' ? 1.05 : 0.85); a[i + 1] = l * (R.warna === 'sepia' ? 0.9 : 1.0); a[i + 2] = l * (R.warna === 'sepia' ? 0.68 : 0.85); } g.putImageData(d, sx, sy);
    for (let y = sy; y < sy + sh; y += 6) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(sx, y, sw, 2); }
    seed(Math.floor(t * 24)); for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.3})`; g.fillRect(sx + rnd() * sw, sy + rnd() * sh, 2 + rnd() * 3, 1 + rnd() * 2); }
    const gy = sy + ((t * 300) % sh); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(sx, gy, sw, 30);
    tulis(g, '● REC', sx + 60, sy + 70, 48, '#ff3b30', { align: 'left', w: 900 }); tulis(g, R.jam, sx + sw - 60, sy + 70, 48, '#fff', { align: 'right', w: 800 }); tulis(g, R.tgl, sx + sw - 60, sy + sh - 70, 48, '#fff', { align: 'right', w: 800 });
    g.restore(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(lyr);
    const kil = g.createLinearGradient(sx, sy, sx + sw, sy + sh); kil.addColorStop(0, 'rgba(255,255,255,0.12)'); kil.addColorStop(0.4, 'rgba(255,255,255,0)'); g.fillStyle = kil; g.fill(lyr);
    for (const [x, c] of [[800, '#8a8a90'], [900, '#8a8a90']]) { g.fillStyle = c; g.beginPath(); g.arc(x, 1460, 18, 0, 7); g.fill(); }
    // label kaset di bawah TV
    g.save(); g.translate(540, 1660); g.rotate(-0.03); const k = new Path2D(); k.roundRect(-260, -70, 520, 140, 12); g.fillStyle = '#2a2a2e'; g.fill(k); garis(g, k, 6); g.fillStyle = '#f2ead6'; g.fillRect(-220, -48, 440, 70); tulis(g, `ARIL — ${R.label || R.tgl.slice(-4)}`, 0, -12, 46, '#2a2a5a', { w: 700, font: TANGAN }); g.restore();
    vignet(g, 0.5);
  },
  // rak kaset memanjang ke gelap (kamera mendorong pelan): dua dinding rak berisi kaset berlabel ARIL + tahun, makin tua makin jauh
  'rak-kaset': (g, t, dur) => {
    g.fillStyle = '#070607'; g.fillRect(0, 0, W, H); const vx = 540, vy = 900, f = 520, maju = t * 0.5;
    const lbl = ['2026', '1978', '1946', '1931', '1902', '1887', '1850', '1811', '1790', '1742', '1700', '16??', '15??', '????'];
    const P = (x, y, z) => [vx + f * x / z, vy - f * y / z];
    for (let i = 40; i >= 0; i--) { const z0 = 0.8 + i * 0.6 - (maju % 0.6), z1 = z0 + 0.6; if (z0 < 0.35) continue; const gel = Math.min(0.97, (z0 - 0.8) / 14);
      for (const s of [-1, 1]) { const X = s * 1.1;
        for (let r = 0; r < 8; r++) { const y0 = -1.6 + r * 0.42, y1 = y0 + 0.36;
          const a = P(X, y0, z0), b = P(X, y1, z0), c = P(X, y1, z1), d = P(X, y0, z1);
          g.fillStyle = `rgb(${Math.round(70 * (1 - gel))},${Math.round(62 * (1 - gel))},${Math.round(58 * (1 - gel))})`; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill();
          for (let k = 0; k < 4; k++) { const za = z0 + 0.04 + k * 0.14, zb = za + 0.1, ya = y0 + 0.05, yb = y1 - 0.03;
            const q = [P(X, ya, za), P(X, yb, za), P(X, yb, zb), P(X, ya, zb)]; g.fillStyle = `rgba(232,222,196,${1 - gel})`; g.beginPath(); q.forEach((p, n) => (n ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fill();
            if (z0 < 4.2) { const m = P(X, (ya + yb) / 2, (za + zb) / 2), hgt = Math.abs(P(X, yb, za)[1] - P(X, ya, za)[1]); g.save(); g.translate(m[0], m[1]); g.rotate(-Math.PI / 2); g.globalAlpha = 1 - gel; g.fillStyle = '#2a2a5a'; g.font = `800 ${Math.max(6, hgt * 0.16)}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ARIL ' + lbl[Math.min(lbl.length - 1, Math.floor(i / 3))], 0, 0); g.restore(); } }
          g.strokeStyle = `rgba(0,0,0,${0.8 * (1 - gel)})`; g.lineWidth = 2; g.beginPath(); g.moveTo(...a); g.lineTo(...d); g.stroke(); } } }
    const lan = g.createLinearGradient(0, vy + 300, 0, H); lan.addColorStop(0, 'rgba(40,34,30,0)'); lan.addColorStop(1, 'rgba(40,34,30,0.9)'); g.fillStyle = lan; g.fillRect(0, vy, W, H - vy);
    const kab = g.createRadialGradient(vx, vy, 10, vx, vy, 380); kab.addColorStop(0, 'rgba(0,0,0,1)'); kab.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = kab; g.fillRect(0, 0, W, H);
    const l = g.createRadialGradient(vx, 300, 10, vx, 300, 900); l.addColorStop(0, 'rgba(255,230,170,0.14)'); l.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); vignet(g, 0.7);
  },
  // kilasan malam terakhir: terowongan tambang, Aril mendorong Dono keluar ke arah cahaya, batu runtuh, lalu gelap
  terowongan: (g, t, dur) => {
    const goy = t > dur * 0.55 ? (Math.random() - 0.5) * 26 * Math.max(0, 1 - (t - dur * 0.55) / 1.2) : 0;
    g.save(); g.translate(goy, goy * 0.6);
    g.fillStyle = '#1a120c'; g.fillRect(-40, -40, W + 80, H + 80);
    const vx = 300, vy = 860;   // cahaya mulut terowongan di kiri jauh
    const c = g.createRadialGradient(vx, vy, 10, vx, vy, 520); c.addColorStop(0, 'rgba(255,240,200,0.9)'); c.addColorStop(0.2, 'rgba(255,200,120,0.35)'); c.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = c; g.fillRect(0, 0, W, H);
    for (let i = 8; i >= 0; i--) { const sc = 1 / (0.6 + i * 0.5), x0 = vx - 700 * sc, x1 = vx + 1300 * sc, y0 = vy - 900 * sc, y1 = vy + 1000 * sc, d = Math.min(1, i / 8);
      g.fillStyle = `rgb(${Math.round(110 - 60 * d)},${Math.round(76 - 40 * d)},${Math.round(44 - 25 * d)})`; g.fillRect(x0, y0, 70 * sc, y1 - y0); g.fillRect(x1 - 70 * sc, y0, 70 * sc, y1 - y0); g.fillRect(x0, y0, x1 - x0, 70 * sc);
      g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(x0, y0, x1 - x0, y1 - y0); }
    g.fillStyle = '#2a1d12'; g.fillRect(0, 1500, W, 420);
    // Dono lari ke cahaya, Aril mendorong dari belakang
    const p = ez(t / (dur * 0.5));
    orang(g, 'dono', 560 - 260 * p, 1520 - 40 * p, 820 - 200 * p, { expr: 'takut', look: -0.7, langkah: t * 9 });
    orang(g, 'aril', 840 - 120 * p, 1620, 980, { expr: t > dur * 0.5 ? 'terkejut' : 'marah', look: t > dur * 0.5 ? 0.3 : -0.7, lookY: t > dur * 0.5 ? 0.6 : 0, pose: t < dur * 0.5 ? 'beri' : 'angkat', langkah: t < dur * 0.5 ? t * 9 : null });
    // batu runtuh & debu
    if (t > dur * 0.5) { seed(7); const u = t - dur * 0.5; for (let i = 0; i < 28; i++) { const x = 500 + rnd() * 600, y = -200 + (u * (900 + rnd() * 700)) - rnd() * 600, r = 30 + rnd() * 70; if (y < -100) continue; g.fillStyle = ['#5a4636', '#4a3a2c', '#6a5240'][i % 3]; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r * 0.3, y - r); g.lineTo(x + r, y - r * 0.6); g.lineTo(x + r * 0.7, y + r * 0.6); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
      g.fillStyle = `rgba(150,120,90,${Math.min(0.75, u * 0.6)})`; g.fillRect(0, 0, W, H); }
    g.restore();
    g.fillStyle = 'rgba(255,120,60,0.08)'; g.fillRect(0, 0, W, H); vignet(g, 0.7);
    const gel = ez((t - (dur - 0.7)) / 0.5); if (gel > 0) { g.fillStyle = `rgba(0,0,0,${gel})`; g.fillRect(0, 0, W, H); }
  },
  // kotak kayu berisi barang dari hidup-hidup Aril yang lain
  'kotak-barang': (g, t, dur) => {
    papanKayu(g, '#3a2818'); const s = 1 + 0.05 * t / Math.max(dur, 0.1); g.save(); g.translate(540, 960); g.scale(s, s);
    const k = new Path2D(); k.roundRect(-430, -420, 860, 840, 20); g.fillStyle = '#8a5a36'; g.fill(k); garis(g, k, 10); g.fillStyle = '#4a2e1a'; g.fillRect(-390, -380, 780, 760);
    // peci + pita merah putih (1946)
    g.save(); g.translate(-200, -200); g.rotate(-0.2); const pc = new Path2D(); pc.moveTo(-150, 60); pc.lineTo(-130, -60); pc.quadraticCurveTo(0, -80, 130, -60); pc.lineTo(150, 60); pc.quadraticCurveTo(0, 40, -150, 60); g.fillStyle = '#22201e'; g.fill(pc); garis(g, pc, 7); g.fillStyle = '#d9283a'; g.fillRect(40, -10, 60, 22); g.fillStyle = '#fff'; g.fillRect(40, 12, 60, 22); g.lineWidth = 4; g.strokeRect(40, -10, 60, 44); g.restore();
    // kaos garis terlipat (1978)
    g.save(); g.translate(190, -190); g.rotate(0.12); const ks = new Path2D(); ks.roundRect(-170, -120, 340, 240, 16); g.fillStyle = '#f1ede2'; g.fill(ks); g.save(); g.clip(ks); g.fillStyle = '#2f5fa0'; for (let y = -110; y < 120; y += 50) g.fillRect(-170, y, 340, 20); g.restore(); garis(g, ks, 7); g.restore();
    // sapu tangan + botol obat (wabah)
    g.save(); g.translate(-170, 190); g.rotate(0.15); const sp = new Path2D(); sp.rect(-150, -110, 300, 220); g.fillStyle = '#e8e0c8'; g.fill(sp); garis(g, sp, 6); g.strokeStyle = '#c8453c'; g.lineWidth = 6; g.strokeRect(-130, -90, 260, 180); g.restore();
    g.save(); g.translate(200, 170); g.rotate(-0.4); const bt = new Path2D(); bt.roundRect(-55, -110, 110, 200, 20); g.fillStyle = 'rgba(120,70,30,0.85)'; g.fill(bt); garis(g, bt, 6); g.fillStyle = '#efe4c8'; g.fillRect(-45, -40, 90, 70); g.fillStyle = '#2a1d1a'; g.fillRect(-30, -150, 60, 45); g.restore();
    g.restore();
    g.fillStyle = 'rgba(255,180,90,0.08)'; g.fillRect(0, 0, W, H); vignet(g, 0.6);
  },
  // kuda-kudaan kayu lapuk di tangan keriput Mbah
  'kuda-kayu': (g, t, dur) => {
    const r = g.createRadialGradient(560, 860, 40, 540, 960, 1100); r.addColorStop(0, '#6a4a2a'); r.addColorStop(1, '#120c08'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const s = 1 + 0.07 * ez(t / Math.max(dur, 0.1)); g.save(); g.translate(540, 1000); g.scale(s, s);
    const kayu = '#a8743e', gelap = '#7a5028';
    // telapak tangan dari bawah (jari-jari menyangga)
    for (const sx of [-1, 1]) { g.save(); g.translate(sx * 190, 330); g.scale(sx, 1); const tg = new Path2D(); tg.moveTo(-200, 120); tg.quadraticCurveTo(-210, -20, -120, -60); for (let k = 0; k < 4; k++) { const x0 = -110 + k * 52; tg.quadraticCurveTo(x0 + 6, -120, x0 + 26, -110); tg.quadraticCurveTo(x0 + 44, -100, x0 + 46, -56); } tg.quadraticCurveTo(110, 40, 60, 140); tg.closePath();
      g.fillStyle = '#d9b48c'; g.fill(tg); garis(g, tg, 8); g.strokeStyle = 'rgba(120,80,50,0.55)'; g.lineWidth = 4; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-150 + k * 20, 40 + k * 22); g.quadraticCurveTo(-40, 10 + k * 22, 40, 50 + k * 20); g.stroke(); } g.restore(); }
    // kuda: badan, kaki, leher, kepala, telinga, surai, ekor, roda
    for (const [x, c] of [[-150, gelap], [-90, kayu], [110, gelap], [170, kayu]]) { const k = new Path2D(); k.roundRect(x - 22, 20, 44, 190, 12); g.fillStyle = c; g.fill(k); garis(g, k, 7); }
    for (const x of [-120, 140]) { const rd = new Path2D(); rd.arc(x, 222, 38, 0, 7); g.fillStyle = '#5a3a22'; g.fill(rd); garis(g, rd, 7); g.fillStyle = '#c9a274'; g.beginPath(); g.arc(x, 222, 10, 0, 7); g.fill(); }
    const bd = new Path2D(); bd.ellipse(10, 20, 220, 90, 0, 0, 7); g.fillStyle = kayu; g.fill(bd); garis(g, bd, 8);
    const ek = new Path2D(); ek.moveTo(-215, -10); ek.quadraticCurveTo(-300, 0, -290, 110); ek.quadraticCurveTo(-260, 40, -205, 30); ek.closePath(); g.fillStyle = '#3a2416'; g.fill(ek); garis(g, ek, 6);
    const lh = new Path2D(); lh.moveTo(140, -20); lh.lineTo(210, -230); lh.lineTo(290, -210); lh.lineTo(230, 20); lh.closePath(); g.fillStyle = kayu; g.fill(lh); garis(g, lh, 8);
    const kp = new Path2D(); kp.roundRect(190, -300, 200, 110, 50); g.fillStyle = kayu; g.fill(kp); garis(g, kp, 8);
    const tl = new Path2D(); tl.moveTo(215, -290); tl.lineTo(235, -360); tl.lineTo(265, -295); tl.closePath(); g.fillStyle = gelap; g.fill(tl); garis(g, tl, 6);
    g.fillStyle = '#3a2416'; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(195 - k * 14, -250 + k * 42, 26, 16, -0.6, 0, 7); g.fill(); }
    g.fillStyle = '#1a120c'; g.beginPath(); g.arc(300, -258, 11, 0, 7); g.fill(); g.beginPath(); g.arc(372, -226, 6, 0, 7); g.fill();
    g.strokeStyle = 'rgba(60,35,15,0.55)'; g.lineWidth = 4; for (const [x, y] of [[-120, -20], [-20, 30], [80, -30], [240, -120]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40, y + 24); g.lineTo(x + 30, y + 50); g.stroke(); }   // retak kayu lapuk
    g.restore(); g.save(); g.globalCompositeOperation = 'lighter'; const l = g.createRadialGradient(820, 500, 10, 820, 500, 700); l.addColorStop(0, 'rgba(255,190,100,0.35)'); l.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); g.restore(); vignet(g, 0.55);
  },
  // tangan Mbah menambah satu garis kapur di dinding yang penuh turus
  kapur: (g, t, dur) => {
    papanKayu(g, '#6e5038'); seed(21); g.strokeStyle = 'rgba(245,240,225,0.8)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath();
    for (let y = 120; y < H - 80; y += 150) for (let x = 60; x < W - 80; x += 170) { if (Math.abs(x - 540) < 120 && Math.abs(y - 960) < 100) continue; for (let k = 0; k < 4; k++) { const xx = x + k * 26 + rnd() * 4; g.moveTo(xx, y); g.lineTo(xx + rnd() * 6, y + 100); } g.moveTo(x - 14, y + 74); g.lineTo(x + 100, y + 24); }
    g.stroke();
    for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(470 + k * 26, 900); g.lineTo(470 + k * 26, 1000); g.stroke(); }
    const p = ez((t - 0.6) / 0.9), y1 = 900 + 100 * p; g.strokeStyle = '#fffaf0'; g.lineWidth = 9; g.beginPath(); g.moveTo(548, 900); g.lineTo(548, y1); g.stroke();
    g.save(); g.translate(560, y1 + 10); g.rotate(-0.5); const kp = new Path2D(); kp.roundRect(-14, -90, 28, 100, 8); g.fillStyle = '#f6f2e8'; g.fill(kp); garis(g, kp, 5);
    const tg = new Path2D(); tg.ellipse(60, -110, 120, 80, 0.4, 0, 7); g.fillStyle = '#d9b48c'; g.fill(tg); garis(g, tg, 7); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; const l = g.createRadialGradient(780, 640, 10, 780, 640, 800); l.addColorStop(0, 'rgba(255,190,100,0.3)'); l.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); g.restore(); vignet(g, 0.6);
  },
  // layar putih bercahaya (Aril melangkah ke kehidupan berikutnya)
  putih: (g, t, dur) => {
    g.fillStyle = '#fffcf2'; g.fillRect(0, 0, W, H);
    g.save(); g.globalAlpha = 0.25 * (1 - ez(t / dur)); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 0.1; g.fillStyle = '#ffe9b0'; g.beginPath(); g.moveTo(540, 900); g.lineTo(540 + Math.cos(a) * 1600, 900 + Math.sin(a) * 1600); g.lineTo(540 + Math.cos(a + 0.12) * 1600, 900 + Math.sin(a + 0.12) * 1600); g.closePath(); g.fill(); } g.restore();
  },
  // penutup cerita
  tamat05: (g, t, dur) => {
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#2a2030'); r.addColorStop(1, '#0b0810'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const e = ez(t / 0.5); g.globalAlpha = e; tulis(g, 'TAMAT', 540, 560 + (1 - e) * 40, 190, '#ffd34a', { stroke: 22 }); g.globalAlpha = 1;
    if (t > 0.7) { const e2 = ez((t - 0.7) / 0.4); g.globalAlpha = e2; g.beginPath(); g.roundRect(70, 780, 940, 240, 40); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); tulis(g, '💬 Pernah ngerasa kenal', 540, 855, 56, INK); tulis(g, 'sama orang asing?', 540, 945, 56, '#d9483b'); g.globalAlpha = 1; }
    if (t > 1.4) { const p = 1 + 0.05 * Math.sin(t * 7); g.save(); g.translate(540, 1190); g.scale(p, p); g.beginPath(); g.roundRect(-300, -75, 600, 150, 75); g.fillStyle = '#fe2c55'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); tulis(g, '➕ FOLLOW', 0, 4, 76, '#fff'); g.restore();
      tulis(g, 'buat cerita berikutnya', 540, 1330, 46, '#fff', { w: 800, stroke: 8 }); }
  },
};
