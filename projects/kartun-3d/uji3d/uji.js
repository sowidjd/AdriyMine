// UJI GAYA 3D PENUH: tokoh manusia 3D proporsional (Quaternius, CC0) di ruang depan 3D. ?shot=wide|pintu|dekat
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { pasangWajah, pasangTangan } from '../film/rapi3d.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const W = 1080, H = 1920, q = new URLSearchParams(location.search);
const ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); ren.setPixelRatio(1);
ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
document.body.append(ren.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#1a1712');
const cam = new THREE.PerspectiveCamera(35, W / H, 0.1, 60);
const std = (c, r = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const box = (w, h, d, c, x, y, z, o = {}) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(c, o.r)); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; scene.add(m); return m; };
// ---- ruang depan ----
function teksLantai() { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#b89c78'; g.fillRect(0, 0, 512, 512); g.strokeStyle = 'rgba(70,50,30,0.35)'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(90,70,40,${Math.random() * 0.08})`; g.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); t.colorSpace = THREE.SRGBColorSpace; return t; }
const lantai = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: teksLantai(), roughness: 0.7 })); lantai.rotation.x = -Math.PI / 2; lantai.receiveShadow = true; scene.add(lantai);
const dind = '#d8cfae';
{ const kiri = 0.9 - 0.6, kanan = 0.9 + 0.6; box(kiri + 4, 2.8, 0.1, dind, (kiri - 4) / 2, 1.4, -3.2, { cast: false }); box(4 - kanan, 2.8, 0.1, dind, (4 + kanan) / 2, 1.4, -3.2, { cast: false }); box(1.2, 0.6, 0.1, dind, 0.9, 2.5, -3.2, { cast: false }); }   // dinding depan dengan lubang pintu box(0.1, 2.8, 8, '#cfc6a4', -3.2, 1.4, 0.8, { cast: false }); box(0.1, 2.8, 8, '#cfc6a4', 3.2, 1.4, 0.8, { cast: false });
box(8, 0.1, 8, '#ece6d4', 0, 2.85, 0.8, { cast: false }); box(8, 0.12, 0.02, '#6a5a3a', 0, 0.06, -3.14, { cast: false });
// pintu depan terbuka ke teras gelap
const PX = 0.9; box(1.3, 0.1, 0.16, '#5a3a24', PX, 2.25, -3.2); box(0.1, 2.25, 0.16, '#5a3a24', PX - 0.6, 1.12, -3.2); box(0.1, 2.25, 0.16, '#5a3a24', PX + 0.6, 1.12, -3.2);
const lubang = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), new THREE.MeshBasicMaterial({ color: '#0b0d18' })); lubang.position.set(PX, 1.1, -3.14); // lubang pintu dibiarkan terbuka ke teras
const engsel = new THREE.Group(); engsel.position.set(PX - 0.55, 0, -3.17); scene.add(engsel); const daun = box(1.05, 2.15, 0.05, '#8a5a36', 0, 0, 0); scene.remove(daun); daun.position.set(0.525, 1.08, 0); engsel.add(daun); engsel.rotation.y = -1.42;
const gagang = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), std('#c8a24a', 0.4)); gagang.position.set(0.44, -0.08, 0.04); daun.add(gagang);
box(1.6, 3, 0.1, '#16140f', PX, 1.5, -4.4, { cast: false });   // dinding teras jauh
const lampuTeras = new THREE.PointLight('#ffcf8a', 6, 4, 2); lampuTeras.position.set(PX, 2.3, -3.9); scene.add(lampuTeras);
// jendela + gorden
box(1.5, 1.2, 0.06, '#141a34', -1.6, 1.65, -3.14, { cast: false }); box(1.7, 0.08, 0.1, '#f4efe2', -1.6, 2.28, -3.12); box(1.7, 0.08, 0.1, '#f4efe2', -1.6, 1.03, -3.12);
for (const x of [-2.25, -0.95]) box(0.45, 1.6, 0.06, '#b8463a', x, 1.65, -3.05);
// sofa, meja, jam, foto
box(1.9, 0.45, 0.85, '#5a7a8a', -2.2, 0.23, -1.9); box(1.9, 0.55, 0.2, '#4a6a7a', -2.2, 0.7, -2.25); box(0.2, 0.65, 0.85, '#4a6a7a', -3.1, 0.33, -1.9); box(0.2, 0.65, 0.85, '#4a6a7a', -1.3, 0.33, -1.9);
box(0.9, 0.4, 0.5, '#7a4a2a', -0.6, 0.2, -1.2);
const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 32), std('#fafafa')); jam.rotation.x = Math.PI / 2; jam.position.set(2.3, 2.1, -3.13); scene.add(jam);
box(0.6, 0.45, 0.03, '#7a4a2a', 2.3, 1.45, -3.14);
// cahaya: lampu plafon hangat + isi biru malam
const atas = new THREE.PointLight('#ffe2b0', 22, 9, 1.6); atas.position.set(0, 2.6, -0.8); atas.castShadow = true; atas.shadow.mapSize.set(2048, 2048); atas.shadow.bias = -0.0008; atas.shadow.normalBias = 0.03; atas.shadow.radius = 4; scene.add(atas);
const bohlam = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff2c0' })); bohlam.position.copy(atas.position); scene.add(bohlam);
scene.add(new THREE.HemisphereLight('#9aa8d8', '#5a4a3a', 1.3));
const isi = new THREE.DirectionalLight('#ffe8c8', 1.2); isi.position.set(2, 3, 4); scene.add(isi);
// ---- tokoh ----
const LD = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const gl = await LD.loadAsync('/aset3d/animatedmen__Smooth_Male_Suit.glb'), glK = await LD.loadAsync('/aset3d/animatedmen__Smooth_Male_Casual.glb');
console.log(gl.animations.map((a) => a.name).join(','));
// haluskan permukaan: gabung titik yang sama lalu hitung normal ulang (hilangkan kesan bersegi)
function polos(geo) {   // ubah atribut terkuantisasi (meshopt) jadi Float32 supaya bisa digabung
  const g = new THREE.BufferGeometry(); g.setIndex(geo.index ? Array.from(geo.index.array) : null);
  for (const [n, a] of Object.entries(geo.attributes)) { const arr = (n === 'skinIndex' ? new Uint16Array(a.count * a.itemSize) : new Float32Array(a.count * a.itemSize)); for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) arr[i * a.itemSize + k] = a.getComponent(i, k); g.setAttribute(n, new THREE.BufferAttribute(arr, a.itemSize)); }
  for (const gr of geo.groups) g.addGroup(gr.start, gr.count, gr.materialIndex); return g; }
