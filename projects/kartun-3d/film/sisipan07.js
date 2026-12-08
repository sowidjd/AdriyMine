// SISIPAN EPISODE 07 "Pesan dari Masa Depan" (layar penuh 1080x1920). Didaftarkan di sisipan.js (KHUSUS).
import { drawCharacter } from '../pustaka/tokoh2d.js';
const W = 1080, H = 1920, INK = '#161414';
const ez = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
function tulis(g, s, x, y, size, warna, { w = 900, align = 'center', stroke = 0 } = {}) {
  g.font = `${w} ${size}px Inter, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (stroke) { g.lineWidth = stroke; g.strokeStyle = '#000'; g.strokeText(s, x, y); } g.fillStyle = warna; g.fillText(s, x, y);
}
function bungkus(g, s, maks, size, w = 600) { g.font = `${w} ${size}px Inter, sans-serif`; const out = []; let baris = ''; for (const k of s.split(' ')) { const c = baris ? baris + ' ' + k : k; if (g.measureText(c).width > maks && baris) { out.push(baris); baris = k; } else baris = c; } if (baris) out.push(baris); return out; }
function latarGelap(g, warna = ['#232838', '#06070b']) { const r = g.createRadialGradient(540, 900, 60, 540, 960, 1250); r.addColorStop(0, warna[0]); r.addColorStop(1, warna[1]); g.fillStyle = r; g.fillRect(0, 0, W, H); }
// badan HP besar; isi(g, x, y, w, h) digambar di dalam layar (terklip)
function hp(g, t, isi, getar = 0) {
  latarGelap(g);
  const x = 150, y = 210, w = 780, h = 1500, gx = getar ? Math.sin(t * 80) * 9 * getar : 0;
  g.save(); g.translate(gx, 0);
  g.fillStyle = 'rgba(0,0,0,0.5)'; g.beginPath(); g.ellipse(560, 1760, 460, 60, 0, 0, 7); g.fill();
  g.fillStyle = '#1b1d22'; g.beginPath(); g.roundRect(x - 24, y - 24, w + 48, h + 48, 90); g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 66); g.clip(); isi(g, x, y, w, h); g.restore();
  g.fillStyle = '#000'; g.beginPath(); g.roundRect(x + w / 2 - 80, y + 18, 160, 38, 19); g.fill();
  g.restore();
}
export const SISIPAN07 = {
  // obrolan dengan nomor tak dikenal. S.chat = [{ d: 'dia'|'aku', s: 'teks', t: detik muncul }]
  chat07: (g, t, dur, S) => {
    const C = S?.chat || [];
    const baru = C.filter((c) => c.d === 'dia' && c.t > 0).map((c) => c.t), getar = baru.some((b) => t > b && t < b + 0.5) ? 1 : 0;
    hp(g, t, (g, x, y, w, h) => {
      g.fillStyle = '#ece5dd'; g.fillRect(x, y, w, h);
            g.fillStyle = '#2f5d50'; g.fillRect(x, y, w, 220);
      g.fillStyle = '#b8bec4'; g.beginPath(); g.arc(x + 110, y + 145, 50, 0, 7); g.fill(); tulis(g, '?', x + 110, y + 147, 60, '#fff');
      tulis(g, 'Nomor tidak dikenal', x + 185, y + 125, 40, '#fff', { align: 'left' });
      const ketik = C.some((c) => c.d === 'dia' && t < c.t && t > c.t - 1.2);
      tulis(g, ketik ? 'sedang mengetik…' : '+62 8•• •••• ••••', x + 185, y + 175, 30, '#cfe6dd', { w: 600, align: 'left' });
      // gelembung dari bawah ke atas, batas bawah di atas area subtitle
      const tampil = C.filter((c) => t >= c.t); let yb = 1230;
      const kotak = tampil.map((c) => { const L = bungkus(g, c.s, 540, 44); return { c, L, hh: 56 * L.length + 50 }; });
      for (let i = kotak.length - 1; i >= 0; i--) { const { c, L, hh } = kotak[i]; yb -= hh + 26; if (yb < y + 240) break;
        const e = ez((t - c.t) / 0.25), lebar = Math.max(...L.map((s) => g.measureText(s).width)) + 60, kanan = c.d === 'aku';
        const bx = kanan ? x + w - 40 - lebar : x + 40; g.save(); g.globalAlpha = c.t > 0 ? e : 1; g.translate(0, (1 - (c.t > 0 ? e : 1)) * 30);
        g.fillStyle = 'rgba(0,0,0,0.12)'; g.beginPath(); g.roundRect(bx + 4, yb + 6, lebar, hh, 26); g.fill();
        g.fillStyle = kanan ? '#d9fdd3' : '#ffffff'; g.beginPath(); g.roundRect(bx, yb, lebar, hh, 26); g.fill(); g.lineWidth = 4; g.strokeStyle = '#2a2a2a'; g.stroke();
        L.forEach((s, k) => tulis(g, s, bx + 30, yb + 52 + k * 56, 44, '#161414', { w: 600, align: 'left' })); g.restore(); }
      g.fillStyle = '#f6f6f6'; g.fillRect(x, y + h - 130, w, 130); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x + 30, y + h - 105, w - 170, 80, 40); g.fill(); g.lineWidth = 3; g.strokeStyle = '#bbb'; g.stroke();
      tulis(g, 'Ketik pesan', x + 70, y + h - 65, 32, '#999', { w: 500, align: 'left' }); g.fillStyle = '#2f5d50'; g.beginPath(); g.arc(x + w - 75, y + h - 65, 42, 0, 7); g.fill();
    }, getar);
  },
  // kabar kecelakaan bus di HP
  berita07: (g, t, dur) => hp(g, t, (g, x, y, w, h) => {
    g.fillStyle = '#f4f4f2'; g.fillRect(x, y, w, h); g.fillStyle = '#b3121f'; g.fillRect(x, y, w, 200); tulis(g, 'KABAR TERKINI', x + w / 2, y + 130, 56, '#fff');
    const s = 1 + 0.05 * ez(t / dur); g.save(); g.translate(x + w / 2, y + 520); g.scale(s, s);
    g.fillStyle = '#8a8e96'; g.fillRect(-390, -240, 780, 480);
    g.fillStyle = '#5a5a62'; g.fillRect(-390, 90, 780, 150);
    g.save(); g.translate(30, 40); g.rotate(-0.32); g.fillStyle = '#2f7fc0'; g.fillRect(-260, -110, 520, 190); g.lineWidth = 7; g.strokeStyle = INK; g.strokeRect(-260, -110, 520, 190);
    g.fillStyle = '#a8d4ec'; for (let k = 0; k < 4; k++) { g.fillRect(-230 + k * 115, -85, 90, 70); g.strokeRect(-230 + k * 115, -85, 90, 70); } g.restore();
    for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(60,60,64,${0.35 - i * 0.04})`; g.beginPath(); g.arc(-120 + i * 40 + Math.sin(t * 2 + i) * 10, -120 - i * 45 - t * 12, 50 + i * 14, 0, 7); g.fill(); }
    g.restore();
    tulis(g, 'Bus kota mengalami', x + w / 2, y + 880, 54, '#161414'); tulis(g, 'kecelakaan pagi ini', x + w / 2, y + 950, 54, '#b3121f');
    g.fillStyle = '#c8c8c4'; for (let i = 0; i < 4; i++) g.fillRect(x + 70, y + 1050 + i * 48, w - 140 - (i % 2) * 120, 18);
  }),
  // foto Ibu berbingkai di atas meja (dekat)
  fotoibu07: (g, t, dur) => {
    g.fillStyle = '#2a2230'; g.fillRect(0, 0, W, H); g.fillStyle = '#6a4226'; g.fillRect(0, 1380, W, 540); g.lineWidth = 8; g.strokeStyle = INK; g.beginPath(); g.moveTo(0, 1380); g.lineTo(W, 1380); g.stroke();
    const r = g.createRadialGradient(300, 700, 30, 300, 800, 1000); r.addColorStop(0, 'rgba(255,200,130,0.35)'); r.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const s = 1 + 0.08 * ez(t / dur); g.save(); g.translate(540, 900); g.scale(s, s); g.translate(-540, -900);
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(250, 450, 600, 940);
    g.fillStyle = '#7a4a2a'; g.fillRect(220, 420, 640, 940); g.strokeRect(220, 420, 640, 940);
    g.fillStyle = '#f2e6c8'; g.fillRect(280, 480, 520, 820); g.strokeRect(280, 480, 520, 820);
    g.save(); g.beginPath(); g.rect(280, 480, 520, 820); g.clip(); g.fillStyle = '#c9d8c0'; g.fillRect(280, 480, 520, 820);
    g.translate(540, 1950); const k = 1500 / 1200; g.scale(k, k); g.translate(-350, -1190); drawCharacter(g, 'ibu7', { expr: 'senang', look: 0, pose: 'diam' }); g.restore();
    g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(300, 480); g.lineTo(460, 480); g.lineTo(300, 800); g.closePath(); g.fill();
    g.restore(); g.fillStyle = 'rgba(20,10,30,0.25)'; g.fillRect(0, 0, W, H);
  },
  // mengintip lewat jendela: pria di depan rumah menunduk, lalu mengangkat wajah (S.angkat detik)
  jendela07: (g, t, dur, S) => {
    const angkat = S?.angkat ?? 99, e = ez((t - angkat) / 0.6), sk = 1 + 0.18 * e + 0.03 * t / dur;
    g.fillStyle = '#0d1226'; g.fillRect(0, 0, W, H);
    g.save(); g.translate(540, 1000); g.scale(sk, sk); g.translate(-540, -1000);
    const r = g.createRadialGradient(560, 380, 20, 560, 600, 1100); r.addColorStop(0, 'rgba(255,214,140,0.55)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3a3428'; g.fillRect(0, 1450, W, 470); g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(560, 330, 26, 0, 7); g.fill();
    g.save(); g.translate(560, 1500); const s = 1150 / 1200; g.scale(s, s); g.translate(-350, -1190);
    drawCharacter(g, 'raka-tua', { expr: e > 0.5 ? 'curiga' : 'sedih', look: 0, lookY: 1 - e, pose: 'diam' }); g.restore();
    g.restore();
    // bingkai jendela & gorden (dari dalam rumah, sedikit disibak)
    g.fillStyle = 'rgba(150,200,230,0.07)'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#efe8d6'; g.fillRect(0, 0, W, 70); g.fillRect(0, H - 90, W, 90); g.fillRect(0, 930, W, 40);
    g.lineWidth = 8; g.strokeStyle = INK; for (const [a, b, c, d] of [[0, 70, W, 70], [0, H - 90, W, H - 90], [0, 930, W, 930], [0, 970, W, 970]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
    g.fillStyle = '#9a3a30'; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, 0); g.quadraticCurveTo(170, 900, 230, H); g.lineTo(0, H); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(W, 0); g.lineTo(W - 230, 0); g.quadraticCurveTo(W - 150, 900, W - 210, H); g.lineTo(W, H); g.closePath(); g.fill(); g.stroke();
    const v = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.75); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  },
  // menelepon nomor misterius → "nomor tidak terdaftar" (S.tolak: detik muncul)
  telepon07: (g, t, dur, S) => hp(g, t, (g, x, y, w, h) => {
    const tolak = S?.tolak ?? 1.6, e = ez((t - tolak) / 0.3);
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#2a3446'); gr.addColorStop(1, '#10141c'); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = '#5a6476'; g.beginPath(); g.arc(x + w / 2, y + 380, 120, 0, 7); g.fill(); tulis(g, '?', x + w / 2, y + 385, 140, '#fff');
    tulis(g, '+62 8•• •••• ••••', x + w / 2, y + 590, 52, '#fff', { w: 700 });
    if (t < tolak) { const titik = '.'.repeat(1 + Math.floor(t * 3) % 3); tulis(g, 'Memanggil' + titik, x + w / 2, y + 670, 40, '#aab4c4', { w: 500 });
      for (let k = 0; k < 3; k++) { const r = 130 + ((t * 120 + k * 60) % 180); g.strokeStyle = `rgba(160,190,230,${0.5 - (r - 130) / 360})`; g.lineWidth = 4; g.beginPath(); g.arc(x + w / 2, y + 380, r, 0, 7); g.stroke(); } }
    else { g.save(); g.globalAlpha = e; g.fillStyle = '#c62828'; g.beginPath(); g.roundRect(x + 60, y + 660, w - 120, 190, 30); g.fill();
      tulis(g, 'Nomor yang Anda tuju', x + w / 2, y + 720, 42, '#fff', { w: 800 }); tulis(g, 'tidak terdaftar', x + w / 2, y + 790, 50, '#fff'); g.restore(); }
    g.fillStyle = '#e53935'; g.beginPath(); g.arc(x + w / 2, y + h - 230, 80, 0, 7); g.fill(); g.save(); g.translate(x + w / 2, y + h - 230); g.rotate(2.35); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(-45, -14, 90, 28, 14); g.fill(); g.restore();
  }),
  // kartu identitas setengah hangus di lantai (S.balik: detik kartu dibalik/didekati)
  kartu07: (g, t, dur) => {
    latarGelap(g, ['#3a3226', '#0c0a08']); g.fillStyle = '#6a5a44'; g.fillRect(0, 1250, W, 670);
    const s = 1 + 0.1 * ez(t / dur); g.save(); g.translate(540, 900); g.scale(s, s); g.rotate(-0.06); g.translate(-540, -900);
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.roundRect(160, 640, 790, 500, 34); g.fill();
    g.save(); g.beginPath(); g.moveTo(140, 610); g.lineTo(930, 610); g.lineTo(930, 840); for (let i = 0; i <= 16; i++) g.lineTo(930 - i * 49, 1000 + Math.sin(i * 2.3) * 60 + (i % 3) * 30); g.lineTo(140, 1110); g.closePath(); g.clip();
    g.fillStyle = '#f2f0ea'; g.fillRect(140, 610, 790, 500); g.fillStyle = '#1f3a5f'; g.fillRect(140, 610, 790, 110); tulis(g, 'PROYEK DUA WAKTU', 535, 668, 46, '#fff');
    g.fillStyle = '#c8ccd2'; g.fillRect(180, 760, 200, 250); g.fillStyle = '#8a96a6'; g.beginPath(); g.arc(280, 850, 55, 0, 7); g.fill(); g.fillRect(205, 920, 150, 90);
    tulis(g, 'RAKA', 410, 790, 64, '#161414', { align: 'left' }); tulis(g, 'KEPALA PENELITI', 410, 860, 38, '#1f3a5f', { align: 'left', w: 800 }); tulis(g, 'ID 07-2036', 410, 920, 32, '#555', { align: 'left', w: 600 });
    g.restore();
    // pinggiran gosong
    g.strokeStyle = '#1a1208'; g.lineWidth = 26; g.beginPath(); g.moveTo(930, 840); for (let i = 0; i <= 16; i++) g.lineTo(930 - i * 49, 1000 + Math.sin(i * 2.3) * 60 + (i % 3) * 30); g.stroke();
    g.strokeStyle = 'rgba(120,60,20,0.6)'; g.lineWidth = 46; g.globalCompositeOperation = 'multiply'; g.stroke(); g.globalCompositeOperation = 'source-over';
    g.restore(); const v = g.createRadialGradient(W / 2, 900, 300, W / 2, 900, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  },
  // buku catatan kuliah: sketsa mesin cincin (tulisan tangan Raka)
  buku07: (g, t, dur) => {
    g.fillStyle = '#5a4630'; g.fillRect(0, 0, W, H);
    const s = 1 + 0.12 * ez(t / dur); g.save(); g.translate(540, 960); g.scale(s, s); g.translate(-540, -960);
    g.fillStyle = 'rgba(0,0,0,0.4)'; g.fillRect(110, 330, 880, 1300); g.fillStyle = '#f6f1e2'; g.fillRect(90, 300, 880, 1300);
    g.strokeStyle = 'rgba(80,120,200,0.35)'; g.lineWidth = 2; for (let yy = 380; yy < 1600; yy += 48) { g.beginPath(); g.moveTo(90, yy); g.lineTo(970, yy); g.stroke(); } g.strokeStyle = 'rgba(200,60,60,0.45)'; g.beginPath(); g.moveTo(190, 300); g.lineTo(190, 1600); g.stroke();
    const pena = '#22305a', p = Math.min(1, t / (dur * 0.6)); g.strokeStyle = pena; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.arc(560, 860, 270, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.999, p)); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(560, 860, 220, 0, 7); g.stroke();
    g.lineWidth = 5; g.strokeRect(300, 1150, 520, 70); g.beginPath(); g.moveTo(260, 1220); g.lineTo(260, 620); g.moveTo(860, 1220); g.lineTo(860, 620); g.stroke();
    g.fillStyle = pena; g.font = 'italic 46px "Patrick Hand", cursive'; g.textAlign = 'left'; g.fillText('mesin penghubung 2 waktu?', 230, 470); g.font = '38px "Patrick Hand", cursive';
    g.fillText('→ inti cincin', 760, 640); g.fillText('panel daya', 640, 1300); g.fillText('jangan sampai terbalik!!', 230, 1420); g.fillText('— Raka, semester 3', 560, 1540);
    g.beginPath(); g.moveTo(750, 630); g.lineTo(640, 760); g.stroke();
    g.restore(); const v = g.createRadialGradient(W / 2, H / 2, 350, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  },
};
