// LATAR 2D ILUSTRASI (episode 04 ke atas, gaya video contoh motionclipzid): gambar datar bergaris tegas, warna senja,
// tapi tetap punya kedalaman: setiap benda punya posisi (x, y, z) dalam meter dan diproyeksikan ke layar,
// jadi kamera bisa dekat, jauh, dari balik bahu, dengan paralaks yang benar.
// Koordinat: x ke kanan, y ke atas (tanah y = 0), z ke arah kamera (latar belakang z negatif).
export const W = 1080, H = 1920;
let KERTAS = false; export const setKertas = (v) => { KERTAS = !!v; };   // gaya kertas potong (lihat film2d.js)
const INK = '#2a1d1a';

// ---------- kamera & proyeksi ----------
// cam = { x, h (tinggi mata), z, f (fokus, px per meter pada jarak 1 m), hy (posisi cakrawala di layar) }
export function proyektor(g, cam) {
  const near = 0.25;
  const d = (z) => cam.z - z;
  const P = {
    g, cam,
    pt: (x, y, z) => { const dd = d(z); return dd < near ? null : [W / 2 + cam.f * (x - cam.x) / dd, cam.hy - cam.f * (y - cam.h) / dd]; },
    s: (z) => cam.f / Math.max(near, d(z)),                    // px per meter pada kedalaman z
    lw: (z, w = 0.045) => Math.max(1.6, Math.min(9, cam.f * w / Math.max(near, d(z)) * 0.6)),
  };
  // poligon 3D dengan pemotongan bidang dekat
  P.path = (pts) => {
    const zc = cam.z - near; const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ina = a[2] <= zc, inb = b[2] <= zc;
      if (ina) out.push(a);
      if (ina !== inb) { const t = (zc - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, zc]); }
    }
    if (out.length < 3) return null;
    const p = new Path2D(); out.forEach((q, i) => { const [x, y] = P.pt(...q); i ? p.lineTo(x, y) : p.moveTo(x, y); }); p.closePath(); return p;
  };
  P.poly = (pts, fill, { garis = true, w, z } = {}) => {
    const p = P.path(pts); if (!p) return null;
    if (KERTAS && garis) { g.save(); g.shadowColor = 'rgba(45,28,12,0.5)'; g.shadowBlur = 10; g.shadowOffsetX = 5; g.shadowOffsetY = 8; g.fillStyle = fill; g.fill(p); g.restore(); } else { g.fillStyle = fill; g.fill(p); }
    if (garis) { g.lineJoin = 'round'; g.lineWidth = (w ?? P.lw(z ?? Math.max(...pts.map((q) => q[2])))) * (KERTAS ? 0.45 : 1); g.strokeStyle = KERTAS ? 'rgba(60,40,30,0.5)' : INK; g.stroke(p); }
    return p;
  };
  P.rect = (x0, x1, y0, y1, z, fill, o) => P.poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], fill, { z, ...o });
  P.tanah = (x0, x1, z0, z1, fill, o) => P.poly([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], fill, { garis: false, ...o });
  // gambar sesuatu di koordinat 2D lokal (meter) yang berdiri tegak di (x, y, z)
  P.papan = (x, y, z, fn) => { const q = P.pt(x, y, z); if (!q) return; const s = P.s(z); g.save(); g.translate(q[0], q[1]); g.scale(s, -s); fn(g, 1 / s); g.restore(); };
  return P;
}

// ---------- bahan gambar ----------
function langit(g, waktu, hy) {
  const gr = g.createLinearGradient(0, 0, 0, Math.max(hy, 200) + 80);
  const C = waktu === 'malam' ? ['#121a3a', '#26305e', '#3d3f74'] : waktu === 'pagi' ? ['#7cc0ec', '#bfe2f4', '#f4ecd2'] : ['#6c5aa6', '#c47aa4', '#f6b27a'];
  gr.addColorStop(0, C[0]); gr.addColorStop(0.62, C[1]); gr.addColorStop(1, C[2]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  if (waktu === 'sore') { const r = g.createRadialGradient(W * 0.72, hy - 40, 10, W * 0.72, hy - 40, 520); r.addColorStop(0, 'rgba(255,224,150,0.85)'); r.addColorStop(1, 'rgba(255,200,140,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
  if (waktu === 'malam') { let r = 3; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280); g.fillStyle = '#fff6d8'; for (let i = 0; i < 90; i++) g.fillRect(rnd() * W, rnd() * hy * 0.8, 2.5, 2.5); }
}
function awan(P, x, y, z, s, warna) {
  P.papan(x, y, z, (g) => { g.fillStyle = warna; g.beginPath(); for (const [dx, dy, r] of [[-2.2, 0, 1.3], [-0.6, 0.6, 1.8], [1.4, 0.2, 1.5], [2.8, -0.1, 1.0]]) g.ellipse(dx * s, dy * s, r * s * 1.2, r * s * 0.7, 0, 0, 7); g.fill(); });
}
// pohon kartun: batang + kumpulan gumpalan daun bergaris
function pohon(P, x, z, s = 1, warna = '#5f9a4a') {
  const g = P.g;
  P.rect(x - 0.14 * s, x + 0.14 * s, 0, 2.2 * s, z, '#7a5236');
  const daun = [[0, 3.2, 1.35], [-1.0, 2.6, 1.0], [1.0, 2.7, 1.05], [-0.5, 3.9, 0.95], [0.6, 3.8, 0.9]];
  for (const pass of [0, 1]) for (const [dx, dy, r] of daun) {
    const c = P.pt(x + dx * s, dy * s, z); if (!c) continue; const rr = r * s * P.s(z);
    g.beginPath(); g.arc(c[0], c[1], rr, 0, 7);
    if (pass === 0) { g.lineWidth = P.lw(z) * 2; g.strokeStyle = INK; g.stroke(); } else { g.fillStyle = warna; g.fill(); g.fillStyle = 'rgba(255,255,220,0.18)'; g.beginPath(); g.arc(c[0] - rr * 0.3, c[1] - rr * 0.3, rr * 0.55, 0, 7); g.fill(); }
  }
}
function semak(P, x, z, w, warna = '#4f8a3c') {
  for (let i = 0; i < Math.max(2, Math.round(w / 0.5)); i++) { const c = P.pt(x - w / 2 + i * 0.5 + 0.25, 0.3, z); if (!c) continue; const r = 0.38 * P.s(z); const g = P.g; g.beginPath(); g.arc(c[0], c[1], r, 0, 7); g.fillStyle = warna; g.fill(); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(); }
}
function rumput(P, x0, x1, z0, z1, n, warna = '#3f7a34') {
  let r = Math.round(x0 * 100 + z0 * 7) + 99; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const g = P.g; g.strokeStyle = warna; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0), a = P.pt(x, 0, z), b = P.pt(x + 0.03, 0.12, z); if (!a || !b) continue; g.lineWidth = Math.max(1, P.lw(z) * 0.6); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.moveTo(a[0] + 3, a[1]); g.lineTo(b[0] + 8, b[1] + 3); g.stroke(); }
}
// tiang listrik + kabel
function tiang(P, x, z) { P.rect(x - 0.1, x + 0.1, 0, 7.5, z, '#8e8a84'); P.rect(x - 0.9, x + 0.9, 6.9, 7.05, z, '#6a6660'); }
function kabel(P, x0, x1, y, z, sag) { const g = P.g; g.strokeStyle = '#1f1a18'; g.lineWidth = Math.max(1.2, P.lw(z) * 0.4); g.beginPath(); for (let i = 0; i <= 24; i++) { const t = i / 24, q = P.pt(x0 + (x1 - x0) * t, y - sag * 4 * t * (1 - t), z); if (!q) continue; i ? g.lineTo(...q) : g.moveTo(...q); } g.stroke(); }