for (const G of [gl, glK]) G.scene.traverse((m) => { if (m.isSkinnedMesh) { const g0 = polos(m.geometry); g0.deleteAttribute('normal'); const g = mergeVertices(g0, 1e-4); g.computeVertexNormals(); m.geometry = g; } });
// buang jenggot: titik rambut di bawah hidung & di depan wajah ditarik masuk ke dalam kepala
function tanpaJenggot(o) { o.traverse((m) => { if (m.isMesh && m.material.name === 'Hair') { const g = m.geometry.clone(), p = g.attributes.position; g.computeBoundingBox(); const b = g.boundingBox, c = new THREE.Vector3(); b.getCenter(c); const tinggi = b.max.y - b.min.y;
  const jenggot = (i) => p.getY(i) < b.min.y + tinggi * 0.62 && p.getZ(i) > c.z - 0.05 * tinggi;   // titik di bawah hidung & di depan
  const idx = g.index.array, baru = []; for (let k = 0; k < idx.length; k += 3) if (!(jenggot(idx[k]) || jenggot(idx[k + 1]) || jenggot(idx[k + 2]))) baru.push(idx[k], idx[k + 1], idx[k + 2]);
  console.log('jenggot dibuang', (idx.length - baru.length) / 3, 'dari', idx.length / 3); g.setIndex(baru); m.geometry = g; } }); }
