// LATAR 2D ILUSTRASI (episode 04 ke atas, gaya video contoh motionclipzid): gambar datar bergaris tegas, warna senja,
// tapi tetap punya kedalaman: setiap benda punya posisi (x, y, z) dalam meter dan diproyeksikan ke layar,
// jadi kamera bisa dekat, jauh, dari balik bahu, dengan paralaks yang benar.
// Koordinat: x ke kanan, y ke atas (tanah y = 0), z ke arah kamera (latar belakang z negatif).
export const W = 1080, H = 1920;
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
    g.fillStyle = fill; g.fill(p);
    if (garis) { g.lineJoin = 'round'; g.lineWidth = w ?? P.lw(z ?? Math.max(...pts.map((q) => q[2]))); g.strokeStyle = INK; g.stroke(p); }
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
