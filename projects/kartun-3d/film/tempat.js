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

// kipas angin berdiri (dipakai di kamar & ruang tengah). x,z posisi kaki; tinggi = tinggi pusat baling-baling
function kipas(T, x, z, { tinggi = 1.3, warna = '#8fc3e6', putar = -0.35 } = {}) {
  const { mat, cyl, scene } = T;
  const g = new THREE.Group(); g.position.set(x, 0.2, z); g.rotation.y = putar; scene.add(g);
  const putih = mat('#f4f2ee', { roughness: 0.5 }), biru = mat(warna, { roughness: 0.45 });
  cyl(0.24, 0.27, 0.06, putih, 0, 0.03, 0, g, 24);
  cyl(0.025, 0.03, tinggi - 0.15, putih, 0, (tinggi - 0.15) / 2, 0, g);
  cyl(0.11, 0.1, 0.22, putih, 0, tinggi, -0.13, g).rotation.x = Math.PI / 2;      // rumah motor
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 6, 32), biru); ring.position.set(0, tinggi, 0.02); g.add(ring);
  const ring2 = ring.clone(); ring2.scale.setScalar(0.55); ring2.position.z = 0.05; g.add(ring2);
  for (let i = 0; i < 12; i++) { const sp = cyl(0.005, 0.005, 0.6, biru, 0, tinggi, 0.02, g, 4); sp.rotation.z = (i / 12) * Math.PI; }
  for (let i = 0; i < 3; i++) {   // baling-baling transparan
    const b = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), mat(warna, { transparent: true, opacity: 0.75, side: THREE.DoubleSide }));
    b.scale.set(1, 0.55, 1); const a = (i / 3) * Math.PI * 2 + 0.3; b.position.set(Math.cos(a) * 0.14, tinggi + Math.sin(a) * 0.14, 0); b.rotation.z = a; g.add(b);
  }
  cyl(0.05, 0.05, 0.05, biru, 0, tinggi, 0.03, g).rotation.x = Math.PI / 2;
  return g;
}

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
    // foto almarhum (Kakek/Ayah) berbingkai dengan pita duka, jam dinding, kalender
    const foto = tex(192, 240, (g, w, h) => {
      g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = '#b8a07a'; g.fillRect(16, 16, w - 32, h - 32);
      g.fillStyle = '#6a5a48'; g.beginPath(); g.ellipse(w / 2, h * 0.92, 66, 60, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#efe2c8'; g.beginPath(); g.arc(w / 2, h * 0.45, 42, 0, 7); g.fill(); g.strokeStyle = '#2a1f18'; g.lineWidth = 4; g.stroke();
      g.fillStyle = '#2a1f18'; g.beginPath(); g.moveTo(w / 2 - 40, h * 0.36); g.lineTo(w / 2 - 34, h * 0.24); g.quadraticCurveTo(w / 2, h * 0.19, w / 2 + 34, h * 0.24); g.lineTo(w / 2 + 40, h * 0.36); g.closePath(); g.fill();
      g.fillStyle = '#d8d4cc'; g.beginPath(); g.ellipse(w / 2, h * 0.53, 22, 7, 0, 0, 7); g.fill();          // kumis putih
      g.strokeStyle = '#2a1f18'; g.lineWidth = 3; for (const dx of [-15, 15]) { g.beginPath(); g.arc(w / 2 + dx, h * 0.45, 11, 0, 7); g.stroke(); }   // kacamata
      g.beginPath(); g.moveTo(w / 2 - 4, h * 0.45); g.lineTo(w / 2 + 4, h * 0.45); g.stroke();
      g.fillStyle = '#2a1f18'; g.fillRect(w / 2 - 17, h * 0.445, 4, 4); g.fillRect(w / 2 + 13, h * 0.445, 4, 4);
      g.fillStyle = '#d8d4cc'; g.fillRect(w / 2 - 44, h * 0.37, 7, 16); g.fillRect(w / 2 + 37, h * 0.37, 7, 16);   // uban di samping
      g.fillStyle = '#151515'; g.beginPath(); g.moveTo(w - 70, 0); g.lineTo(w, 0); g.lineTo(w, 70); g.closePath(); g.fill();   // pita duka di pojok
    });
    if (T.opsi?.foto === 'keluarga') {   // foto keluarga lama: Bapak (topi), Ibu (rambut bob), anak kuncir kuda, tanpa pita duka
      const fk = tex(320, 240, (g, w, h) => {
        g.fillStyle = '#efe2c4'; g.fillRect(0, 0, w, h); g.fillStyle = '#9fc3d8'; g.fillRect(14, 14, w - 28, h - 28);
        const org = (x, y, r, rambut, baju, topi) => { g.fillStyle = baju; g.beginPath(); g.ellipse(x, y + r * 2.2, r * 1.2, r * 1.1, 0, Math.PI, 0); g.fill();
          g.fillStyle = '#f1dcc0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#2a1f18'; g.lineWidth = 3; g.stroke();
          g.fillStyle = rambut; g.beginPath(); g.arc(x, y - r * 0.25, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); g.fill();
          if (topi) { g.fillStyle = topi; g.beginPath(); g.arc(x, y - r * 0.35, r * 1.02, Math.PI, 0); g.fill(); g.fillRect(x, y - r * 0.42, r * 1.5, r * 0.22); }
          g.fillStyle = '#2a1f18'; for (const dx of [-r * 0.35, r * 0.35]) g.fillRect(x + dx - 2, y, 4, 5); g.beginPath(); g.arc(x, y + r * 0.35, r * 0.3, 0.2, Math.PI - 0.2); g.lineWidth = 2.5; g.stroke(); };
        org(95, 95, 34, '#2e2420', '#f07a1e', '#6b6f5a'); org(225, 98, 32, '#3a2a22', '#c8453c'); org(160, 140, 24, '#2b1d16', '#f2a7bd');
        g.fillStyle = '#2b1d16'; g.beginPath(); g.ellipse(184, 128, 8, 20, 0.5, 0, 7); g.fill(); g.fillStyle = '#f2c14e'; g.fillRect(170, 112, 14, 9);
      });
      box(0.86, 0.68, 0.04, mat('#5a3a22'), -1.3, 2.35, -4.58); box(0.74, 0.56, 0.02, mat('#ffffff', { map: fk }), -1.3, 2.35, -4.55);
    } else { box(0.62, 0.78, 0.04, mat('#5a3a22'), -1.3, 2.35, -4.58); box(0.5, 0.64, 0.02, mat('#ffffff', { map: foto }), -1.3, 2.35, -4.55); }
    if (T.opsi?.pintu) {   // pintu depan kayu di dinding belakang (antara lemari dan foto)
      box(1.12, 2.22, 0.08, mat('#5a3a22'), -2.45, 1.21, -4.58);
      box(0.96, 2.1, 0.06, mat('#ffffff', { map: T.doorTex }), -2.45, 1.15, -4.53);
      cyl(0.035, 0.035, 0.08, mat('#e8c77a', { metalness: 0.7 }), -2.08, 1.15, -4.47).rotation.x = Math.PI / 2;
      box(0.6, 0.02, 0.4, mat('#7a5a3a'), -2.45, 0.215, -4.15);   // keset
    }
    if (T.opsi?.toples) {   // toples kaca berisi uang lipat segitiga di meja
      const ut = tex(128, 128, (g, w, h) => { g.fillStyle = 'rgba(220,240,245,1)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const x = rnd() * w, y = 30 + rnd() * (h - 30); g.fillStyle = ['#c9a274', '#b88f60', '#d8b88c'][i % 3]; g.beginPath(); g.moveTo(x - 9, y + 6); g.lineTo(x + 9, y + 6); g.lineTo(x, y - 9); g.closePath(); g.fill(); g.strokeStyle = '#5a4026'; g.lineWidth = 1.5; g.stroke(); } });
      cyl(0.11, 0.11, 0.26, mat('#ffffff', { map: ut, roughness: 0.15, transparent: true, opacity: 0.95 }), 0.95, 0.69, -3.6);
      cyl(0.12, 0.12, 0.05, mat('#d9483b'), 0.95, 0.845, -3.6);
    }
    const jam = tex(128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 8; g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.moveTo(64, 64); g.lineTo(92, 72); g.stroke(); });
    const j = cyl(0.22, 0.22, 0.04, mat('#ffffff', { map: jam }), 0.9, 2.75, -4.56, scene, 24); j.rotation.x = Math.PI / 2;
    box(0.4, 0.55, 0.02, mat('#ffffff', { map: papan(T, '2026', '#d9483b', '#ffffff', { w: 128, h: 176, size: 40 }) }), 3.8, 2.4, -4.58);
    // bangku kayu panjang berbantal di bawah jendela
    const jati = mat('#8a5a36');
    box(1.7, 0.08, 0.55, jati, 2.5, 0.62, -4.2); box(1.7, 0.1, 0.5, mat('#c8323a'), 2.5, 0.71, -4.18);
    box(1.7, 0.55, 0.06, jati, 2.5, 1.02, -4.47); for (const dx of [-0.8, 0.8]) { box(0.07, 0.42, 0.5, jati, 2.5 + dx, 0.41, -4.2); box(0.07, 0.2, 0.5, jati, 2.5 + dx, 0.86, -4.2); }
    box(0.35, 0.28, 0.12, mat('#f0c24b'), 1.95, 0.88, -4.3);                                 // bantal kursi
    // dispenser + galon biru
    box(0.4, 0.9, 0.4, mat('#f4f2ee'), -4.6, 0.65, -3.0); box(0.12, 0.08, 0.06, mat('#d9483b'), -4.65, 0.95, -2.78); box(0.12, 0.08, 0.06, mat('#2f6fd0'), -4.5, 0.95, -2.78);
    cyl(0.17, 0.17, 0.42, mat('#6fb6e8', { transparent: true, opacity: 0.8, roughness: 0.15 }), -4.6, 1.31, -3.0, scene, 20);
    // keranjang kue Ibu (bakul + kain) & nampan bertumpuk
    cyl(0.32, 0.26, 0.34, mat('#c99a5a'), -2.9, 0.37, -3.5, scene, 20); box(0.5, 0.04, 0.5, mat('#e8792f'), -2.9, 0.56, -3.5).rotation.y = 0.5;
    for (let k = 0; k < 3; k++) box(0.6, 0.03, 0.45, mat('#d9cfbf'), -3.6, 0.23 + k * 0.035, -2.9);
    // toples kue & piring di meja
    for (const [dx, c] of [[0.05, '#f0c24b'], [1.15, '#b0613a']]) { cyl(0.08, 0.08, 0.17, mat('#e6f2f6', { transparent: true, opacity: 0.55, roughness: 0.1 }), 0.6 + dx - 0.25, 0.65, -3.85); cyl(0.07, 0.07, 0.1, mat(c), 0.6 + dx - 0.25, 0.62, -3.85); }
    // tanaman lidah mertua di pot
    cyl(0.18, 0.14, 0.36, mat('#b8643e'), 4.7, 0.38, -3.0);
    for (let k = 0; k < 6; k++) { const d = box(0.07, 0.6 + rnd() * 0.3, 0.02, mat(['#4f8a3a', '#6fa04a'][k % 2]), 4.7 + (rnd() - 0.5) * 0.18, 0.85, -3.0 + (rnd() - 0.5) * 0.15); d.rotation.z = (rnd() - 0.5) * 0.4; }
    // vas bunga & taplak di atas bufet TV, kipas angin berdiri di sudut
    box(1.15, 0.01, 0.45, mat('#f4efe4'), 4.0, 0.81, -4.3); cyl(0.05, 0.07, 0.22, mat('#3a7ab0'), 3.55, 0.92, -4.2);
    for (const [dx, c] of [[-0.04, '#d9483b'], [0.03, '#f0c24b'], [0, '#ffffff']]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(c)); f.position.set(3.55 + dx, 1.1 + Math.abs(dx), -4.2); scene.add(f); }
    kipas(T, 1.45, -4.3, { tinggi: 1.35, warna: '#8fc3e6', putar: -0.3 });
    // sandal di depan pintu kamar & sajadah tergantung
    for (const dx of [-0.1, 0.1]) box(0.11, 0.03, 0.28, mat('#2f6fd0'), -2.2 + dx, 0.22, -4.15);
    box(0.5, 0.9, 0.02, mat('#ffffff', { map: tex(64, 128, (g, w, h) => { g.fillStyle = '#7a2a3a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f0c24b'; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12); g.beginPath(); g.moveTo(w / 2, 20); g.lineTo(w - 14, 50); g.lineTo(14, 50); g.closePath(); g.stroke(); }) }), -4.9, 2.0, -3.6).rotation.y = Math.PI / 2;
    // pintu kamar bertirai kain
    box(1.0, 2.2, 0.05, mat('#1a1410'), -2.2, 1.3, -4.58);
    box(1.0, 2.0, 0.04, mat('#ffffff', { map: gorden }), -2.2, 1.35, -4.52);
  } else {
    // kamar Dinda: ranjang kayu, bantal, guling, selimut, boneka, kipas angin, meja belajar, tas sekolah, seragam tergantung, kaleng biskuit di bawah ranjang
    const sprei = tex(256, 256, (g, w, h) => { g.fillStyle = '#fbe3ea'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['#f6a7bb', '#ffd36b', '#9fd3f0'][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 7, 0, 7); g.fill(); } });
    const kayu = mat('#a86e42'), bx = -1.25, bz = -3.75;
    for (const [dx, dz] of [[-1.1, -0.55], [1.1, -0.55], [-1.1, 0.55], [1.1, 0.55]]) box(0.09, 0.3, 0.09, kayu, bx + dx, 0.35, bz + dz);
    box(2.3, 0.14, 1.25, kayu, bx, 0.56, bz);                                                  // rangka ranjang
    box(2.15, 0.2, 1.15, mat('#ffffff', { map: sprei }), bx, 0.73, bz);                        // kasur
    box(0.1, 1.15, 1.3, kayu, bx - 1.15, 0.85, bz); box(0.08, 0.2, 1.2, mat('#c98b5a'), bx - 1.15, 1.45, bz);   // sandaran kepala
    box(0.1, 0.7, 1.3, kayu, bx + 1.15, 0.6, bz);                                             // sandaran kaki
    box(0.55, 0.14, 0.42, mat('#ffffff'), bx - 0.75, 0.9, bz);                                 // bantal
    const gul = cyl(0.11, 0.11, 0.95, mat('#f6d1dc'), bx - 0.05, 0.94, bz - 0.4); gul.rotation.z = Math.PI / 2;
    box(1.0, 0.06, 1.17, mat('#9fc8e8'), bx + 0.45, 0.86, bz);                                 // selimut terlipat
    // boneka beruang di ujung ranjang
    const bon = mat('#b9824f'); cyl(0.13, 0.15, 0.22, bon, bx + 0.7, 0.98, bz - 0.25); const kb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), bon); kb.position.set(bx + 0.7, 1.17, bz - 0.25); kb.castShadow = true; scene.add(kb);
    for (const s2 of [-1, 1]) { const tl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), bon); tl.position.set(bx + 0.7 + s2 * 0.08, 1.27, bz - 0.25); scene.add(tl); }
    // kaleng biskuit biru, setengah menyembul dari bawah ranjang
    const kal = tex(256, 64, (g, w, h) => { g.fillStyle = '#2a5fae'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0c24b'; g.fillRect(0, 8, w, 6); g.fillRect(0, h - 14, w, 6); g.fillStyle = '#ffffff'; g.font = '900 26px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BISKUIT', w / 2, 34); });
    cyl(0.19, 0.19, 0.16, mat('#ffffff', { map: kal, metalness: 0.4, roughness: 0.35 }), bx + 0.55, 0.29, bz + 0.62, scene, 24).rotation.y = 0.37 - Math.PI;   // tulisan menghadap kamera
    // kipas angin berdiri di samping ranjang
    kipas(T, 0.55, -4.05, { tinggi: 1.25, warna: '#f2a7b8', putar: -0.25 });
    // rak dinding kecil dengan buku & celengan ayam
    box(1.0, 0.05, 0.25, mat('#c98b5a'), -1.0, 2.0, -4.5);
    for (let k = 0; k < 5; k++) box(0.07, 0.25, 0.18, mat(['#d9483b', '#2f6fd0', '#f0c24b', '#5fb37a', '#b07cc6'][k]), -1.4 + k * 0.08, 2.15, -4.5);
    cyl(0.08, 0.1, 0.16, mat('#e8792f'), -0.75, 2.11, -4.5);
    // keset kecil di lantai
    box(1.0, 0.015, 0.6, mat('#f0c24b'), 1.0, 0.21, -2.4);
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

// ================= HALTE BUS di tepi jalan raya (episode 03) + bus kota yang lewat =================
// Bangku halte di z -2.75: tokoh yang duduk ditaruh di z -2.85 (di balik papan depan bangku) dengan duduk: true. Bus bernama 'bus', digerakkan film.js (shot.bus).
export function halte(T) {
  const { box, cyl, mat, tex, rnd, plaster, waktu, scene } = T;
  const X = 0, Z = -2.75;
  deretanRuko(T, [['WARTEG BAHARI', '#d9483b'], ['TOKO BANGUNAN', '#2f6fd0'], ['PULSA & KUOTA', '#f0a321'], ['BENGKEL MOTOR', '#3a3a44'], ['JAMU GENDONG', '#5f9a3a']]);
  // ---- halte: atap seng melengkung, tiang hijau, papan iklan belakang, bangku besi ----
  const hijau = mat('#2f7d5a', { metalness: 0.4, roughness: 0.45 });
  for (const dx of [-2.3, 2.3]) for (const dz of [-0.45, 0.55]) cyl(0.06, 0.06, 2.55, hijau, X + dx, 1.47, Z + dz);
  const atap = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 5.0, 24, 1, true, -0.55, 1.1), mat('#9fb7c2', { side: THREE.DoubleSide, metalness: 0.5, roughness: 0.4 }));
  atap.rotation.z = Math.PI / 2; atap.rotation.y = Math.PI; atap.position.set(X, 1.25, Z + 0.05); atap.castShadow = atap.receiveShadow = true; scene.add(atap);
  box(5.1, 0.12, 0.12, hijau, X, 2.75, Z + 0.55); box(5.1, 0.12, 0.12, hijau, X, 2.75, Z - 0.45);
  // papan iklan di dinding belakang
  const iklan = tex(512, 256, (g, w, h) => { g.fillStyle = '#f7e9c6'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8792f'; g.fillRect(0, 0, w, 70); g.fillStyle = '#fff'; g.font = '900 48px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('MIE SEDAP RASA', w / 2, 52);
    g.fillStyle = '#d9483b'; g.beginPath(); g.ellipse(150, 170, 90, 55, 0, 0, 7); g.fill(); g.fillStyle = '#f0c24b'; for (let i = 0; i < 9; i++) { g.fillRect(90 + i * 13, 140 + Math.sin(i) * 8, 6, 50); }
    g.fillStyle = '#3a3a44'; g.font = '800 38px Inter, sans-serif'; g.fillText('Hangat', 370, 160); g.fillText('di hati', 370, 205); });
  box(4.4, 1.5, 0.06, mat('#ffffff', { map: iklan }), X, 1.45, Z - 0.5);
  box(4.6, 1.6, 0.04, hijau, X, 1.45, Z - 0.54);
  // bangku besi panjang
  const besi = mat('#6c7680', { metalness: 0.6, roughness: 0.35 });
  box(3.8, 0.06, 0.42, mat('#8a96a0', { metalness: 0.5, roughness: 0.4 }), X, 0.44, Z - 0.12);
  box(3.8, 0.4, 0.05, mat('#8a96a0', { metalness: 0.5, roughness: 0.4 }), X, 0.72, Z - 0.34);
  box(3.8, 0.4, 0.04, mat('#7d8994', { metalness: 0.5, roughness: 0.45 }), X, 0.27, Z + 0.1);   // papan depan bangku: kaki tokoh yang duduk (z -2.85) tertutup
  for (const dx of [-1.7, 0, 1.7]) { box(0.06, 0.26, 0.06, besi, X + dx, 0.32, Z - 0.0); box(0.06, 0.5, 0.06, besi, X + dx, 0.45, Z - 0.3); }
  // tiang papan HALTE + tempat sampah + pohon peneduh
  cyl(0.05, 0.05, 2.6, mat('#9aa3aa', { metalness: 0.5 }), X + 3.1, 1.5, Z + 0.7);
  box(0.95, 0.6, 0.05, mat('#ffffff', { map: papan(T, 'HALTE', '#1f5fae', '#ffffff', { w: 384, h: 240, size: 96, sub: 'BUS KOTA' }) }), X + 3.1, 2.6, Z + 0.72);
  cyl(0.22, 0.2, 0.6, mat('#2f7d4f'), X + 2.8, 0.5, Z - 0.1); cyl(0.24, 0.24, 0.06, mat('#245f3c'), X + 2.8, 0.82, Z - 0.1);
  T.tree(-3.8, -3.3, 1.05); T.tree(5.6, -3.4, 1.0, '#62904a');
  // ---- bus kota ----
  const bus = new THREE.Group(); bus.name = 'bus'; bus.position.set(40, 0, 2.6); scene.add(bus);
  const badan = tex(1024, 256, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f5fae'; g.fillRect(0, h * 0.7, w, h * 0.3); g.fillStyle = '#f0a321'; g.fillRect(0, h * 0.64, w, h * 0.06);
    g.fillStyle = '#1f5fae'; g.font = '900 54px Inter, sans-serif'; g.textAlign = 'center'; g.fillText('BUS KOTA', w * 0.55, h * 0.6); });
  const bm = mat('#ffffff', { map: badan, roughness: 0.4, metalness: 0.2 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(9.5, 2.5, 2.4), [mat('#1f5fae'), mat('#1f5fae'), mat('#f4f1ea'), mat('#3a3a44'), bm, bm]); b.position.set(0, 1.6, 0); b.castShadow = b.receiveShadow = true; bus.add(b);
  const kaca = mat('#24313c', { roughness: 0.1, metalness: 0.6 });
  for (let i = 0; i < 6; i++) { box(1.25, 0.85, 2.44, kaca, -3.3 + i * 1.42, 2.3, 0, bus); }
  box(0.06, 1.25, 2.1, kaca, -4.76, 2.05, 0, bus);                       // kaca depan
  box(0.9, 1.7, 2.45, mat('#2a3540', { roughness: 0.2 }), -3.6, 1.35, 0.0, bus);   // pintu
  box(2.2, 0.35, 1.4, mat('#e9e6df'), 0.5, 3.0, 0, bus);                  // AC di atap
  for (const dz of [-0.85, 0.85]) box(0.06, 0.18, 0.35, mat('#fff6c8', { emissive: '#fff2b0', emissiveIntensity: 0.6 }), -4.78, 0.75, dz, bus);
  for (const x of [-3.0, 3.0]) for (const z of [-1.15, 1.15]) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.32, 20), mat('#1c1c1e', { roughness: 0.9 })); r.rotation.x = Math.PI / 2; r.position.set(x, 0.52, z); r.castShadow = true; bus.add(r);
    const v = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.34, 12), mat('#b9bcbf', { metalness: 0.6 })); v.rotation.x = Math.PI / 2; v.position.set(x, 0.52, z); bus.add(v);
  }
}
function shutterTex(T) { return T.tex(256, 256, (g, w, h) => { g.fillStyle = '#b9bcbf'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = 'rgba(60,60,60,0.35)'; g.fillRect(0, y, w, 3); } g.fillStyle = 'rgba(255,255,255,0.15)'; g.fillRect(0, 0, w, h / 3); }); }

