// Lembar uji tokoh Rocketbox di mesin film (tokohrb.js). ARG = nama-lembar. Hasil: <nama>.jpg (petak 4 kolom).
import * as THREE from 'three';
import { buatTokoh, terapkan } from '../film/tokoh3d.js';
const W = 540, H = 720, ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); ren.shadowMap.enabled = true; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.NeutralToneMapping;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a2d34');
scene.add(new THREE.HemisphereLight('#e8eeff', '#5a4a3a', 1.4)); const d = new THREE.DirectionalLight('#fff2dc', 2.6); d.position.set(1.5, 4, 3); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0003; scene.add(d);
const isi = new THREE.DirectionalLight('#cfe0ff', 0.9); isi.position.set(-3, 2, 2); scene.add(isi);
const lt = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#77777c' })); lt.rotation.x = -Math.PI / 2; lt.receiveShadow = true; scene.add(lt);
for (let i = 0; i < 9; i++) { const g = new THREE.Mesh(new THREE.BoxGeometry(30, 0.003, 0.003), new THREE.MeshBasicMaterial({ color: '#ffcc33' })); g.position.set(0, i * 0.2125, -0.6); g.visible = false; g.name = 'garis'; scene.add(g); }
const kursi = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: '#6b4a30' })); kursi.position.set(0, 0.225, -0.22); kursi.castShadow = true; kursi.visible = false; scene.add(kursi);
const cam = new THREE.PerspectiveCamera(30, W / H, 0.02, 50);
const C = document.createElement('canvas'); const gC = C.getContext('2d');
const DEF = { raka: { rb: 'male-adult-10', tinggi: 1.7 }, kantor: { rb: 'male-adult-10', tinggi: 1.7, ganti: [{ hue: [0.94, 0.04], satMin: 0.3, ke: '#2c3e5c' }] },
  tua: { rb: 'male-adult-10', tinggi: 1.68, uban: 1, kerut: { kuat: 1 }, wajahDasar: { AU_11_NasolabialDeepener: 0.6, AU_41_LidDroop: 0.25, AK_30_MouthFrownLeft: 0.12, AK_31_MouthFrownRight: 0.12 }, ganti: [{ hue: [0.94, 0.04], satMin: 0.3, ke: '#4a4a3e' }] }, bima: { rb: 'business-male-02', tinggi: 1.72 }, p1: { rb: 'female-adult-03', tinggi: 1.58, wanita: true }, hijab: { rb: 'female-adult-06', tinggi: 1.58, wanita: true }, m01: { rb: 'male-adult-01' }, m02: { rb: 'male-adult-02' }, m09: { rb: 'male-adult-09' }, m08: { rb: 'male-adult-08' }, bm02: { rb: 'business-male-02' }, bm06: { rb: 'business-male-06' }, f05: { rb: 'female-adult-05', wanita: true }, bf03: { rb: 'business-female-03', wanita: true } };
