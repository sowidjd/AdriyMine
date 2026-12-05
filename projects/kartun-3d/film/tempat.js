// TEMPAT TAMBAHAN untuk world.js: depan sekolah, apotek, ruang tengah rumah, kamar.
// Koordinat sama dengan gang: lantai/trotoar di y = 0.2, tokoh berdiri di z -1..-3 (apotek: penjaga di z -4.8), kamera di z positif.
import * as THREE from 'three';

// cahaya untuk dalam ruangan (menggantikan tabel cahaya luar di world.js)
export const DALAM = {
  malam: { hemi: ['#ffd9a8', '#3a2a20', 0.45], sun: ['#ffcf9a', 0.25], fill: 0.05, fog: '#2a2420', exp: 1.05, lampu: 16 },
  sore:  { hemi: ['#ffe8cf', '#8a6a50', 1.05], sun: ['#ffd09a', 1.7], fill: 0.25, fog: '#3a3028', exp: 1.1, lampu: 3 },
  pagi:  { hemi: ['#f2f6ff', '#9a8a70', 1.15], sun: ['#fff1d6', 1.7], fill: 0.3, fog: '#3a3028', exp: 1.08, lampu: 2 },
};

function papan(T, teks, bg, fg, { w = 512, h = 128, size = 78, sub, ikon } = {}) {
  return T.tex(w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let x = w / 2;
    if (ikon === 'plus') {   // tanda plus apotek
      const cx = 70, cy = h / 2, a = h * 0.3, b = h * 0.1;
      g.fillStyle = '#ffffff'; g.fillRect(cx - a, cy - b, a * 2, b * 2); g.fillRect(cx - b, cy - a, b * 2, a * 2);
      g.fillStyle = fg; x = w / 2 + 40;
    }
    g.font = `900 ${size}px Inter, DejaVu Sans, sans-serif`; g.fillText(teks, x, sub ? h * 0.4 : h / 2 + 4);
    if (sub) { g.font = `700 ${size * 0.4}px Inter, DejaVu Sans, sans-serif`; g.fillText(sub, x, h * 0.78); }
  });
}
const noShadow = (m) => { m.castShadow = false; return m; };