function tokoh(warna, x, z, rotY, anim, G = gl) {
  const o = SU.clone(G.scene); o.position.set(x, 0, z); o.rotation.y = rotY; const box3 = new THREE.Box3().setFromObject(o); const s = 1.72 / (box3.max.y - box3.min.y); o.scale.setScalar(s);
  o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.material = m.material.clone(); const c = warna[m.material.name]; if (c === 'sembunyi') m.visible = false; else if (c) m.material.color.set(c); m.material.roughness = 0.75; } });
  if (warna.tanpaJenggot) tanpaJenggot(o);
  scene.add(o); const mix = new THREE.AnimationMixer(o); const clip = G.animations.find((a) => a.name === anim) || gl.animations[0]; mix.clipAction(clip).play(); return { o, mix };
}
const raka = tokoh({ Shirt: '#8fb8d8', Pants: '#3a3f4a', Hair: '#1f1712', Skin: '#d2a274', TieTexture: 'sembunyi', Socks: '#2a2a2a' }, -0.1, -0.7, 2.75, 'Man_Idle', glK);
const tua = tokoh({ Shirt: '#4a4f45', Pants: '#2a2e36', Hair: '#9a948c', Skin: '#c09060', TieTexture: 'sembunyi', Details: '#3a3e36' }, PX, -3.0, -0.4, 'Man_Idle');
for (const k of [raka, tua]) { k.mix.setTime(0.5); k.o.updateMatrixWorld(true); }
window.__bukaTua = 0;
raka.wajah = pasangWajah(raka.o, { kulit: '#d2a274', alis: '#1f1712', iris: '#4a2e1a' }); raka.tangan = pasangTangan(raka.o, { kulit: '#d2a274' });
tua.wajah = pasangWajah(tua.o, { kulit: '#c09060', alis: '#8a847c', iris: '#4a3a2a', tua: true, mulutTempel: true, lebarMulut: 0.042 }); tua.tangan = pasangTangan(tua.o, { kulit: '#c09060' });
raka.wajah.atur({ ekspresi: 'senang' }); tua.wajah.atur({ ekspresi: 'sedih', buka: window.__bukaTua || 0 });
// cahaya depan lembut khusus wajah (tanpa bayangan) supaya wajah tidak seram
const wajahL = new THREE.DirectionalLight('#fff0e0', 0.9); wajahL.position.set(0.5, 1.6, 2.5); scene.add(wajahL);
const ikutKamera = () => { const d = new THREE.Vector3(); cam.getWorldDirection(d); wajahL.position.copy(cam.position).addScaledVector(d, -1).add(new THREE.Vector3(0.4, 0.6, 0)); wajahL.target.position.copy(cam.position).addScaledVector(d, 3); wajahL.target.updateMatrixWorld(); };
const SHOT = {
  wide: [[0.2, 1.5, 4.6], [0.3, 1.1, -1.6], 38],
  pintu: [[-0.6, 1.55, 0.9], [PX, 1.45, -3.0], 30],
  dekat: [[0.45, 1.62, -1.85], [-0.1, 1.55, -0.7], 30],
  tua: [[0.1, 1.6, -1.3], [PX, 1.58, -3.0], 24],
  tuadekat: [[0.55, 1.6, -2.1], [PX, 1.6, -3.0], 22],
  badan: [[0.51, 1.15, -2.17], [-0.1, 1.0, -0.7], 38],
  tangandepan: [[0.45, 0.95, -2.3], [-0.1, 0.85, -0.7], 34],
  samping: [[3.0, 1.5, 0.8], [0.3, 1.1, -1.9], 40],
};
const EKS = ['senang', 'datar', 'sedih', 'kaget', 'curiga', 'takut', 'cemas'];
window.renderFrame = (shot, t) => {
  if (shot.startsWith('eks-')) { const e = shot.slice(4).split('+'); raka.wajah.atur({ ekspresi: e[0], buka: e[1] ? +e[1] : 0 }); shot = e[2] || 'dekat'; }
  if (shot.startsWith('pose-')) { const ps = shot.slice(5); raka.tangan.R.atur(ps); raka.tangan.L.atur(ps); shot = 'tangan'; }
  for (const k of [raka, tua]) { k.mix.setTime(t); k.o.updateMatrixWorld(true); }
  if (shot === 'tangan') { const b = raka.o.getObjectByName('FingersR'), v = new THREE.Vector3(); b.getWorldPosition(v); const off = new THREE.Vector3(-0.42, 0.12, 0.3).applyQuaternion(raka.o.quaternion); cam.position.copy(v).add(off); cam.fov = 30; cam.updateProjectionMatrix(); cam.lookAt(v); ikutKamera(); ren.render(scene, cam); return ren.domElement.toDataURL('image/jpeg', 0.92); }
  const [p, l, fov] = SHOT[shot] || SHOT.wide; cam.position.set(...p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(...l); ikutKamera();
  for (const k of [raka, tua]) k.mix.setTime(t);
  ren.render(scene, cam); return ren.domElement.toDataURL('image/jpeg', 0.92);
};
window.__ready = true;
window.__kanvas = (e) => { raka.wajah.atur(e); return raka.wajah.kanvas.toDataURL(); };
window.__dbg = () => { const out = []; tua.o.traverse((m) => { if (m.isMesh) out.push((m.isSkinnedMesh ? 'S ' : 'M ') + m.name + ' ' + (m.material.name || m.material.type) + ' vis=' + m.visible + ' tri=' + (m.geometry.index ? m.geometry.index.count / 3 : 0) + ' parent=' + m.parent.name); }); return out.join('\n'); };
// render satu frame dari spesifikasi (dipakai preview.mjs): { t, cam:[pos,look,fov], pintu, raka:{pos:[x,z,rotY], e:{...}}, tua:{...} }
window.frame = (S) => {
  if (S.pintu != null) engsel.rotation.y = S.pintu;
  for (const [nama, k] of [['raka', raka], ['tua', tua]]) { const o = S[nama]; if (!o) continue; if (o.pos) { k.o.position.set(o.pos[0], 0, o.pos[1]); k.o.rotation.y = o.pos[2]; } if (o.e) k.wajah.atur(o.e); if (o.tangan) { k.tangan.L.atur(o.tangan); k.tangan.R.atur(o.tangan); } k.o.visible = o.sembunyi ? false : true; }
  for (const k of [raka, tua]) { if (!k.rest) { k.rest = []; k.o.traverse((b) => { if (b.isBone) k.rest.push([b, b.quaternion.clone()]); }); } for (const [b, q] of k.rest) b.quaternion.copy(q); k.mix.setTime(S.t + (k === tua ? 0.7 : 0)); const tl = S[k === raka ? 'raka' : 'tua']?.tulang || {};
    for (const [n, e] of Object.entries(tl)) { const b = k.o.getObjectByName(n); if (b) b.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...e))); } k.o.updateMatrixWorld(true); }
  const [p, l, fov] = S.cam; cam.position.set(...p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(...l); ikutKamera();
  ren.render(scene, cam); return ren.domElement.toDataURL('image/jpeg', 0.9);
};
