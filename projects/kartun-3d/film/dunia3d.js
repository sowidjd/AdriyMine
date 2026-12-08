// Tempat 3D untuk film gaya 3D penuh. Tiap tempat: buat(scene) → { grup, kamera?, update(t, opsi, info) }.
// Satuan meter; lantai y = 0. Tempat lain disembunyikan saat tidak dipakai.
import * as THREE from 'three';
import { drawCharacter } from '../pustaka/tokoh2d.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// ---- aset model CC0 (Quaternius, aset3d/): dimuat async, ukurannya dinormalkan; film3d menunggu MUATAN sebelum render ----
export const MUATAN = [];
const _gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), _cacheAset = {};
// o = { x, y=0, z, ry=0, tinggi | panjang | lebar (meter, sumbu terbesar yang dipakai), warna: {namaMaterial: '#hex'}, cahaya: false }
function aset(G, nama, o = {}) {
  const g = new THREE.Group(); g.position.set(o.x || 0, o.y || 0, o.z || 0); g.rotation.y = o.ry || 0; G.add(g);
  const url = nama.startsWith('ph:') ? `/aset3d/polyhaven/${nama.slice(3)}/${nama.slice(3)}_1k.gltf` : `/aset3d/${nama}.glb`;   // ph: = Poly Haven (CC0, nyata)
  const pr = (_cacheAset[nama] ||= _gl.loadAsync(url)).then((r) => {
    const s = r.scene.clone(true); const b = new THREE.Box3().setFromObject(s), uk = b.getSize(new THREE.Vector3());
    const k = o.tinggi ? o.tinggi / uk.y : o.panjang ? o.panjang / Math.max(uk.x, uk.z) : o.lebar ? o.lebar / Math.min(uk.x, uk.z) : 1; s.scale.multiplyScalar(k);
    const b2 = new THREE.Box3().setFromObject(s), c = b2.getCenter(new THREE.Vector3()); s.position.x -= c.x; s.position.z -= c.z; s.position.y -= b2.min.y;
    s.traverse((m) => { if (!m.isMesh) return; m.castShadow = o.bayangan ?? true; m.receiveShadow = true; m.material = m.material.clone(); const w = o.warna?.[m.material.name]; if (w) m.material.color.set(w); if (m.material.roughness !== undefined) m.material.roughness = Math.max(0.45, m.material.roughness); });
    g.add(s); g.userData.ukuran = new THREE.Box3().setFromObject(s).getSize(new THREE.Vector3()); });
  MUATAN.push(pr); return g;
}
// mobil model CC0 (Quaternius cars): i memilih jenis & warna; ry 0 = moncong ke +x (sama dengan mobil kotak lama)
const JENIS_MOBIL = [['cars__NormalCar1', 'Blue', 4.2], ['cars__NormalCar2', 'LightBlue', 4.3], ['cars__SUV', 'White', 4.6], ['cars__Taxi', 'Yellow', 4.2]];
const WARNA_MOBIL = ['#e9e9e6', '#1d1f24', '#a9adb3', '#9b2226', '#2b4a74', '#e9e9e6', '#5c6670', '#3a7ac8'];
function mobilAset(G, x, z, i = 0, ry = 0, warna) { const [nama, badan, pj] = JENIS_MOBIL[i % 4];
  return aset(G, nama, { x, z, ry: ry + Math.PI / 2, panjang: pj, warna: { [badan]: warna || (nama === 'cars__Taxi' ? '#3a7ac8' : WARNA_MOBIL[(i * 3) % 8]) } }); }
// karpet bermotif (tekstur kanvas)
function karpet(G, w, d, x, z, warna = ['#7a3e3a', '#e8d8b8', '#3a5a6a']) {
  const t = kanvasTex(512, 512 * d / w, (g, W, H) => { g.fillStyle = warna[0]; g.fillRect(0, 0, W, H); g.strokeStyle = warna[1]; g.lineWidth = 10; g.strokeRect(22, 22, W - 44, H - 44); g.lineWidth = 4; g.strokeRect(44, 44, W - 88, H - 88);
    g.fillStyle = warna[2]; for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) { g.save(); g.translate(W * (0.2 + i * 0.15), H * (0.3 + k * 0.2)); g.rotate(Math.PI / 4); g.fillRect(-14, -14, 28, 28); g.restore(); } });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.006, z); m.receiveShadow = true; G.add(m); return m;
}