// ================= DEPAN SEKOLAH =================
export function sekolah(T) {
  const { box, cyl, mat, tex, rnd, noise, plaster, roofTile, doorTex, windowTex, stoneWall, tree, scene } = T;
  // halaman sekolah (paving abu)
  const yardTex = tex(512, 512, (g, w, h) => { g.fillStyle = '#c9c2b2'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = 190 + rnd() * 25; g.fillStyle = `rgb(${v},${v - 6},${v - 18})`; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } noise(g, w, h, 5000, 0.1); }, [12, 4]);
  box(40, 0.18, 12, mat('#ffffff', { map: yardTex }), 0, 0.09, -9.3);
  // pagar sekolah: tembok rendah + besi hijau, gerbang terbuka di tengah
  const zP = -3.4, hijau = mat('#2f7d4f', { roughness: 0.5, metalness: 0.3 });
  for (const [x0, x1] of [[-14, -1.5], [1.5, 14]]) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    box(w, 0.55, 0.24, mat('#ffffff', { map: stoneWall }), cx, 0.47, zP);
    box(w, 0.05, 0.05, hijau, cx, 0.95, zP); box(w, 0.05, 0.05, hijau, cx, 1.65, zP);
    for (let x = x0 + 0.1; x < x1; x += 0.18) box(0.035, 0.8, 0.035, hijau, x, 1.3, zP);
    for (let x = x0; x <= x1 + 0.01; x += 3.1) { box(0.34, 1.75, 0.34, mat('#f2ead8', { map: plaster }), x, 1.07, zP); box(0.44, 0.1, 0.44, mat('#2f7d4f'), x, 1.98, zP); }
  }
  // gapura gerbang + papan nama sekolah
  for (const x of [-1.6, 1.6]) { box(0.45, 2.9, 0.45, mat('#f2ead8', { map: plaster }), x, 1.6, zP); box(0.55, 0.14, 0.55, mat('#2f7d4f'), x, 3.1, zP); }
  box(3.7, 0.16, 0.3, mat('#2f7d4f'), 0, 3.25, zP);
  box(3.1, 0.62, 0.05, mat('#ffffff', { map: papan(T, 'SD NEGERI 3', '#2f6fb0', '#ffffff', { w: 640, h: 128, size: 70, sub: 'SEKOLAH DASAR' }) }), 0, 3.68, zP);
  for (const s of [-1, 1]) { const d = box(1.4, 1.2, 0.04, hijau, s * 2.25, 1.0, zP - 0.6); d.rotation.y = s * 1.1; }   // daun gerbang terbuka
  // gedung kelas memanjang dengan selasar
  const zB = -12.2, wall = mat('#f3e7c7', { map: plaster });
  box(26, 3.3, 3, wall, 0, 1.85, zB);
  box(26, 0.9, 0.05, mat('#6fa86a'), 0, 0.65, zB + 1.53);
  box(26, 0.32, 2.2, mat('#d9d2c2'), 0, 0.34, zB + 2.6);
  for (let x = -12; x <= 12.01; x += 3) { box(0.26, 2.9, 0.26, mat('#f7f1e2'), x, 1.95, zB + 3.4); }
  box(26.4, 0.26, 2.6, mat('#f7f1e2'), 0, 3.45, zB + 2.4);
  for (let i = -3; i <= 3; i++) {   // pintu kelas + jendela + papan nama kelas
    const x = i * 3.6;
    box(0.95, 2.05, 0.06, mat('#ffffff', { map: doorTex }), x - 0.9, 1.5, zB + 1.53);
    box(1.5, 1.1, 0.06, mat('#ffffff', { map: windowTex, roughness: 0.4 }), x + 0.65, 1.95, zB + 1.53);
    box(0.7, 0.22, 0.03, mat('#ffffff', { map: papan(T, `KELAS ${i + 4}`, '#f6d75a', '#3a2a1a', { w: 256, h: 80, size: 40 }) }), x - 0.9, 2.75, zB + 1.57);
  }
  const t = roofTile.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(50, 8);
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(27, 4.6), mat('#e98b5c', { map: t, roughness: 0.75 }));
  roof.rotation.x = -Math.PI / 2 + 0.42; roof.position.set(0, 4.35, zB + 1.1); roof.castShadow = roof.receiveShadow = true; scene.add(roof);
  // tiang bendera merah putih
  cyl(0.05, 0.06, 6.2, mat('#e8e6e0', { metalness: 0.5, roughness: 0.4 }), -5.2, 3.2, -7.2);
  const flag = tex(128, 96, (g, w, h) => { g.fillStyle = '#d8262c'; g.fillRect(0, 0, w, h / 2); g.fillStyle = '#ffffff'; g.fillRect(0, h / 2, w, h / 2); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.75, 8, 1), mat('#ffffff', { map: flag, side: THREE.DoubleSide }));
  const pa = f.geometry.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, Math.sin((pa.getX(i) + 0.55) * 4) * 0.06 * (pa.getX(i) + 0.55));
  f.position.set(-4.62, 5.85, -7.2); f.castShadow = true; scene.add(f);
  // pohon peneduh (Bayu bersembunyi di balik pohon kanan, di trotoar)
  tree(4.4, -2.75, 0.85, '#5a8a3a'); tree(-8.5, -6.2, 1.15, '#62904a'); tree(8.8, -6.4, 1.05);
  // gerobak cilok di trotoar kiri
  const gx = -3.3, gz = -1.25;
  box(1.25, 0.75, 0.6, mat('#d9483b'), gx, 0.95, gz);
  box(1.3, 0.05, 0.65, mat('#f4efe4'), gx, 1.35, gz);
  const kaca = mat('#cfe8f0', { transparent: true, opacity: 0.45, roughness: 0.1 });
  box(1.0, 0.45, 0.45, kaca, gx, 1.6, gz);
  for (let i = 0; i < 3; i++) box(0.9, 0.02, 0.02, mat('#ffffff'), gx, 1.45 + i * 0.12, gz + 0.2);
  for (const dx of [-0.5, 0.5]) { const w = cyl(0.22, 0.22, 0.06, mat('#2a2a2a'), gx + dx, 0.42, gz + 0.32, scene, 20); w.rotation.x = Math.PI / 2; }
  cyl(0.025, 0.025, 1.2, mat('#8a8a8a'), gx + 0.45, 2.0, gz);
  const pay = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.35, 12, 1, true), mat('#f0c24b', { side: THREE.DoubleSide })); pay.position.set(gx + 0.45, 2.7, gz); pay.castShadow = true; scene.add(pay);
  box(0.8, 0.22, 0.03, mat('#ffffff', { map: papan(T, 'CILOK', '#f0c24b', '#7a2a1f', { w: 256, h: 80, size: 54 }) }), gx, 1.0, gz + 0.32);
}