// rumah tampak depan bergaya kartun Indonesia: dinding, teras bertiang, atap pelana segitiga, jendela, pintu, nomor
export function rumah(P, cx, z, o = {}) {
  const w = o.lebar || 6.4, hw = w / 2, tinggi = 3.0, warna = o.warna || '#9fd3c7', g = P.g;
  // dinding samping (kedalaman) supaya terasa 3D
  P.poly([[cx + hw, 0, z], [cx + hw, 0, z - 4], [cx + hw, tinggi, z - 4], [cx + hw, tinggi, z]], shade(warna, 0.8), { z });
  P.poly([[cx - hw, 0, z], [cx - hw, 0, z - 4], [cx - hw, tinggi, z - 4], [cx - hw, tinggi, z]], shade(warna, 0.8), { z });
  P.rect(cx - hw, cx + hw, 0, tinggi, z, warna);
  P.rect(cx - hw, cx + hw, 0, 0.55, z + 0.01, o.bawah || shade(warna, 0.72));   // lis bawah
  // atap pelana: segitiga depan + bidang atap miring ke belakang
  const ra = o.atap || '#d9644a';
  P.poly([[cx - hw - 0.5, tinggi, z + 0.4], [cx + hw + 0.5, tinggi, z + 0.4], [cx + hw + 0.5, tinggi + 1.6, z - 2], [cx - hw - 0.5, tinggi + 1.6, z - 2]], ra, { z });
  P.poly([[cx - hw * 0.62, tinggi + 0.25, z + 0.05], [cx + hw * 0.62, tinggi + 0.25, z + 0.05], [cx, tinggi + 2.0, z + 0.05]], o.segitiga || '#f4efe2', { z });
  const t = P.pt(cx, tinggi + 1.0, z + 0.06); if (t) { const s = P.s(z); g.fillStyle = INK; g.beginPath(); g.moveTo(t[0], t[1] - 0.35 * s); g.lineTo(t[0] + 0.45 * s, t[1] + 0.2 * s); g.lineTo(t[0] - 0.45 * s, t[1] + 0.2 * s); g.closePath(); g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 1; }   // ventilasi segitiga
  // garis genteng
  g.strokeStyle = shade(ra, 0.7); g.lineWidth = Math.max(1, P.lw(z) * 0.5);
  for (let i = 1; i < 6; i++) { const a = P.pt(cx - hw - 0.5, tinggi + 1.6 * i / 6, z + 0.4 - 2.4 * i / 6), b = P.pt(cx + hw + 0.5, tinggi + 1.6 * i / 6, z + 0.4 - 2.4 * i / 6); if (a && b) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } }
  // teras: lantai + atap kecil + tiang
  P.poly([[cx - hw, 0.25, z], [cx + hw, 0.25, z], [cx + hw, 0.25, z + 1.4], [cx - hw, 0.25, z + 1.4]], '#e9dccb', { z: z + 1.4 });
  P.rect(cx - hw, cx + hw, 0, 0.25, z + 1.4, '#cbbca6');
  // pintu kayu merah bergaris + jendela berteralis
  const px = cx + (o.pintuX ?? -1.2);
  P.rect(px - 0.55, px + 0.55, 0.25, 2.3, z + 0.02, o.pintu || '#c4463a');
  P.rect(px - 0.42, px - 0.04, 1.35, 2.15, z + 0.03, shade(o.pintu || '#c4463a', 0.82)); P.rect(px + 0.04, px + 0.42, 1.35, 2.15, z + 0.03, shade(o.pintu || '#c4463a', 0.82));
  P.rect(px - 0.42, px - 0.04, 0.45, 1.2, z + 0.03, shade(o.pintu || '#c4463a', 0.82)); P.rect(px + 0.04, px + 0.42, 0.45, 1.2, z + 0.03, shade(o.pintu || '#c4463a', 0.82));
  for (const jx of o.jendela || [cx + 1.3]) {
    P.rect(jx - 0.85, jx + 0.85, 1.0, 2.4, z + 0.02, '#f4efe2');
    P.rect(jx - 0.72, jx + 0.72, 1.12, 2.28, z + 0.03, o.kaca || '#f3c97a', { garis: false });   // kaca bercahaya senja
    for (let k = -2; k <= 2; k++) P.rect(jx + k * 0.24 - 0.02, jx + k * 0.24 + 0.02, 1.12, 2.28, z + 0.04, '#5a3a2a', { garis: false });
    P.rect(jx - 0.72, jx + 0.72, 1.68, 1.72, z + 0.04, '#5a3a2a', { garis: false });
  }
  for (const tx of [cx - hw + 0.15, cx + hw - 0.15, px + 0.9]) { P.rect(tx - 0.12, tx + 0.12, 0.25, tinggi - 0.05, z + 1.25, '#f4efe2'); }
  P.poly([[cx - hw - 0.2, tinggi - 0.1, z + 1.55], [cx + hw + 0.2, tinggi - 0.1, z + 1.55], [cx + hw + 0.2, tinggi + 0.15, z + 1.55], [cx - hw - 0.2, tinggi + 0.15, z + 1.55]], '#f4efe2', { z: z + 1.55 });
  if (o.nomor) { const q = P.pt(px + 0.95, 2.55, z + 0.05), s = P.s(z); if (q) { g.fillStyle = '#2a4f8a'; g.fillRect(q[0] - 0.3 * s, q[1] - 0.2 * s, 0.6 * s, 0.4 * s); g.lineWidth = P.lw(z) * 0.7; g.strokeStyle = INK; g.strokeRect(q[0] - 0.3 * s, q[1] - 0.2 * s, 0.6 * s, 0.4 * s); g.fillStyle = '#fff'; g.font = `900 ${0.32 * s}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.nomor, q[0], q[1] + 0.02 * s); } }
  for (const [x, ww] of o.pot || [[cx - hw + 0.6, 0.5], [cx + hw - 0.6, 0.5]]) { P.rect(x - 0.2, x + 0.2, 0.25, 0.6, z + 1.3, '#b8643e'); semak(P, x, z + 1.3, ww, '#4f8a3c'); }
}
export function shade(hex, f) { const n = parseInt(hex.slice(1), 16); const c = (v) => Math.max(0, Math.min(255, Math.round(v * f))); return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`; }

// tandon air oranye di menara besi
function tandon(P, x, z) { for (const dx of [-0.6, 0.6]) P.rect(x + dx - 0.06, x + dx + 0.06, 0, 6, z, '#5a5550'); P.rect(x - 0.8, x + 0.8, 5.8, 6.0, z, '#5a5550'); P.rect(x - 0.75, x + 0.75, 6.0, 7.6, z, '#f08a2e'); P.poly([[x - 0.75, 7.6, z], [x + 0.75, 7.6, z], [x, 8.0, z]], '#d9742a', { z }); }

// ================= LATAR =================
export const LATAR = {
  // halaman rumah Nisa (no. 7) sore: jalan aspal di depan, halaman rumput & jalan setapak, rumah tetangga, pohon, tandon, kabel
  halaman(P, waktu) {
    const g = P.g; langit(g, waktu, P.cam.hy);
    awan(P, -14, 13, -60, 1.6, 'rgba(255,214,200,0.75)'); awan(P, 18, 16, -70, 2, 'rgba(250,200,210,0.65)');
    // perbukitan & rumah jauh
    P.poly([[-80, 0, -60], [-30, 7, -60], [10, 4, -60], [50, 8, -60], [90, 0, -60]], waktu === 'malam' ? '#2a3150' : '#8a7fb0', { garis: false });
    for (let i = -6; i <= 6; i++) { const x = i * 5.5, h = 2.6 + (i * 37 % 5) * 0.3; P.rect(x - 2, x + 2, 0, h, -24, ['#e8c9b0', '#d7b9c6', '#c9d6b8'][(i + 9) % 3]); P.poly([[x - 2.4, h, -24], [x + 2.4, h, -24], [x, h + 1.4, -24]], '#c4644e', { z: -24 }); }
    for (let i = -4; i <= 4; i++) pohon(P, i * 7 + 3, -21, 1.3, '#6f9a58');
    tandon(P, 4.6, -14);
    // tanah: rumput luas, jalan setapak, trotoar, jalan aspal
    P.tanah(-60, 60, -60, 2.4, waktu === 'malam' ? '#3d5a3a' : '#7fbf5a');
    P.tanah(-60, 60, 2.4, 3.0, '#cfc3ad'); P.tanah(-60, 60, 3.0, 16, '#6f6c72');
    for (let x = -40; x < 40; x += 3) P.tanah(x, x + 1.6, 6.4, 6.55, '#f2efe4');
    P.poly([[-0.45, 0.001, -7], [0.95, 0.001, -7], [1.6, 0.001, 2.4], [-1.1, 0.001, 2.4]], '#e7d9b8', { garis: false });     // jalan setapak
    for (let k = 0; k < 11; k++) { const z = -6.4 + k * 0.78; P.poly([[-0.35, 0.002, z], [0.85, 0.002, z], [0.85, 0.002, z + 0.6], [-0.35, 0.002, z + 0.6]], '#d8c79f', { garis: false }); }
    rumput(P, -12, 12, -7, 2.3, 650);
    // rumah tetangga kiri & kanan, rumah Nisa di tengah
    rumah(P, -9.2, -9, { warna: '#f2d7a6', atap: '#c95a44', pintu: '#7a4a2a', jendela: [-7.7], lebar: 6 });
    rumah(P, 9.6, -9.5, { warna: '#f0b9c2', atap: '#b8503e', pintu: '#3a6aa0', jendela: [11.0], lebar: 6 });
    tiang(P, -5.2, 2.7); tiang(P, 12, 2.7); kabel(P, -30, -5.2, 6.9, 2.7, 0.6); kabel(P, -5.2, 12, 6.9, 2.7, 0.8); kabel(P, -5.2, 12, 6.6, 2.7, 1.0); kabel(P, 12, 40, 6.9, 2.7, 0.6);
    rumah(P, 0, -7, { warna: '#8fc9d6', atap: '#d9644a', nomor: '7', jendela: [1.4], pintuX: -1.3, pot: [[-2.5, 0.6], [2.6, 0.6]] });
    pohon(P, -4.6, -5.2, 1.0); pohon(P, 5.6, -5.8, 1.15, '#4f8f45');
    semak(P, -6.5, -3.2, 2.5); semak(P, 6.8, -3.4, 2.5); semak(P, -2.6, -6.2, 1.2, '#5fa04a'); semak(P, 3.2, -6.2, 1.4, '#5fa04a');
  },
  // ruang tengah rumah Nisa: dinding krem, jendela senja, sofa, meja kecil dengan toples, foto keluarga, jam, TV
  ruang(P, waktu) {
    const g = P.g; g.fillStyle = '#3a2a24'; g.fillRect(0, 0, W, H);
    const dind = '#f1dfbd', z0 = -4.2;
    g.fillStyle = '#c99a6a'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy);   // lantai sampai bawah layar (kamera dekat)
    P.poly([[-4.5, 0, z0], [4.5, 0, z0], [4.5, 0, 8], [-4.5, 0, 8]], '#c99a6a', { garis: false });     // lantai kayu
    for (let x = -4.5; x < 4.5; x += 0.45) P.poly([[x, 0.001, z0], [x + 0.02, 0.001, z0], [x + 0.02, 0.001, 8], [x, 0.001, 8]], 'rgba(90,50,25,0.35)', { garis: false });
    P.poly([[-4.5, 0.002, -3.4], [4.0, 0.002, -3.4], [4.0, 0.002, -0.6], [-4.5, 0.002, -0.6]], '#b8463a', { garis: false });   // karpet
    P.poly([[-4.2, 0.003, -3.2], [3.7, 0.003, -3.2], [3.7, 0.003, -0.8], [-4.2, 0.003, -0.8]], '#d8724a', { garis: false });
    P.poly([[-4.5, 0, z0], [-4.5, 0, 8], [-4.5, 3.2, 8], [-4.5, 3.2, z0]], shade(dind, 0.86), { z: z0 });   // dinding kiri
    P.poly([[4.5, 0, z0], [4.5, 0, 8], [4.5, 3.2, 8], [4.5, 3.2, z0]], shade(dind, 0.8), { z: z0 });       // dinding kanan
    P.rect(-4.5, 4.5, 0, 3.2, z0, dind);
    P.rect(-4.5, 4.5, 0, 0.18, z0 + 0.01, '#8a5a36');
    P.poly([[-4.5, 3.2, z0], [4.5, 3.2, z0], [4.5, 3.2, 8], [-4.5, 3.2, 8]], '#e8d8bc', { garis: false });
    // jendela senja dengan gorden
    P.rect(-3.4, -1.4, 1.0, 2.6, z0 + 0.01, '#f4efe2');
    const k = P.path([[-3.25, 1.12, z0 + 0.02], [-1.55, 1.12, z0 + 0.02], [-1.55, 2.48, z0 + 0.02], [-3.25, 2.48, z0 + 0.02]]);
    if (k) { const q0 = P.pt(0, 2.48, z0), q1 = P.pt(0, 1.12, z0); const gr = g.createLinearGradient(0, q0[1], 0, q1[1]); gr.addColorStop(0, waktu === 'malam' ? '#1c2448' : '#8a6ab0'); gr.addColorStop(1, waktu === 'malam' ? '#3a3f6a' : '#f6b27a'); g.fillStyle = gr; g.fill(k); }
    P.rect(-2.42, -2.38, 1.12, 2.48, z0 + 0.03, '#f4efe2', { garis: false }); P.rect(-3.25, -1.55, 1.78, 1.82, z0 + 0.03, '#f4efe2', { garis: false });
    for (const [a, b] of [[-3.7, -3.1], [-1.7, -1.1]]) P.poly([[a, 0.6, z0 + 0.06], [b, 0.6, z0 + 0.06], [b + 0.05, 2.75, z0 + 0.06], [a - 0.05, 2.75, z0 + 0.06]], '#d9483b', { z: z0 });
    P.rect(-3.8, -1.0, 2.75, 2.85, z0 + 0.07, '#8a5a36');
    // foto keluarga & jam dinding & kalender
    P.rect(0.0, 1.3, 1.9, 2.75, z0 + 0.02, '#8a5a36'); P.rect(0.1, 1.2, 2.0, 2.65, z0 + 0.03, '#f6e6c6');
    for (const [x, c, h] of [[0.35, '#3a6aa0', 2.4], [0.65, '#c8453c', 2.35], [0.95, '#f2a7bd', 2.25]]) { const q = P.pt(x, h, z0 + 0.04); if (q) { const s = P.s(z0); g.fillStyle = '#e8c49a'; g.beginPath(); g.arc(q[0], q[1], 0.09 * s, 0, 7); g.fill(); g.fillStyle = c; g.fillRect(q[0] - 0.11 * s, q[1] + 0.09 * s, 0.22 * s, 0.22 * s); } }
    { const q = P.pt(2.6, 2.6, z0 + 0.03), s = P.s(z0); if (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 0.28 * s, 0, 7); g.fill(); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.stroke(); g.lineWidth = P.lw(z0) * 0.8; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0], q[1] - 0.2 * s); g.moveTo(q[0], q[1]); g.lineTo(q[0] + 0.14 * s, q[1] + 0.06 * s); g.stroke(); } }
    P.rect(3.4, 4.0, 1.6, 2.4, z0 + 0.02, '#ffffff'); P.rect(3.4, 4.0, 2.2, 2.4, z0 + 0.03, '#d9483b');
    // sofa di depan dinding
    const sofa = '#5f7fa8';
    P.rect(-0.2, 3.4, 0.35, 1.3, z0 + 0.45, shade(sofa, 0.85)); P.rect(-0.2, 3.4, 0.35, 0.75, z0 + 1.1, sofa);
    P.rect(-0.45, -0.05, 0.3, 1.0, z0 + 1.15, shade(sofa, 0.9)); P.rect(3.25, 3.65, 0.3, 1.0, z0 + 1.15, shade(sofa, 0.9));
    P.rect(0.4, 1.0, 0.75, 1.15, z0 + 1.12, '#f2c14e'); P.rect(2.3, 2.9, 0.75, 1.15, z0 + 1.12, '#e8792f');
    // TV di lemari kiri
    P.rect(-4.4, -3.2, 0, 0.8, z0 + 2.4, '#8a5a36'); P.rect(-4.3, -3.3, 0.8, 1.45, z0 + 2.4, '#2a2a2e'); P.rect(-4.2, -3.4, 0.88, 1.38, z0 + 2.41, '#3e4a5a', { garis: false });
    // meja kecil + toples uang segitiga
    P.rect(0.4, 1.9, 0.0, 0.42, -3.0, '#7a4a2a'); P.rect(0.3, 2.0, 0.42, 0.5, -3.0, '#9a6a3a');
    if (P.opsi?.toples !== false) {
      const q = P.pt(1.15, 0.5, -3.0), s = P.s(-3.0);
      if (q) { const w = 0.34 * s, h = 0.42 * s; g.fillStyle = 'rgba(230,245,250,0.9)'; g.fillRect(q[0] - w / 2, q[1] - h, w, h); g.lineWidth = P.lw(-3); g.strokeStyle = INK; g.strokeRect(q[0] - w / 2, q[1] - h, w, h);
        let r = 5; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
        for (let i = 0; i < 16; i++) { const x = q[0] - w / 2 + 0.05 * s + rnd() * (w - 0.1 * s), y = q[1] - 0.04 * s - rnd() * (h * 0.7); g.fillStyle = ['#c9a274', '#b88f60', '#d8b88c'][i % 3]; g.beginPath(); g.moveTo(x - 0.035 * s, y + 0.02 * s); g.lineTo(x + 0.035 * s, y + 0.02 * s); g.lineTo(x, y - 0.035 * s); g.closePath(); g.fill(); g.lineWidth = 1; g.stroke(); }
        g.fillStyle = '#d9483b'; g.fillRect(q[0] - w / 2 - 0.02 * s, q[1] - h - 0.07 * s, w + 0.04 * s, 0.08 * s); g.strokeRect(q[0] - w / 2 - 0.02 * s, q[1] - h - 0.07 * s, w + 0.04 * s, 0.08 * s); }
    }
    // pot tanaman pojok
    P.rect(3.7, 4.2, 0, 0.5, -2.4, '#b8643e'); semak(P, 3.95, -2.4, 0.8, '#4f8a3c');
  },
};