// deretan 5 ruko (papan nama, kanopi, rolling door) + teras; buka = rolling door terangkat (toko buka)
function deretanRuko(T, toko, { buka = [] } = {}) {
  const { box, mat, plaster, waktu } = T;
  const zF = -5.4;
  toko.forEach(([nama, warna], i) => {
    const x = (i - 2) * 5.2;
    box(5.2, 4.6, 3, mat(['#efe3cf', '#e4d6c0', '#ece1d2', '#e0d2bc', '#efe6d6'][i], { map: plaster }), x, 2.3, zF - 1.5);
    box(5.0, 0.7, 0.1, mat('#ffffff', { map: papan(T, nama, warna, '#ffffff', { w: 768, h: 112, size: 64 }), ...(waktu === 'malam' ? { emissive: '#ffffff', emissiveIntensity: 0.35 } : {}) }), x, 3.35, zF + 0.06);
    box(5.2, 0.1, 1.2, mat('#c9583a'), x, 2.95, zF + 0.6);
    if (buka.includes(i)) {   // toko buka: ruang dalam terang + rak barang
      box(4.2, 2.3, 0.05, mat('#f4ead2', { emissive: '#ffe7b0', emissiveIntensity: 0.25 }), x, 1.35, zF + 0.03);
      for (let r = 0; r < 3; r++) { box(3.9, 0.04, 0.3, mat('#9a7a55'), x, 0.52 + r * 0.55, zF + 0.17); for (let k = 0; k < 11; k++) { const hh = 0.16 + ((k * 7 + r * 3) % 5) * 0.04; box(0.24, hh, 0.16, mat(['#e8792f', '#2f6fd0', '#f0c24b', '#d9483b', '#5fb37a', '#f4f1ea'][(k + r * 2) % 6]), x - 1.75 + k * 0.35, 0.54 + r * 0.55 + hh / 2, zF + 0.16); } }
      box(4.4, 0.08, 0.08, mat('#9aa3aa', { metalness: 0.5 }), x, 2.45, zF + 0.05);
    } else box(4.2, 2.3, 0.05, mat('#ffffff', { map: shutterTex(T), metalness: 0.35, roughness: 0.5 }), x, 1.35, zF + 0.04);
    for (const dx of [-1.2, 1.2]) box(1.2, 0.8, 0.05, mat('#ffffff', { map: T.windowTex, roughness: 0.4 }), x + dx, 4.0, zF + 0.04);
  });
  box(26, 0.22, 1.3, mat('#d8d0c0'), 0, 0.11, zF + 0.65);
}

