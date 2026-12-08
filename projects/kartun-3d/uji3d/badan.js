// Uji badan tokoh: deretan model + dekat tangan/HP. window.foto(nama)
import * as THREE from 'three';
import { buatTokoh, terapkan } from '../film/tokoh3d.js';
const W = 1080, H = 1920;
const ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); ren.shadowMap.enabled = true; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.ACESFilmicToneMapping; document.body.append(ren.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a2c34');
scene.add(new THREE.HemisphereLight('#dfe6ff', '#5a4a3a', 1.6)); const d = new THREE.DirectionalLight('#fff2dc', 2.2); d.position.set(2, 4, 5); d.castShadow = true; d.shadow.bias = -0.0005; d.shadow.normalBias = 0.03; d.shadow.mapSize.set(2048, 2048); scene.add(d);
const lt = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: '#777' })); lt.rotation.x = -Math.PI / 2; lt.receiveShadow = true; scene.add(lt);
const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 50);
const q = new URLSearchParams(location.search), models = (q.get('m') || 'casual,kemeja,panjang').split(',');
const T = [];
for (const [i, m] of models.entries()) { const t = await buatTokoh(scene, { model: m, aksesori: JSON.parse(q.get('a') || '[]')[i] || [], badan: JSON.parse(q.get('b') || '[]')[i], warna: { Skin: '#c98e5c', Shirt: '#8fb8d8', Pants: '#3a3f4a', ...(window.__warna?.[i] || JSON.parse(q.get('w') || '[]')[i] || {}) } }); T.push(t); }
const st = (i, x) => ({ anim: 'Idle', t: 1.2, pos: [x, 0, 0], ...(window.__st || {}) });
window.foto = (nama, extra = {}) => {
  window.__st = extra.st; const n = T.length;
  T.forEach((t, i) => terapkan(t, { ...st(i, (i - (n - 1) / 2) * 0.9), ...(extra.st || {}), ...(extra.per?.[i] || {}) }));
  const c = extra.cam || [[0, 1.0, 6.5], [0, 0.95, 0], 30]; if (extra.tangan) { const p = T[0].o.getObjectByName('Palm' + (extra.tangan[0] || 'R')).getWorldPosition(new THREE.Vector3()); cam.position.set(p.x + extra.tangan[1], p.y + extra.tangan[2], p.z + extra.tangan[3]); cam.lookAt(p); } else { cam.position.set(...c[0]); cam.lookAt(...c[1]); } cam.fov = c[2]; cam.updateProjectionMatrix();
  ren.render(scene, cam); return ren.domElement.toDataURL('image/jpeg', 0.9);
};
window.__ready = true;
