// LINGKUNGAN (dipakai semua episode). waktu: 'sore' | 'malam' | 'pagi'
// tempat: 'gang' (bawaan) | 'sekolah' | 'apotek' | 'rumah' (ruang tengah) | 'kamar'. Semua memakai koordinat yang sama: tokoh berdiri di z -1..-3, kamera di z positif.
// Disalin dari uji-gaya/scene.js (gaya yang sudah disetujui) + rumah bisa diatur (warna, nomor, jemuran, kandang), warung, dan 3 suasana cahaya.
import * as THREE from 'three';
import { sekolah, apotek, ruangan, DALAM, halte, parkiran, mobil, rumah13, dalam13, motor } from './tempat.js';
const SKY = {
  sore:  [[0, '#79a9d8'], [0.5, '#b9d3ea'], [0.85, '#f1d9c0'], [1, '#f7cfa8']],
  pagi:  [[0, '#6fb2e6'], [0.5, '#a9d4f0'], [0.85, '#e4f0f2'], [1, '#f4ecd8']],
  malam: [[0, '#0d1633'], [0.5, '#1c2a52'], [0.85, '#33406a'], [1, '#4a4a6a']],
};
export function buildWorld(scene, { waktu = 'sore', tempat = 'gang', opsi = {} } = {}) {   // opsi: pengaturan per episode (export SET di shots.js)
  const luar = !['rumah', 'kamar', 'dalam13'].includes(tempat);
  // ================= helper =================
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tex(w, h, draw, repeat) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
    return t;
  }
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, ...o });
  function box(w, h, d, m, x, y, z, parent = scene) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z);
    b.castShadow = b.receiveShadow = true; parent.add(b); return b;
  }
  function cyl(rt, rb, h, m, x, y, z, parent = scene, seg = 16) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); c.position.set(x, y, z);
    c.castShadow = c.receiveShadow = true; parent.add(c); return c;
  }
  const noise = (g, w, h, n, a, dark = true) => { for (let i = 0; i < n; i++) { g.fillStyle = dark ? `rgba(60,40,30,${rnd() * a})` : `rgba(255,250,240,${rnd() * a})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } };

  // ================= langit =================
  scene.background = tex(512, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    for (const [p, c] of SKY[waktu]) gr.addColorStop(p, c);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const puff = (x, y, r, a) => { const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, `rgba(255,246,236,${a})`); c.addColorStop(1, 'rgba(255,246,236,0)'); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); };
    if (waktu === 'malam') { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,250,230,${0.3 + rnd() * 0.6})`; g.fillRect(rnd() * w, rnd() * h * 0.6, 1.5, 1.5); } const mx = 380, my = 170; const c = g.createRadialGradient(mx, my, 0, mx, my, 90); c.addColorStop(0, 'rgba(255,248,220,0.45)'); c.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = c; g.fillRect(mx - 90, my - 90, 180, 180); g.fillStyle = '#fff6da'; g.beginPath(); g.arc(mx, my, 26, 0, 7); g.fill(); }
    else for (const [cx, cy, s] of [[120, 260, 1], [400, 180, 0.8], [300, 420, 0.7]]) for (let i = 0; i < 9; i++) puff(cx + (rnd() - 0.5) * 160 * s, cy + (rnd() - 0.5) * 40 * s, (40 + rnd() * 50) * s, waktu === 'pagi' ? 0.7 : 0.55);
  });

  // ================= tekstur =================
  const asphalt = tex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#77716d'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 60 + rnd() * 160; const c = g.createRadialGradient(x, y, 0, x, y, r); const v = rnd() < 0.5 ? '90,84,80' : '130,124,118'; c.addColorStop(0, `rgba(${v},0.25)`); c.addColorStop(1, `rgba(${v},0)`); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); }
    noise(g, w, h, 30000, 0.25); noise(g, w, h, 12000, 0.2, false);
    g.strokeStyle = 'rgba(50,45,42,0.5)'; g.lineWidth = 2;
    for (let k = 0; k < 4; k++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 8; i++) { x += (rnd() - 0.5) * 50; y += rnd() * 30; g.lineTo(x, y); } g.stroke(); }
  }, [5, 2]);
  const pavers = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#ddd0b8'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = 220 + rnd() * 14; g.fillStyle = `rgb(${v},${v - 13},${v - 34})`; g.fillRect(x * 128 + 3, y * 128 + 3, 122, 122); }
    g.strokeStyle = '#b4a389'; g.lineWidth = 5;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); }
    noise(g, w, h, 6000, 0.12);
  }, [24, 2.5]);
  const plaster = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, r = 30 + rnd() * 90; const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, 'rgba(200,185,165,0.12)'); c.addColorStop(1, 'rgba(200,185,165,0)'); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); }
    noise(g, w, h, 8000, 0.06);
    const gr = g.createLinearGradient(0, h * 0.8, 0, h); gr.addColorStop(0, 'rgba(120,90,60,0)'); gr.addColorStop(1, 'rgba(120,90,60,0.18)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const ceramic = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(90,60,40,0.35)'; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = `rgba(255,255,255,${rnd() * 0.12})`; g.fillRect(x * 64 + 6, y * 64 + 6, 30, 20); }
  }, [6, 1]);
  const roofTile = tex(256, 256, (g, w, h) => {
    // satu genteng: gradasi + bayangan di bawah + garis sambungan
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffb78a'); gr.addColorStop(0.7, '#f08d5e'); gr.addColorStop(1, '#b85a36');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(80,25,10,0.55)'; g.beginPath(); g.moveTo(0, h - 26);
    g.quadraticCurveTo(w / 2, h - 6, w, h - 26); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = 'rgba(255,220,190,0.25)'; g.fillRect(w * 0.15, 10, w * 0.2, h * 0.6);
    g.strokeStyle = 'rgba(90,30,15,0.5)'; g.lineWidth = 6; g.beginPath(); g.moveTo(2, 0); g.lineTo(2, h); g.stroke();
    noise(g, w, h, 2000, 0.1);
  });
  const doorTex = tex(256, 512, (g, w, h) => {
    g.fillStyle = '#8a4b2c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(60,25,10,${rnd() * 0.25})`; g.lineWidth = 1 + rnd() * 2; const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 10, h); g.stroke(); }
    for (const [x, y, ww, hh] of [[28, 30, 200, 190], [28, 260, 200, 220]]) {
      g.fillStyle = 'rgba(50,20,5,0.35)'; g.fillRect(x, y, ww, hh); g.fillStyle = 'rgba(255,200,150,0.12)'; g.fillRect(x + 8, y + 8, ww - 16, hh - 16);
    }
    g.fillStyle = '#e8c77a'; g.fillRect(205, 250, 14, 40);
  });
  const windowTex = tex(256, 320, (g, w, h) => {
    g.fillStyle = '#f6f1e7'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#9fb7c8'); gr.addColorStop(0.5, '#3e5466'); gr.addColorStop(1, '#2b3a47');
    for (const x of [16, 134]) {
      g.fillStyle = gr; g.fillRect(x, 16, 106, h - 32);
      g.fillStyle = '#efe4cf'; g.fillRect(x, 16, 34, h - 32);   // gorden
      g.fillStyle = 'rgba(0,0,0,0.12)'; for (let k = 0; k < 4; k++) g.fillRect(x + 4 + k * 8, 16, 2, h - 32);
      g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + 60, h - 30); g.lineTo(x + 104, 70); g.stroke();
    }
  });
  const stoneWall = tex(256, 128, (g, w, h) => {
    g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = -1; x < 5; x++) { const v = 195 + rnd() * 35; g.fillStyle = `rgb(${v},${v - 12},${v - 30})`; g.fillRect(x * 64 + (y % 2) * 32 + 3, y * 32 + 3, 58, 26); }
  }, [8, 1]);
  const leafTex = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${40 + rnd() * 40},${80 + rnd() * 60},${30 + rnd() * 20},${0.25 + rnd() * 0.3})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 12, 5 + rnd() * 6, rnd() * 3, 0, 7); g.fill(); }
  });

  // ================= jalan, selokan, trotoar =================
  if (luar) {
  const road = new THREE.Mesh(new THREE.PlaneGeometry(80, 24), mat('#ffffff', { map: asphalt, roughness: 0.96 }));
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0, 12.4); road.receiveShadow = true; scene.add(road);
  for (let x = -40; x < 40; x += 3.4) box(2.2, 0.012, 0.13, mat('#ece6d8'), x, 0.006, 1.9);  // marka putus-putus tepi
  // selokan beton + air gelap + tutup selokan
  box(80, 0.22, 0.12, mat('#c9c0b1'), 0, 0.09, 0.39);
  box(80, 0.04, 0.38, mat('#3b3a35', { roughness: 0.3 }), 0, -0.02, 0.16);
  box(80, 0.24, 0.12, mat('#c9c0b1'), 0, 0.1, -0.08);
  for (let x = -40; x < 40; x += 2.6) box(0.9, 0.05, 0.46, mat('#b7ad9c'), x, 0.21, 0.16);
  // trotoar
  box(80, 0.2, 3.1, mat('#ffffff', { map: pavers }), 0, 0.1, -1.69);
  }

  // ================= rumah =================
  function house(cx, o) {
    const grp = new THREE.Group(); grp.position.x = cx; scene.add(grp);
    const zF = -5.2, Wd = 6.2;
    const wall = mat(o.wall, { map: plaster });
    box(Wd, 3.3, 5, wall, 0, 1.85, zF - 2.5, grp);
    box(Wd + 0.05, 0.95, 0.06, mat(o.lower, { map: ceramic }), 0, 0.68, zF + 0.03, grp);
    // teras: lantai keramik, tiang, plafon
    box(Wd + 0.2, 0.22, 1.7, mat('#eee6d8', { map: ceramic }), 0, 0.31, zF + 0.85, grp);
    box(Wd + 0.2, 0.18, 0.08, mat('#b9ad98'), 0, 0.21, zF + 1.72, grp);
    for (const x of [-2.95, 2.95, o.col ?? 0.15]) {
      box(0.3, 2.9, 0.3, mat('#f6f1e8', { map: plaster }), x, 1.87, zF + 1.45, grp);
      box(0.4, 0.14, 0.4, mat('#efe8dc'), x, 0.48, zF + 1.45, grp);
      box(0.4, 0.12, 0.4, mat('#efe8dc'), x, 3.27, zF + 1.45, grp);
    }
    box(Wd + 0.5, 0.28, 1.95, mat('#f6f1e8', { map: plaster }), 0, 3.46, zF + 0.75, grp);
    // pintu, jendela, lampu dinding, AC
    box(1.05, 2.15, 0.08, mat('#ffffff', { map: doorTex }), -1.4, 1.5, zF + 0.05, grp);
    box(1.25, 0.12, 0.14, mat('#f3ede2'), -1.4, 2.64, zF + 0.08, grp);
    box(1.6, 1.4, 0.07, mat('#ffffff', { map: windowTex, roughness: 0.4, ...(waktu === 'malam' && o.nyala ? { emissive: '#ffcf7a', emissiveIntensity: 0.55 } : {}) }), 1.55, 2.0, zF + 0.05, grp);
    const iron = mat(o.besi || '#3c4a58', { roughness: 0.45, metalness: 0.4 });
    for (let k = -7; k <= 7; k++) box(0.024, 1.36, 0.03, iron, 1.55 + k * 0.105, 2.0, zF + 0.12, grp);
    box(1.7, 0.1, 0.18, mat('#efe8dc'), 1.55, 1.27, zF + 0.1, grp);
    box(0.16, 0.24, 0.12, mat('#fff3cf', { emissive: '#ffd98a', emissiveIntensity: waktu === 'malam' ? 2.2 : 0.4 }), -0.5, 2.35, zF + 0.1, grp);
    if (waktu === 'malam') { const pl = new THREE.PointLight('#ffc77a', 9, 9, 1.5); pl.position.set(cx - 0.5, 2.3, zF + 1.2); scene.add(pl); }
    if (o.ac) {
      box(0.95, 0.58, 0.28, mat('#f4f2ee'), 1.7, 3.0, zF + 0.17, grp);
      for (let k = 0; k < 5; k++) box(0.8, 0.02, 0.02, mat('#c9c6c0'), 1.7, 2.82 + k * 0.03, zF + 0.32, grp);
    }
    for (const [x, s] of o.pots || []) plant(cx + x, 0.42, zF + 1.25, s);
    // atap pelana bertekstur genteng
    const rise = 1.75, run = 4.3, eaveZ = zF + 1.8, eaveY = 3.55;
    const len = Math.hypot(rise, run), ang = Math.atan2(rise, run);
    const t = roofTile.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 12);
    const roofMat = mat(o.roof, { map: t, roughness: 0.75 });
    for (const s of [1, -1]) {
      const r = new THREE.Mesh(new THREE.PlaneGeometry(Wd + 0.9, len), roofMat);
      r.rotation.order = 'YXZ'; r.rotation.y = s === 1 ? 0 : Math.PI; r.rotation.x = -(Math.PI / 2 - ang);
      r.position.set(0, eaveY + rise / 2, s === 1 ? eaveZ - run / 2 : eaveZ - run * 1.5);
      r.castShadow = r.receiveShadow = true; grp.add(r);
    }
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, Wd + 0.95, 12), mat(o.roof, { roughness: 0.7 }));
    ridge.rotation.z = Math.PI / 2; ridge.position.set(0, eaveY + rise + 0.04, eaveZ - run); ridge.castShadow = true; grp.add(ridge);
    box(Wd + 0.95, 0.22, 0.06, mat('#f5f0e6'), 0, eaveY - 0.02, eaveZ + 0.02, grp);
    const gutter = cyl(0.07, 0.07, Wd + 0.9, mat('#e8e4dc'), 0, eaveY - 0.12, eaveZ + 0.1, grp); gutter.rotation.z = Math.PI / 2;
    const tri = new THREE.Shape(); tri.moveTo(-run, 0); tri.lineTo(run, 0); tri.lineTo(0, rise); tri.closePath();
    for (const s of [-1, 1]) {
      const gable = new THREE.Mesh(new THREE.ShapeGeometry(tri), mat(o.wall, { map: plaster, side: THREE.DoubleSide }));
      gable.rotation.y = Math.PI / 2 * s; gable.position.set(s * (Wd / 2 + 0.44), eaveY, eaveZ - run); gable.castShadow = true; grp.add(gable);
    }
    // pagar: tembok batu + pilar bertopi + besi berujung runcing
    const zP = -3.28;
    box(Wd + 0.2, 0.6, 0.24, mat('#ffffff', { map: stoneWall }), 0, 0.5, zP, grp);
    box(Wd + 0.3, 0.07, 0.3, mat('#ece4d6'), 0, 0.82, zP, grp);
    for (const x of [-Wd / 2 - 0.05, Wd / 2 + 0.05, -0.2]) {
      box(0.36, 1.7, 0.36, mat(o.pillar, { map: plaster }), x, 1.05, zP, grp);
      box(0.46, 0.12, 0.46, mat('#ece4d6'), x, 1.96, zP, grp);
    }
    box(Wd, 0.05, 0.05, iron, 0, 0.98, zP, grp); box(Wd, 0.05, 0.05, iron, 0, 1.7, zP, grp);
    for (let x = -Wd / 2 + 0.15; x < Wd / 2 - 0.1; x += 0.16) if (Math.abs(x + 0.2) > 0.25) {
      box(0.035, 0.85, 0.035, iron, x, 1.27, zP, grp);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 4), iron); tip.position.set(x, 1.74, zP); grp.add(tip);
    }
    if (o.nomor) {   // papan nomor rumah yang terbaca
      const nt = tex(256, 192, (g, w, h) => { g.fillStyle = '#1f3a5f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4ead2'; g.lineWidth = 12; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#ffffff'; g.font = '900 150px Inter, DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.nomor, w / 2, h / 2 + 8); });
      box(0.52, 0.39, 0.03, mat('#ffffff', { map: nt, roughness: 0.6, ...(waktu === 'malam' ? { emissive: '#ffffff', emissiveMap: nt, emissiveIntensity: 0.35 } : {}) }), 0.55, 1.45, zP + 0.14, grp);
    } else box(0.3, 0.2, 0.03, mat('#2a3b4f'), -0.2, 1.5, zP + 0.2, grp);
    if (o.jemuran) {   // jemuran sarung kotak-kotak di teras
      const sarung = tex(128, 256, (g, w, h) => { g.fillStyle = '#2f6b4f'; g.fillRect(0, 0, w, h); g.globalAlpha = 0.55; g.fillStyle = '#c9a64a'; for (let i = 0; i < 4; i++) { g.fillRect(i * 32, 0, 12, h); g.fillRect(0, i * 64, w, 18); } g.globalAlpha = 1; });
      box(4.2, 0.02, 0.02, mat('#d8d2c4'), 0.6, 2.25, zF + 1.1, grp);
      for (const [x, col] of [[-0.6, null], [0.5, '#7b3f8f'], [1.6, null]]) { const sm = mat(col || '#ffffff', { map: col ? null : sarung, side: THREE.DoubleSide }); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.15), sm); p.position.set(x, 1.66, zF + 1.1); p.castShadow = true; grp.add(p); }
    }
    if (o.kandang) {  // kandang ayam kecil di samping pagar
      box(0.9, 0.55, 0.6, mat('#b0824f'), 2.2, 0.47, zF + 1.25, grp);
      for (let k = 0; k < 6; k++) box(0.03, 0.5, 0.03, mat('#5a3d22'), 1.8 + k * 0.16, 0.47, zF + 1.56, grp);
      box(1.0, 0.06, 0.7, mat('#8a5f36'), 2.2, 0.78, zF + 1.25, grp);
    }
    return grp;
  }

  function plant(x, y, z, s = 1) {
    cyl(0.17 * s, 0.12 * s, 0.3 * s, mat('#b8643e'), x, y + 0.15 * s, z);
    cyl(0.19 * s, 0.19 * s, 0.05 * s, mat('#a35634'), x, y + 0.3 * s, z);
    const leaf = mat('#5f8f3e', { map: leafTex });
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry((0.15 + rnd() * 0.08) * s, 2), leaf);
      m.position.set(x + (rnd() - 0.5) * 0.25 * s, y + (0.42 + rnd() * 0.25) * s, z + (rnd() - 0.5) * 0.2 * s); m.castShadow = true; scene.add(m);
    }
  }


  // barisan rumah jauh + pohon (latar belakang)
  let tree = () => {};
  if (luar) {
  for (let i = -5; i <= 5; i++) {
    const x = i * 5.2 + (rnd() - 0.5), h = 3 + rnd() * 1.5, z = -16 - rnd() * 3;
    box(4.6, h, 4, mat(['#e9d6b8', '#dfcdb0'][i & 1]), x, h / 2, z);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.6, 4), mat('#d98a60')); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.8);
    roof.position.set(x, h + 0.8, z); roof.castShadow = true; scene.add(roof);
  }
  tree = function (x, z, s, col = '#5a8a3a') {
    cyl(0.12 * s, 0.18 * s, 2.7 * s, mat('#6d4c35'), x, 1.35 * s, z);
    const base = new THREE.Color(col);
    const tones = [-0.06, 0, 0.07].map((d) => mat(base.clone().offsetHSL(0, 0, d), { map: leafTex, roughness: 0.95 }));
    for (let i = 0; i < 18; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 1.05 * s, hgt = (2.7 + rnd() * 1.5) * s;
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry((0.42 + rnd() * 0.3) * s * (1.15 - (hgt / s - 2.7) / 3), 3), tones[(hgt > 3.6 * s) ? 2 : i % 2]);
      m.position.set(x + Math.cos(a) * r, hgt, z + Math.sin(a) * r * 0.8);
      m.castShadow = true; m.receiveShadow = true; scene.add(m);
    }
  }
  if (tempat === 'gang') { tree(3.5, -4.4, 1.05); tree(-9.6, -4.3, 0.95, '#62904a'); tree(10.2, -4.6, 0.9); }
  for (let i = 0; i < 8; i++) tree(-24 + i * 7 + rnd() * 2, -19 - rnd() * 4, 1.4, '#6f9a58');

  // tiang listrik + kabel melengkung
  const poles = [-15.2, -4.3, 9.6];
  for (const x of poles) {
    cyl(0.11, 0.14, 8.6, mat('#aaa59c'), x, 4.3, -0.5);
    box(1.5, 0.12, 0.12, mat('#8e897f'), x, 7.7, -0.5);
    for (const dx of [-0.6, 0.6]) cyl(0.04, 0.04, 0.14, mat('#e8e2d4'), x + dx, 7.82, -0.5);
  }
  function wire(x0, x1, y, z, sag) {
    const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push(new THREE.Vector3(x0 + (x1 - x0) * t, y - sag * 4 * t * (1 - t), z)); }
    const l = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.012, 5), mat('#232323')); l.castShadow = true; scene.add(l);
  }
  for (let i = 0; i < poles.length - 1; i++) for (const [dy, dz, sg] of [[0, -0.5, 0.7], [-0.2, -0.35, 0.85], [0.05, -0.62, 0.6]]) wire(poles[i] + 0.6, poles[i + 1] - 0.6, 7.85 + dy, dz, sg);
  for (const [dy, dz, sg] of [[0, -0.5, 0.7], [-0.2, -0.35, 0.85]]) { wire(-40, poles[0] - 0.6, 7.85 + dy, dz, sg * 2); wire(poles[2] + 0.6, 40, 7.85 + dy, dz, sg * 2); }
  // lampu jalan di tiang
  box(0.7, 0.06, 0.06, mat('#8e897f'), -3.95, 6.6, -0.5);
  box(0.3, 0.1, 0.18, mat('#f3efe4', { emissive: '#ffe9b0', emissiveIntensity: 0.3 }), -3.6, 6.55, -0.5);
  }

  // ================= rumah-rumah cerita =================
  if (tempat === 'gang') {
  house(-6.7, { wall: '#ecd3a8', lower: '#c86f58', roof: '#e98b5c', pillar: '#efe3cf', pots: [[2.4, 1], [-2.5, 0.9]], col: -0.2, nomor: '8', nyala: true });
  house(0, { wall: '#8fb4de', lower: '#4f6f9a', roof: '#f0915e', pillar: '#dce8f4', ac: true, besi: '#17181b', nomor: '7', jemuran: true, kandang: true, nyala: true, pots: [[-2.5, 1.1]] });
  house(6.7, { wall: '#e8cfae', lower: '#a9705a', roof: '#d97d52', pillar: '#eadbc4', ac: true, pots: [[-2.3, 1]], nyala: true });
  house(13.4, { wall: '#dfe3d0', lower: '#8f8a78', roof: '#e3875a', pillar: '#e8e4d6' });
  house(-13.4, { wall: '#efd9bd', lower: '#b0765c', roof: '#e0835a', pillar: '#eee2cd', nyala: true });
  // warung Mbak Sri (di trotoar depan rumah kiri jauh)
  {
    const wx = -10.2, wz = -2.2;
    box(1.8, 0.9, 0.7, mat('#c9874f'), wx, 0.65, wz);
    box(1.9, 0.05, 0.8, mat('#e9dcc4'), wx, 1.12, wz);
    for (const dx of [-0.9, 0.9]) box(0.06, 1.4, 0.06, mat('#6a4a32'), wx + dx, 1.85, wz - 0.3);
    const awn = tex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4efe4' : '#d9483b'; g.fillRect(i * 32, 0, 32, h); } });
    const a = box(2.2, 0.05, 1.1, mat('#ffffff', { map: awn }), wx, 2.55, wz + 0.1); a.rotation.x = 0.18;
    const sign = tex(512, 128, (g, w, h) => { g.fillStyle = '#f6d75a'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a2a1f'; g.font = '900 78px Inter, DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WARUNG SRI', w / 2, h / 2 + 4); });
    box(1.6, 0.4, 0.04, mat('#ffffff', { map: sign }), wx, 2.85, wz + 0.62);
    for (let i = 0; i < 6; i++) box(0.16, 0.24, 0.12, mat(['#e8792f', '#2f6fd0', '#f0c24b'][i % 3]), wx - 0.6 + i * 0.24, 1.27, wz - 0.1);
  }
  }
  const T = { scene, tex, mat, box, cyl, rnd, noise, plaster, ceramic, roofTile, doorTex, windowTex, stoneWall, leafTex, tree, house, waktu, opsi };
  if (tempat === 'sekolah') sekolah(T);
  if (tempat === 'apotek') apotek(T);
  if (tempat === 'halte') halte(T);
  if (tempat === 'parkiran') parkiran(T);
  if (tempat === 'rumah13') rumah13(T);
  if (opsi.mobil && tempat === 'gang') mobil(T, ...opsi.mobil);   // opsi.mobil = [x, z, rot]
  if (tempat === 'gang') for (const m of opsi.motor || []) motor(T, ...m);   // opsi.motor = [[x, z, rot, warna], ...]
  if (tempat === 'dalam13') dalam13(T); else if (!luar) ruangan(T, tempat);

  // ================= cahaya =================
  const L = {
    sore:  { hemi: ['#ffe8cf', '#b48460', 1.55], sun: ['#ffd09a', 3.3], fill: 0.35, fog: '#efd2b4', exp: 1.12 },
    pagi:  { hemi: ['#eaf4ff', '#a99a80', 1.6], sun: ['#fff1d6', 3.0], fill: 0.4, fog: '#e6eef0', exp: 1.08 },
    malam: { hemi: ['#4a5c96', '#1c1828', 0.32], sun: ['#8fa6ff', 0.55], fill: 0.08, fog: '#141a32', exp: 1.05 },
  }[waktu];
  if (!luar) { Object.assign(L, DALAM[waktu]); scene.background = new THREE.Color('#2a2420'); }
  if (tempat === 'dalam13') Object.assign(L, { hemi: ['#b8a890', '#2a2018', 0.85], sun: ['#ffd49a', waktu === 'malam' ? 0.2 : 4.2], fill: 0.12, exp: 1.12 });
  scene.fog = new THREE.Fog(L.fog, 22, 60);
  scene.add(new THREE.HemisphereLight(...L.hemi));
  const sun = new THREE.DirectionalLight(...L.sun);
  sun.position.set(waktu === 'pagi' ? -9 : -11, waktu === 'pagi' ? 10 : 8.5, 3.5); sun.target.position.set(0, 0, -2);
  sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.06;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight('#9fb8ff', L.fill); fill.position.set(8, 4, 6); scene.add(fill);
  if (waktu === 'malam' && luar) { const st = new THREE.PointLight('#ffe0a0', 10, 12, 1.4); st.position.set(-3.6, 6.4, -0.3); scene.add(st); }
  if (!luar) sun.position.set(-4, 6, 6);
  if (tempat === 'dalam13') { sun.position.set(-14, 6.5, -0.9); sun.target.position.set(0, 0, -1.5); }   // cahaya dari jendela/pintu depan (di belakang kamera)
  return { sun, exposure: L.exp };
}