// ================= APOTEK (deretan ruko) =================
export function apotek(T) {
  const { box, mat, tex, rnd, plaster, ceramic, waktu, scene } = T;
  const zF = -4.3;                         // garis depan ruko
  box(16, 0.26, 1.1, mat('#ffffff', { map: ceramic }), 0, 0.13, zF + 0.55);   // teras ruko
  const shutter = tex(256, 256, (g, w, h) => { g.fillStyle = '#b9bcbf'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = 'rgba(60,60,60,0.35)'; g.fillRect(0, y, w, 3); } g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, 0, w, h / 3); });
  for (const [i, nama, warna] of [[-1, 'FOTOKOPI', '#2f6fd0'], [0, 'APOTEK SEHAT', '#1f8a4c'], [1, 'LAUNDRY', '#d9483b']]) {
    const x = i * 5.0;
    box(5.0, 3.3, 0.3, mat('#efe6d6', { map: plaster }), x, 4.9, zF - 0.15);               // lantai 2
    for (const dx of [-1.2, 1.2]) box(1.3, 1.2, 0.06, mat('#ffffff', { map: T.windowTex, roughness: 0.4 }), x + dx, 5.0, zF + 0.02);
    for (const dx of [-2.35, 2.35]) box(0.3, 3.1, 0.4, mat('#e8decb', { map: plaster }), x + dx, 1.75, zF - 0.1);
    box(4.9, 0.7, 0.12, mat('#ffffff', { map: papan(T, nama, warna, '#ffffff', { w: 768, h: 112, size: 72, ikon: i === 0 ? 'plus' : null }), ...(waktu === 'malam' ? { emissive: '#ffffff', emissiveIntensity: 0.4 } : {}) }), x, 3.05, zF + 0.05);
    box(5.0, 0.1, 6, mat('#d8d0c0'), x, 0.21, zF - 3);                                       // lantai dalam
    box(5.0, 3.3, 0.2, mat(i === 0 ? '#eef3ea' : '#d6cdbc', { map: plaster }), x, 1.75, zF - 4.2);
    if (i !== 0) box(4.4, 2.5, 0.05, mat('#ffffff', { map: shutter, metalness: 0.4, roughness: 0.5 }), x, 1.45 + (i === 1 ? 0.9 : 0), zF - 0.05);  // rolling door
  }
  for (const x of [-7.5, 7.5]) box(0.3, 3.3, 6, mat('#e8decb', { map: plaster }), x, 1.75, zF - 3);
  // dalam apotek: rak obat penuh kotak warna-warni, plafon, lampu
  const rakM = mat('#f6f3ec');
  for (let r = 0; r < 4; r++) {
    box(4.2, 0.05, 0.45, rakM, 0, 0.75 + r * 0.55, zF - 3.85);
    for (let k = 0; k < 13; k++) {
      const h = 0.18 + rnd() * 0.2, w = 0.16 + rnd() * 0.12;
      box(w, h, 0.22, mat(['#e8792f', '#2f6fd0', '#f0c24b', '#ffffff', '#d9483b', '#5fb37a', '#b07cc6'][Math.floor(rnd() * 7)]), -1.9 + k * 0.31, 0.78 + r * 0.55 + h / 2, zF - 3.8);
    }
  }
  box(4.8, 0.08, 4.2, mat('#f7f5f0'), 0, 3.3, zF - 2.1).castShadow = false;
  box(1.6, 0.05, 0.25, mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1.2 }), 0, 3.24, zF - 2.0);
  const pl = new THREE.PointLight('#f4fbff', waktu === 'malam' ? 8 : 4, 8, 1.4); pl.position.set(0, 3.0, zF - 1.6); scene.add(pl);
  // meja kaca etalase di depan (penjaga berdiri di belakangnya, z -4.8)
  box(3.2, 0.12, 0.7, mat('#f2efe8'), 0, 1.05, zF + 0.05);
  box(3.2, 0.78, 0.66, mat('#cfe8f0', { transparent: true, opacity: 0.35, roughness: 0.05 }), 0, 0.6, zF + 0.05);
  box(3.2, 0.06, 0.7, mat('#8a6a4a'), 0, 0.23, zF + 0.05);
  for (let k = 0; k < 9; k++) box(0.22, 0.16, 0.18, mat(['#e8792f', '#2f6fd0', '#f0c24b', '#d9483b'][k % 4]), -1.3 + k * 0.33, 0.4, zF + 0.05);
  for (let k = 0; k < 3; k++) box(0.13, 0.22, 0.13, mat(['#7a3f2a', '#2f6fd0', '#5fb37a'][k]), 0.9 + k * 0.18, 1.22, zF);   // botol di atas meja
  // pot tanaman & tempat sampah di teras
  T.cyl(0.2, 0.15, 0.4, mat('#b8643e'), 2.0, 0.46, zF + 0.7); T.cyl(0.18, 0.18, 0.5, mat('#2f7d4f'), -2.0, 0.51, zF + 0.7);
}