// motor matik sederhana (kartunis): roda, dek, jok, setang, lampu. rot = arah hadap (radian)
export function motor(T, x, z, rot, warna) {
  const { box, cyl, mat, scene } = T;
  const g = new THREE.Group(); g.position.set(x, 0.2, z); g.rotation.y = rot; scene.add(g);
  const ban = mat('#222222', { roughness: 0.9 }), velg = mat('#b9bec4', { metalness: 0.6 }), cat = mat(warna, { roughness: 0.35, metalness: 0.2 }), hitam = mat('#2a2a2e');
  for (const dx of [-0.62, 0.62]) { const w = cyl(0.23, 0.23, 0.11, ban, dx, 0.23, 0, g, 20); w.rotation.x = Math.PI / 2; const v = cyl(0.12, 0.12, 0.12, velg, dx, 0.23, 0, g, 12); v.rotation.x = Math.PI / 2; }
  box(0.8, 0.12, 0.34, hitam, 0, 0.36, 0, g);                       // dek kaki
  box(0.62, 0.36, 0.38, cat, -0.38, 0.56, 0, g);                    // bodi belakang
  box(0.66, 0.1, 0.32, mat('#1e1e22', { roughness: 0.8 }), -0.36, 0.79, 0, g);   // jok
  const tameng = box(0.14, 0.62, 0.36, cat, 0.47, 0.66, 0, g); tameng.rotation.z = -0.25;   // tameng depan
  box(0.08, 0.5, 0.08, hitam, 0.6, 0.62, 0, g);                     // garpu depan
  const st = cyl(0.025, 0.025, 0.62, hitam, 0.58, 1.02, 0, g); st.rotation.x = Math.PI / 2;   // setang
  box(0.16, 0.12, 0.3, cat, 0.6, 1.0, 0, g);                         // batok lampu
  box(0.04, 0.08, 0.14, mat('#fff7d6', { emissive: '#fff0b0', emissiveIntensity: 0.4 }), 0.69, 1.0, 0, g);
  box(0.1, 0.06, 0.2, mat('#d9483b', { emissive: '#ff3a2a', emissiveIntensity: 0.2 }), -0.7, 0.66, 0, g);   // lampu belakang
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// PARKIRAN RUKO (episode 04): deretan ruko, motor berjajar, kursi plastik & payung tukang parkir, papan P
export function parkiran(T) {
  const { box, cyl, mat, tex } = T;
  deretanRuko(T, [['FOTOKOPI JAYA', '#d9483b'], ['TOKO SERBA ADA', '#2f6fd0'], ['MIE AYAM PAK NO', '#f0a321'], ['APOTEK SEHAT', '#3a9a5a'], ['SALON AYU', '#c04a8a']], { buka: [1, 2, 3] });
  // garis parkir putih di aspal depan ruko
  for (let i = 0; i < 16; i++) box(0.06, 0.012, 1.4, mat('#f2efe6'), -7.5 + i * 1.0, 0.215, -3.4);
  // motor berjajar miring (celah di x 1..3 untuk tukang parkir)
  const warna = ['#d9483b', '#2f6fd0', '#f4f1ea', '#2a2a2e', '#f0a321', '#5fb37a', '#8a5ab5', '#d9483b', '#3a3a44', '#f4f1ea'];
  let k = 0; for (const x of [-7, -6, -5, -4, -3, -2, -1, 4, 5, 6, 7]) motor(T, x, -3.5, Math.PI / 2 + 0.95, warna[k++ % warna.length]);
  // kursi plastik biru + payung pantai tukang parkir
  const plastik = mat('#2f6fd0', { roughness: 0.4 });
  box(0.42, 0.05, 0.42, plastik, 2.6, 0.65, -3.3);
  for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) box(0.04, 0.45, 0.04, plastik, 2.6 + dx, 0.42, -3.3 + dz);
  box(0.42, 0.4, 0.04, plastik, 2.6, 0.88, -3.5);
  cyl(0.03, 0.03, 2.4, mat('#d8d8d8', { metalness: 0.5 }), 2.95, 1.4, -3.55);
  const pay = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.5, 8, 1, true), mat('#ffffff', { side: THREE.DoubleSide, map: tex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4efe4' : '#e8792f'; g.fillRect(i * 32, 0, 32, h); } }) }));
  pay.position.set(2.95, 2.7, -3.55); pay.castShadow = true; T.scene.add(pay);
  // papan parkir biru "P"
  cyl(0.045, 0.045, 2.3, mat('#9aa3aa', { metalness: 0.5 }), 3.9, 1.35, -2.45);
  const P = tex(256, 256, (g, w, h) => { g.fillStyle = '#1f5fae'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#ffffff'; g.font = '900 170px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', w / 2, h / 2 + 10); });
  box(0.6, 0.6, 0.04, mat('#ffffff', { map: P }), 3.9, 2.45, -2.42);
  // tong sampah + pohon peneduh
  cyl(0.22, 0.2, 0.6, mat('#2f7d4f'), -8.2, 0.5, -2.6);
  T.tree(-9.5, -3.4, 1.0); T.tree(9.0, -3.5, 1.05, '#62904a');
}

// MOBIL SEDAN HITAM (episode 04: mobil Pak Bram). rot 0 = moncong ke +x
export function mobil(T, x, z, rot = 0, warna = '#3a404c') {
  const { box, cyl, mat, scene } = T;
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  const cat = mat(warna, { roughness: 0.3, metalness: 0.25 }), kaca = mat('#5a6b7a', { roughness: 0.1, metalness: 0.3 }), krom = mat('#c9ced6', { roughness: 0.25, metalness: 0.9 }), ban = mat('#1a1a1a', { roughness: 0.9 });
  box(4.6, 0.62, 1.8, cat, 0, 0.62, 0, g);                                   // badan bawah
  const atap = new THREE.Shape(); atap.moveTo(-1.5, 0); atap.lineTo(1.25, 0); atap.lineTo(0.55, 0.6); atap.lineTo(-1.05, 0.6); atap.closePath();
  const kab = new THREE.Mesh(new THREE.ExtrudeGeometry(atap, { depth: 1.56, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04 }), cat); kab.position.set(-0.15, 0.92, -0.78); g.add(kab);
  const kc = new THREE.Shape(); kc.moveTo(-1.4, 0.04); kc.lineTo(1.12, 0.04); kc.lineTo(0.5, 0.54); kc.lineTo(-0.98, 0.54); kc.closePath();
  for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.ShapeGeometry(kc), kaca); k.position.set(-0.15, 0.92, s * 0.83); if (s < 0) k.rotation.y = Math.PI, k.scale.x = -1; g.add(k); }
  box(0.04, 0.5, 1.5, kaca, 1.02, 1.2, 0, g).rotation.z = 0.85;              // kaca depan
  box(0.04, 0.46, 1.5, kaca, -1.42, 1.2, 0, g).rotation.z = -0.75;           // kaca belakang
  box(0.06, 0.16, 1.6, krom, 2.31, 0.6, 0, g);                               // gril
  for (const s of [-1, 1]) {
    box(0.06, 0.13, 0.36, mat('#fff8e0', { emissive: '#fff2c0', emissiveIntensity: T.waktu === 'malam' ? 1.6 : 0.3 }), 2.31, 0.78, s * 0.62, g);   // lampu depan
    box(0.06, 0.13, 0.4, mat('#c0262a', { emissive: '#ff2a2a', emissiveIntensity: 0.4 }), -2.31, 0.8, s * 0.6, g);      // lampu belakang
    box(4.0, 0.03, 0.02, krom, 0, 0.95, s * 0.91, g);                         // list krom
    for (const dx of [-1.45, 1.45]) { const w = cyl(0.36, 0.36, 0.26, ban, dx, 0.36, s * 0.82, g, 24); w.rotation.x = Math.PI / 2; const v = cyl(0.22, 0.22, 0.28, krom, dx, 0.36, s * 0.83, g, 12); v.rotation.x = Math.PI / 2; }
    box(0.18, 0.08, 0.06, cat, 0.75, 1.1, s * 0.95, g);                       // spion
  }
  box(0.36, 0.12, 0.02, mat('#f4f4f0'), 2.34, 0.45, 0, g);                   // plat nomor
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// tekstur cat mengelupas / noda lumut (dipasang sebagai lapisan transparan di depan dinding)
function kusamTex(T, seed = 1) {
  return T.tex(512, 512, (g, w, h) => {
    const r = T.rnd;
    for (let i = 0; i < 12; i++) { const x = r() * w, y = r() * h, rr = 14 + r() * 40; g.fillStyle = `rgba(${200 + r() * 20},${195 + r() * 15},${180 + r() * 15},0.6)`; g.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, d = rr * (0.5 + r() * 0.6); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7); } g.fill(); g.strokeStyle = 'rgba(70,55,40,0.35)'; g.lineWidth = 2; g.stroke(); }
    for (let i = 0; i < 14; i++) { const x = r() * w; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(60,50,35,0.35)'); gr.addColorStop(1, 'rgba(60,50,35,0)'); g.fillStyle = gr; g.fillRect(x, 0, 6 + r() * 14, h * (0.3 + r() * 0.6)); }   // bekas air hujan
    const gb = g.createLinearGradient(0, h * 0.7, 0, h); gb.addColorStop(0, 'rgba(70,90,40,0)'); gb.addColorStop(1, 'rgba(70,90,40,0.55)'); g.fillStyle = gb; g.fillRect(0, 0, w, h);   // lumut bawah
    g.strokeStyle = 'rgba(40,30,20,0.6)'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { let x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (r() - 0.5) * 40; y += r() * 30; g.lineTo(x, y); } g.stroke(); }   // retak
  });
}
function papanKayu(T, x, y, z, w, rotZ, parent) { const b = T.box(w, 0.16, 0.04, T.mat('#8a6a48', { roughness: 0.95 }), x, y, z, parent); b.rotation.z = rotZ; return b; }
function rumput(T, x, z, n = 9, s = 1) {   // rumpun rumput liar
  const m = [T.mat('#5f7f34'), T.mat('#7a9440'), T.mat('#4c6a2c')];
  for (let i = 0; i < n; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.035 * s, (0.35 + T.rnd() * 0.5) * s, 4), m[i % 3]); c.position.set(x + (T.rnd() - 0.5) * 0.5 * s, 0.2 + c.geometry.parameters.height / 2, z + (T.rnd() - 0.5) * 0.4 * s); c.rotation.z = (T.rnd() - 0.5) * 0.6; c.rotation.x = (T.rnd() - 0.5) * 0.4; c.castShadow = true; T.scene.add(c); }
}

