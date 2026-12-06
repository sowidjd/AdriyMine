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