// ---------- episode 04 part 2: gang sempit & rumah kosong no. 13 ----------
function tembokRumah(P, x0, x1, z, o = {}) {   // deretan rumah petak kampung tampak depan (tembok, pintu, jendela)
  const g = P.g, h = o.tinggi || 3.2;
  P.rect(x0, x1, 0, h, z, o.warna || '#e9d3b0');
  P.rect(x0, x1, 0, 0.45, z + 0.01, shade(o.warna || '#e9d3b0', 0.75));
  P.poly([[x0 - 0.3, h, z + 0.6], [x1 + 0.3, h, z + 0.6], [x1 + 0.3, h + 0.5, z - 0.4], [x0 - 0.3, h + 0.5, z - 0.4]], o.atap || '#b8573f', { z });
  if (o.pintu != null) { P.rect(o.pintu - 0.45, o.pintu + 0.45, 0.1, 2.1, z + 0.02, o.warnaPintu || '#5a7aa0'); P.rect(o.pintu + 0.25, o.pintu + 0.33, 1.05, 1.15, z + 0.03, '#e8c45a', { garis: false }); }
  for (const jx of o.jendela || []) { P.rect(jx - 0.55, jx + 0.55, 1.1, 2.2, z + 0.02, '#f4efe2'); P.rect(jx - 0.45, jx + 0.45, 1.2, 2.1, z + 0.03, o.kaca || '#9fc3d8'); P.rect(jx - 0.02, jx + 0.02, 1.2, 2.1, z + 0.04, '#f4efe2', { garis: false }); }
  if (o.retak) { g.strokeStyle = 'rgba(60,40,30,0.5)'; g.lineWidth = Math.max(1, P.lw(z) * 0.4); for (const [x, y] of o.retak) { const a = P.pt(x, y, z + 0.01), b = P.pt(x + 0.3, y - 0.4, z + 0.01), c = P.pt(x + 0.15, y - 0.75, z + 0.01); if (a && b && c) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.stroke(); } } }
}
// jemuran (tiang + tali + kain), digambar urut kedalaman bersama tokoh: kain bisa menutupi tokoh di belakangnya
export function jemuran(P, x0, x1, z, kain = ['#f2f2f2', '#e8792f', '#5fa8d3', '#f2c14e']) {
  for (const x of [x0, x1]) P.rect(x - 0.05, x + 0.05, 0, 2.3, z, '#8a8f98');
  const g = P.g, a = P.pt(x0, 2.2, z), b = P.pt(x1, 2.2, z); if (a && b) { g.strokeStyle = '#2a1d1a'; g.lineWidth = Math.max(1.2, P.lw(z) * 0.45); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 0.12 * P.s(z), ...b); g.stroke(); }
  const n = kain.length, w = (x1 - x0) / n;
  kain.forEach((c, i) => { const xa = x0 + i * w + 0.08, xb = xa + w - 0.16, bawah = 0.55 + (i % 2) * 0.35;
    P.poly([[xa, 2.18, z], [xb, 2.18, z], [xb + 0.04, bawah, z], [(xa + xb) / 2, bawah - 0.08, z], [xa - 0.04, bawah, z]], c, { z });
    const q = P.pt(xa + 0.1, 2.2, z); if (q) { g.fillStyle = '#d9483b'; g.fillRect(q[0] - 3, q[1] - 6, 6, 12); } });
}
// papan pengumuman sita bank (rumah no. 13)
export function papanSita(P, x, z) {
  P.rect(x - 0.06, x + 0.06, 0, 1.6, z, '#6a5040');
  P.papan(x, 1.25, z + 0.01, (g) => { g.save(); g.rotate(0.06); g.fillStyle = '#e8e2cc'; g.strokeStyle = '#2a1d1a'; g.lineWidth = 0.04; g.beginPath(); g.rect(-0.75, -0.42, 1.5, 0.84); g.fill(); g.stroke();
    g.scale(1, -1); g.fillStyle = '#a3241c'; g.font = '900 0.27px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DISITA', 0, -0.13);
    g.fillStyle = '#2a1d1a'; g.font = '800 0.17px Inter, sans-serif'; g.fillText('BANK PASAR', 0, 0.16); g.globalAlpha = 0.25; g.fillStyle = '#6a4a14'; g.fillRect(-0.75, -0.42, 1.5, 0.84); g.restore(); });
}
const DEPAN = { jemuran, papanSita };
export { DEPAN };
Object.assign(LATAR, {
  // dalam rumah kosong no. 13: gelap, cahaya masuk dari celah papan, karung & koper uang, kasur tipis, kliping koran di dinding
  dalam13(P, waktu) {
    const g = P.g, z0 = -4.6; g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#4a3a2c'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy);
    P.poly([[-4.5, 0, z0], [4.5, 0, z0], [4.5, 0, 8], [-4.5, 0, 8]], '#4a3a2c', { garis: false });
    for (let x = -4.5; x < 4.5; x += 0.5) P.poly([[x, 0.001, z0], [x + 0.02, 0.001, z0], [x + 0.02, 0.001, 8], [x, 0.001, 8]], 'rgba(20,12,6,0.4)', { garis: false });
    P.poly([[-4.5, 0, z0], [-4.5, 0, 8], [-4.5, 3.0, 8], [-4.5, 3.0, z0]], '#3a3028', { z: z0 }); P.poly([[4.5, 0, z0], [4.5, 0, 8], [4.5, 3.0, 8], [4.5, 3.0, z0]], '#342a22', { z: z0 });
    P.rect(-4.5, 4.5, 0, 3.0, z0, '#4c4034');
    for (const [x, y, w, h] of [[-3.6, 1.6, 1.0, 0.7], [2.2, 0.6, 1.3, 0.8], [0.6, 2.2, 0.8, 0.5]]) P.rect(x, x + w, y, y + h, z0 + 0.01, '#5c4e3e', { garis: false });
    // tembok bolong tempat uang disembunyikan
    P.rect(2.4, 3.6, 0.4, 1.4, z0 + 0.02, '#0e0a08');
    for (const [x, y, w] of [[2.3, 0.35, 0.4], [3.4, 1.35, 0.35], [2.2, 1.3, 0.3]]) P.rect(x, x + w, y, y + 0.18, z0 + 0.03, '#7a5a44');
    // jendela dipaku papan + berkas cahaya senja
    const jx = -2.0; P.rect(jx - 0.9, jx + 0.9, 1.1, 2.5, z0 + 0.02, '#f6b27a', { garis: false });
    for (const [y0, y1] of [[1.1, 1.38], [1.52, 1.85], [2.0, 2.5]]) P.rect(jx - 1.0, jx + 1.0, y0, y1, z0 + 0.04, '#6a4a32');
    g.save(); g.globalCompositeOperation = 'lighter'; for (const [y, w] of [[1.45, 0.14], [1.92, 0.15]]) { const a = P.pt(jx - 0.9, y, z0), b = P.pt(jx + 0.9, y + w, z0), c = P.pt(jx + 2.6, 0, 2.5), d = P.pt(jx + 0.4, 0, 2.5);
      if (a && b && c && d) { const gr = g.createLinearGradient(a[0], a[1], c[0], c[1]); gr.addColorStop(0, 'rgba(255,190,120,0.35)'); gr.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.closePath(); g.fill(); } } g.restore();
    // kliping koran lama di dinding
    P.rect(0.2, 1.3, 1.5, 2.5, z0 + 0.02, '#d8cba6'); P.rect(0.3, 1.2, 2.2, 2.4, z0 + 0.03, '#3a3020', { garis: false }); for (let i = 0; i < 5; i++) P.rect(0.3, 1.2 - (i % 2) * 0.3, 1.65 + i * 0.1, 1.7 + i * 0.1, z0 + 0.03, '#8a7a5a', { garis: false });
    // kasur tipis & bantal
    P.poly([[-4.3, 0.15, -2.6], [-2.2, 0.15, -2.6], [-2.2, 0.15, -0.8], [-4.3, 0.15, -0.8]], '#9aa8b0', { z: -0.8 }); P.rect(-4.3, -2.2, 0, 0.15, -0.8, '#7a8890');
    P.rect(-4.1, -3.4, 0.15, 0.4, -2.3, '#e8e2cc');
    // karung & koper uang di kanan
    const karung = (x, z, s) => { const q = P.pt(x, 0, z), k = P.s(z) * s; if (!q) return; g.fillStyle = '#b8a070'; g.beginPath(); g.moveTo(q[0] - 0.42 * k, q[1]); g.quadraticCurveTo(q[0] - 0.55 * k, q[1] - 0.7 * k, q[0] - 0.2 * k, q[1] - 0.95 * k); g.lineTo(q[0] + 0.2 * k, q[1] - 0.95 * k); g.quadraticCurveTo(q[0] + 0.55 * k, q[1] - 0.7 * k, q[0] + 0.42 * k, q[1]); g.closePath(); g.fill(); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke();
      g.fillStyle = '#2a1d1a'; g.font = `900 ${0.2 * k}px Inter, sans-serif`; g.textAlign = 'center'; g.fillText('BP', q[0], q[1] - 0.4 * k);
      for (let i = 0; i < 4; i++) { g.fillStyle = ['#c9a274', '#b88f60', '#d8b88c'][i % 3]; g.fillRect(q[0] - 0.3 * k + i * 0.15 * k, q[1] - 1.05 * k - (i % 2) * 0.05 * k, 0.18 * k, 0.1 * k); } };
    const koper = (x, z, w, h) => { P.rect(x - w / 2, x + w / 2, 0, h, z, '#5a3a2a'); P.rect(x - w / 2, x + w / 2, h * 0.45, h * 0.55, z + 0.01, '#3a2418', { garis: false }); P.rect(x - 0.12, x + 0.12, h, h + 0.12, z, '#3a2418'); };
    koper(2.4, -3.2, 1.1, 0.7); koper(3.4, -3.0, 0.9, 0.6); koper(2.9, -3.15, 1.0, 0.5);
    karung(1.6, -2.6, 1.0); karung(2.5, -2.2, 1.1); karung(3.5, -2.0, 1.0); karung(3.0, -1.4, 0.95);
    for (let i = 0; i < 10; i++) { const q = P.pt(1.2 + (i * 0.37) % 2.6, 0.01, -1.2 + (i * 0.23) % 0.8); if (q) { g.fillStyle = '#c9a274'; g.save(); g.translate(q[0], q[1]); g.rotate(i * 0.7); g.fillRect(-14, -7, 28, 14); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(-14, -7, 28, 14); g.restore(); } }
    g.fillStyle = 'rgba(10,5,0,0.25)'; g.fillRect(0, 0, W, H);
  },
  // gang sempit tampak samping: deretan rumah petak di belakang, jalan semen, got di depan, tiang & kabel
  lorong(P, waktu) {
    const g = P.g; langit(g, waktu, P.cam.hy);
    awan(P, -10, 12, -50, 1.4, 'rgba(255,214,200,0.7)'); awan(P, 14, 14, -55, 1.8, 'rgba(250,200,210,0.6)');
    for (let i = -8; i <= 8; i++) { const x = i * 4.2, h = 4.6 + (i * 53 % 5) * 0.4; P.rect(x - 1.9, x + 1.9, 0, h, -14, ['#d9b9a6', '#c8b6c9', '#bcc9a8'][(i + 9) % 3], { garis: false }); }
    P.tanah(-60, 60, -60, -3.0, '#b9ab94'); P.tanah(-60, 60, -3.0, 1.4, '#cfc6b6'); P.tanah(-60, 60, 1.4, 2.0, '#4a5560'); P.tanah(-60, 60, 2.0, 16, '#bdb3a2');
    for (let x = -40; x < 40; x += 1.1) P.poly([[x, 0.002, -3.0], [x + 0.02, 0.002, -3.0], [x + 0.02, 0.002, 1.4], [x, 0.002, 1.4]], 'rgba(90,80,70,0.25)', { garis: false });
    for (let x = -40; x < 40; x += 0.5) P.poly([[x, 0.003, 1.42], [x + 0.05, 0.003, 1.42], [x + 0.05, 0.003, 1.98], [x, 0.003, 1.98]], 'rgba(20,25,30,0.6)', { garis: false });   // jeruji got
    const W0 = ['#e9d3b0', '#cfe0c4', '#f2c6b4', '#d4dbe8', '#efe0a8'];
    for (let i = -6; i <= 6; i++) { const x = i * 4.4; tembokRumah(P, x - 2.15, x + 2.15, -3.2, { warna: W0[(i + 12) % 5], pintu: x - 1.0, jendela: [x + 1.0], warnaPintu: ['#5a7aa0', '#7a4a2a', '#4f8a5a'][(i + 9) % 3], retak: i % 2 ? [[x - 1.8, 2.6]] : null }); }
    for (let i = -5; i <= 5; i++) { const x = i * 4.4 + 2.2; P.rect(x - 0.18, x + 0.18, 0, 0.45, -2.6, '#b8643e'); semak(P, x, -2.6, 0.5, '#4f8a3c'); }
    tiang(P, -6.6, -2.9); tiang(P, 6.6, -2.9); kabel(P, -30, -6.6, 6.9, -2.9, 0.5); kabel(P, -6.6, 6.6, 6.9, -2.9, 0.9); kabel(P, 6.6, 30, 6.9, -2.9, 0.5); kabel(P, -6.6, 6.6, 6.5, -2.9, 1.1);
  },
  // ujung gang buntu: rumah tua no. 13 (cat mengelupas, jendela dipaku papan, pintu bergembok dengan lubang kecil di bawah)
  rumah13(P, waktu) {
    const g = P.g; langit(g, waktu, P.cam.hy);
    g.fillStyle = 'rgba(40,20,50,0.18)'; g.fillRect(0, 0, W, H);
    P.tanah(-60, 60, -60, 16, '#8d9a6a');
    P.poly([[-1.0, 0.001, -6.4], [1.2, 0.001, -6.4], [2.2, 0.001, 6], [-2.0, 0.001, 6]], '#b7a88a', { garis: false });
    rumput(P, -10, 10, -6, 3, 900, '#55683a');
    // tembok batas kiri-kanan (gang buntu)
    for (const s of [-1, 1]) { P.poly([[s * 3.6, 0, 4], [s * 3.6, 0, -6.6], [s * 3.6, 2.4, -6.6], [s * 3.6, 2.4, 4]], s < 0 ? '#c9b8a2' : '#b8a690', { z: -6.6 });
      for (let z = -6; z < 4; z += 1.1) { const a = P.pt(s * 3.6, 0.8 + ((z * 7) % 3 + 3) % 3 * 0.4, z), b = P.pt(s * 3.6, 1.0 + ((z * 7) % 3 + 3) % 3 * 0.4, z + 0.5); if (a && b) { g.fillStyle = 'rgba(120,70,50,0.35)'; g.fillRect(Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]) + 3, 10); } } }
    // rumah tua
    const z = -6.6, cx = 0.1, warna = '#a9a08a';
    P.rect(cx - 3.4, cx + 3.4, 0, 3.0, z, warna);
    for (const [x, y, w, h] of [[-2.6, 2.2, 0.9, 0.5], [1.8, 0.7, 1.1, 0.6], [-1.6, 0.9, 0.5, 0.4], [2.6, 2.4, 0.6, 0.4]]) P.rect(cx + x, cx + x + w, y, y + h, z + 0.01, '#8a7f6a', { garis: false });   // cat mengelupas
    P.poly([[cx - 3.9, 3.0, z + 0.4], [cx + 3.9, 3.0, z + 0.4], [cx + 3.9, 4.5, z - 2], [cx - 3.9, 4.5, z - 2]], '#7a4a3a', { z });
    P.poly([[cx - 2.0, 3.25, z + 0.05], [cx + 2.0, 3.25, z + 0.05], [cx, 4.7, z + 0.05]], '#9a9282', { z });
    for (const [a, b] of [[-3.9, -2.2], [1.0, 2.2]]) P.poly([[cx + a, 3.0, z + 0.45], [cx + b, 3.0, z + 0.45], [cx + b + 0.1, 3.35, z + 0.3], [cx + a + 0.2, 3.3, z + 0.3]], '#5a3a2e', { z });   // genteng melorot
    // jendela dipaku papan
    for (const jx of [cx - 2.0, cx + 2.0]) { P.rect(jx - 0.8, jx + 0.8, 1.0, 2.4, z + 0.02, '#2a2420');
      for (const [y0, y1, m] of [[1.15, 1.35, 0.05], [1.6, 1.8, -0.04], [2.05, 2.25, 0.03]]) P.poly([[jx - 0.95, y0 - m, z + 0.05], [jx + 0.95, y0 + m, z + 0.05], [jx + 0.95, y1 + m, z + 0.05], [jx - 0.95, y1 - m, z + 0.05]], '#9a7a52', { z });
      P.poly([[jx - 0.85, 1.05, z + 0.06], [jx - 0.65, 1.0, z + 0.06], [jx + 0.85, 2.3, z + 0.06], [jx + 0.65, 2.35, z + 0.06]], '#8a6a46', { z }); }
    // pintu kayu, gembok, lubang di bawah
    const px = cx + 0.0;
    if (P.opsi?.pintuBuka) { const d = P.path([[px - 0.6, 0, z + 0.03], [px + 0.6, 0, z + 0.03], [px + 0.6, 2.3, z + 0.03], [px - 0.6, 2.3, z + 0.03]]);
      if (d) { const q0 = P.pt(px, 1.2, z), gr = g.createRadialGradient(q0[0], q0[1], 5, q0[0], q0[1], 1.6 * P.s(z)); gr.addColorStop(0, '#7a5a3a'); gr.addColorStop(1, '#120c08'); g.fillStyle = gr; g.fill(d); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(d); }
      P.poly([[px - 0.6, 0, z + 0.03], [px - 0.6, 2.3, z + 0.03], [px - 1.05, 2.25, z + 0.9], [px - 1.05, 0.05, z + 0.9]], '#6a4a32', { z: z + 0.9 }); }
    else P.rect(px - 0.6, px + 0.6, 0, 2.3, z + 0.03, '#6a4a32');
    if (!P.opsi?.pintuBuka) {
    for (let k = -1; k <= 1; k++) P.rect(px + k * 0.38 - 0.01, px + k * 0.38 + 0.01, 0.05, 2.25, z + 0.04, '#4a3222', { garis: false });
    P.rect(px + 0.3, px + 0.55, 1.05, 1.35, z + 0.05, '#8a8f98');
    }
    const lh = P.pt(px - 0.15, 0.0, z + 0.06), s = P.s(z); if (lh) { g.fillStyle = '#0d0a08'; g.beginPath(); g.ellipse(lh[0], lh[1], 0.26 * s, 0.24 * s, 0, Math.PI, 0); g.fill(); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(); }
    // nomor 13 berkarat
    const q = P.pt(px + 1.05, 2.5, z + 0.05); if (q) { g.save(); g.translate(q[0], q[1]); g.rotate(0.12); g.fillStyle = '#7a5a3a'; g.fillRect(-0.32 * s, -0.2 * s, 0.64 * s, 0.4 * s); g.lineWidth = P.lw(z) * 0.7; g.strokeStyle = INK; g.strokeRect(-0.32 * s, -0.2 * s, 0.64 * s, 0.4 * s); g.fillStyle = '#e8d8b8'; g.font = `900 ${0.3 * s}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('13', 0, 0.02 * s); g.restore(); }
    // nasi bungkus karet merah di depan pintu
    if (P.opsi?.bungkus !== false) { const b = P.pt(px + 0.75, 0, z + 0.4), sb = P.s(z + 0.4); if (b) { g.fillStyle = '#c99a66'; g.beginPath(); g.ellipse(b[0], b[1] - 0.09 * sb, 0.24 * sb, 0.12 * sb, 0, 0, 7); g.fill(); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(); g.strokeStyle = '#e0202e'; g.lineWidth = Math.max(2, 0.03 * sb); g.beginPath(); g.ellipse(b[0], b[1] - 0.1 * sb, 0.24 * sb, 0.05 * sb, 0, 0, 7); g.stroke(); } }
    // pohon kering & semak liar
    P.rect(-2.9, -2.75, 0, 3.3, -4.5, '#5a4030'); for (const [dx, dy] of [[-0.6, 0.7], [0.5, 0.9], [-0.3, 1.3]]) P.poly([[-2.85, 2.4, -4.5], [-2.85 + dx, 2.4 + dy, -4.5], [-2.8 + dx, 2.45 + dy, -4.5], [-2.8, 2.5, -4.5]], '#5a4030', { z: -4.5 });
    semak(P, -2.6, -5.8, 1.6, '#556b35'); semak(P, 2.8, -5.8, 1.6, '#556b35');
  },
});

// mobil sedan hitam & motor, tampak samping (papan tegak menghadap kamera)
export function mobil(P, x, z, arah = 1) {
  P.papan(x, 0, z, (g) => {
    g.scale(arah, 1); g.lineJoin = 'round';
    const lw = 0.05, ink = (p) => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(p); };
    const b = new Path2D(); b.moveTo(-2.3, 0.3); b.lineTo(-2.35, 0.85); b.lineTo(-1.5, 0.95); b.lineTo(-0.9, 1.45); b.lineTo(0.9, 1.45); b.lineTo(1.5, 0.95); b.lineTo(2.3, 0.85); b.lineTo(2.35, 0.3); b.closePath();
    g.fillStyle = '#1d2026'; g.fill(b); ink(b);
    const k = new Path2D(); k.moveTo(-1.35, 0.98); k.lineTo(-0.82, 1.38); k.lineTo(0.0, 1.38); k.lineTo(0.0, 0.98); k.closePath(); k.moveTo(0.1, 0.98); k.lineTo(0.1, 1.38); k.lineTo(0.85, 1.38); k.lineTo(1.35, 0.98); k.closePath();
    g.fillStyle = '#7f95a8'; g.fill(k); ink(k);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-0.7, 1.05, 0.1, 0.28);
    g.fillStyle = '#c9ced6'; g.fillRect(-2.2, 0.55, 4.4, 0.05);
    g.fillStyle = '#fff1b0'; g.fillRect(2.18, 0.68, 0.16, 0.1); g.fillStyle = '#d9283a'; g.fillRect(-2.34, 0.68, 0.12, 0.12);
    for (const wx of [-1.45, 1.45]) { const w = new Path2D(); w.arc(wx, 0.32, 0.34, 0, 7); g.fillStyle = '#151515'; g.fill(w); ink(w); g.fillStyle = '#b9bec4'; g.beginPath(); g.arc(wx, 0.32, 0.16, 0, 7); g.fill(); }
  });
}
export function motor(P, x, z, warna = '#d9483b', arah = 1) {
  P.papan(x, 0, z, (g) => {
    g.scale(arah, 1); const lw = 0.04, ink = (p) => { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(p); };
    const b = new Path2D(); b.moveTo(-0.75, 0.45); b.lineTo(-0.8, 0.75); b.lineTo(-0.1, 0.8); b.lineTo(0.1, 0.45); b.closePath(); g.fillStyle = warna; g.fill(b); ink(b);
    const s = new Path2D(); s.moveTo(0.15, 0.4); s.lineTo(0.45, 1.05); s.lineTo(0.6, 1.0); s.lineTo(0.4, 0.4); s.closePath(); g.fillStyle = warna; g.fill(s); ink(s);
    g.fillStyle = '#1e1e22'; g.fillRect(-0.75, 0.78, 0.6, 0.1);
    for (const wx of [-0.55, 0.55]) { const w = new Path2D(); w.arc(wx, 0.24, 0.24, 0, 7); g.fillStyle = '#151515'; g.fill(w); ink(w); g.fillStyle = '#b9bec4'; g.beginPath(); g.arc(wx, 0.24, 0.1, 0, 7); g.fill(); }
    g.strokeStyle = INK; g.lineWidth = 0.05; g.beginPath(); g.moveTo(0.45, 1.05); g.lineTo(0.35, 1.2); g.stroke();
  });
}

// ---------- episode 05 "Semua Orang Mengenal Saya": kampung singgah ----------
// etalase warung (benda depan: bisa menutupi badan Bu Narti di belakangnya)
export function etalase(P, x, z) {
  const g = P.g;
  P.rect(x - 1.3, x + 1.3, 0, 0.95, z, '#9a6a3a'); P.rect(x - 1.3, x + 1.3, 0.62, 0.95, z + 0.01, '#c9e4ec', { garis: false });
  P.rect(x - 1.3, x + 1.3, 0.62, 0.95, z + 0.01, 'rgba(255,255,255,0)');
  for (let i = 0; i < 6; i++) { const bx = x - 1.1 + i * 0.42; P.rect(bx, bx + 0.3, 0.66, 0.86, z + 0.02, ['#e8792f', '#f2c14e', '#c8453c', '#7dbf5a', '#f2a7bd', '#5fa8d3'][i], { garis: false }); }
  P.rect(x - 1.38, x + 1.38, 0.95, 1.02, z + 0.02, '#7a4a2a');
  for (const [dx, c, h] of [[-0.9, '#e8d8a0', 0.34], [-0.35, '#f2c14e', 0.3], [0.3, '#d9a070', 0.36], [0.9, '#efe0b8', 0.28]]) {   // toples kerupuk
    P.rect(x + dx - 0.15, x + dx + 0.15, 1.02, 1.02 + h, z - 0.05, 'rgba(220,240,248,0.85)'); P.rect(x + dx - 0.12, x + dx + 0.12, 1.04, 1.0 + h * 0.75, z - 0.04, c, { garis: false }); P.rect(x + dx - 0.17, x + dx + 0.17, 1.02 + h, 1.08 + h, z - 0.04, '#d9483b'); }
  const gx = x - 1.15; P.rect(gx - 0.08, gx + 0.08, 1.02, 1.16, z + 0.05, '#2a1d1a'); P.rect(gx - 0.1, gx + 0.1, 1.15, 1.17, z + 0.05, '#f4efe2', { garis: false });   // gelas kopi
  if (P.opsi?.uap !== false) { const q = P.pt(gx, 1.22, z + 0.05), s = P.s(z - 0.3); if (q) { g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = Math.max(2, 0.02 * s); for (const o of [-0.03, 0.03]) { g.beginPath(); g.moveTo(q[0] + o * s, q[1]); g.bezierCurveTo(q[0] + (o + 0.04) * s, q[1] - 0.08 * s, q[0] + (o - 0.04) * s, q[1] - 0.14 * s, q[0] + o * s, q[1] - 0.22 * s); g.stroke(); } } }
}
// garis kapur turus (|||| / ) tersebar di bidang dinding: n kelompok, rapat (Mbah menghitung ribuan kali Aril pulang)
function turus(P, x0, x1, y0, y1, z, n, sd = 7, warna = 'rgba(245,240,225,0.78)') {
  const g = P.g; let r = sd; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const kol = Math.max(1, Math.round(Math.sqrt(n * (x1 - x0) / (y1 - y0)))), bar = Math.ceil(n / kol), dx = (x1 - x0) / kol, dy = (y1 - y0) / bar;
  g.strokeStyle = warna; g.lineCap = 'round'; g.lineWidth = Math.max(1, P.s(z) * dx * 0.05); g.beginPath();
  for (let i = 0; i < n; i++) { const c = i % kol, b = Math.floor(i / kol), bx = x0 + c * dx + dx * 0.12 + rnd() * dx * 0.08, by = y1 - b * dy - dy * 0.15, h = dy * 0.62, w = dx * 0.62;
    for (let k = 0; k < 4; k++) { const a = P.pt(bx + k * w / 4, by, z), e = P.pt(bx + k * w / 4 + (rnd() - 0.5) * w * 0.05, by - h, z); if (a && e) { g.moveTo(...a); g.lineTo(...e); } }
    const a = P.pt(bx - w * 0.1, by - h * 0.25, z), e = P.pt(bx + w * 0.85, by - h * 0.8, z); if (a && e) { g.moveTo(...a); g.lineTo(...e); } }
  g.stroke();
}
// pos ronda kecil: tiang kayu, atap seng, bangku, kentongan, TV tabung menyala (opsi.tv)
function posRonda(P, x, z) {
  const g = P.g;
  P.rect(x - 1.25, x + 1.25, 0, 2.2, z - 0.9, '#a7865e');
  for (const dx of [-1.25, 1.25]) for (const dz of [-0.9, 0.6]) P.rect(x + dx - 0.07, x + dx + 0.07, 0, 2.35, z + dz, '#6a4a32');
  P.poly([[x - 1.55, 2.3, z + 0.9], [x + 1.55, 2.3, z + 0.9], [x + 1.55, 2.75, z - 1.1], [x - 1.55, 2.75, z - 1.1]], '#8a9098', { z: z + 0.9 });
  P.rect(x - 1.2, x + 1.2, 0.45, 0.55, z - 0.2, '#8a5a36'); P.rect(x - 1.1, x - 1.0, 0, 0.45, z - 0.2, '#6a4a32'); P.rect(x + 1.0, x + 1.1, 0, 0.45, z - 0.2, '#6a4a32');   // bangku
  P.rect(x - 0.55, x + 0.15, 0.55, 1.1, z - 0.7, '#3a3a40'); P.rect(x - 0.48, x + 0.08, 0.62, 1.02, z - 0.68, P.opsi?.tv ? '#bfe6f0' : '#26303a', { garis: false });   // TV tabung
  if (P.opsi?.tv) { const q = P.pt(x - 0.2, 0.82, z - 0.6), s = P.s(z); if (q) { const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 1.6 * s); r.addColorStop(0, 'rgba(170,220,255,0.35)'); r.addColorStop(1, 'rgba(170,220,255,0)'); g.fillStyle = r; g.fillRect(q[0] - 1.6 * s, q[1] - 1.6 * s, 3.2 * s, 3.2 * s); } }
  for (let i = 0; i < 4; i++) P.rect(x + 0.35 + i * 0.17, x + 0.48 + i * 0.17, 0.55, 0.78, z - 0.7, ['#2a2a2e', '#3a3a40', '#2a2a2e', '#3a3a40'][i]);   // tumpukan kaset
  P.rect(x + 1.02, x + 1.18, 1.0, 1.75, z + 0.62, '#9a6a3a'); P.rect(x + 1.05, x + 1.15, 1.25, 1.5, z + 0.63, '#2a1d1a', { garis: false });   // kentongan
}
Object.assign(LATAR, {
  // kamar kos Aril: dinding hijau pudar, jendela pagi, kasur, lemari, helm cadangan di paku, kalender, pintu (opsi.pintuBuka = cahaya putih di luar)
  kamar(P, waktu) {
    const g = P.g, z0 = -3.4, dind = '#c9d6b8'; g.fillStyle = '#2a2a24'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#b8b0a0'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy);
    P.poly([[-4, 0, z0], [4, 0, z0], [4, 0, 8], [-4, 0, 8]], '#b8b0a0', { garis: false });
    for (let x = -4; x <= 4; x += 0.6) P.poly([[x, 0.001, z0], [x + 0.015, 0.001, z0], [x + 0.015, 0.001, 8], [x, 0.001, 8]], 'rgba(90,80,70,0.3)', { garis: false });
    for (let z = z0; z < 8; z += 0.6) P.poly([[-4, 0.001, z], [4, 0.001, z], [4, 0.001, z + 0.015], [-4, 0.001, z + 0.015]], 'rgba(90,80,70,0.3)', { garis: false });
    P.poly([[-4, 0, z0], [-4, 0, 8], [-4, 3.0, 8], [-4, 3.0, z0]], shade(dind, 0.85), { z: z0 }); P.poly([[4, 0, z0], [4, 0, 8], [4, 3.0, 8], [4, 3.0, z0]], shade(dind, 0.8), { z: z0 });
    P.rect(-4, 4, 0, 3.0, z0, dind); P.rect(-4, 4, 0, 0.15, z0 + 0.01, '#8a8270');
    P.poly([[-4, 3.0, z0], [4, 3.0, z0], [4, 3.0, 8], [-4, 3.0, 8]], '#e6e2d4', { garis: false }); P.rect(-4, 4, 2.9, 3.0, z0 + 0.01, '#d8d2c0');
    for (const [x, y, w, h] of [[-3.2, 2.2, 0.6, 0.3], [1.0, 0.5, 0.5, 0.4]]) P.rect(x, x + w, y, y + h, z0 + 0.01, shade(dind, 0.9), { garis: false });   // noda dinding
    // jendela pagi + berkas cahaya
    const jx = -1.6; P.rect(jx - 0.8, jx + 0.8, 1.1, 2.4, z0 + 0.01, '#f4efe2');
    const k = P.path([[jx - 0.68, 1.2, z0 + 0.02], [jx + 0.68, 1.2, z0 + 0.02], [jx + 0.68, 2.3, z0 + 0.02], [jx - 0.68, 2.3, z0 + 0.02]]);
    if (k) { const q0 = P.pt(0, 2.3, z0), q1 = P.pt(0, 1.2, z0); const gr = g.createLinearGradient(0, q0[1], 0, q1[1]); gr.addColorStop(0, '#bfe2f4'); gr.addColorStop(1, '#fff6dc'); g.fillStyle = gr; g.fill(k); }
    P.rect(jx - 0.02, jx + 0.02, 1.2, 2.3, z0 + 0.03, '#f4efe2', { garis: false }); P.rect(jx - 0.68, jx + 0.68, 1.73, 1.77, z0 + 0.03, '#f4efe2', { garis: false });
    P.poly([[jx - 1.0, 0.8, z0 + 0.05], [jx - 0.65, 0.8, z0 + 0.05], [jx - 0.6, 2.55, z0 + 0.05], [jx - 0.95, 2.55, z0 + 0.05]], '#e9b04a', { z: z0 });   // gorden
    g.save(); g.globalCompositeOperation = 'lighter'; { const a = P.pt(jx - 0.68, 2.3, z0), b = P.pt(jx + 0.68, 2.3, z0), c = P.pt(jx + 1.9, 0, 0.6), d = P.pt(jx - 0.2, 0, 0.6);
      if (a && b && c && d) { const gr = g.createLinearGradient(a[0], a[1], c[0], c[1]); gr.addColorStop(0, 'rgba(255,240,200,0.22)'); gr.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill(); } } g.restore();
    // kalender & foto kecil
    P.rect(2.3, 2.9, 1.6, 2.4, z0 + 0.02, '#ffffff'); P.rect(2.3, 2.9, 2.15, 2.4, z0 + 0.03, '#d9483b'); for (let i = 0; i < 4; i++) P.rect(2.36, 2.84, 1.7 + i * 0.1, 1.73 + i * 0.1, z0 + 0.03, '#bbb', { garis: false });
    // pintu di dinding belakang kanan
    const px = 0.55;
    if (P.opsi?.pintuBuka) { const d = P.path([[px - 0.55, 0, z0 + 0.02], [px + 0.55, 0, z0 + 0.02], [px + 0.55, 2.2, z0 + 0.02], [px - 0.55, 2.2, z0 + 0.02]]);
      if (d) { const q = P.pt(px, 1.1, z0), r = g.createRadialGradient(q[0], q[1], 5, q[0], q[1], 1.4 * P.s(z0)); r.addColorStop(0, '#ffffff'); r.addColorStop(1, '#f6ecd0'); g.fillStyle = r; g.fill(d); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.stroke(d); }
      P.poly([[px + 0.55, 0, z0 + 0.02], [px + 0.55, 2.2, z0 + 0.02], [px + 0.95, 2.15, z0 + 0.85], [px + 0.95, 0.05, z0 + 0.85]], '#8a5a36', { z: z0 + 0.85 }); }
    else { P.rect(px - 0.55, px + 0.55, 0, 2.2, z0 + 0.02, '#8a5a36'); P.rect(px - 0.42, px + 0.42, 1.25, 2.05, z0 + 0.03, '#9a6a44'); P.rect(px - 0.42, px + 0.42, 0.15, 1.05, z0 + 0.03, '#9a6a44'); P.rect(px + 0.3, px + 0.42, 1.0, 1.08, z0 + 0.04, '#e8c45a'); }
    // lemari kiri
    P.rect(-3.9, -2.7, 0, 2.3, z0 + 0.5, '#8a5a36'); P.rect(-3.86, -3.32, 0.15, 2.2, z0 + 0.52, '#9a6a44'); P.rect(-3.28, -2.74, 0.15, 2.2, z0 + 0.52, '#9a6a44');
    P.rect(-3.4, -3.34, 1.0, 1.3, z0 + 0.53, '#e8c45a'); P.rect(-3.26, -3.2, 1.0, 1.3, z0 + 0.53, '#e8c45a');
    // kasur besi kanan + bantal + selimut kusut
    P.rect(1.1, 3.9, 0, 0.55, -1.2, '#4a5a6a'); P.rect(1.1, 1.2, 0, 0.95, -1.2, '#4a5a6a'); P.rect(3.8, 3.9, 0, 0.95, -1.2, '#4a5a6a');
    P.poly([[1.2, 0.55, -3.2], [3.8, 0.55, -3.2], [3.8, 0.55, -1.2], [1.2, 0.55, -1.2]], '#e8e4d8', { z: -1.2 }); P.rect(1.2, 3.8, 0.4, 0.55, -1.15, '#d8d2c2');
    P.rect(3.0, 3.7, 0.55, 0.78, -2.8, '#f6f2e8'); P.poly([[1.3, 0.56, -2.2], [2.8, 0.56, -2.4], [2.9, 0.75, -1.5], [1.4, 0.7, -1.3]], '#5f8ac4', { z: -1.3 });
    // meja kecil + jam weker
    P.rect(-1.9, -0.9, 0, 0.7, -2.6, '#7a4a2a'); P.rect(-2.0, -0.8, 0.7, 0.78, -2.6, '#9a6a3a'); P.rect(-1.55, -1.25, 0.78, 1.05, -2.65, '#d9483b'); P.rect(-1.5, -1.3, 0.83, 1.0, -2.64, '#fffaf0', { garis: false });
  },
  // warung kopi Bu Narti (pagi): fasad papan, atap seng, sachet kopi renteng, dinding foto (kiri), bangku panjang, kampung di belakang
  warung(P, waktu) {
    const g = P.g; langit(g, waktu, P.cam.hy);
    awan(P, -12, 12, -50, 1.5, 'rgba(255,255,255,0.8)'); awan(P, 15, 14, -55, 1.8, 'rgba(255,255,255,0.7)');
    for (let i = -6; i <= 6; i++) pohon(P, i * 6 + 2, -18, 1.3, '#6f9a58');
    P.tanah(-60, 60, -60, 16, '#c9b89a'); P.tanah(-60, 60, -1.6, 16, '#bfb3a0');
    for (let i = -6; i <= 6; i++) { if (Math.abs(i) <= 1) continue; const x = i * 4.4; tembokRumah(P, x - 2.15, x + 2.15, -6.5, { warna: ['#e9d3b0', '#cfe0c4', '#f2c6b4', '#d4dbe8'][(i + 12) % 4], pintu: x - 1.0, jendela: [x + 1.0] }); }
    // bangunan warung
    const z = -4.2;
    P.rect(-3.6, 3.6, 0, 2.9, z, '#b07a4a'); for (let x = -3.6; x < 3.6; x += 0.32) P.rect(x, x + 0.02, 0, 2.9, z + 0.005, 'rgba(70,40,20,0.35)', { garis: false });
    P.rect(-3.6, 3.6, 2.6, 2.9, z + 0.01, '#8a5a36');
    // papan nama
    P.rect(-1.6, 1.6, 3.0, 3.6, z + 0.6, '#2f6b4f'); P.papan(0, 3.3, z + 0.62, (gg, px) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#ffe9a8'; gg.font = '900 0.36px Inter, sans-serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('WARUNG KOPI', 0, 0.02); gg.restore(); });
    // rak + sachet kopi renteng (kanan)
    for (let k = 0; k < 6; k++) { const x = 1.2 + k * 0.35; for (let j = 0; j < 5; j++) P.rect(x, x + 0.26, 2.45 - j * 0.3, 2.7 - j * 0.3, z + 0.03, ['#2a1d1a', '#c8453c', '#f2c14e', '#7a4a2a', '#e8792f', '#5a3a2a'][k], { w: 1.5 }); }
    P.rect(2.0, 3.3, 0.9, 0.98, z + 0.05, '#7a4a2a'); for (const [x, c] of [[2.15, '#d9483b'], [2.5, '#5fa8d3'], [2.85, '#7dbf5a'], [3.15, '#f2c14e']]) P.rect(x, x + 0.2, 0.98, 1.35, z + 0.06, c);
    // dinding foto (kiri): bingkai-bingkai kecil berisi orang-orang yang sama
    const foto = [[-3.35, 1.95, 0.55, 0.42], [-2.7, 2.05, 0.45, 0.35], [-2.15, 1.9, 0.5, 0.4], [-3.25, 1.4, 0.48, 0.38], [-2.65, 1.35, 0.6, 0.45], [-1.95, 1.45, 0.42, 0.33]];
    foto.forEach(([x, y, w, h], i) => { P.rect(x, x + w, y, y + h, z + 0.03, '#3a2418'); P.rect(x + 0.04, x + w - 0.04, y + 0.04, y + h - 0.04, z + 0.035, i % 2 ? '#c8b48a' : '#9a9a94', { garis: false });
      for (let k = 0; k < 4; k++) { const cx = x + 0.1 + k * (w - 0.2) / 3, q = P.pt(cx, y + h * 0.42, z + 0.04), s = P.s(z); if (q) { g.fillStyle = i % 2 ? '#6a5030' : '#4a4a48'; g.beginPath(); g.arc(q[0], q[1] - 0.05 * s, 0.035 * s, 0, 7); g.fill(); g.fillRect(q[0] - 0.035 * s, q[1] - 0.01 * s, 0.07 * s, 0.1 * s); } } });
    // atap seng menjorok + tiang
    P.poly([[-3.9, 2.9, z], [3.9, 2.9, z], [3.9, 2.45, -1.1], [-3.9, 2.45, -1.1]], '#9aa0a8', { z: -1.1 });
    for (let x = -3.9; x < 3.9; x += 0.35) P.poly([[x, 2.9, z], [x + 0.03, 2.9, z], [x + 0.03, 2.45, -1.1], [x, 2.45, -1.1]], 'rgba(60,60,70,0.35)', { garis: false });
    for (const x of [-3.7, 3.7]) P.rect(x - 0.07, x + 0.07, 0, 2.5, -1.2, '#6a4a32');
    // bangku panjang (kiri depan)
    P.rect(-3.3, -1.5, 0.42, 0.5, -1.6, '#8a5a36'); P.rect(-3.2, -3.1, 0, 0.42, -1.6, '#6a4a32'); P.rect(-1.7, -1.6, 0, 0.42, -1.6, '#6a4a32');
    semak(P, 4.6, -3.6, 1.4); P.rect(-4.5, -4.1, 0, 0.5, -3.0, '#b8643e'); semak(P, -4.3, -3.0, 0.6, '#4f8a3c');
  },
  // gapura ujung kampung: tugu bata "RT 00 / RW 00", di luarnya kabut putih; pos ronda di kanan. opsi.cahaya = gapura menyala saat senja
  gapura(P, waktu) {
    const g = P.g; langit(g, waktu, P.cam.hy);
    P.tanah(-60, 60, -60, 16, waktu === 'malam' ? '#3d4a3a' : '#a9a68a');
    P.poly([[-1.3, 0.001, -9], [1.3, 0.001, -9], [2.0, 0.001, 8], [-2.0, 0.001, 8]], '#cfc6b0', { garis: false });
    // kabut di balik gapura
    const zg = -7.0, q0 = P.pt(0, 0, zg - 0.2);
    if (q0) { const top = P.pt(0, 9, zg - 0.2); const gr = g.createLinearGradient(0, top ? top[1] : 0, 0, q0[1] + 20); gr.addColorStop(0, 'rgba(240,240,236,0)'); gr.addColorStop(0.45, 'rgba(240,240,236,0.92)'); gr.addColorStop(1, 'rgba(250,250,246,1)'); g.fillStyle = gr; g.fillRect(0, 0, W, q0[1] + 4); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (3.2 + i * 2.2); tembokRumah(P, x - 1.0, x + 1.0, -5.4 - i * 0.3, { warna: ['#e9d3b0', '#cfe0c4', '#f2c6b4', '#d4dbe8'][i], jendela: [x], tinggi: 2.8 }); }
    pohon(P, -5.2, -3.4, 1.05); pohon(P, 6.4, -2.4, 1.0, '#4f8f45');
    // gapura
    for (const s of [-1, 1]) { const x = s * 1.6; P.rect(x - 0.32, x + 0.32, 0, 3.2, zg, '#b8573f'); for (let y = 0.25; y < 3.2; y += 0.28) P.rect(x - 0.32, x + 0.32, y, y + 0.02, zg + 0.005, 'rgba(70,30,20,0.4)', { garis: false });
      P.rect(x - 0.42, x + 0.42, 3.2, 3.45, zg + 0.01, '#d8cdb8'); P.poly([[x - 0.3, 3.45, zg], [x + 0.3, 3.45, zg], [x, 3.95, zg]], '#b8573f', { z: zg }); }
    P.rect(-1.5, 1.5, 2.75, 3.25, zg + 0.02, '#f2ead6');
    P.papan(0, 3.0, zg + 0.03, (gg) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#2a1d1a'; gg.font = '900 0.3px Inter, sans-serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('RT 00 / RW 00', 0, 0.02); gg.restore(); });
    if (P.opsi?.cahaya) { const a = P.pt(0, 1.4, zg - 0.1), s = P.s(zg); if (a) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(a[0], a[1], 10, a[0], a[1], 4.5 * s); r.addColorStop(0, 'rgba(255,248,215,0.95)'); r.addColorStop(0.35, 'rgba(255,225,160,0.55)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,250,230,0.9)'; const p = P.path([[-1.28, 0, zg], [1.28, 0, zg], [1.28, 2.75, zg], [-1.28, 2.75, zg]]); if (p) g.fill(p); g.restore(); } }
    posRonda(P, 3.4, -3.0);
    semak(P, -2.6, -6.6, 1.0, '#556b35'); semak(P, 2.6, -6.6, 1.0, '#556b35');
  },
  // rumah Mbah Sri: dinding papan penuh garis kapur turus (ribuan), lampu teplok, meja, kotak kayu, dipan bambu, jendela senja
  rumahmbah(P, waktu) {
    const g = P.g, z0 = -3.6; g.fillStyle = '#1c140e'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#6a5038'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy);
    P.poly([[-4, 0, z0], [4, 0, z0], [4, 0, 8], [-4, 0, 8]], '#6a5038', { garis: false });
    const papan = (pts, c) => P.poly(pts, c, { z: z0 });
    papan([[-4, 0, z0], [-4, 0, 8], [-4, 3.2, 8], [-4, 3.2, z0]], '#5e4430'); papan([[4, 0, z0], [4, 0, 8], [4, 3.2, 8], [4, 3.2, z0]], '#56402c');
    P.poly([[-4, 3.2, z0], [4, 3.2, z0], [4, 3.2, 8], [-4, 3.2, 8]], '#3a2a1c', { garis: false });
    P.rect(-4, 4, 0, 3.2, z0, '#6e5038'); for (let x = -4; x < 4; x += 0.28) P.rect(x, x + 0.018, 0, 3.2, z0 + 0.003, 'rgba(25,15,8,0.55)', { garis: false });
    for (let z = z0; z < 6; z += 0.28) { P.poly([[-4, 0, z], [-4, 3.2, z], [-4, 3.2, z + 0.018], [-4, 0, z + 0.018]], 'rgba(25,15,8,0.5)', { garis: false }); P.poly([[4, 0, z], [4, 3.2, z], [4, 3.2, z + 0.018], [4, 0, z + 0.018]], 'rgba(25,15,8,0.5)', { garis: false }); }
    // jendela kecil senja
    P.rect(1.6, 2.8, 1.5, 2.4, z0 + 0.01, '#3a2a1e'); P.rect(1.7, 2.7, 1.6, 2.3, z0 + 0.02, waktu === 'malam' ? '#2a3150' : '#f6a86a', { garis: false }); P.rect(2.18, 2.22, 1.6, 2.3, z0 + 0.03, '#3a2a1e', { garis: false });
    // ribuan garis kapur: dinding belakang (kecuali jendela) & dua dinding samping
    turus(P, -3.9, 1.45, 0.25, 3.1, z0 + 0.01, 520, 3); turus(P, 2.95, 3.9, 0.25, 3.1, z0 + 0.01, 90, 5); turus(P, 1.6, 2.8, 0.25, 1.4, z0 + 0.01, 40, 6); turus(P, 1.6, 2.8, 2.45, 3.1, z0 + 0.01, 18, 8);
    for (const s of [-1, 1]) { const X = s * 3.99; let r = s > 0 ? 11 : 13; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280); g.strokeStyle = 'rgba(245,240,225,0.7)'; g.lineCap = 'round'; g.beginPath();
      for (let i = 0; i < 700; i++) { const z = z0 + 0.1 + (i % 28) * 0.36 + rnd() * 0.05, y = 3.05 - Math.floor(i / 28) * 0.11; if (y < 0.2) break; for (let k = 0; k < 4; k++) { const a = P.pt(X, y, z + k * 0.06), e = P.pt(X, y - 0.07, z + k * 0.06); if (a && e) { g.moveTo(...a); g.lineTo(...e); } } const a = P.pt(X, y - 0.02, z - 0.02), e = P.pt(X, y - 0.06, z + 0.22); if (a && e) { g.moveTo(...a); g.lineTo(...e); } }
      g.lineWidth = Math.max(1, P.lw(2) * 0.25); g.stroke(); }
    // dipan bambu kiri + tikar
    P.rect(-3.9, -1.9, 0, 0.45, -1.6, '#b89a5a'); P.poly([[-3.9, 0.45, -3.4], [-1.9, 0.45, -3.4], [-1.9, 0.45, -1.6], [-3.9, 0.45, -1.6]], '#d8bd7a', { z: -1.6 });
    for (let x = -3.8; x < -1.9; x += 0.2) P.poly([[x, 0.452, -3.4], [x + 0.02, 0.452, -3.4], [x + 0.02, 0.452, -1.6], [x, 0.452, -1.6]], 'rgba(120,90,40,0.5)', { garis: false });
    // meja + kotak kayu + lampu teplok
    P.rect(0.2, 1.8, 0, 0.75, -2.3, '#5a3a24'); P.rect(0.1, 1.9, 0.75, 0.83, -2.3, '#7a4a2a');
    if (P.opsi?.kotak !== false) { P.rect(0.35, 1.05, 0.83, 1.15, -2.45, '#8a5a36'); P.rect(0.33, 1.07, 1.15, 1.22, -2.5, '#6a4026'); P.rect(0.66, 0.74, 0.95, 1.05, -2.4, '#c9a64a'); }
    P.rect(1.35, 1.55, 0.83, 0.95, -2.4, '#5a4a30'); P.rect(1.39, 1.51, 0.95, 1.25, -2.42, 'rgba(240,230,200,0.6)');
    { const q = P.pt(1.45, 1.1, -2.4), s = P.s(-2.4); if (q) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 2.6 * s); r.addColorStop(0, 'rgba(255,200,110,0.75)'); r.addColorStop(0.25, 'rgba(255,170,80,0.25)'); r.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore();
      g.fillStyle = '#ffd27a'; g.beginPath(); g.ellipse(q[0], q[1], 0.03 * s, 0.06 * s, 0, 0, 7); g.fill(); } }
    g.fillStyle = 'rgba(20,10,0,0.18)'; g.fillRect(0, 0, W, H);
  },
});
DEPAN.etalase = etalase;

// ---------- episode 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan" ----------
// gradien sepanjang kedalaman (z0 dekat -> z1 jauh) untuk dinding/lantai: makin jauh makin gelap
function gradZ(P, x, y, z0, z1, c0, c1) { const a = P.pt(x, y, Math.min(z0, P.cam.z - 0.3)), b = P.pt(x, y, z1); if (!a || !b) return c0; const gr = P.g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; }
const PINTU06 = [['#3f7fb5', 'biru'], ['#4f8a4a', 'hijau'], ['#e88aa8', 'pink'], ['#5a3a24', 'cokelat']];
// pintu di dinding samping (X = ±1.3), pusat zc
function pintuSamping(P, X, zc, warna, o = {}) {
  const s = Math.sign(X), x = X - s * 0.01, w = 0.46, h = 2.05;
  P.poly([[x, 0, zc - w - 0.06], [x, 0, zc + w + 0.06], [x, h + 0.08, zc + w + 0.06], [x, h + 0.08, zc - w - 0.06]], '#3a2a20', { z: zc });   // kusen
  if (o.buka) { const d = P.path([[x, 0, zc - w], [x, 0, zc + w], [x, h, zc + w], [x, h, zc - w]]); if (d) { const q = P.pt(x, 1, zc); const r = P.g.createRadialGradient(q[0], q[1], 4, q[0], q[1], 1.6 * P.s(zc)); r.addColorStop(0, '#fff4cf'); r.addColorStop(1, '#e8b860'); P.g.fillStyle = r; P.g.fill(d); } return; }
  P.poly([[x, 0, zc - w], [x, 0, zc + w], [x, h, zc + w], [x, h, zc - w]], warna, { z: zc });
  P.poly([[x - s * 0.005, 1.2, zc - w + 0.1], [x - s * 0.005, 1.2, zc + w - 0.1], [x - s * 0.005, 1.9, zc + w - 0.1], [x - s * 0.005, 1.9, zc - w + 0.1]], shade(warna, 1.12), { z: zc });
  P.poly([[x - s * 0.005, 0.15, zc - w + 0.1], [x - s * 0.005, 0.15, zc + w - 0.1], [x - s * 0.005, 1.0, zc + w - 0.1], [x - s * 0.005, 1.0, zc - w + 0.1]], shade(warna, 1.12), { z: zc });
  P.poly([[x - s * 0.02, 1.0, zc + s * 0.0 + 0.32], [x - s * 0.02, 1.0, zc + 0.38], [x - s * 0.02, 1.08, zc + 0.38], [x - s * 0.02, 1.08, zc + 0.32]], '#e8c45a', { z: zc });
  if (o.paku) for (const [y0, y1] of [[0.5, 1.5], [1.6, 0.7]]) P.poly([[x - s * 0.04, y0, zc - w - 0.1], [x - s * 0.04, y0 + 0.16, zc - w - 0.1], [x - s * 0.04, y1 + 0.16, zc + w + 0.1], [x - s * 0.04, y1, zc + w + 0.1]], '#a8865a', { z: zc });
}
// pintu di dinding ujung (menghadap kamera)
function pintuUjung(P, x, z, warna, o = {}) {
  const g = P.g, w = o.kecil ? 0.32 : 0.5, h = o.kecil ? 1.0 : 2.05;
  P.rect(x - w - 0.07, x + w + 0.07, 0, h + 0.08, z + 0.01, '#3a2a20');
  if (o.buka) { const d = P.path([[x - w, 0, z + 0.02], [x + w, 0, z + 0.02], [x + w, h, z + 0.02], [x - w, h, z + 0.02]]); if (d) { const q = P.pt(x, h * 0.5, z); const r = g.createRadialGradient(q[0], q[1], 4, q[0], q[1], 1.5 * P.s(z)); r.addColorStop(0, '#fff6d8'); r.addColorStop(1, '#f0c070'); g.fillStyle = r; g.fill(d); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(d); }
    g.save(); g.globalCompositeOperation = 'lighter'; const a = P.pt(x - w, 0, z), b = P.pt(x + w, 0, z), c = P.pt(x + w * 2.2, 0, z + 3.2), dd = P.pt(x - w * 2.2, 0, z + 3.2); if (a && b && c && dd) { const gr = g.createLinearGradient(0, a[1], 0, c[1]); gr.addColorStop(0, 'rgba(255,220,150,0.35)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...dd); g.closePath(); g.fill(); } g.restore(); return; }
  P.rect(x - w, x + w, 0, h, z + 0.02, warna);
  P.rect(x - w + 0.1, x + w - 0.1, h * 0.58, h - 0.12, z + 0.03, shade(warna, 1.12)); P.rect(x - w + 0.1, x + w - 0.1, 0.12, h * 0.5, z + 0.03, shade(warna, 1.12));
  P.rect(x + w - 0.16, x + w - 0.08, h * 0.48, h * 0.53, z + 0.04, '#e8c45a');
  if (o.kelupas) { let r = 21; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280); for (let i = 0; i < 14; i++) { const px = x - w + 0.05 + rnd() * (w * 2 - 0.2), py = 0.1 + rnd() * (h - 0.3); P.rect(px, px + 0.06 + rnd() * 0.12, py, py + 0.04 + rnd() * 0.1, z + 0.035, '#c9b8a0', { garis: false }); } }
  if (o.kunci) { const q = P.pt(x + w - 0.12, h * 0.44, z + 0.05), s = P.s(z); if (q) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 1, q[0], q[1], 0.5 * s); r.addColorStop(0, 'rgba(255,220,140,0.9)'); r.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = r; g.fillRect(q[0] - 0.5 * s, q[1] - 0.5 * s, s, s); g.restore(); g.fillStyle = '#ffe2a0'; g.beginPath(); g.arc(q[0], q[1] - 0.015 * s, 0.018 * s, 0, 7); g.fill(); g.fillRect(q[0] - 0.008 * s, q[1] - 0.01 * s, 0.016 * s, 0.04 * s); }
    g.save(); g.globalCompositeOperation = 'lighter'; const a = P.pt(x - w, 0.005, z + 0.03), b = P.pt(x + w, 0.005, z + 0.03), c = P.pt(x + w + 0.2, 0.005, z + 0.5), d = P.pt(x - w - 0.2, 0.005, z + 0.5); if (a && b && c && d) { g.fillStyle = 'rgba(255,210,130,0.35)'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.fill(); } g.restore(); }
}
function fotoKeluarga(P, x, y, z, n = 4, dinding = 'ujung') {
  const g = P.g; P.rect(x - 0.36, x + 0.36, y - 0.26, y + 0.26, z, '#6a4026'); P.rect(x - 0.3, x + 0.3, y - 0.2, y + 0.2, z + 0.005, '#e8dcc0', { garis: false });
  const warna = ['#3a6aa0', '#e8792f', '#5a8a6a', '#f29ab0', '#d9483b'].slice(0, n), s = P.s(z);
  warna.forEach((c, i) => { const q = P.pt(x - 0.22 + i * 0.44 / Math.max(1, n - 1), y - 0.02, z + 0.01); if (!q) return; const k = i >= 2 ? 0.75 : 1; g.fillStyle = '#d9ab7c'; g.beginPath(); g.arc(q[0], q[1] - 0.05 * s * k, 0.045 * s * k, 0, 7); g.fill(); g.fillStyle = c; g.fillRect(q[0] - 0.05 * s * k, q[1], 0.1 * s * k, 0.14 * s * k); });
}
Object.assign(LATAR, {
  // lorong rumah kontrakan Raka (malam): 3 pintu asli (kamar Raka kiri, kamar Ayah-Ibu & kamar mandi kanan) + pintu baru di ujung.
  // opsi: baru (0-4 pintu baru: biru, hijau, merah muda, cokelat), ekstra (meter lorong tambahan), paku (pintu samping dipaku),
  //       buka (indeks pintu baru yang terbuka & bercahaya), kunci (cahaya dari lubang kunci pintu terakhir), kecil (pintu kecil di ujung, akhir cerita)
  lorongrumah(P, waktu) {
    const g = P.g, o = P.opsi || {}, n = o.baru || 0, X = 1.3, Hh = 2.65, zN = 6;
    const zE = -3.4 - 1.9 * Math.max(0, n - 1) - (o.ekstra || 0);
    g.fillStyle = '#0e0b0a'; g.fillRect(0, 0, W, H);
    const gelap = Math.min(0.85, 0.15 + (-zE - 3.4) * 0.07);
    P.poly([[-X, 0, zE], [X, 0, zE], [X, 0, zN], [-X, 0, zN]], gradZ(P, 0, 0, 2, zE, '#9a8466', shade('#9a8466', 1 - gelap)), { garis: false });   // lantai ubin
    for (let z = zE; z < zN; z += 0.5) P.poly([[-X, 0.001, z], [X, 0.001, z], [X, 0.001, z + 0.012], [-X, 0.001, z + 0.012]], 'rgba(40,30,20,0.35)', { garis: false });
    for (const x of [-0.65, 0, 0.65]) P.poly([[x, 0.001, zE], [x + 0.012, 0.001, zE], [x + 0.012, 0.001, zN], [x, 0.001, zN]], 'rgba(40,30,20,0.35)', { garis: false });
    P.poly([[-X, Hh, zE], [X, Hh, zE], [X, Hh, zN], [-X, Hh, zN]], gradZ(P, 0, Hh, 2, zE, '#d8d0bc', shade('#d8d0bc', 1 - gelap)), { garis: false });   // plafon
    const dind = '#d9c9a2';
    P.rect(-X, X, 0, Hh, zE, shade(dind, 0.9 - gelap * 0.8));   // dinding ujung
    for (const s of [-1, 1]) P.poly([[s * X, 0, zE], [s * X, 0, zN], [s * X, Hh, zN], [s * X, Hh, zE]], gradZ(P, s * X, 1.2, 2, zE, shade(dind, s < 0 ? 0.92 : 0.84), shade(dind, (s < 0 ? 0.92 : 0.84) * (1 - gelap))), { z: zE });
    for (const s of [-1, 1]) P.poly([[s * X, 0, zE], [s * X, 0, zN], [s * X, 0.12, zN], [s * X, 0.12, zE]], '#7a5a3a', { garis: false });
    // pintu asli
    pintuSamping(P, X, -2.4, '#8aa0b0');                   // kamar mandi
    pintuSamping(P, -X, -0.7, '#c9a06a');                  // kamar Raka
    pintuSamping(P, X, -0.3, '#b07a4a');                   // kamar Ayah-Ibu
    // pintu-pintu baru
    for (let k = 0; k < n - 1; k++) { const zc = -3.4 - 1.9 * k - 0.95; pintuSamping(P, k % 2 ? X : -X, zc, PINTU06[k][0], { paku: o.paku, buka: o.buka === k }); }
    if (n >= 1) { const k = n - 1; pintuUjung(P, 0, zE, PINTU06[k][0], { buka: o.buka === k, kunci: o.kunci && k === 3, kelupas: k === 0 }); }
    else { fotoKeluarga(P, 0, 1.55, zE + 0.01, o.fotoLima ? 5 : 4); if (o.kecil) pintuUjung(P, 0.55, zE, '#f2ead6', { kecil: true, buka: o.kecilBuka }); }
    if (n >= 1) fotoKeluarga(P, -X + 0.01, 1.6, 1.4, 4);   // (tersembunyi di dinding kiri dekat kamera)
    // lampu bohlam di plafon
    const q = P.pt(0, Hh - 0.15, -1.0), s = P.s(-1.0);
    if (q) { g.strokeStyle = INK; g.lineWidth = P.lw(-1); const q2 = P.pt(0, Hh, -1.0); if (q2) { g.beginPath(); g.moveTo(...q2); g.lineTo(...q); g.stroke(); }
      g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 2.4 * s); r.addColorStop(0, waktu === 'pagi' ? 'rgba(255,240,200,0.3)' : 'rgba(255,214,140,0.55)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore();
      g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(q[0], q[1], 0.07 * s, 0, 7); g.fill(); g.lineWidth = P.lw(-1) * 0.6; g.stroke(); }
  },
  // kamar Arka: kamar anak berdebu (biru pudar), ranjang kecil, poster bola, gambar krayon, bola & mobil-mobilan, seragam SD tergantung, sarang laba-laba
  kamararka(P, waktu) {
    const g = P.g, z0 = -3.2, dind = '#a9c0c8'; g.fillStyle = '#1a1a1e'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#8a7e6a'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy);
    P.poly([[-3.2, 0, z0], [3.2, 0, z0], [3.2, 0, 8], [-3.2, 0, 8]], '#8a7e6a', { garis: false });
    for (let x = -3.2; x <= 3.2; x += 0.5) P.poly([[x, 0.001, z0], [x + 0.015, 0.001, z0], [x + 0.015, 0.001, 8], [x, 0.001, 8]], 'rgba(60,50,40,0.3)', { garis: false });
    P.poly([[-3.2, 0, z0], [-3.2, 0, 8], [-3.2, 2.8, 8], [-3.2, 2.8, z0]], shade(dind, 0.85), { z: z0 }); P.poly([[3.2, 0, z0], [3.2, 0, 8], [3.2, 2.8, 8], [3.2, 2.8, z0]], shade(dind, 0.78), { z: z0 });
    P.rect(-3.2, 3.2, 0, 2.8, z0, dind); P.poly([[-3.2, 2.8, z0], [3.2, 2.8, z0], [3.2, 2.8, 8], [-3.2, 2.8, 8]], '#cfcfc8', { garis: false });
    P.rect(-3.2, 3.2, 0, 0.12, z0 + 0.01, '#6a7a80');
    // wallpaper bintang pudar
    let r = 31; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 40; i++) { const x = -3.0 + rnd() * 6, y = 0.4 + rnd() * 2.3; if (Math.abs(x) < 0.9 && y > 0.9 && y < 2.2) continue; const q = P.pt(x, y, z0 + 0.005), s = P.s(z0); if (q) { g.fillStyle = 'rgba(255,240,180,0.45)'; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr = (k % 2 ? 0.025 : 0.06) * s; g.lineTo(q[0] + Math.cos(a) * rr, q[1] + Math.sin(a) * rr); } g.fill(); } }
    // gambar krayon di tengah dinding (kertas)
    P.rect(-0.75, 0.75, 1.0, 2.05, z0 + 0.02, '#fbf6e8'); P.papan(0, 1.52, z0 + 0.03, (gg) => { gg.save(); gg.scale(1, -1); gg.lineCap = 'round'; gg.lineWidth = 0.025;
      gg.strokeStyle = '#d9483b'; gg.beginPath(); gg.arc(-0.28, -0.12, 0.09, 0, 7); gg.moveTo(-0.28, -0.03); gg.lineTo(-0.28, 0.2); gg.moveTo(-0.28, 0.2); gg.lineTo(-0.38, 0.38); gg.moveTo(-0.28, 0.2); gg.lineTo(-0.18, 0.38); gg.moveTo(-0.4, 0.06); gg.lineTo(-0.05, 0.1); gg.stroke();
      gg.strokeStyle = '#2f6fd0'; gg.beginPath(); gg.arc(0.12, -0.02, 0.07, 0, 7); gg.moveTo(0.12, 0.05); gg.lineTo(0.12, 0.22); gg.moveTo(0.12, 0.22); gg.lineTo(0.05, 0.38); gg.moveTo(0.12, 0.22); gg.lineTo(0.19, 0.38); gg.moveTo(-0.05, 0.1); gg.lineTo(0.24, 0.12); gg.stroke();
      gg.fillStyle = '#f2c14e'; gg.beginPath(); gg.arc(0.5, -0.32, 0.09, 0, 7); gg.fill();
      gg.fillStyle = '#2a2a5a'; gg.font = '900 0.11px "Comic Sans MS", sans-serif'; gg.textAlign = 'center'; gg.fillText('RAKA + ARKA', 0, 0.48); gg.restore(); });
    // poster bola (kanan atas)
    P.rect(1.4, 2.3, 1.4, 2.5, z0 + 0.02, '#2f8a4a'); P.rect(1.5, 2.2, 1.5, 2.4, z0 + 0.025, '#3fa05a', { garis: false });
    { const q = P.pt(1.85, 1.95, z0 + 0.03), s = P.s(z0); if (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 0.22 * s, 0, 7); g.fill(); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(q[0], q[1], 0.07 * s, 0, 7); g.fill(); } }
    // ranjang kecil kiri
    P.rect(-3.1, -1.3, 0, 0.45, -1.4, '#7a5a3a'); P.rect(-3.1, -3.0, 0, 0.95, -1.4, '#7a5a3a'); P.rect(-1.4, -1.3, 0, 0.75, -1.4, '#7a5a3a');
    P.poly([[-3.0, 0.45, -3.0], [-1.4, 0.45, -3.0], [-1.4, 0.45, -1.4], [-3.0, 0.45, -1.4]], '#4f7fb5', { z: -1.4 }); P.rect(-3.0, -1.4, 0.3, 0.45, -1.35, '#3f6fa5');
    P.rect(-2.9, -2.3, 0.45, 0.65, -2.8, '#e8e4d8');
    // seragam SD tergantung di dinding kanan
    P.poly([[3.19, 1.2, -1.8], [3.19, 1.2, -1.2], [3.19, 2.0, -1.15], [3.19, 2.0, -1.85]], '#f6f4ee', { z: -1.5 }); P.poly([[3.19, 0.75, -1.75], [3.19, 0.75, -1.25], [3.19, 1.2, -1.2], [3.19, 1.2, -1.8]], '#c0392b', { z: -1.5 });
    // lantai: bola, mobil-mobilan, kotak mainan
    { const q = P.pt(1.3, 0.16, -1.0), s = P.s(-1.0); if (q) { g.fillStyle = '#f6f2e8'; g.beginPath(); g.arc(q[0], q[1], 0.16 * s, 0, 7); g.fill(); g.lineWidth = P.lw(-1); g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(q[0] + 0.03 * s, q[1] - 0.02 * s, 0.05 * s, 0, 7); g.fill(); } }
    P.rect(0.2, 0.7, 0.05, 0.22, -2.0, '#d9483b'); P.rect(0.3, 0.6, 0.22, 0.32, -2.0, '#e86a5a'); for (const x of [0.3, 0.6]) { const q = P.pt(x, 0.05, -1.98), s = P.s(-2); if (q) { g.fillStyle = INK; g.beginPath(); g.arc(q[0], q[1], 0.05 * s, 0, 7); g.fill(); } }
    P.rect(1.8, 2.8, 0, 0.55, -2.6, '#c98a3a'); P.rect(1.85, 2.75, 0.45, 0.5, -2.58, '#a86a2a', { garis: false });
    // sarang laba-laba di pojok atas
    for (const s of [-1, 1]) { const c = P.pt(s * 3.2, 2.8, z0), a = P.pt(s * 2.5, 2.8, z0), b = P.pt(s * 3.2, 2.1, z0); if (c && a && b) { g.strokeStyle = 'rgba(240,240,240,0.45)'; g.lineWidth = 1.5; g.beginPath(); for (let k = 0; k <= 4; k++) { const t = k / 4; g.moveTo(...c); g.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); } for (let j = 1; j <= 3; j++) { const f = j / 3.5; g.moveTo(c[0] + (a[0] - c[0]) * f, c[1] + (a[1] - c[1]) * f); g.quadraticCurveTo(c[0] + ((a[0] + b[0]) / 2 - c[0]) * f * 0.7, c[1] + ((a[1] + b[1]) / 2 - c[1]) * f * 0.7, c[0] + (b[0] - c[0]) * f, c[1] + (b[1] - c[1]) * f); } g.stroke(); } }
    // debu & cahaya dari pintu (di belakang kamera)
    g.fillStyle = 'rgba(190,185,170,0.08)'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,245,220,${0.15 + rnd() * 0.35})`; g.beginPath(); g.arc(rnd() * W, rnd() * H * 0.8, 1 + rnd() * 3, 0, 7); g.fill(); }
    g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(W * 0.2, H, W * 0.6, 0); gr.addColorStop(0, 'rgba(255,225,160,0.12)'); gr.addColorStop(1, 'rgba(255,225,160,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(W * 0.05, H); g.lineTo(W * 0.75, H); g.lineTo(W * 0.62, 0); g.lineTo(W * 0.32, 0); g.closePath(); g.fill(); g.restore();
  },
  // ruangan Ayah: dinding hijau tua penuh kuitansi rumah sakit, foto truk + kertas "DIJUAL", meja dengan tumpukan kertas, bohlam gantung
  ruangayah(P, waktu) {
    const g = P.g, z0 = -3.0, dind = '#4f5f4a'; g.fillStyle = '#121410'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#5a5246'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy); P.poly([[-3, 0, z0], [3, 0, z0], [3, 0, 8], [-3, 0, 8]], '#5a5246', { garis: false });
    P.poly([[-3, 0, z0], [-3, 0, 8], [-3, 2.8, 8], [-3, 2.8, z0]], shade(dind, 0.85), { z: z0 }); P.poly([[3, 0, z0], [3, 0, 8], [3, 2.8, 8], [3, 2.8, z0]], shade(dind, 0.78), { z: z0 });
    P.rect(-3, 3, 0, 2.8, z0, dind); P.poly([[-3, 2.8, z0], [3, 2.8, z0], [3, 2.8, 8], [-3, 2.8, 8]], '#3a3a32', { garis: false });
    let r = 41; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    const kertas = (x, y, z, w, h, rot, sisi) => { const c = Math.cos(rot), s = Math.sin(rot), pts = [[-w, -h], [w, -h], [w, h], [-w, h]].map(([a, b]) => sisi ? [sisi, y + a * s + b * c, z + a * c - b * s] : [x + a * c - b * s, y + a * s + b * c, z]); P.poly(pts, ['#f4efe2', '#f8f4ea', '#efe6d0', '#f6e9d8'][Math.floor(rnd() * 4)], { w: 1.4 });
      if (!sisi) { for (let k = 0; k < 3; k++) P.rect(x - w * 0.7, x + w * 0.5, y + h * 0.4 - k * h * 0.35, y + h * 0.4 - k * h * 0.35 + 0.012, z + 0.002, 'rgba(60,60,80,0.5)', { garis: false }); P.rect(x - 0.012, x + 0.012, y + h - 0.03, y + h, z + 0.003, '#c8453c', { garis: false }); } };
    for (let i = 0; i < 70; i++) { const x = -2.8 + rnd() * 5.6, y = 0.5 + rnd() * 2.15; if (x > -0.7 && x < 0.9 && y > 1.25 && y < 2.35) continue; kertas(x, y, z0 + 0.01 + i * 0.0003, 0.13 + rnd() * 0.05, 0.17 + rnd() * 0.05, (rnd() - 0.5) * 0.5); }
    for (const sx of [-2.99, 2.99]) for (let i = 0; i < 26; i++) kertas(0, 0.5 + rnd() * 2.1, z0 + 0.4 + rnd() * 4, 0.15, 0.19, (rnd() - 0.5) * 0.4, sx);
    // foto truk + "DIJUAL"
    P.rect(-0.6, 0.8, 1.3, 2.3, z0 + 0.03, '#3a2418'); P.rect(-0.52, 0.72, 1.38, 2.22, z0 + 0.035, '#bcd4e0', { garis: false });
    P.rect(-0.35, 0.25, 1.55, 1.95, z0 + 0.04, '#e8792f'); P.rect(0.25, 0.55, 1.55, 1.85, z0 + 0.04, '#d9483b'); P.rect(0.32, 0.5, 1.7, 1.82, z0 + 0.045, '#bfe2f4');
    for (const x of [-0.2, 0.15, 0.42]) { const q = P.pt(x, 1.55, z0 + 0.05), s = P.s(z0); if (q) { g.fillStyle = INK; g.beginPath(); g.arc(q[0], q[1], 0.07 * s, 0, 7); g.fill(); } }
    g.save(); const q = P.pt(0.15, 2.0, z0 + 0.06); if (q) { const s = P.s(z0); g.translate(q[0], q[1]); g.rotate(-0.12); g.fillStyle = '#fff6d8'; g.fillRect(-0.36 * s, -0.11 * s, 0.72 * s, 0.22 * s); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.strokeRect(-0.36 * s, -0.11 * s, 0.72 * s, 0.22 * s); g.fillStyle = '#d9283a'; g.font = `900 ${0.15 * s}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DIJUAL', 0, 0.01 * s); } g.restore();
    // meja + tumpukan kertas
    P.rect(-2.6, -0.9, 0, 0.75, -1.8, '#5a3a24'); P.rect(-2.7, -0.8, 0.75, 0.83, -1.8, '#7a4a2a');
    for (let k = 0; k < 6; k++) P.rect(-2.3 + k * 0.03, -1.5 + k * 0.02, 0.83 + k * 0.05, 0.88 + k * 0.05, -1.9, '#f4efe2', { w: 1.4 });
    // bohlam gantung
    const b = P.pt(0.2, 2.45, -1.2), s = P.s(-1.2); if (b) { const t = P.pt(0.2, 2.8, -1.2); g.strokeStyle = INK; g.lineWidth = P.lw(-1.2); g.beginPath(); g.moveTo(...t); g.lineTo(...b); g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; const rr = g.createRadialGradient(b[0], b[1], 2, b[0], b[1], 2.2 * s); rr.addColorStop(0, 'rgba(255,230,160,0.55)'); rr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = rr; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(b[0], b[1], 0.07 * s, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = 'rgba(10,15,5,0.22)'; g.fillRect(0, 0, W, H);
  },
  // ruangan Ibu: dinding merah muda pudar, mesin jahit di meja, gulungan kain, baju anak digantung di tengah ruangan (lampu sorot)
  ruangibu(P, waktu) {
    const g = P.g, z0 = -3.0, dind = '#d8a8b4'; g.fillStyle = '#1a1214'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#8a6a5a'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy); P.poly([[-3, 0, z0], [3, 0, z0], [3, 0, 8], [-3, 0, 8]], '#8a6a5a', { garis: false });
    P.poly([[-3, 0, z0], [-3, 0, 8], [-3, 2.8, 8], [-3, 2.8, z0]], shade(dind, 0.85), { z: z0 }); P.poly([[3, 0, z0], [3, 0, 8], [3, 2.8, 8], [3, 2.8, z0]], shade(dind, 0.78), { z: z0 });
    P.rect(-3, 3, 0, 2.8, z0, dind); P.poly([[-3, 2.8, z0], [3, 2.8, z0], [3, 2.8, 8], [-3, 2.8, 8]], '#c8a8a8', { garis: false });
    for (let x = -3; x < 3; x += 0.3) P.rect(x, x + 0.1, 0, 2.8, z0 + 0.003, 'rgba(255,255,255,0.08)', { garis: false });
    // meja + mesin jahit (kanan)
    P.rect(1.0, 2.8, 0, 0.78, -2.0, '#6a4026'); P.rect(0.9, 2.9, 0.78, 0.86, -2.0, '#8a5a36');
    P.rect(1.5, 2.5, 0.86, 1.05, -2.15, '#2a2a2e'); P.rect(1.5, 1.7, 1.05, 1.45, -2.15, '#2a2a2e'); P.rect(1.5, 2.45, 1.4, 1.55, -2.15, '#2a2a2e'); P.rect(2.3, 2.45, 1.15, 1.4, -2.15, '#2a2a2e'); P.rect(1.75, 2.2, 1.45, 1.5, -2.14, '#c9a64a', { garis: false });
    // gulungan kain kiri
    [['#5fa8d3', -2.6], ['#f2c14e', -2.25], ['#7dbf5a', -1.9], ['#e8792f', -1.55]].forEach(([c, x]) => P.rect(x - 0.15, x + 0.15, 0, 1.4 + (x * 7 % 3) * 0.1, -2.4, c));
    // tali jemur + baju anak tergantung di tengah
    const a = P.pt(-2.9, 2.35, -1.6), b = P.pt(2.9, 2.35, -1.6); if (a && b) { g.strokeStyle = INK; g.lineWidth = P.lw(-1.6) * 0.5; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 30, ...b); g.stroke(); }
    g.save(); g.globalCompositeOperation = 'lighter'; const q = P.pt(0, 1.7, -1.6), s = P.s(-1.6); if (q) { const rr = g.createRadialGradient(q[0], q[1], 10, q[0], q[1], 1.6 * s); rr.addColorStop(0, 'rgba(255,240,210,0.45)'); rr.addColorStop(1, 'rgba(255,220,180,0)'); g.fillStyle = rr; g.fillRect(0, 0, W, H); } g.restore();
    P.papan(0, 2.38, -1.58, (gg) => { gg.save(); gg.scale(1, -1); gg.lineJoin = 'round'; gg.lineWidth = 0.025; gg.strokeStyle = INK;
      gg.beginPath(); gg.moveTo(-0.05, -0.02); gg.lineTo(0, -0.08); gg.lineTo(0.05, -0.02); gg.moveTo(-0.3, 0.05); gg.lineTo(0.3, 0.05); gg.stroke();
      const b = new Path2D(); b.moveTo(-0.16, 0.05); b.lineTo(-0.42, 0.18); b.lineTo(-0.34, 0.36); b.lineTo(-0.22, 0.3); b.lineTo(-0.22, 0.82); b.lineTo(0.22, 0.82); b.lineTo(0.22, 0.3); b.lineTo(0.34, 0.36); b.lineTo(0.42, 0.18); b.lineTo(0.16, 0.05); b.quadraticCurveTo(0, 0.13, -0.16, 0.05); b.closePath();
      gg.fillStyle = '#f6f4ee'; gg.fill(b); gg.stroke(b); gg.fillStyle = '#2f6fd0'; gg.fillRect(-0.22, 0.6, 0.44, 0.05); gg.fillRect(-0.22, 0.7, 0.44, 0.05);
      gg.fillStyle = '#d9483b'; gg.font = '900 0.075px Inter, sans-serif'; gg.textAlign = 'center'; gg.fillText('ARKA', 0, 0.36); gg.font = '900 0.14px Inter, sans-serif'; gg.fillText('10', 0, 0.52); gg.restore(); });
    g.fillStyle = 'rgba(30,10,20,0.18)'; g.fillRect(0, 0, W, H);
  },
  // ruang tengah rumah Raka (lesehan): tikar, meja pendek, TV kecil, kalender (opsi.tahun), foto keluarga, ambang lorong di kanan.
  // opsi.dulu = rumah 12 tahun lalu (lebih hangat, foto 5 orang)
  ruangtengah(P, waktu) {
    const g = P.g, o = P.opsi || {}, z0 = -3.4, dind = o.dulu ? '#cfe0b0' : '#bcc9a6'; g.fillStyle = '#1a1814'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#b8a888'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy); P.poly([[-3.6, 0, z0], [3.6, 0, z0], [3.6, 0, 8], [-3.6, 0, 8]], '#b8a888', { garis: false });
    for (let z = z0; z < 8; z += 0.5) P.poly([[-3.6, 0.001, z], [3.6, 0.001, z], [3.6, 0.001, z + 0.012], [-3.6, 0.001, z + 0.012]], 'rgba(60,50,40,0.3)', { garis: false });
    P.poly([[-3.6, 0, z0], [-3.6, 0, 8], [-3.6, 2.8, 8], [-3.6, 2.8, z0]], shade(dind, 0.86), { z: z0 }); P.poly([[3.6, 0, z0], [3.6, 0, 8], [3.6, 2.8, 8], [3.6, 2.8, z0]], shade(dind, 0.8), { z: z0 });
    P.rect(-3.6, 3.6, 0, 2.8, z0, dind); P.poly([[-3.6, 2.8, z0], [3.6, 2.8, z0], [3.6, 2.8, 8], [-3.6, 2.8, 8]], '#e2dccb', { garis: false }); P.rect(-3.6, 3.6, 0, 0.12, z0 + 0.01, '#7a6a4a');
    // ambang lorong (kanan belakang), gelap
    P.rect(2.0, 3.1, 0, 2.15, z0 + 0.01, '#3a2a20'); P.rect(2.08, 3.02, 0, 2.08, z0 + 0.02, '#151210', { garis: false });
    // foto keluarga, jam, kalender
    fotoKeluarga(P, -1.2, 1.95, z0 + 0.02, o.dulu ? 5 : 4);
    { const q = P.pt(0.4, 2.15, z0 + 0.02), s = P.s(z0); if (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 0.22 * s, 0, 7); g.fill(); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0], q[1] - 0.15 * s); g.moveTo(q[0], q[1]); g.lineTo(q[0] + 0.1 * s, q[1] + 0.05 * s); g.stroke(); } }
    P.rect(1.0, 1.7, 1.3, 2.3, z0 + 0.02, '#ffffff'); P.rect(1.0, 1.7, 2.0, 2.3, z0 + 0.03, '#d9483b');
    P.papan(1.35, 2.15, z0 + 0.04, (gg) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#fff'; gg.font = '900 0.17px Inter, sans-serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText(o.tahun || '2026', 0, 0.01); gg.restore(); });
    for (let i = 0; i < 4; i++) P.rect(1.08, 1.62, 1.4 + i * 0.13, 1.44 + i * 0.13, z0 + 0.03, '#bbb', { garis: false });
    // TV kecil di meja (kiri)
    P.rect(-3.4, -2.2, 0, 0.6, z0 + 0.5, '#7a4a2a'); P.rect(-3.25, -2.35, 0.6, 1.25, z0 + 0.5, '#2a2a2e'); P.rect(-3.18, -2.42, 0.67, 1.18, z0 + 0.51, o.dulu ? '#7a9ab0' : '#3e4a5a', { garis: false });
    // lampu
    const q = P.pt(0, 2.6, -1.4), s = P.s(-1.4); if (q) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 3 * s); r.addColorStop(0, o.dulu ? 'rgba(255,220,150,0.6)' : 'rgba(255,230,170,0.45)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(q[0], q[1], 0.08 * s, 0, 7); g.fill(); }
  },
});

// meja makan bertaplak (benda depan): menutupi kaki tokoh yang duduk di belakangnya (duduk: true). x, z = tengah tepi depan meja
DEPAN.mejamakan = (P, x, z) => {
  const g = P.g, w = 1.45, d = 0.8, h = 0.8;
  P.poly([[x - w, h, z - d], [x + w, h, z - d], [x + w, h, z], [x - w, h, z]], '#f2ead6', { z });
  for (let k = -w; k < w; k += 0.29) P.poly([[x + k, h + 0.001, z - d], [x + k + 0.145, h + 0.001, z - d], [x + k + 0.145, h + 0.001, z], [x + k, h + 0.001, z]], 'rgba(200,70,60,0.28)', { garis: false });
  for (const [px, pz] of [[-0.95, -0.25], [-0.35, -0.6], [0.35, -0.6], [0.95, -0.25]]) { const q = P.pt(x + px, h + 0.01, z + pz), s = P.s(z + pz); if (q) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(q[0], q[1], 0.17 * s, 0.05 * s, 0, 0, 7); g.fill(); g.lineWidth = P.lw(z) * 0.6; g.strokeStyle = '#2a1d1a'; g.stroke(); g.fillStyle = '#f2e6c0'; g.beginPath(); g.ellipse(q[0], q[1] - 0.012 * s, 0.09 * s, 0.025 * s, 0, 0, 7); g.fill(); } }
  { const q = P.pt(x, h + 0.01, z - 0.4), s = P.s(z - 0.4); if (q) { g.fillStyle = '#c8453c'; g.beginPath(); g.ellipse(q[0], q[1] - 0.05 * s, 0.18 * s, 0.09 * s, 0, 0, 7); g.fill(); g.lineWidth = P.lw(z) * 0.6; g.strokeStyle = '#2a1d1a'; g.stroke(); g.fillStyle = '#f6f2e8'; g.beginPath(); g.ellipse(q[0], q[1] - 0.1 * s, 0.13 * s, 0.04 * s, 0, 0, 7); g.fill(); } }
  P.rect(x - w, x + w, 0.05, h, z, '#f2ead6'); for (let k = -w; k < w; k += 0.29) P.rect(x + k, x + k + 0.145, 0.05, h, z + 0.001, 'rgba(200,70,60,0.28)', { garis: false });
  P.rect(x - w, x + w, 0.05, 0.12, z + 0.002, 'rgba(0,0,0,0.12)', { garis: false });
};

// ================= EPISODE 07 "Pesan dari Masa Depan" =================
// bus kota tampak samping. x = tengah bus, z = sisi bus yang menghadap kamera. buka = 0..1 (pintu terbuka)
function bus(P, x, z, buka = 0) {
  const g = P.g, L = 4.6, Hb = 3.0, y0 = 0.35, warna = '#2f7fc0';
  P.poly([[x - L, y0, z], [x - L, y0, z - 2.4], [x - L, Hb, z - 2.4], [x - L, Hb, z]], shade(warna, 0.7), { z });
  P.rect(x - L, x + L, y0, Hb, z, warna); P.rect(x - L, x + L, Hb - 0.25, Hb, z + 0.01, '#f4efe2'); P.rect(x - L, x + L, y0, y0 + 0.45, z + 0.01, shade(warna, 0.75));
  P.rect(x - L, x + L, 1.0, 1.08, z + 0.01, '#f2c14e', { garis: false });
  for (let k = 0; k < 6; k++) { const wx = x - L + 0.35 + k * 1.32; if (wx + 1.1 > x + L - 1.6 && wx < x + L - 0.2) continue; P.rect(wx, wx + 1.1, 1.45, 2.5, z + 0.02, '#a8d4ec'); P.rect(wx + 0.06, wx + 0.5, 1.5, 2.45, z + 0.025, 'rgba(255,255,255,0.35)', { garis: false }); }
  const dx = x + L - 1.5;   // pintu dekat depan bus
  P.rect(dx, dx + 1.1, y0, 2.6, z + 0.02, '#1e2a36');
  const lb = 0.55 * (1 - buka); P.rect(dx, dx + lb, y0 + 0.05, 2.55, z + 0.03, '#a8d4ec'); P.rect(dx + 1.1 - lb, dx + 1.1, y0 + 0.05, 2.55, z + 0.03, '#a8d4ec');
  P.rect(x + L - 0.3, x + L, 1.45, 2.6, z + 0.02, '#a8d4ec');
  P.papan(x - 1.2, 2.82, z + 0.03, (gg) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#d9483b'; gg.font = '900 0.2px Inter, sans-serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('BUS KOTA  12', 0, 0); gg.restore(); });
  for (const wx of [x - L + 1.3, x + L - 2.3]) { const q = P.pt(wx, 0.42, z + 0.05), s = P.s(z); if (q) { g.fillStyle = '#1a1a1e'; g.beginPath(); g.arc(q[0], q[1], 0.42 * s, 0, 7); g.fill(); g.fillStyle = '#9a9aa0'; g.beginPath(); g.arc(q[0], q[1], 0.18 * s, 0, 7); g.fill(); g.lineWidth = P.lw(z); g.strokeStyle = INK; g.stroke(); } }
}
Object.assign(LATAR, {
  // kamar Raka (ep07): kamar biasa + opsi.malam (jendela gelap, lampu meja), foto Ibu di meja kecil
  kamar7(P, waktu) {
    const g = P.g, o = P.opsi || {}, z0 = -3.4; LATAR.kamar(P, 'pagi');
    const jx = -1.6, k = P.path([[jx - 0.68, 1.2, z0 + 0.025], [jx + 0.68, 1.2, z0 + 0.025], [jx + 0.68, 2.3, z0 + 0.025], [jx - 0.68, 2.3, z0 + 0.025]]);
    if (o.malam !== false && k) { g.fillStyle = '#16204a'; g.fill(k); P.rect(jx - 0.02, jx + 0.02, 1.2, 2.3, z0 + 0.03, '#f4efe2', { garis: false }); P.rect(jx - 0.68, jx + 0.68, 1.73, 1.77, z0 + 0.03, '#f4efe2', { garis: false }); const m = P.pt(jx + 0.35, 2.05, z0 + 0.03); if (m) { g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(m[0], m[1], 0.09 * P.s(z0), 0, 7); g.fill(); } }
    // foto Ibu berbingkai di meja kecil
    P.rect(-1.15, -0.85, 0.78, 1.15, -2.55, '#7a4a2a'); P.rect(-1.11, -0.89, 0.82, 1.11, -2.54, '#f2e6c8', { garis: false });
    P.papan(-1.0, 0.96, -2.53, (gg) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#c47a8a'; gg.beginPath(); gg.arc(0, -0.01, 0.075, Math.PI, 0); gg.lineTo(0.09, 0.12); gg.lineTo(-0.09, 0.12); gg.closePath(); gg.fill(); gg.fillStyle = '#e2b68a'; gg.beginPath(); gg.arc(0, 0.0, 0.045, 0, 7); gg.fill(); gg.restore(); });
    if (o.malam !== false) {
      g.fillStyle = 'rgba(12,16,48,0.5)'; g.fillRect(0, 0, W, H);
      const q = P.pt(-1.6, 1.0, -2.6), s = P.s(-2.6); if (q) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 2.4 * s); r.addColorStop(0, 'rgba(255,200,120,0.5)'); r.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); }
    }
  },
  // halte bus di pinggir jalan (pagi): trotoar, jalan, gedung, halte beratap. opsi.bus: x bus | null; opsi.busBuka 0..1;
  // opsi.tutupT: detik pintu mulai menutup; opsi.pergiT: detik bus mulai jalan (ke kanan)
  halte(P, waktu) {
    const g = P.g, o = P.opsi || {}, t = P.t || 0;
    langit(g, 'pagi', P.cam.hy);
    // gedung latar
    const gd = [['#d8c8a8', -9, 5.5], ['#a8b8c8', -5.5, 7.5], ['#e2b48a', -1.8, 4.5], ['#b8c8a0', 1.6, 8], ['#d8a8a0', 5.4, 6], ['#c8c0d8', 9, 7]];
    for (const [c, x, h] of gd) { P.rect(x - 1.8, x + 1.8, 0, h, -12, c); for (let yy = 1; yy < h - 0.6; yy += 1.2) for (let xx = -1.3; xx < 1.3; xx += 0.9) P.rect(x + xx, x + xx + 0.5, yy, yy + 0.6, -11.99, '#f6f0dc', { w: 1.5 }); }
    P.tanah(-30, 30, -12, -6.2, '#bfb6a4'); P.tanah(-30, 30, -6.2, -1.2, '#5a5a62');
    for (let x = -30; x < 30; x += 2.4) P.tanah(x, x + 1.2, -3.75, -3.6, '#f4efe2');
    P.tanah(-30, 30, -1.2, 8, '#cfc4b0'); P.rect(-30, 30, 0, 0.18, -1.2, '#a89c88'); P.poly([[-30, 0.18, -1.2], [30, 0.18, -1.2], [30, 0.18, -1.0], [-30, 0.18, -1.0]], '#e0d6c2', { garis: false });
    for (let x = -30; x < 30; x += 1.0) P.tanah(x, x + 0.02, -1.0, 8, 'rgba(90,80,70,0.25)');
    // bus
    if (o.bus != null) { let bx = o.bus; if (o.pergiT != null && t > o.pergiT) { const u = t - o.pergiT; bx += 1.6 * u * u; }
      const b = o.tutupT != null ? Math.max(0, 1 - (t - o.tutupT) / 0.4) : (o.busBuka ?? 1); bus(P, bx, -2.2, Math.min(1, b)); }
    // halte: atap, tiang, bangku, papan nama
    const hx = o.halteX ?? -2.2;
    for (const dx of [-1.6, 1.6]) P.rect(hx + dx - 0.06, hx + dx + 0.06, 0, 2.6, -0.2, '#6a6e74');
    P.rect(hx - 1.7, hx + 1.7, 0.2, 2.5, -0.9, 'rgba(180,220,235,0.35)');
    P.poly([[hx - 2.0, 2.6, -1.0], [hx + 2.0, 2.6, -1.0], [hx + 2.0, 2.75, 0.4], [hx - 2.0, 2.75, 0.4]], '#d9483b', { z: 0.4 });
    P.rect(hx - 1.2, hx + 1.2, 0.45, 0.52, -0.7, '#8a5a36'); for (const dx of [-1.0, 1.0]) P.rect(hx + dx - 0.04, hx + dx + 0.04, 0, 0.45, -0.7, '#4a4e54');
    P.rect(hx + 2.3, hx + 2.36, 0, 2.6, -0.4, '#6a6e74'); P.rect(hx + 1.95, hx + 2.7, 2.1, 2.7, -0.4, '#2a6ab0');
    P.papan(hx + 2.33, 2.4, -0.39, (gg) => { gg.save(); gg.scale(1, -1); gg.fillStyle = '#fff'; gg.font = '900 0.2px Inter, sans-serif'; gg.textAlign = 'center'; gg.textBaseline = 'middle'; gg.fillText('HALTE', 0, 0); gg.restore(); });
    pohon(P, 6.5, -0.8, 0.8); tiang(P, -8, -0.9);
  },
  // ruang depan rumah Raka (malam): pintu depan (opsi.buka), jendela bergorden (opsi.intip: gorden tersibak),
  // jam dinding (opsi.jam: [jam, menit]), sofa, lampu
  ruangdepan(P, waktu) {
    const g = P.g, o = P.opsi || {}, z0 = -3.2, dind = '#d8cfae'; g.fillStyle = '#16140f'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#9a8a6e'; g.fillRect(0, P.cam.hy, W, H - P.cam.hy); P.poly([[-3.6, 0, z0], [3.6, 0, z0], [3.6, 0, 8], [-3.6, 0, 8]], '#9a8a6e', { garis: false });
    for (let x = -3.6; x < 3.6; x += 0.6) P.poly([[x, 0.001, z0], [x + 0.012, 0.001, z0], [x + 0.012, 0.001, 8], [x, 0.001, 8]], 'rgba(50,40,30,0.3)', { garis: false });
    for (let z = z0; z < 8; z += 0.6) P.poly([[-3.6, 0.001, z], [3.6, 0.001, z], [3.6, 0.001, z + 0.012], [-3.6, 0.001, z + 0.012]], 'rgba(50,40,30,0.3)', { garis: false });
    P.poly([[-3.6, 0, z0], [-3.6, 0, 8], [-3.6, 2.8, 8], [-3.6, 2.8, z0]], shade(dind, 0.84), { z: z0 }); P.poly([[3.6, 0, z0], [3.6, 0, 8], [3.6, 2.8, 8], [3.6, 2.8, z0]], shade(dind, 0.78), { z: z0 });
    P.rect(-3.6, 3.6, 0, 2.8, z0, dind); P.poly([[-3.6, 2.8, z0], [3.6, 2.8, z0], [3.6, 2.8, 8], [-3.6, 2.8, 8]], '#e2dccb', { garis: false }); P.rect(-3.6, 3.6, 0, 0.12, z0 + 0.01, '#6a5a3a');
    // pintu depan (kanan tengah)
    const px = 0.7, pw = 0.55, buka = o.buka || 0;
    P.rect(px - pw - 0.08, px + pw + 0.08, 0, 2.28, z0 + 0.01, '#5a3a24');
    const d = P.path([[px - pw, 0, z0 + 0.02], [px + pw, 0, z0 + 0.02], [px + pw, 2.2, z0 + 0.02], [px - pw, 2.2, z0 + 0.02]]);
    if (d) { const q = P.pt(px, 2.0, z0), r = g.createRadialGradient(q[0], q[1], 4, q[0], q[1], 1.6 * P.s(z0)); r.addColorStop(0, '#6a5a3a'); r.addColorStop(0.35, '#2a2a3a'); r.addColorStop(1, '#0c0e1a'); g.fillStyle = r; g.fill(d); }
    const lebar = 2 * pw * (1 - buka * 0.85);
    P.rect(px - pw, px - pw + lebar, 0, 2.2, z0 + 0.03, '#8a5a36'); if (lebar > 0.4) { P.rect(px - pw + 0.1, px - pw + lebar - 0.1, 1.2, 2.05, z0 + 0.035, '#9a6a44'); P.rect(px - pw + 0.1, px - pw + lebar - 0.1, 0.15, 1.05, z0 + 0.035, '#9a6a44'); P.rect(px - pw + lebar - 0.2, px - pw + lebar - 0.1, 1.0, 1.08, z0 + 0.04, '#e8c45a'); }
    // jendela + gorden
    const jx = -1.6; P.rect(jx - 0.85, jx + 0.85, 1.0, 2.3, z0 + 0.01, '#f4efe2'); P.rect(jx - 0.72, jx + 0.72, 1.12, 2.18, z0 + 0.02, '#141a34');
    { const q = P.pt(jx + 0.4, 1.6, z0 + 0.02); if (q && o.teras) { g.fillStyle = 'rgba(255,220,140,0.35)'; g.beginPath(); g.arc(q[0], q[1], 0.35 * P.s(z0), 0, 7); g.fill(); } }
    const sib = o.intip ? 0.35 : 0; P.rect(jx - 0.95, jx - 0.05 - sib, 0.95, 2.4, z0 + 0.05, '#b8463a'); P.rect(jx + 0.05 + sib, jx + 0.95, 0.95, 2.4, z0 + 0.05, '#b8463a');
    for (const a of [jx - 0.75, jx - 0.45, jx + 0.4, jx + 0.7]) P.rect(a, a + 0.02, 0.95, 2.4, z0 + 0.055, 'rgba(0,0,0,0.18)', { garis: false });
    // jam dinding
    { const [hh, mm] = o.jam || [19, 29]; const q = P.pt(2.4, 2.1, z0 + 0.02), s = P.s(z0); if (q) { g.fillStyle = '#fff'; g.beginPath(); g.arc(q[0], q[1], 0.25 * s, 0, 7); g.fill(); g.lineWidth = P.lw(z0); g.strokeStyle = INK; g.stroke();
      const am = mm / 60 * 2 * Math.PI, ah = ((hh % 12) + mm / 60) / 12 * 2 * Math.PI; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0] + Math.sin(ah) * 0.12 * s, q[1] - Math.cos(ah) * 0.12 * s); g.moveTo(q[0], q[1]); g.lineTo(q[0] + Math.sin(am) * 0.19 * s, q[1] - Math.cos(am) * 0.19 * s); g.stroke(); } }
    fotoKeluarga(P, 2.4, 1.45, z0 + 0.02, 3);
    // sofa kiri + meja kecil
    P.rect(-3.4, -1.6, 0, 0.45, -1.6, '#5a7a8a'); P.rect(-3.4, -1.6, 0.45, 0.95, -2.1, '#4a6a7a'); P.rect(-3.5, -3.3, 0, 0.7, -1.6, '#4a6a7a'); P.rect(-1.7, -1.5, 0, 0.7, -1.6, '#4a6a7a');
    P.rect(-1.0, -0.2, 0, 0.42, -1.2, '#7a4a2a'); P.rect(-1.08, -0.12, 0.42, 0.48, -1.2, '#9a6a3a');
    const q = P.pt(0, 2.55, -1.2), s = P.s(-1.2); if (q) { g.save(); g.globalCompositeOperation = 'lighter'; const r = g.createRadialGradient(q[0], q[1], 2, q[0], q[1], 2.6 * s); r.addColorStop(0, 'rgba(255,225,160,0.42)'); r.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = r; g.fillRect(0, 0, W, H); g.restore(); g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(q[0], q[1], 0.07 * s, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(10,12,30,0.22)'; g.fillRect(0, 0, W, H);
  },
});
// kasur Raka (benda depan, ep07): sisi depan kasur + selimut, menutupi kaki tokoh yang duduk di kasur. z = tepi depan kasur
DEPAN.kasur07 = (P, x, z) => {
  P.poly([[1.2, 0.55, z], [3.8, 0.55, z], [3.8, 0.84, z - 0.75], [1.2, 0.84, z - 0.75]], '#5f8ac4', { z });
  P.rect(1.2, 3.8, 0.36, 0.56, z + 0.01, '#4f7ab4'); P.rect(1.1, 3.9, 0, 0.36, z + 0.02, '#4a5a6a');
  for (const k of [1.7, 2.4, 3.1]) P.poly([[k, 0.56, z + 0.012], [k + 0.04, 0.56, z + 0.012], [k + 0.25, 0.84, z - 0.74], [k + 0.21, 0.84, z - 0.74]], 'rgba(255,255,255,0.18)', { garis: false });
};