// ================= DALAM RUMAH: ruang tengah ('rumah') & kamar Dinda ('kamar') =================
export function ruangan(T, jenis) {
  const { box, cyl, mat, tex, rnd, noise, plaster, ceramic, waktu, scene } = T;
  const shell = (m) => { m.castShadow = false; return m; };
  const dinding = jenis === 'kamar' ? '#cfe0d6' : '#e6d8b4';
  const dTex = tex(512, 512, (g, w, h) => {   // dinding cat lama: bercak & noda halus
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { const x = rnd() * w, y = rnd() * h, r = 20 + rnd() * 80; const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, 'rgba(150,130,100,0.13)'); c.addColorStop(1, 'rgba(150,130,100,0)'); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); }
    noise(g, w, h, 6000, 0.06);
  }, [3, 1]);
  const lantaiTex = tex(256, 256, (g, w, h) => { g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(120,100,70,0.35)'; g.lineWidth = 3; for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } noise(g, w, h, 3000, 0.08); }, [10, 8]);
  box(12, 0.2, 10, mat('#ffffff', { map: lantaiTex, roughness: 0.55 }), 0, 0.1, -0.5);
  shell(box(12, 3.4, 0.2, mat(dinding, { map: dTex }), 0, 1.9, -4.7));
  shell(box(12, 0.12, 0.06, mat('#9a7a55'), 0, 0.26, -4.58));                              // plint
  for (const s of [-1, 1]) shell(box(0.2, 3.4, 10, mat(dinding, { map: dTex }), s * 5.2, 1.9, -0.5));
  shell(box(12, 0.12, 10, mat('#f2ede2'), 0, 3.6, -0.5));                                    // plafon
  // jendela di dinding belakang (malam: gelap kebiruan; siang: terang)
  const jTex = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, h);
    if (waktu === 'malam') { gr.addColorStop(0, '#0e1630'); gr.addColorStop(1, '#26345c'); } else { gr.addColorStop(0, '#bfe0f4'); gr.addColorStop(1, '#f4ecd8'); }
    for (const x of [14, 134]) { g.fillStyle = gr; g.fillRect(x, 14, 108, h - 28); }
    g.fillStyle = '#e8dcc4'; g.fillRect(124, 0, 10, h); g.fillRect(0, h / 2 - 5, w, 10);
  });
  const jx = jenis === 'kamar' ? 2.4 : 2.5;
  box(1.5, 1.4, 0.05, mat('#ffffff', { map: jTex, ...(waktu !== 'malam' ? { emissive: '#ffffff', emissiveMap: jTex, emissiveIntensity: 0.35 } : {}) }), jx, 2.0, -4.57);
  const gorden = tex(128, 256, (g, w, h) => { g.fillStyle = jenis === 'kamar' ? '#f2a7b8' : '#c98b5a'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x, 0, 5, h); } for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 4, 0, 7); g.fill(); } });
  for (const s of [-1, 1]) box(0.45, 1.75, 0.04, mat('#ffffff', { map: gorden }), jx + s * 0.92, 1.95, -4.5);
  box(2.4, 0.05, 0.05, mat('#7a5a3a'), jx, 2.86, -4.5);
  // lampu bohlam menggantung dengan kabel
  cyl(0.008, 0.008, 0.6, mat('#222'), 0.3, 3.25, -2.2);
  const bohlam = cyl(0.07, 0.05, 0.14, mat('#fff4d0', { emissive: '#ffd27a', emissiveIntensity: waktu === 'malam' ? 3 : 0.6 }), 0.3, 2.9, -2.2); bohlam.castShadow = false;
  const L = DALAM[waktu]; const pl = new THREE.PointLight('#ffc98a', L.lampu, 11, 1.3); pl.position.set(0.3, 2.75, -2.0); scene.add(pl);

  if (jenis === 'rumah') {
    // tikar pandan
    const tikar = tex(256, 256, (g, w, h) => { g.fillStyle = '#d9b87a'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 8) { g.fillStyle = y % 16 ? 'rgba(140,100,50,0.25)' : 'rgba(255,240,200,0.2)'; g.fillRect(0, y, w, 4); } g.strokeStyle = '#a3423a'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28); });
    box(3.4, 0.02, 2.3, mat('#ffffff', { map: tikar }), 0.2, 0.21, -2.3);
    // meja pendek + teko & gelas + piring kue
    box(1.3, 0.07, 0.7, mat('#8a5a36'), 0.6, 0.52, -3.7); for (const [dx, dz] of [[-0.55, -0.28], [0.55, -0.28], [-0.55, 0.28], [0.55, 0.28]]) box(0.06, 0.3, 0.06, mat('#6d4426'), 0.6 + dx, 0.36, -3.7 + dz);
    cyl(0.09, 0.11, 0.18, mat('#e8e2d4'), 0.3, 0.65, -3.7); for (const dx of [0.6, 0.8]) cyl(0.04, 0.035, 0.1, mat('#d9eef5', { transparent: true, opacity: 0.7 }), dx, 0.61, -3.6);
    cyl(0.16, 0.14, 0.03, mat('#ffffff'), 1.05, 0.57, -3.75);
    // lemari kayu tua
    const lemari = tex(256, 384, (g, w, h) => { g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) { g.strokeStyle = `rgba(40,20,5,${rnd() * 0.25})`; g.lineWidth = 1 + rnd() * 2; const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 8, h); g.stroke(); } g.strokeStyle = 'rgba(30,15,5,0.6)'; g.lineWidth = 5; g.strokeRect(12, 12, w / 2 - 16, h - 24); g.strokeRect(w / 2 + 4, 12, w / 2 - 16, h - 24); g.fillStyle = '#e8c77a'; g.fillRect(w / 2 - 14, h / 2, 8, 26); g.fillRect(w / 2 + 6, h / 2, 8, 26); });
    box(1.5, 2.1, 0.6, mat('#ffffff', { map: lemari }), -3.9, 1.25, -4.25);
    // TV tabung di atas bufet kecil
    box(1.2, 0.6, 0.5, mat('#9a6a42'), 4.0, 0.5, -4.3); box(0.75, 0.6, 0.55, mat('#3a3a3c'), 4.0, 1.1, -4.3);
    box(0.6, 0.45, 0.02, mat('#20262c', { roughness: 0.2, ...(waktu === 'malam' ? { emissive: '#5a7a9a', emissiveIntensity: 0.3 } : {}) }), 4.0, 1.12, -4.02);
    // foto Ayah berbingkai (detail cerita), jam dinding, kalender
    const foto = tex(192, 240, (g, w, h) => {
      g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b8a07a'; g.fillRect(16, 16, w - 32, h - 32);
      g.fillStyle = '#6a5a48'; g.beginPath(); g.ellipse(w / 2, h * 0.92, 66, 60, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#efe2c8'; g.beginPath(); g.arc(w / 2, h * 0.45, 42, 0, 7); g.fill(); g.strokeStyle = '#2a1f18'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#2a1f18'; g.beginPath(); g.moveTo(w / 2 - 40, h * 0.36); g.lineTo(w / 2 - 34, h * 0.24); g.quadraticCurveTo(w / 2, h * 0.19, w / 2 + 34, h * 0.24); g.lineTo(w / 2 + 40, h * 0.36); g.closePath(); g.fill();
      g.beginPath(); g.ellipse(w / 2, h * 0.53, 18, 5, 0, 0, 7); g.fill(); g.fillRect(w / 2 - 22, h * 0.44, 8, 6); g.fillRect(w / 2 + 14, h * 0.44, 8, 6);
    });
    box(0.62, 0.78, 0.04, mat('#5a3a22'), -1.3, 2.35, -4.58); box(0.5, 0.64, 0.02, mat('#ffffff', { map: foto }), -1.3, 2.35, -4.55);
    const jam = tex(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 8; g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(92, 72); g.stroke(); });
    const j = cyl(0.22, 0.22, 0.04, mat('#ffffff', { map: jam }), 0.9, 2.75, -4.56, scene, 24); j.rotation.x = Math.PI / 2;
    box(0.4, 0.55, 0.02, mat('#ffffff', { map: papan(T, '2026', '#d9483b', '#ffffff', { w: 128, h: 176, size: 40 }) }), 3.8, 2.4, -4.58);
    // pintu kamar bertirai kain
    box(1.0, 2.2, 0.05, mat('#1a1410'), -2.2, 1.3, -4.58);
    box(1.0, 2.0, 0.04, mat('#ffffff', { map: gorden }), -2.2, 1.35, -4.52);
  } else {
    // kamar Dinda: kasur di lantai, bantal, guling, selimut, meja belajar, tas sekolah, seragam tergantung, kaleng biskuit di bawah kasur
    const sprei = tex(256, 256, (g, w, h) => { g.fillStyle = '#fbe3ea'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['#f6a7bb', '#ffd36b', '#9fd3f0'][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 7, 0, 7); g.fill(); } });
    box(2.2, 0.26, 1.3, mat('#ffffff', { map: sprei }), -0.9, 0.33, -3.6);
    box(0.6, 0.14, 0.4, mat('#ffffff'), -1.65, 0.53, -3.6);
    const gul = cyl(0.12, 0.12, 1.0, mat('#f6d1dc'), -0.6, 0.58, -3.0); gul.rotation.z = Math.PI / 2;
    box(1.1, 0.05, 1.1, mat('#9fc8e8'), -0.4, 0.48, -3.6);                                   // selimut
    // kaleng biskuit biru, sedikit menyembul dari bawah kasur
    const kal = tex(256, 64, (g, w, h) => { g.fillStyle = '#2a5fae'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0c24b'; g.fillRect(0, 8, w, 6); g.fillRect(0, h - 14, w, 6); g.fillStyle = '#ffffff'; g.font = '900 26px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('BISKUIT', w / 2, 42); });
    cyl(0.2, 0.2, 0.18, mat('#ffffff', { map: kal, metalness: 0.4, roughness: 0.35 }), 0.35, 0.31, -2.85, scene, 24);
    // meja belajar kecil + buku + tas merah
    box(1.1, 0.06, 0.55, mat('#c98b5a'), 3.2, 0.75, -4.2); for (const dx of [-0.48, 0.48]) box(0.05, 0.55, 0.5, mat('#a86e42'), 3.2 + dx, 0.47, -4.2);
    for (let k = 0; k < 4; k++) box(0.06, 0.3, 0.22, mat(['#d9483b', '#2f6fd0', '#f0c24b', '#5fb37a'][k]), 2.9 + k * 0.07, 0.93, -4.3);
    box(0.45, 0.5, 0.2, mat('#d9483b'), 2.2, 0.45, -4.3);
    // seragam SD tergantung di dinding (kemeja putih + rok merah)
    box(0.45, 0.5, 0.02, mat('#ffffff'), 1.3, 2.25, -4.57); box(0.4, 0.4, 0.02, mat('#c8323a'), 1.3, 1.8, -4.57);
    cyl(0.02, 0.02, 0.06, mat('#555'), 1.3, 2.55, -4.57);
    // poster kecil & gambar krayon Dinda
    box(0.7, 0.5, 0.02, mat('#ffffff', { map: tex(256, 180, (g, w, h) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f0a321'; g.lineWidth = 8; g.beginPath(); g.arc(60, 60, 30, 0, 7); g.stroke(); g.fillStyle = '#5fb37a'; g.fillRect(0, h - 40, w, 40); g.fillStyle = '#d9483b'; g.fillRect(140, 70, 60, 70); g.beginPath(); g.moveTo(130, 70); g.lineTo(170, 35); g.lineTo(210, 70); g.fill(); }) }), -2.6, 2.3, -4.58);
  }
}