const std = (c, r = 0.85, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o });
function kotak(G, w, h, d, c, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), o.mat || std(c, o.r)); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; if (o.ry) m.rotation.y = o.ry; G.add(m); return m; }
function silinder(G, r, h, c, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg || 20), o.mat || std(c, o.r)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz; G.add(m); return m; }
function kanvasTex(w, h, gambar) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); gambar(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.__g = g; t.__c = c; return t; }
function teksLantai(warna, garis, n = 4, kayu = false) { return kanvasTex(512, 512, (g) => { g.fillStyle = warna; g.fillRect(0, 0, 512, 512); g.strokeStyle = garis; g.lineWidth = 4;
  if (kayu) { for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } for (let i = 0; i < 8; i++) { const x = (i * 197) % 512; g.beginPath(); g.moveTo(x, i * 64); g.lineTo(x, i * 64 + 64); g.stroke(); } }
  else for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * 512 / n, 0); g.lineTo(i * 512 / n, 512); g.moveTo(0, i * 512 / n); g.lineTo(512, i * 512 / n); g.stroke(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(60,40,20,${Math.random() * 0.06})`; g.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); } }); }
function lantai(G, w, d, tex, x = 0, z = 0, ulang = 2) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(ulang * w / 4, ulang * d / 4); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75 })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.receiveShadow = true; G.add(m); return m; }
// dinding datar dengan lubang-lubang persegi (pintu/jendela): bentuk dari Shape (sumbu x, y), di bidang z
function dinding(G, x0, x1, tinggi, z, warna, lubang = [], tebal = 0.1) {
  const s = new THREE.Shape(); s.moveTo(x0, 0); s.lineTo(x1, 0); s.lineTo(x1, tinggi); s.lineTo(x0, tinggi); s.lineTo(x0, 0);
  for (const [a, b, c, d] of lubang) { const h = new THREE.Path(); h.moveTo(a, c); h.lineTo(a, d); h.lineTo(b, d); h.lineTo(b, c); h.lineTo(a, c); s.holes.push(h); }
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: false }), std(warna, 0.92)); m.position.z = z - tebal / 2; m.receiveShadow = true; m.castShadow = true; G.add(m); return m;
}
function dindingSamping(G, z0, z1, tinggi, x, warna) { const m = kotak(G, 0.1, tinggi, Math.abs(z1 - z0), warna, x, tinggi / 2, (z0 + z1) / 2, { cast: false }); return m; }
function bingkaiFoto(G, x, y, z, ry, w, h, gambar) { const f = kotak(G, w + 0.05, h + 0.05, 0.03, '#6a4528', x, y, z, { ry, cast: false }); const t = kanvasTex(256, Math.round(256 * h / w), gambar); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })); p.position.set(x + Math.sin(ry) * 0.017, y, z + Math.cos(ry) * 0.017); p.rotation.y = ry; G.add(p); return f; }
function jam(G, x, y, z, ry = 0, hh = 19, mm = 30) { const c = new THREE.Group(); c.position.set(x, y, z); c.rotation.y = ry; G.add(c);
  const muka = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), std('#fafafa', 0.5)); muka.rotation.x = Math.PI / 2; c.add(muka);
  const tepi = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 8, 32), std('#3a2a1a', 0.5)); c.add(tepi);
  const jarum = (l, w, a) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, l, 0.01), std('#1a1a1a')); m.geometry.translate(0, l / 2, 0); m.position.z = 0.03; m.rotation.z = -a; c.add(m); return m; };
  const j1 = jarum(0.11, 0.022, 0), j2 = jarum(0.16, 0.014, 0); c.atur = (h, m) => { j1.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; j2.rotation.z = -m / 60 * Math.PI * 2; }; c.atur(hh, mm); return c; }
function lampuGantung(G, x, y, z, warna = '#ffe2b0', kuat = 20, jarak = 9) {
  const L = new THREE.PointLight(warna, kuat, jarak, 1.6); L.position.set(x, y, z); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0008; L.shadow.normalBias = 0.03; L.shadow.radius = 4; G.add(L);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff2c0' })); b.position.set(x, y, z); G.add(b);
  const k = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 24, 1, true), std('#e8e0cc', 0.6, { side: THREE.DoubleSide })); k.position.set(x, y + 0.06, z); G.add(k); return { L, b, kuat }; }
function ibuFoto(g, w, h) { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#cfe0e8'); gr.addColorStop(1, '#e8d8c0'); g.fillStyle = gr; g.fillRect(8, 8, w - 16, h - 16);
  g.save(); const s = h / 1500; g.translate(w / 2, h * 1.02); g.scale(s * 1.35, s * 1.35); g.translate(-350, -1190); try { drawCharacter(g, 'ibu7', { expr: 'senang', pose: 'diam', look: 0, mulut: 0 }); } catch (e) { } g.restore(); }

export const TEMPAT = {
  // ===== RUANG DEPAN (malam): pintu depan di x 0.9 (dinding z -3.2), jendela di x -1.6, teras di luar =====
  ruangdepan(scene) {
    const G = new THREE.Group(); scene.add(G); const PX = 0.9, JX = -1.6;
    lantai(G, 8, 6.4, teksLantai('#b89c78', 'rgba(70,50,30,0.35)'), 0, 0);
    lantai(G, 8, 3, teksLantai('#5a5650', 'rgba(20,20,20,0.4)', 6), 0, -4.7);   // teras
    dinding(G, -4, 4, 2.8, -3.2, '#efe3c8', [[PX - 0.6, PX + 0.6, 0, 2.2], [JX - 0.75, JX + 0.75, 1.05, 2.25]]);
    dindingSamping(G, -3.2, 3.2, 2.8, -3.2, '#a8bfa6'); dindingSamping(G, -3.2, 3.2, 2.8, 3.2, '#e8dcc0'); kotak(G, 8, 0.1, 6.4, '#ece6d4', 0, 2.85, 0, { cast: false });
    kotak(G, 8, 0.12, 0.02, '#6a5a3a', 0, 0.06, -3.14, { cast: false });
    kotak(G, 9, 3.2, 0.1, '#23201b', 0, 1.6, -6.2, { cast: false });   // dinding pagar seberang teras (gelap)
    kotak(G, 0.1, 3.2, 3, '#1e1b17', -4.0, 1.6, -4.7, { cast: false }); kotak(G, 0.1, 3.2, 3, '#1e1b17', 4.0, 1.6, -4.7, { cast: false });
    kotak(G, 9, 0.1, 3.1, '#2a2620', 0, 2.85, -4.7, { cast: false });   // atap teras
    // kusen pintu + daun pintu berengsel (opsi.pintu: sudut, 0 tertutup .. -1.42 terbuka)
    kotak(G, 1.3, 0.1, 0.16, '#5a3a24', PX, 2.25, -3.2); kotak(G, 0.1, 2.25, 0.16, '#5a3a24', PX - 0.6, 1.12, -3.2); kotak(G, 0.1, 2.25, 0.16, '#5a3a24', PX + 0.6, 1.12, -3.2);
    const engsel = new THREE.Group(); engsel.position.set(PX - 0.55, 0, -3.17); G.add(engsel); const daun = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.15, 0.05), std('#8a5a36')); daun.castShadow = daun.receiveShadow = true; daun.position.set(0.525, 1.08, 0); engsel.add(daun);
    for (const y of [0.5, 1.55]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.75, 0.01), std('#7a4a2a')); p.position.set(0, y - 1.08, 0.03); daun.add(p); }
    const gagang = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), std('#c8a24a', 0.4)); gagang.position.set(0.44, -0.08, 0.05); daun.add(gagang);
    // jendela: kusen, kaca tipis, gorden
    for (const [w, h, x, y] of [[1.6, 0.08, JX, 2.29], [1.6, 0.08, JX, 1.01], [0.08, 1.3, JX - 0.79, 1.65], [0.08, 1.3, JX + 0.79, 1.65]]) kotak(G, w, h, 0.14, '#f4efe2', x, y, -3.2);
    const kaca = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), new THREE.MeshStandardMaterial({ color: '#9ab4d0', transparent: true, opacity: 0.12, roughness: 0.1 })); kaca.position.set(JX, 1.65, -3.2); kaca.userData.tembus = true; G.add(kaca);
    const gorden = []; for (const s of [-1, 1]) gorden.push(kotak(G, 0.45, 1.65, 0.05, '#b8463a', JX + s * 0.62, 1.62, -3.08));
    // perabot (model CC0 Quaternius + karpet): ruang tamu hangat, bukan kotak-kotak polos
    aset(G, 'ph:Sofa_01', { x: -2.2, z: -0.45, ry: 0, panjang: 1.9 });
    aset(G, 'ph:coffee_table_round_01', { x: -2.15, z: 0.65, panjang: 0.95 }); aset(G, 'ph:ceramic_vase_01', { x: -2.0, y: 0.36, z: 0.6, tinggi: 0.28 }); aset(G, 'ph:throw_pillows_01', { x: -2.2, y: 0.42, z: -0.55, panjang: 1.2 });
    karpet(G, 2.6, 1.8, -2.15, 0.45, ['#8a4a3a', '#f0e2c4', '#2f5a68']);
    aset(G, 'ph:wooden_bookshelf_worn', { x: -3.0, z: 1.7, ry: Math.PI / 2, tinggi: 1.9 });
    aset(G, 'ph:potted_plant_01', { x: -3.0, z: -2.75, tinggi: 1.3 });
    const lampuLantai = aset(G, 'furniture__Lamp', { x: -3.4 + 0.3, z: -1.25, tinggi: 1.55 });
    aset(G, 'ph:painted_wooden_cabinet', { x: 2.2, z: -2.88, panjang: 1.0 }); aset(G, 'ph:potted_plant_04', { x: 2.45, y: 0.99, z: -2.9, tinggi: 0.27 });   // bufet kecil dekat pintu
    // dinding pintu tidak boleh kosong: AC split di atas jendela, deretan foto keluarga, kalender, rak dinding + pot kecil, saklar
    kotak(G, 0.95, 0.3, 0.22, '#f4f4f2', JX, 2.58, -3.08, { r: 0.4 }); kotak(G, 0.8, 0.03, 0.02, '#c8c8c8', JX, 2.47, -2.97);
    const fotoK = [['#d8c0a0', '#8a6a4a'], ['#a8c0d8', '#4a6a8a'], ['#c8d8b0', '#6a8a4a']];
    fotoK.forEach(([a1, a2], i) => bingkaiFoto(G, -0.45 + i * 0.0, 1.25 + i * 0.42, -3.13, 0, 0.32, 0.26, (g, w, h) => { g.fillStyle = a1; g.fillRect(0, 0, w, h); g.fillStyle = a2; g.beginPath(); g.arc(w * 0.35, h * 0.55, h * 0.22, 0, 7); g.arc(w * 0.68, h * 0.58, h * 0.19, 0, 7); g.fill(); g.fillRect(w * 0.18, h * 0.72, w * 0.66, h * 0.3); }));
    bingkaiFoto(G, -3.0 + 0.55, 1.6, -3.13, 0, 0.36, 0.48, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#c83a3a'; g.fillRect(0, 0, w, h * 0.3); g.fillStyle = '#fff'; g.font = `bold ${h * 0.14}px sans-serif`; g.textAlign = 'center'; g.fillText('DESEMBER', w / 2, h * 0.2);
      g.fillStyle = '#555'; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) g.fillRect(w * 0.08 + c * w * 0.125, h * 0.38 + r * h * 0.11, w * 0.08, h * 0.06); });
    kotak(G, 0.9, 0.03, 0.2, '#6a4a30', 2.2, 1.75, -3.08); for (const [x, c] of [[1.9, '#5a8a4a'], [2.2, '#7aa05a'], [2.5, '#4a7a5a']]) { silinder(G, 0.05, 0.09, '#d8d0c4', x, 1.81, -3.06); const d = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), std(c)); d.position.set(x, 1.9, -3.06); G.add(d); }
    kotak(G, 0.08, 0.12, 0.02, '#f2f2f0', PX + 0.78, 1.3, -3.14);   // saklar
    kotak(G, 0.6, 0.05, 0.3, '#3a3a3a', 2.95, 0.08, -2.85); for (const [x, c] of [[2.8, '#e8e8e8'], [3.05, '#2a4a7a']]) kotak(G, 0.12, 0.08, 0.26, c, x, 0.14, -2.85);   // rak & sepatu
    aset(G, 'ph:ArmChair_01', { x: 1.9, z: 0.9, ry: -2.3, tinggi: 0.95 });
    for (const [x, ry] of [[-2.6, 0.3], [-1.9, -0.2]]) aset(G, 'ph:plastic_monobloc_chair_01', { x, z: -4.4, ry, tinggi: 0.84 });   // kursi plastik di teras
    aset(G, 'ph:plastic_broom', { x: 3.6, z: -3.5, ry: 0.4, tinggi: 1.2 }); aset(G, 'ph:potted_plant_02', { x: 2.3, z: -4.0, tinggi: 0.85 });
    const jamD = jam(G, 2.3, 2.1, -3.13, 0, 19, 30);
    bingkaiFoto(G, 2.3, 1.45, -3.13, 0, 0.5, 0.36, (g, w, h) => { g.fillStyle = '#c8d8b0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7a9a6a'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.4, h * 0.3); g.lineTo(w, h); g.fill(); });
    kotak(G, 0.5, 1.1, 0.4, '#8a6a4a', 2.85, 0.55, -1.0); const pot = silinder(G, 0.12, 0.25, '#a85a3a', 2.85, 1.23, -1.0); const daunT = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), std('#4a7a3a')); daunT.position.set(2.85, 1.55, -1.0); G.add(daunT);
    // kartu setengah hangus di lantai (opsi.kartu)
    const kartu = new THREE.Mesh(new THREE.PlaneGeometry(0.086, 0.054), new THREE.MeshStandardMaterial({ roughness: 0.6, map: kanvasTex(344, 216, (g, w, h) => { g.fillStyle = '#f2f0ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a5f'; g.fillRect(0, 0, w, 48); g.fillStyle = '#fff'; g.font = 'bold 22px sans-serif'; g.fillText('PROYEK DUA WAKTU', 70, 32);
      g.fillStyle = '#9aa4b2'; g.fillRect(16, 64, 80, 110); g.fillStyle = '#161414'; g.font = 'bold 30px sans-serif'; g.fillText('RAKA', 112, 100); g.fillStyle = '#1f3a5f'; g.font = 'bold 18px sans-serif'; g.fillText('KEPALA PENELITI', 112, 130);
      const gr = g.createLinearGradient(w, h, w * 0.45, h * 0.35); gr.addColorStop(0, '#120a04'); gr.addColorStop(0.45, '#2a1406'); gr.addColorStop(0.6, 'rgba(120,60,20,0.5)'); gr.addColorStop(0.75, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) }));
    kartu.rotation.x = -Math.PI / 2; kartu.rotation.z = 0.5; kartu.position.set(0.75, 0.004, -2.9); kartu.visible = false; G.add(kartu);
    // cahaya
    const lampu = lampuGantung(G, 0, 2.6, -0.8);
    const hemi = new THREE.HemisphereLight('#c8c4e0', '#6a5040', 1.0); G.add(hemi);
    const lLantai = new THREE.PointLight('#ffc888', 5, 4, 1.8); lLantai.position.set(-3.1, 1.45, -1.25); G.add(lLantai);
    const teras = new THREE.PointLight('#ffcf8a', 7, 5, 2); teras.position.set(PX, 2.5, -3.9); G.add(teras);
    const terasJ = new THREE.PointLight('#ffcf8a', 4, 4, 2); terasJ.position.set(JX + 0.4, 2.5, -4.0); G.add(terasJ);
    const bohlamT = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); bohlamT.position.set(PX, 2.7, -3.35); G.add(bohlamT);
    return { grup: G, latar: '#0c0d14', update(t, op = {}) {
      engsel.rotation.y = op.pintu ?? 0; if (op.jam) { const [h, m] = typeof op.jam === 'function' ? op.jam(t) : op.jam; jamD.atur(h, m); } else jamD.atur(19, 30);
      const kd = op.kedip ? (Math.sin(t * 37) > 0.2 || Math.sin(t * 13.3) > 0.6 ? 0.15 : 1) : 1;   // lampu berkedip
      lampu.L.intensity = lampu.kuat * kd * (op.redup ?? 1); lampu.b.material.color.set(kd < 1 ? '#555' : '#fff2c0'); hemi.intensity = 1.0 * (kd < 1 ? 0.4 : 1) * (op.redup ?? 1); lLantai.intensity = 5 * (op.redup ?? 1) * (kd < 1 ? 0.5 : 1);
      gorden[1].position.x = JX + 0.62 - (op.intip ? 0.25 : 0); kartu.visible = !!op.kartu;
    } };
  },

  // ===== KAMAR RAKA (malam): kasur di kiri belakang, meja + foto Ibu di kanan, jendela malam =====
  kamar(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 5, 5, teksLantai('#a88462', 'rgba(60,40,20,0.35)', 4, true), 0, 0);
    dinding(G, -2.5, 2.5, 2.7, -2.5, '#a9b8c9', [[-0.5, 0.7, 1.0, 2.1]]);
    dindingSamping(G, -2.5, 2.5, 2.7, -2.5, '#9fb0c2'); dindingSamping(G, -2.5, 2.5, 2.7, 2.5, '#9fb0c2'); kotak(G, 5, 0.1, 5, '#e4e6ea', 0, 2.75, 0, { cast: false });
    // jendela malam
    for (const [w, h, x, y] of [[1.3, 0.07, 0.1, 2.12], [1.3, 0.07, 0.1, 0.98], [0.07, 1.2, -0.53, 1.55], [0.07, 1.2, 0.73, 1.55], [0.05, 1.1, 0.1, 1.55]]) kotak(G, w, h, 0.12, '#eef0f2', x, y, -2.5);
    const langit = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshBasicMaterial({ map: kanvasTex(512, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1230'); gr.addColorStop(1, '#2a3560'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.8})`; g.fillRect(Math.random() * w, Math.random() * h * 0.6, 2, 2); } g.fillStyle = '#f4f0d8'; g.beginPath(); g.arc(w * 0.62, h * 0.3, 26, 0, 7); g.fill();
      g.fillStyle = '#0a0e1c'; for (let i = 0; i < 9; i++) { const bw = 40 + Math.random() * 50, bh = 60 + Math.random() * 120; g.fillRect(i * 60, h - bh, bw, bh); g.fillStyle = '#ffd88a'; for (let k = 0; k < 6; k++) if (Math.random() > 0.5) g.fillRect(i * 60 + 8 + (k % 2) * 18, h - bh + 14 + Math.floor(k / 2) * 22, 8, 10); g.fillStyle = '#0a0e1c'; } }) }));
    langit.position.set(0.1, 1.5, -3.2); G.add(langit);
    // kasur
    kotak(G, 1.4, 0.32, 2.1, '#6a4a32', -1.6, 0.16, -1.35); kotak(G, 1.32, 0.2, 2.0, '#f2f0ea', -1.6, 0.42, -1.35, { r: 0.95 });
    kotak(G, 1.4, 0.9, 0.08, '#6a4a32', -1.6, 0.45, -2.42); kotak(G, 0.55, 0.13, 0.35, '#ffffff', -1.85, 0.58, -2.12, { r: 0.95 }); kotak(G, 0.55, 0.13, 0.35, '#ffffff', -1.25, 0.58, -2.12, { r: 0.95 });
    kotak(G, 1.36, 0.06, 1.2, '#3f6fa8', -1.6, 0.54, -0.85, { r: 0.95 });
    // meja + kursi + lampu meja + foto Ibu
    kotak(G, 1.2, 0.05, 0.6, '#8a5a3a', 1.7, 0.76, -1.9); for (const [x, z] of [[1.15, -2.15], [2.25, -2.15], [1.15, -1.65], [2.25, -1.65]]) kotak(G, 0.05, 0.74, 0.05, '#6a4028', x, 0.37, z);
    kotak(G, 0.45, 0.05, 0.45, '#6a4028', 1.6, 0.46, -1.2); kotak(G, 0.45, 0.5, 0.05, '#6a4028', 1.6, 0.72, -0.98);
    aset(G, 'ph:desk_lamp_arm_01', { x: 2.1, y: 0.785, z: -2.05, ry: -2.4, tinggi: 0.6 });
    const lMeja = new THREE.PointLight('#ffd890', 4, 3.5, 2); lMeja.position.set(2.15, 1.05, -1.9); lMeja.castShadow = true; lMeja.shadow.mapSize.set(512, 512); lMeja.shadow.normalBias = 0.03; G.add(lMeja);
    const foto = new THREE.Group(); foto.position.set(1.55, 0.93, -2.0); foto.rotation.y = 0.35; G.add(foto);
    const bf = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.3, 0.02), std('#5a3a20')); foto.add(bf); const ft = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.26), new THREE.MeshStandardMaterial({ map: kanvasTex(200, 260, ibuFoto), roughness: 0.5 })); ft.position.z = 0.011; foto.add(ft); foto.rotation.x = -0.15;
    kotak(G, 0.25, 0.04, 0.18, '#ddd', 1.95, 0.8, -1.75);   // buku
    // lemari + poster
    aset(G, 'furniture__Closet', { x: 2.2, z: 0.9, ry: -Math.PI / 2, tinggi: 2.0 });
    aset(G, 'ph:potted_plant_02', { x: 0.95, z: -2.2, tinggi: 0.9 });
    aset(G, 'ph:drawer_cabinet', { x: -2.25, z: 1.2, ry: Math.PI / 2, tinggi: 1.6 });
    aset(G, 'ph:ClassicNightstand_01', { x: -0.62, z: -2.2, tinggi: 0.55 }); aset(G, 'ph:alarm_clock_01', { x: -0.62, y: 0.55, z: -2.2, ry: 0.4, tinggi: 0.16 });
    aset(G, 'ph:cardboard_box_01', { x: 2.1, z: 2.0, ry: 0.3, tinggi: 0.45 }); aset(G, 'ph:wall_clock', { x: 0.1, y: 2.45, z: -2.44, panjang: 0.3 });
    karpet(G, 1.6, 1.1, -0.4, -0.6, ['#3e5a7a', '#e8e0d0', '#c88a4a']);
    // laptop di meja (layar menyala lembut) + rak dinding berisi buku
    kotak(G, 0.34, 0.015, 0.24, '#8a8e96', 1.75, 0.79, -1.85); const lap = kotak(G, 0.34, 0.22, 0.012, '#2a2c32', 1.75, 0.9, -1.98); lap.rotation.x = -0.25;
    const layarLap = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({ color: '#6a8ac8' })); layarLap.position.set(1.75, 0.9, -1.972); layarLap.rotation.x = -0.25; G.add(layarLap);
    kotak(G, 1.0, 0.03, 0.22, '#6a4028', 1.7, 1.55, -2.38); for (let i = 0; i < 9; i++) kotak(G, 0.04, 0.2 + (i % 3) * 0.03, 0.15, ['#c84a3a', '#3a6a9a', '#e8c040', '#4a8a5a'][i % 4], 1.3 + i * 0.05, 1.67 + (i % 3) * 0.015, -2.38);
    // lampu tumblr (untaian lampu kecil) di atas kasur: hangat, modern
    for (let i = 0; i <= 14; i++) { const x = -2.25 + i * 0.093, y = 1.62 - Math.sin((i / 14) * Math.PI) * 0.12; const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd890' })); b.position.set(x, y, -2.44); G.add(b); }
    const lTumblr = new THREE.PointLight('#ffc070', 2.5, 2.5, 1.8); lTumblr.position.set(-1.6, 1.5, -2.2); G.add(lTumblr);
    bingkaiFoto(G, -2.44, 1.7, -0.2, Math.PI / 2, 0.6, 0.8, (g, w, h) => { g.fillStyle = '#2a3a5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0c040'; g.beginPath(); g.arc(w / 2, h * 0.4, w * 0.25, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('MIMPI', w / 2, h * 0.85); });
    const hemi = new THREE.HemisphereLight('#7f8fc8', '#4a3a2a', 0.9); G.add(hemi);
    const bulan = new THREE.DirectionalLight('#8fa8ff', 0.7); bulan.position.set(0.5, 3, -4); G.add(bulan);
    const lampu = lampuGantung(G, 0, 2.55, -0.6, '#ffe8c0', 9, 7);
    return { grup: G, latar: '#0b0e1a', update(t, op = {}) { lampu.L.intensity = lampu.kuat * (op.redup ?? 1); } };
  },

  // ===== HALTE (pagi): jalan di z -2.5..-6, trotoar z -1.8..2, halte di x -2 .. 1 =====
  halte(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 40, 6, teksLantai('#4a4c52', 'rgba(0,0,0,0)', 1), 0, -4.8, 1);
    for (let x = -20; x < 20; x += 3) kotak(G, 1.6, 0.01, 0.15, '#f2f2f2', x, 0.006, -4.8, { cast: false });
    kotak(G, 40, 0.15, 0.25, '#b8b4aa', 0, 0.075, -1.75);
    const tr = lantai(G, 40, 6, teksLantai('#c8bca8', 'rgba(90,80,60,0.35)', 6), 0, 1.1, 1); tr.position.y = 0.15;
    // halte
    for (const x of [-2.3, 1.3]) kotak(G, 0.08, 2.5, 0.08, '#4a5a6a', x, 1.4, 0.6);
    kotak(G, 4.0, 0.08, 1.5, '#3a7ab8', -0.5, 2.68, 1.0); kotak(G, 3.8, 1.6, 0.04, '#9ab8d0', -0.5, 1.55, 1.72, { mat: new THREE.MeshStandardMaterial({ color: '#9ab8d0', transparent: true, opacity: 0.35 }) });
    kotak(G, 2.6, 0.06, 0.45, '#8a6a4a', -0.5, 0.62, 1.35); for (const x of [-1.6, 0.6]) kotak(G, 0.06, 0.45, 0.06, '#555', x, 0.38, 1.35);
    const papan = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.35), new THREE.MeshBasicMaterial({ map: kanvasTex(360, 105, (g, w, h) => { g.fillStyle = '#1f4f8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HALTE', w / 2, h / 2 + 3); }) }));
    papan.position.set(-0.5, 2.48, 0.24); G.add(papan);
    // gedung latar
    const warnaG = ['#d8b890', '#b8c8d8', '#e0d0b0', '#c8a8a0', '#a8b8a0', '#d0c0d8'];
    for (let i = 0; i < 12; i++) { const w = 3 + (i % 3), h = 5 + ((i * 7) % 6), x = -18 + i * 3.4; const b = kotak(G, w, h, 3, warnaG[i % 6], x, h / 2, 5.5, { cast: false });
      const jt = kanvasTex(128, 256, (g) => { g.fillStyle = warnaG[i % 6]; g.fillRect(0, 0, 128, 256); g.fillStyle = '#4a6080'; for (let r = 0; r < 7; r++) for (let c = 0; c < 3; c++) g.fillRect(14 + c * 38, 14 + r * 34, 26, 22); });
      b.material = [std(warnaG[i % 6]), std(warnaG[i % 6]), std(warnaG[i % 6]), std(warnaG[i % 6]), new THREE.MeshStandardMaterial({ map: jt }), new THREE.MeshStandardMaterial({ map: jt })]; }
    for (let i = 0; i < 10; i++) { const x = -16 + i * 3.6, z = -7.8 - (i % 2); const b = kotak(G, 3, 6 + (i % 4), 2, warnaG[(i + 2) % 6], x, 3 + (i % 4) / 2, z - 1, { cast: false }); }
    for (const x of [-6, 4, 9]) { silinder(G, 0.12, 2.2, '#6a4a2a', x, 1.1, 0.9); const d = new THREE.Mesh(new THREE.SphereGeometry(1.0, 14, 10), std('#4f8a3a')); d.position.set(x, 2.7, 0.9); d.castShadow = true; G.add(d); }
    aset(G, 'ph:metal_trash_can', { x: 2.2, y: 0.15, z: 0.3, panjang: 0.5 }); aset(G, 'ph:concrete_road_barrier', { x: -7, y: 0.15, z: -1.4, ry: 0, panjang: 1.5 });
    for (const x of [-4, 3.5]) aset(G, 'ph:shrub_01', { x, y: 0.15, z: 2.4, panjang: 2.2 });
    // bus kota (opsi.busX: posisi; busPintu 0..1)
    const bus = new THREE.Group(); G.add(bus); const bb = kotak(bus, 10, 2.6, 2.5, '#e8e8e2', 0, 1.65, 0); kotak(bus, 10.02, 0.5, 2.52, '#2a8a5a', 0, 0.62, 0); kotak(bus, 10.02, 0.18, 2.52, '#2a8a5a', 0, 2.3, 0);
    const kacaB = std('#1a2a3a', 0.15); kotak(bus, 9.2, 0.95, 2.54, '', 0.2, 1.78, 0, { mat: kacaB }); kotak(bus, 0.05, 1.5, 2.2, '', 5.01, 1.6, 0, { mat: kacaB });
    for (const x of [-3.4, 3.2]) for (const z of [-1.2, 1.2]) silinder(bus, 0.5, 0.35, '#1a1a1a', x, 0.5, z, { rx: Math.PI / 2 });
    const pintuB = kotak(bus, 1.0, 2.0, 0.04, '#334', 3.6, 1.35, 1.27, { mat: std('#2a3a4a', 0.2) });
    const papanB = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.3), new THREE.MeshBasicMaterial({ map: kanvasTex(360, 60, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffb030'; g.font = 'bold 40px monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('08.15  KOTA', w / 2, h / 2); }) }));
    papanB.position.set(5.02, 2.55, 0); papanB.rotation.y = Math.PI / 2; bus.add(papanB); bus.position.set(-1, 0, -3.6); bus.visible = false;
    // lalu lintas di lajur jauh (z -5.9), bergerak terus supaya jalan terasa hidup
    const lalu = [0, 1, 2, 3, 4].map((i) => mobilAset(G, 0, -5.9, i + 2, Math.PI));
    const hemi = new THREE.HemisphereLight('#cfe4ff', '#a08a6a', 1.3); G.add(hemi);
    const mat = new THREE.DirectionalLight('#fff0d8', 2.6); mat.position.set(-6, 9, 6); mat.castShadow = true; mat.shadow.mapSize.set(2048, 2048); mat.shadow.camera.left = -12; mat.shadow.camera.right = 12; mat.shadow.camera.top = 10; mat.shadow.camera.bottom = -6; mat.shadow.bias = -0.0005; mat.shadow.normalBias = 0.03; G.add(mat); G.add(mat.target);
    return { grup: G, latar: '#a8cfee', update(t, op = {}) {
      bus.visible = op.busX != null; if (op.busX != null) { const bx = typeof op.busX === 'function' ? op.busX(t) : op.busX; bus.position.x = bx; }
      pintuB.position.x = 3.6 - (op.busPintu ?? 0) * 0.9;
      lalu.forEach((m, i) => { m.visible = op.lalu !== false; m.position.x = 22 - ((t * 7.5 + i * 13.7) % 46); });
    } };
  },

  // ===== LABORATORIUM TUA (malam): mesin cincin di z -3, layar-layar rekaman di dinding =====
  lab(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 10, 10, teksLantai('#3a3c40', 'rgba(0,0,0,0.5)', 5), 0, 0);
    dinding(G, -5, 5, 4, -5, '#2a2d33'); dindingSamping(G, -5, 5, 4, -5, '#26292e'); dindingSamping(G, -5, 5, 4, 5, '#26292e'); kotak(G, 10, 0.1, 10, '#1c1e22', 0, 4.05, 0, { cast: false });
    // mesin: cincin tegak + inti bercahaya + panel
    const mesin = new THREE.Group(); mesin.position.set(0, 0, -3.2); G.add(mesin);
    const cincin = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.22, 16, 48), std('#5a6068', 0.4, { metalness: 0.6 })); cincin.position.y = 1.85; cincin.castShadow = true; mesin.add(cincin);
    const cincin2 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.05, 8, 48), new THREE.MeshStandardMaterial({ color: '#3a6a8a', emissive: '#2a8ad8', emissiveIntensity: 0.5 })); cincin2.position.y = 1.85; mesin.add(cincin2);
    const inti = new THREE.Mesh(new THREE.CircleGeometry(1.18, 48), new THREE.MeshBasicMaterial({ color: '#0a1420', transparent: true, opacity: 0.9 })); inti.position.set(0, 1.85, -0.05); mesin.add(inti);
    kotak(mesin, 3.6, 0.35, 1.2, '#3a3e44', 0, 0.18, 0, {});
    for (const s of [-1, 1]) { kotak(mesin, 0.5, 2.6, 0.6, '#44484e', s * 2.0, 1.3, 0); for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.02), new THREE.MeshBasicMaterial({ color: i % 2 ? '#3ad8a8' : '#d8a83a' })); l.position.set(s * 2.0, 0.7 + i * 0.4, 0.31); mesin.add(l); } }
    for (let i = 0; i < 6; i++) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.9 + i * 0.12, 0.035, 6, 24, Math.PI * 0.6), std('#1a1a1a')); k.rotation.set(Math.PI / 2, 0, 0.3 * i); k.position.set(-2.4 + i * 0.9, 0.04, -1.7); G.add(k); }
    // layar utama mesin (kanvas): tanggal / teks / wajah dari kamera layar
    const layarTex = kanvasTex(1024, 576, () => {}); const layar = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.125), new THREE.MeshBasicMaterial({ map: layarTex })); layar.position.set(0, 1.85, -0.02); mesin.add(layar);
    // meja konsol + monitor
    kotak(G, 2.4, 0.08, 0.8, '#3a3e44', 2.6, 0.9, -0.8, { ry: -0.5 }); kotak(G, 0.1, 0.9, 0.7, '#2a2e34', 2.1, 0.45, -1.1, { ry: -0.5 }); kotak(G, 0.1, 0.9, 0.7, '#2a2e34', 3.1, 0.45, -0.5, { ry: -0.5 });
    // dinding layar rekaman (kiri)
    const rekTex = []; const rek = new THREE.Group(); rek.position.set(-4.93, 0, -0.5); rek.rotation.y = Math.PI / 2; G.add(rek);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const tx = kanvasTex(320, 200, () => {}); rekTex.push(tx); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.6), new THREE.MeshBasicMaterial({ map: tx })); m.position.set(-1.6 + c * 1.05, 1.1 + r * 0.7, 0); rek.add(m); const f = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.65, 0.04), std('#111')); f.position.set(-1.6 + c * 1.05, 1.1 + r * 0.7, -0.03); rek.add(f); }
    const versi = ['RAKA • 01', 'RAKA • 02', 'RAKA • 03', 'RAKA • 04', 'RAKA • 05', 'RAKA • 06', 'RAKA • 07', 'RAKA • 08', 'RAKA • 09', 'RAKA • 10', 'RAKA • 11', 'RAKA • 12'];
    const gambarRek = (i, t, cahaya) => { const g = rekTex[i].__g; g.fillStyle = '#0c1418'; g.fillRect(0, 0, 320, 200); g.fillStyle = `rgba(80,180,200,${0.25 + 0.1 * Math.sin(t * 3 + i)})`; g.beginPath(); g.arc(160, 95, 34, 0, 7); g.fill(); g.fillRect(110, 130, 100, 70);
      for (let y = 0; y < 200; y += 4) { g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, y, 320, 2); } g.fillStyle = '#7fe0f0'; g.font = 'bold 20px monospace'; g.fillText(versi[i], 10, 24); g.fillStyle = '#ff4040'; if (Math.sin(t * 4 + i) > 0) { g.beginPath(); g.arc(300, 18, 7, 0, 7); g.fill(); }
      if (cahaya) { g.fillStyle = `rgba(255,255,255,${cahaya * 0.8})`; g.fillRect(0, 0, 320, 200); g.fillStyle = '#123'; g.font = 'bold 34px monospace'; g.fillText(['1998', '2003', '2011', '2019', '2026', '2031', '2036', '2041', '2047', '2052', '2060', '2077'][i], 110, 110); }
      rekTex[i].needsUpdate = true; };
    const hemi = new THREE.HemisphereLight('#5a7aa8', '#1a1a1a', 0.7); G.add(hemi);
    const atas = new THREE.SpotLight('#cfe0ff', 25, 12, 0.7, 0.5, 1.5); atas.position.set(0, 3.9, 0.5); atas.target.position.set(0, 0, -1); atas.castShadow = true; atas.shadow.mapSize.set(1024, 1024); atas.shadow.normalBias = 0.03; G.add(atas, atas.target);
    const biru = new THREE.PointLight('#3aa0ff', 6, 7, 2); biru.position.set(0, 1.85, -2.6); G.add(biru);
    let rtFace = null;
    return { grup: G, latar: '#060708', layarTex, setWajah(rt) { rtFace = rt; }, update(t, op = {}, ctx = {}) {
      const aktif = op.mesin ?? 0;   // 0 mati, 1 menyala, 2 cahaya penuh
      cincin2.material.emissiveIntensity = 0.4 + aktif * 1.2 + (aktif ? Math.sin(t * 8) * 0.3 : 0); biru.intensity = 3 + aktif * 10 + (aktif >= 2 ? Math.sin(t * 20) * 4 : 0);
      inti.material.color.set(aktif >= 2 ? '#bfe8ff' : aktif ? '#123048' : '#0a1420');
      for (let i = 0; i < rekTex.length; i++) gambarRek(i, t, op.semuaLayar ? Math.min(1, op.semuaLayar) : 0);
      const g = layarTex.__g, W = 1024, H = 576; g.fillStyle = op.layar ? '#06121c' : '#020406'; g.fillRect(0, 0, W, H);
      if (op.layar === 'wajah' && ctx.wajahCanvas) { g.drawImage(ctx.wajahCanvas, 0, 0, W, H); for (let y = 0; y < H; y += 6) { g.fillStyle = 'rgba(0,30,60,0.25)'; g.fillRect(0, y, W, 3); } }
      else if (op.layar) { g.fillStyle = '#7fe0f0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `bold ${op.layarBesar || 120}px monospace`; const tx = typeof op.layar === 'function' ? op.layar(t) : op.layar; if (Math.sin(t * 6) > -0.7 || !op.layarKedip) g.fillText(tx, W / 2, H / 2); }
      layarTex.needsUpdate = true;
    } };
  },
};
export { std, kotak, silinder, kanvasTex, teksLantai, lantai, dinding, dindingSamping, lampuGantung, jam, aset, karpet, mobilAset };