// UJUNG GANG: RUMAH KOSONG NO. 13 (episode 04). Rumah tua di tengah, tetangga kiri biasa, kanan tanah kosong bertembok.
export function rumah13(T) {
  const { box, cyl, mat, house, tree, scene } = T;
  house(-6.7, { wall: '#e8cfae', lower: '#a9705a', roof: '#d97d52', pillar: '#eadbc4', pots: [[-2.3, 1]], nyala: true });
  const g = house(0, { wall: '#bdb4a0', lower: '#6f6658', roof: '#9a6a4c', pillar: '#a9a290', besi: '#6a4632', nomor: '13' });
  const zF = -5.2;
  // lapisan kusam di dinding, tiang, pagar
  const ku = mat('#ffffff', { map: kusamTex(T), transparent: true, depthWrite: false, roughness: 1 });
  box(6.2, 3.3, 0.01, ku, 0, 1.85, zF + 0.075, g).castShadow = false;
  box(6.4, 0.6, 0.01, ku, 0, 0.5, -3.15, g).castShadow = false;
  // jendela ditutup papan silang, pintu digembok rantai
  box(1.6, 1.4, 0.02, mat('#2a2622'), 1.55, 2.0, zF + 0.16, g);
  for (const [dy, r] of [[0.45, 0.05], [0.1, -0.08], [-0.25, 0.04], [-0.5, -0.03]]) papanKayu(T, 1.55, 2.0 + dy, zF + 0.2, 1.85, r, g);
  papanKayu(T, 1.55, 2.0, zF + 0.23, 1.9, 0.62, g); papanKayu(T, 1.55, 2.0, zF + 0.24, 1.9, -0.62, g);
  const rantai = mat('#6d6a66', { metalness: 0.7, roughness: 0.45 });
  for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 10), rantai); l.position.set(-1.75 + i * 0.075, 1.45 + Math.sin(i / 8 * Math.PI) * -0.08, zF + 0.12); l.rotation.y = i % 2 ? Math.PI / 2 : 0; g.add(l); }
  box(0.12, 0.15, 0.06, mat('#8a6a2a', { metalness: 0.6, roughness: 0.4 }), -1.4, 1.32, zF + 0.14, g);   // gembok
  // lubang kecil di bawah dinding (jalan masuk Oyen)
  const lub = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20, 0, Math.PI), mat('#0d0b0a', { roughness: 1 })); lub.position.set(-0.45, 0.43, zF + 0.09); g.add(lub);
  for (let i = 0; i < 6; i++) box(0.09, 0.06, 0.05, mat('#a39a88'), -0.45 + Math.cos(i / 5 * Math.PI) * 0.24, 0.43 + Math.sin(i / 5 * Math.PI) * 0.22, zF + 0.1, g);
  // daun kering, sampah, rumput liar, tanaman merambat
  for (let i = 0; i < 70; i++) { const d = box(0.07, 0.008, 0.05, mat(['#9a6a3a', '#b98a4a', '#6f5a3a'][i % 3]), (T.rnd() - 0.5) * 6, 0.43, zF + 0.2 + T.rnd() * 1.4, g); d.rotation.y = T.rnd() * 3; d.castShadow = false; }
  for (let i = 0; i < 14; i++) rumput(T, -3 + i * 0.45 + T.rnd() * 0.2, -3.55 - T.rnd() * 0.5, 7, 1.2);
  for (const [x, z] of [[-2.8, -4.8], [2.9, -4.6], [2.2, -3.9], [-2.2, -4.2]]) rumput(T, x, z, 10, 1.6);
  const daun = mat('#4e7a32', { map: T.leafTex });
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12 + T.rnd() * 0.1, 1), daun); const t = i / 25; m.position.set(2.95 + (T.rnd() - 0.5) * 0.3, 0.4 + t * 3.1, zF + 1.5); m.castShadow = true; scene.add(m); }   // merambat di tiang
  for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + T.rnd() * 0.08, 1), daun); m.position.set(2.95 - i * 0.28, 3.42 + Math.sin(i) * 0.06, zF + 1.55); scene.add(m); }
  // genteng melorot/bolong: beberapa kotak gelap di atap depan
  for (const [x, y] of [[-1.8, 4.2], [0.9, 4.6], [2.3, 3.95]]) { const b = box(0.5, 0.02, 0.35, mat('#2a1d16'), x, y, zF - 0.6 + (4.6 - y) * 2.2, g); b.rotation.x = 0.39; b.castShadow = false; }
  // kanan: tanah kosong bertembok + papan "DIJUAL" pudar
  box(6.2, 2.2, 0.25, mat('#cfc6b4', { map: kusamTex(T) }), 6.7, 1.3, -4.6);
  box(6.2, 0.2, 3.1, mat('#7a6a4c'), 6.7, 0.21, -3.1);
  for (let i = 0; i < 26; i++) rumput(T, 4 + T.rnd() * 5.4, -2.4 - T.rnd() * 2, 8, 1.4);
  tree(8.6, -5.6, 1.15, '#4f7a38'); tree(-10.2, -4.5, 0.95);
}

