// SISIPAN EPISODE 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan" (layar penuh 1080x1920). Didaftarkan di sisipan.js (KHUSUS).
import { drawCharacter } from '../pustaka/tokoh2d.js';
const W = 1080, H = 1920, INK = '#161414';
const ez = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
let r0 = 1; const seed = (s) => { r0 = s; }; const rnd = () => ((r0 = (r0 * 9301 + 49297) % 233280) / 233280);
const garis = (g, p, w = 8) => { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(p); };
const TANGAN = '"Comic Sans MS", "Segoe Print", "DejaVu Sans", cursive';
function tulis(g, s, x, y, size, warna, { w = 900, align = 'center', stroke = 0, font = 'Inter, sans-serif' } = {}) {
  g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = '#000'; g.strokeText(s, x, y); } g.fillStyle = warna; g.fillText(s, x, y);
}
function vignet(g, a = 0.6) { const v = g.createRadialGradient(W / 2, H / 2, H * 0.22, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function orang(g, id, x, y, h, opts = {}) { g.save(); g.translate(x, y); const s = h / 1200; g.scale(s, s); g.translate(-350, -1190); drawCharacter(g, id, { expr: 'senang', look: 0, ...opts }); g.restore(); }
function kertasTua(g, x, y, w, h, rot, warna = '#f6efdc') { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-w / 2 + 12, -h / 2 + 16, w, h); const p = new Path2D(); p.rect(-w / 2, -h / 2, w, h); g.fillStyle = warna; g.fill(p); garis(g, p, 5);
  seed(Math.round(w + h)); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(150,120,70,${rnd() * 0.15})`; g.fillRect(-w / 2 + rnd() * w, -h / 2 + rnd() * h, 2 + rnd() * 6, 2 + rnd() * 6); } g.restore(); }
// anak dari garis krayon
function anakKrayon(g, x, y, s, warna) { g.strokeStyle = warna; g.lineWidth = 14 * s; g.lineCap = 'round'; g.beginPath(); g.arc(x, y - 150 * s, 55 * s, 0, 7); g.moveTo(x, y - 95 * s); g.lineTo(x, y + 60 * s); g.lineTo(x - 50 * s, y + 170 * s); g.moveTo(x, y + 60 * s); g.lineTo(x + 50 * s, y + 170 * s); g.moveTo(x - 80 * s, y - 30 * s); g.lineTo(x + 80 * s, y - 30 * s); g.stroke();
  g.fillStyle = warna; g.beginPath(); g.arc(x - 18 * s, y - 158 * s, 6 * s, 0, 7); g.arc(x + 18 * s, y - 158 * s, 6 * s, 0, 7); g.fill(); g.beginPath(); g.lineWidth = 8 * s; g.arc(x, y - 145 * s, 25 * s, 0.2, Math.PI - 0.2); g.stroke(); }

export const SISIPAN06 = {
  // gambar krayon di dinding kamar Arka: dua anak bergandengan, "RAKA + ARKA"
  krayon: (g, t, dur) => {
    g.fillStyle = '#7f98a2'; g.fillRect(0, 0, W, H); const s = 1 + 0.07 * ez(t / dur); g.save(); g.translate(540, 940); g.scale(s, s); g.translate(-540, -940);
    kertasTua(g, 540, 940, 900, 1180, -0.02);
    g.save(); g.translate(540, 940); g.rotate(-0.02);
    g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(300, -420, 80, 0, 7); g.fill(); g.strokeStyle = '#f2c14e'; g.lineWidth = 10; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.beginPath(); g.moveTo(300 + Math.cos(a) * 100, -420 + Math.sin(a) * 100); g.lineTo(300 + Math.cos(a) * 140, -420 + Math.sin(a) * 140); g.stroke(); }
    g.strokeStyle = '#7a4a2a'; g.lineWidth = 12; g.beginPath(); g.moveTo(-380, -230); g.lineTo(-250, -370); g.lineTo(-120, -230); g.closePath(); g.stroke(); g.strokeRect(-350, -230, 200, 170);
    g.strokeStyle = '#3f9a4a'; g.lineWidth = 12; g.beginPath(); for (let x = -420; x < 420; x += 40) { g.moveTo(x, 330); g.lineTo(x + 15, 290); } g.stroke();
    anakKrayon(g, -110, 80, 1.15, '#d9483b'); anakKrayon(g, 150, 130, 0.85, '#2f6fd0');
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 12; g.beginPath(); g.moveTo(-18, 46); g.quadraticCurveTo(30, 70, 82, 104); g.stroke();
    tulis(g, 'KAKAK', -60, -210, 46, '#d9483b', { font: TANGAN, w: 700 }); tulis(g, 'ADEK', 260, -120, 42, '#2f6fd0', { font: TANGAN, w: 700 });
    tulis(g, 'RAKA + ARKA', 0, 450, 110, '#2a2a5a', { font: TANGAN, w: 700 });
    g.restore(); g.restore(); g.fillStyle = 'rgba(170,165,150,0.12)'; g.fillRect(0, 0, W, H); vignet(g, 0.55);
  },
  // kuitansi rumah sakit 2014 atas nama Arka, bertumpuk
  kuitansi: (g, t, dur) => {
    g.fillStyle = '#3f4a3a'; g.fillRect(0, 0, W, H); const s = 1 + 0.06 * ez(t / dur); g.save(); g.translate(540, 950); g.scale(s, s); g.translate(-540, -950);
    seed(5); for (let i = 0; i < 9; i++) kertasTua(g, 200 + rnd() * 680, 300 + rnd() * 1300, 520, 380, (rnd() - 0.5) * 0.6, '#efe8d6');
    g.save(); g.translate(540, 950); g.rotate(-0.04); const p = new Path2D(); p.rect(-430, -330, 860, 660); g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(-420, -315, 860, 660); g.fillStyle = '#fbf7ea'; g.fill(p); garis(g, p, 6);
    tulis(g, 'RUMAH SAKIT UMUM DAERAH', 0, -260, 40, '#2a4a7a'); g.fillStyle = '#2a4a7a'; g.fillRect(-380, -225, 760, 6);
    tulis(g, 'KUITANSI', 0, -170, 70, INK);
    const baris = [['Pasien', 'ARKA (10 th)'], ['Perawatan', 'Demam tinggi, rawat inap'], ['Tanggal', '14 - 03 - 2014'], ['Jumlah', 'Rp 18.450.000']];
    baris.forEach(([a, b], i) => { tulis(g, a, -370, -70 + i * 80, 40, '#444', { align: 'left', w: 700 }); tulis(g, ': ' + b, -120, -70 + i * 80, 42, INK, { align: 'left', w: i === 0 ? 900 : 700 }); });
    if (t > dur * 0.35) { const a = ez((t - dur * 0.35) / 0.3); g.save(); g.globalAlpha = a; g.translate(230, 240); g.rotate(-0.2); g.scale(1.4 - 0.4 * a, 1.4 - 0.4 * a); g.strokeStyle = '#c8302c'; g.lineWidth = 10; g.strokeRect(-190, -55, 380, 110); tulis(g, 'BELUM LUNAS', 0, 4, 54, '#c8302c'); g.restore(); }
    g.restore(); g.restore(); vignet(g, 0.6);
  },
  // baju ulang tahun ke-10 yang belum pernah dipakai, bordiran "ARKA"
  baju10: (g, t, dur) => {
    const L = g.createRadialGradient(540, 820, 80, 540, 900, 1100); L.addColorStop(0, '#f0c8d0'); L.addColorStop(1, '#5a3040'); g.fillStyle = L; g.fillRect(0, 0, W, H);
    const s = 1 + 0.07 * ez(t / dur), sw = Math.sin(t * 1.2) * 0.015; g.save(); g.translate(540, 260); g.rotate(sw); g.scale(s, s);
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-600, -40); g.quadraticCurveTo(0, 10, 600, -40); g.stroke();
    g.lineWidth = 9; g.beginPath(); g.moveTo(-40, 0); g.lineTo(0, -40); g.lineTo(40, 0); g.moveTo(-260, 60); g.lineTo(260, 60); g.stroke();
    const b = new Path2D(); b.moveTo(-140, 60); b.lineTo(-400, 200); b.lineTo(-320, 380); b.lineTo(-220, 330); b.lineTo(-220, 1120); b.lineTo(220, 1120); b.lineTo(220, 330); b.lineTo(320, 380); b.lineTo(400, 200); b.lineTo(140, 60); b.quadraticCurveTo(0, 150, -140, 60); b.closePath();
    g.fillStyle = '#fbfaf5'; g.fill(b); garis(g, b, 9); g.fillStyle = '#2f6fd0'; g.fillRect(-220, 900, 440, 40); g.fillRect(-220, 980, 440, 40); garis(g, new Path2D('M-220 900 H220'), 3);
    g.setLineDash([10, 8]); g.strokeStyle = '#d9483b'; g.lineWidth = 4; g.strokeRect(-170, 330, 340, 330); g.setLineDash([]);
    tulis(g, 'ARKA', 0, 420, 100, '#d9483b', { font: TANGAN, w: 700 }); tulis(g, '10', 0, 560, 170, '#d9483b', { font: TANGAN, w: 700 });
    // jarum & benang menggantung
    g.strokeStyle = '#d9483b'; g.lineWidth = 3; g.beginPath(); g.moveTo(170, 660); g.quadraticCurveTo(230, 760, 210, 840); g.stroke(); g.strokeStyle = '#b8b8c0'; g.lineWidth = 5; g.beginPath(); g.moveTo(210, 840); g.lineTo(220, 920); g.stroke();
    // label harga/kertas kecil
    g.save(); g.translate(-260, 480); g.rotate(0.25); g.fillStyle = '#fff6d8'; g.fillRect(-90, -40, 180, 80); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(-90, -40, 180, 80); tulis(g, '14 Mar', 0, 2, 38, INK, { font: TANGAN, w: 700 }); g.restore();
    g.restore(); vignet(g, 0.55);
  },
  // intip lewat lubang kunci: ruang tengah 12 tahun lalu, keluarga makan malam; anak laki-laki menoleh ke lubang kunci
  lubangkunci: (g, t, dur, S) => {
    g.fillStyle = '#050404'; g.fillRect(0, 0, W, H);
    const T0 = S?.dekat ? 0 : dur * 0.68, tt = S?.dekat ? 1.5 + t * 0.1 : t, k = 1 + 0.25 * ez((tt - T0) / 1.2), tengok = tt > T0;
    g.save(); const kp = new Path2D(); kp.arc(540, 760, 300 * k, 0, 7); kp.moveTo(540 - 150 * k, 900); kp.lineTo(540 + 150 * k, 900); kp.lineTo(540 + 260 * k, 760 + 720 * k); kp.lineTo(540 - 260 * k, 760 + 720 * k); kp.closePath(); g.clip(kp);
    g.translate(540, 1000); const zz = tengok ? 1 + 0.35 * ez((tt - T0) / 1.0) : 1; g.scale(zz, zz); g.translate(-540 + (tengok ? 130 * ez((tt - T0) / 1.0) : 0), -1000 + (tengok ? 120 * ez((tt - T0) / 1.0) : 0));
    const L = g.createLinearGradient(0, 300, 0, 1500); L.addColorStop(0, '#d8e8b8'); L.addColorStop(1, '#a8b888'); g.fillStyle = L; g.fillRect(0, 0, W, H); g.fillStyle = '#c8a870'; g.fillRect(0, 1180, W, 800);
        g.fillStyle = '#fff'; g.fillRect(760, 420, 130, 170); g.fillStyle = '#d9483b'; g.fillRect(760, 420, 130, 60); tulis(g, '2014', 825, 452, 40, '#fff');
    orang(g, 'ayah-muda', 360, 1240, 470, { look: 0.5, expr: 'senang', duduk: true }); orang(g, 'ibu-muda-raka', 720, 1240, 470, { look: -0.5, expr: 'senang', duduk: true, pose: 'beri' });
    orang(g, 'raka-balita', 610, 1250, 300, { look: 0.6, expr: 'senang', duduk: true });
    orang(g, 'arka', 470, 1250, 360, { look: tengok ? 0 : 0.6, expr: 'senang', duduk: true, kedip: false });
    g.fillStyle = '#f2ead6'; g.fillRect(250, 1150, 580, 330); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(250, 1150, 580, 330); g.fillStyle = 'rgba(200,70,60,0.28)'; for (let x = 250; x < 830; x += 58) g.fillRect(x, 1150, 29, 330);
    g.fillStyle = '#fff'; for (const x of [340, 470, 610, 740]) { g.beginPath(); g.ellipse(x, 1150, 50, 13, 0, 0, 7); g.fill(); }
    const L2 = g.createRadialGradient(540, 700, 50, 540, 800, 800); L2.addColorStop(0, 'rgba(255,220,150,0.35)'); L2.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = L2; g.fillRect(0, 0, W, H);
    g.restore();
    const v = g.createRadialGradient(540, 900, 200, 540, 900, 760); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.75)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  },
  // secarik kertas di dalam pintu kecil: tulisan anak-anak
  kertas06: (g, t, dur) => {
    g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, W, H); seed(8); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(150,120,80,${rnd() * 0.1})`; g.fillRect(rnd() * W, rnd() * H, 4 + rnd() * 10, 4 + rnd() * 10); }
    const s = 1 + 0.05 * ez(t / dur); g.save(); g.translate(540, 900); g.scale(s, s); g.rotate(0.03);
    const p = new Path2D(); p.moveTo(-380, -360); p.lineTo(380, -380); p.lineTo(395, 340); p.lineTo(-370, 365); p.closePath(); g.fillStyle = 'rgba(0,0,0,0.25)'; g.translate(14, 18); g.fill(p); g.translate(-14, -18); g.fillStyle = '#fffdf4'; g.fill(p); garis(g, p, 5);
    g.strokeStyle = 'rgba(90,140,200,0.4)'; g.lineWidth = 3; for (let y = -250; y < 330; y += 90) { g.beginPath(); g.moveTo(-360, y + 30); g.lineTo(370, y + 30); g.stroke(); }
    const baris = ['Makasih udah', 'inget aku.', 'Jangan dikunci', 'lagi ya.', '- Kak Arka ♥'], per = Math.max(0.4, (dur - 1.2) / baris.length);
    baris.forEach((b, i) => { const a = ez((t - 0.3 - i * per) / 0.4); if (a <= 0) return; g.globalAlpha = a; tulis(g, b, i === 4 ? 120 : -330, -230 + i * 120 + (i === 4 ? 30 : 0), i === 4 ? 66 : 78, i === 4 ? '#d9483b' : '#2a2a5a', { font: TANGAN, w: 700, align: i === 4 ? 'center' : 'left' }); g.globalAlpha = 1; });
    g.restore(); vignet(g, 0.45);
  },
  tamat06: (g, t, dur) => {
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#2a2420'); r.addColorStop(1, '#0b0908'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const e = ez(t / 0.5); g.globalAlpha = e; tulis(g, 'TAMAT', 540, 560 + (1 - e) * 40, 190, '#ffd34a', { stroke: 22 }); g.globalAlpha = 1;
    if (t > 0.7) { const e2 = ez((t - 0.7) / 0.4); g.globalAlpha = e2; g.beginPath(); g.roundRect(70, 780, 940, 240, 40); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); tulis(g, '💬 Nama siapa yang pengen', 540, 855, 54, INK); tulis(g, 'kamu sebut lagi?', 540, 945, 56, '#d9483b'); g.globalAlpha = 1; }
    if (t > 1.4) { const p = 1 + 0.05 * Math.sin(t * 7); g.save(); g.translate(540, 1190); g.scale(p, p); g.beginPath(); g.roundRect(-300, -75, 600, 150, 75); g.fillStyle = '#fe2c55'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); tulis(g, '➕ FOLLOW', 0, 4, 76, '#fff'); g.restore();
      tulis(g, 'buat cerita berikutnya', 540, 1330, 46, '#fff', { w: 800, stroke: 8 }); }
  },
};
