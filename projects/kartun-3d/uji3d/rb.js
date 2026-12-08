// Uji model Rocketbox (MIT): lembar putar 4 arah + dekat wajah/tangan + daftar tulang & bentuk wajah. window.foto(nama, opsi)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const W = 1080, H = 1920;
const ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); ren.shadowMap.enabled = true; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; document.body.append(ren.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#24262d');
scene.add(new THREE.HemisphereLight('#e6ecff', '#5a4a3a', 1.5)); const d = new THREE.DirectionalLight('#fff2dc', 2.4); d.position.set(2, 4, 5); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0004; scene.add(d);
const isi = new THREE.DirectionalLight('#cfe0ff', 0.8); isi.position.set(-3, 2, 2); scene.add(isi);
const lt = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: '#6c6c70' })); lt.rotation.x = -Math.PI / 2; lt.receiveShadow = true; scene.add(lt);
const cam = new THREE.PerspectiveCamera(30, W / H, 0.02, 50);
const q = new URLSearchParams(location.search);
const G = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/aset3d/rocketbox/' + q.get('m') + '.glb');
const o = G.scene; scene.add(o);
o.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; } });
const box = new THREE.Box3().setFromObject(o); o.position.y -= box.min.y; o.updateMatrixWorld(true);
const tulang = []; o.traverse((b) => { if (b.isBone) tulang.push(b.name); });
const morf = new Set(); const mm = []; o.traverse((m) => { if (m.morphTargetDictionary) { mm.push(m); Object.keys(m.morphTargetDictionary).forEach((k) => morf.add(k)); } });
const B = (n) => o.getObjectByName(n);
const rest = []; o.traverse((b) => { if (b.isBone) rest.push([b, b.quaternion.clone()]); });
window.info = () => ({ tulang, morf: [...morf], tinggi: box.max.y - box.min.y, mesh: mm.map((m) => m.name), anim: G.animations.map((a) => a.name) });
function pose(p = {}) {
  for (const [b, qq] of rest) b.quaternion.copy(qq);
  if (p.lengan != null) for (const s of ['L', 'R']) { const b = B('Bip01_' + s + '_UpperArm') || B('Bip01 ' + s + ' UpperArm'); if (b) b.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), (s === 'L' ? 1 : -1) * p.lengan); }
  for (const m of mm) { m.morphTargetInfluences.fill(0); for (const [k, v] of Object.entries(p.wajah || {})) { const i = m.morphTargetDictionary[k]; if (i != null) m.morphTargetInfluences[i] = v; } }
  o.updateMatrixWorld(true);
}
window.posisi = (n) => { const b = B(n); return b ? b.getWorldPosition(new THREE.Vector3()).toArray() : null; };
window.foto = (opsi = {}) => {
  pose(opsi.pose || {}); o.rotation.y = opsi.ry || 0; o.updateMatrixWorld(true);
  const c = opsi.cam; let t0 = new THREE.Vector3();
  if (opsi.ke) { t0 = B(opsi.ke).getWorldPosition(new THREE.Vector3()); }
  cam.position.set(...c[0]).add(t0); cam.lookAt(new THREE.Vector3(...c[1]).add(t0)); cam.fov = c[2]; cam.updateProjectionMatrix();
  ren.render(scene, cam); return ren.domElement.toDataURL('image/jpeg', 0.92);
};
window.__ready = true;