// DALAM RUMAH KOSONG NO. 13 (episode 04): gelap, sinar lewat celah papan jendela kiri, tempat tinggal Pak Karto
export function dalam13(T) {
  const { box, cyl, mat, tex, rnd, noise, scene } = T;
  const lantai = tex(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `rgb(${110 + rnd() * 20},${80 + rnd() * 14},${55 + rnd() * 10})`; g.fillRect(0, i * 64, w, 64); g.fillStyle = 'rgba(30,20,10,0.6)'; g.fillRect(0, i * 64, w, 3); g.fillRect(rnd() * w, i * 64, 3, 64); } noise(g, w, h, 9000, 0.25); noise(g, w, h, 3000, 0.15, false); }, [5, 4]);
  box(12, 0.2, 10, mat('#ffffff', { map: lantai, roughness: 0.95 }), 0, 0.1, -0.5);
  const dTex = tex(512, 512, (g, w, h) => {
    g.fillStyle = '#d8cbb0'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { const x = rnd() * w, y = rnd() * h, r = 30 + rnd() * 90; const c = g.createRadialGradient(x, y, 0, x, y, r); c.addColorStop(0, 'rgba(90,70,45,0.3)'); c.addColorStop(1, 'rgba(90,70,45,0)'); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2); }
    for (let i = 0; i < 4; i++) { const x = rnd() * w, y = rnd() * h * 0.8; g.fillStyle = '#8f5a44'; g.fillRect(x, y, 60 + rnd() * 50, 40 + rnd() * 40); g.strokeStyle = 'rgba(60,30,20,0.6)'; g.lineWidth = 2; for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(x, y + r * 14); g.lineTo(x + 110, y + r * 14); g.stroke(); } }   // plester lepas, bata kelihatan
    noise(g, w, h, 10000, 0.2);
  }, [3, 1]);
  const dm = mat('#ffffff', { map: dTex, roughness: 1 });
  box(12, 3.4, 0.2, dm, 0, 1.9, -4.7);
  box(0.2, 3.4, 10, dm, 5.2, 1.9, -0.5);
  // dinding kiri dengan jendela berpapan (celah-celah tempat sinar masuk)
  box(0.2, 3.4, 4.6, dm, -5.2, 1.9, 2.0); box(0.2, 3.4, 2.4, dm, -5.2, 1.9, -3.6);
  box(0.2, 1.0, 3.0, dm, -5.2, 0.7, -0.9); box(0.2, 0.9, 3.0, dm, -5.2, 3.15, -0.9);
  for (let i = 0; i < 6; i++) box(0.06, 0.2, 3.0, mat('#7a5a3a'), -5.18, 1.32 + i * 0.27, -0.9);   // papan dengan celah 7 cm
  box(12, 0.12, 10, mat('#5a4a3a'), 0, 3.6, -0.5);                                             // plafon kusam
  // sinar matahari berdebu (bidang tembus pandang, tambah cahaya)
  const sinar = mat('#ffe2a8', { transparent: true, opacity: 0.09, depthWrite: false, emissive: '#ffd590', emissiveIntensity: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.08), sinar); p.position.set(-1.8, 1.3 + i * 0.27 - 0.9, -0.9); p.rotation.set(0, 0, -0.42); p.scale.y = 1; p.rotation.x = 0; const q = p.clone(); q.rotation.x = Math.PI / 2; p.castShadow = q.castShadow = false; scene.add(p, q); }
  for (let i = 0; i < 60; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.008, 4, 4), mat('#fff1c8', { emissive: '#fff1c8', emissiveIntensity: 1.5 })); d.position.set(-4.5 + rnd() * 4.5, 0.6 + rnd() * 2.2, -2 + rnd() * 2.2); scene.add(d); }   // debu melayang
  // kasur tipis + bantal + selimut sarung (kanan)
  box(1.0, 0.1, 2.0, mat('#b9a88a'), 3.4, 0.25, -3.3);
  box(0.6, 0.12, 0.35, mat('#d8cdb6'), 3.4, 0.35, -4.05);
  box(1.02, 0.05, 1.1, mat('#2f6b4f'), 3.4, 0.33, -2.9);
  // tikar, piring nasi bungkus, gelas, pelita
  box(1.6, 0.02, 1.2, mat('#c9a86a'), 1.4, 0.21, -3.6);
  cyl(0.16, 0.14, 0.03, mat('#f2f0ea'), 1.2, 0.24, -3.5); box(0.18, 0.07, 0.14, mat('#c9874f'), 1.2, 0.29, -3.5);
  cyl(0.05, 0.045, 0.12, mat('#cfe3e8', { transparent: true, opacity: 0.7 }), 1.6, 0.28, -3.4);
  cyl(0.07, 0.08, 0.12, mat('#6a4a2a', { metalness: 0.4 }), 2.0, 0.28, -3.9);
  const api = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 8), mat('#ffcf5a', { emissive: '#ffb030', emissiveIntensity: 3 })); api.position.set(2.0, 0.4, -3.9); scene.add(api);
  const pl = new THREE.PointLight('#ffb35a', 5, 6, 1.4); pl.position.set(2.0, 0.6, -3.6); scene.add(pl);
  // tumpukan karung + koper tua terbuka berisi uang (kiri belakang), lubang di dinding tempat uang disembunyikan
  for (const [x, y, z, r] of [[-3.9, 0.42, -4.1, 0.1], [-3.2, 0.42, -4.2, -0.15], [-3.6, 0.82, -4.15, 0.05], [-4.4, 0.42, -3.5, 0.3]]) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), mat('#cbb68a', { roughness: 1 })); k.scale.set(1, 0.55, 0.75); k.position.set(x, y, z); k.rotation.y = r; k.castShadow = true; scene.add(k); }
  box(0.9, 0.3, 0.6, mat('#8a5a34'), -2.2, 0.36, -3.4);
  const tutup = box(0.9, 0.06, 0.6, mat('#7a4c2a'), -2.2, 0.72, -3.72); tutup.rotation.x = -1.2;
  for (let i = 0; i < 12; i++) box(0.17, 0.05 + (i % 3) * 0.02, 0.08, mat(['#6fa8d6', '#9ac46a', '#e7a35a'][i % 3]), -2.55 + (i % 4) * 0.22, 0.53 + Math.floor(i / 4) * 0.02, -3.55 + Math.floor(i / 4) * 0.15);
  box(1.0, 0.8, 0.05, mat('#120d0a'), -1.0, 0.8, -4.58);    // lubang dinding gelap
  for (let i = 0; i < 9; i++) box(0.22, 0.1, 0.18, mat('#b4573e'), -1.6 + (i % 5) * 0.28, 0.22 + Math.floor(i / 5) * 0.11, -4.3 + rnd() * 0.2);   // bata berserakan
  // kliping koran di dinding
  const koran = (judul) => tex(256, 320, (g, w, h) => { g.fillStyle = '#e8dcbc'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a2420'; g.font = '900 30px Inter, sans-serif'; g.textAlign = 'center'; const kata = judul.split(' '); g.fillText(kata.slice(0, 2).join(' '), w / 2, 44); g.fillText(kata.slice(2).join(' '), w / 2, 78); g.fillStyle = '#8a7e6a'; g.fillRect(24, 96, w - 48, 110); for (let i = 0; i < 9; i++) g.fillRect(24, 222 + i * 10, w - 48 - (i % 3) * 30, 4); noise(g, w, h, 1500, 0.2); });
  for (const [x, y, r, j] of [[0.6, 2.3, 0.06, 'SATPAM DITANGKAP'], [1.35, 2.15, -0.08, 'BANK PASAR DIRAMPOK'], [0.95, 1.55, 0.03, 'Rp2 MILIAR HILANG']]) { const k = box(0.55, 0.69, 0.01, mat('#ffffff', { map: koran(j) }), x, y, -4.58); k.rotation.z = r; }
  // jaring laba-laba di pojok
  const jl = tex(256, 256, (g, w, h) => { g.strokeStyle = 'rgba(240,240,240,0.7)'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i / 6 * 1.57) * 256, Math.sin(i / 6 * 1.57) * 256); g.stroke(); } for (let r = 40; r < 256; r += 40) { g.beginPath(); g.arc(0, 0, r, 0, 1.57); g.stroke(); } });
  const jm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat('#ffffff', { map: jl, transparent: true, depthWrite: false })); jm.position.set(4.6, 3.0, -4.58); jm.rotation.z = Math.PI / 2; scene.add(jm);
}