const tok = {}; for (const [k, v] of Object.entries(DEF)) { tok[k] = await buatTokoh(scene, v); tok[k].o.visible = false; }
const kep = (T) => T.o.getObjectByName('Head').getWorldPosition(new THREE.Vector3());
const L = {
  badan: [['raka depan', 'raka', {}, 'badan', 0], ['raka samping', 'raka', {}, 'badan', 1.5708], ['raka belakang', 'raka', {}, 'badan', 3.1416], ['raka 3/4', 'raka', {}, 'badan', 0.6],
    ['tua depan', 'tua', {}, 'badan', 0], ['kantor depan', 'kantor', {}, 'badan', 0], ['bima depan', 'bima', {}, 'badan', 0], ['p1 depan', 'p1', {}, 'badan', 0]],
  gerak: [['jalan 0', 'raka', { anim: 'Walk', jarak: 0 }, 'badan', 1.5708], ['jalan 1/4', 'raka', { anim: 'Walk', jarak: 0.33 }, 'badan', 1.5708], ['jalan 1/2', 'raka', { anim: 'Walk', jarak: 0.66 }, 'badan', 1.5708], ['jalan 3/4', 'raka', { anim: 'Walk', jarak: 1.0 }, 'badan', 1.5708],
    ['lari 0', 'raka', { anim: 'Run', jarak: 0 }, 'badan', 1.5708], ['lari 1/2', 'raka', { anim: 'Run', jarak: 0.66 }, 'badan', 1.5708], ['jalan depan', 'raka', { anim: 'Walk', jarak: 0.5 }, 'badan', 0], ['lari depan', 'raka', { anim: 'Run', jarak: 0.4 }, 'badan', 0],
    ['duduk samping', 'raka', { anim: 'Sitting', kursi: 1 }, 'badan', 1.5708], ['duduk depan', 'raka', { anim: 'Sitting', kursi: 1 }, 'badan', 0.3], ['duduk HP', 'raka', { anim: 'Sitting', hp: true, kursi: 1 }, 'badan', 0.5], ['berdiri HP', 'raka', { hp: true }, 'badan', 0.5],
    ['telepon', 'raka', { aksi: { jenis: 'telepon', u: 1.5 } }, 'badan', 0.6], ['garuk', 'bima', { aksi: { jenis: 'garuk', u: 0.9 } }, 'badan', 0.4], ['bicara', 'raka', { bicara: 1, buka: 0.4 }, 'badan', 0.3], ['menguap duduk', 'raka', { anim: 'Sitting', kursi: 1, aksi: { jenis: 'menguap', u: 1.0 } }, 'badan', 0.3]],
  wajah: ['datar', 'senang', 'sedih', 'kaget', 'curiga', 'takut', 'cemas', 'marah', 'tertawa'].map((e) => ['raka ' + e, 'raka', { eks: e }, 'wajah', 0.25]).concat([['bicara a', 'raka', { buka: 0.45 }, 'wajah', 0.25], ['kedip', 'raka', { kedip: 1 }, 'wajah', 0.25], ['tua sedih', 'tua', { eks: 'sedih' }, 'wajah', 0.25], ['tua curiga', 'tua', { eks: 'curiga' }, 'wajah', 0.25], ['bima kaget', 'bima', { eks: 'kaget' }, 'wajah', 0.25], ['p1 senang', 'p1', { eks: 'senang' }, 'wajah', 0.25], ['raka sedih air', 'raka', { eks: 'sedih', air: 1 }, 'wajah', 0.25]]),
  jajar: ['tua', 'm01', 'm02', 'm09', 'm08', 'bm02', 'bm06', 'bima', 'hijab', 'f05', 'bf03', 'p1'].map((k) => [k, k, { eks: 'datar' }, 'wajah', 0.25]),
  visem: ['AA_VI_10_aa', 'AA_VI_11_E', 'AA_VI_12_I', 'AA_VI_13_O', 'AA_VI_14_U', 'AA_VI_01_PP', 'AK_25_JawOpen'].map((m) => [m, 'tua', { eks: 'curiga', morf: { [m]: 0.85 } }, 'wajah', 0.25]).concat([['tua curiga bicara', 'tua', { eks: 'curiga', buka: 0.4, t: 3 }, 'wajah', 0.25]]),
  hp: [['tua dekat', 'tua', { eks: 'sedih' }, 'wajah', 0.25], ['HP dekat', 'raka', { hp: true }, 'tangan', 0.5], ['HP dekat 2', 'raka', { hp: true }, 'tangan', -0.5], ['duduk HP dekat', 'raka', { anim: 'Sitting', hp: true, kursi: 1 }, 'tangan', 0.5], ['telepon dekat', 'raka', { aksi: { jenis: 'telepon', u: 1.5 } }, 'wajah', 1.2]],
};
const daftar = L[window.ARG] || L.badan, kol = 4, bar = Math.ceil(daftar.length / kol); C.width = W * kol; C.height = (H + 34) * bar; gC.fillStyle = '#fff'; gC.fillRect(0, 0, C.width, C.height); gC.font = '24px sans-serif';
for (const [i, [judul, k, st, jenis, ry]] of daftar.entries()) {
  for (const T of Object.values(tok)) T.o.visible = false; const T = tok[k]; T.o.visible = true; kursi.visible = !!st.kursi;
  terapkan(T, { pos: [0, 0, ry], t: 3, ...st }); scene.traverse((m) => { if (m.name === 'garis') m.visible = jenis === 'badan'; });
  const h = kep(T);
  if (jenis === 'badan') { cam.fov = 30; cam.position.set(0, 0.9, 4.6); cam.lookAt(0, 0.88, 0); }
  else if (jenis === 'wajah') { cam.fov = 22; cam.position.set(h.x, h.y + 0.02, h.z + 0.75); cam.lookAt(h.x, h.y - 0.01, h.z); }
  else { const hd = T.B('R_Hand').getWorldPosition(new THREE.Vector3()); cam.fov = 26; cam.position.set(hd.x + 0.15, hd.y + 0.25, hd.z + 0.9); cam.lookAt(hd); }
  cam.aspect = W / H; cam.updateProjectionMatrix(); ren.render(scene, cam);
  const x = (i % kol) * W, y = Math.floor(i / kol) * (H + 34); gC.drawImage(ren.domElement, x, y); gC.fillStyle = '#000'; gC.fillText(judul, x + 8, y + H + 26);
}
window.__file = { ['lembar-' + window.ARG + '.jpg']: C.toDataURL('image/jpeg', 0.85) }; window.__hasil = 'ok'; window.__ready = true;
