import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const G = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('/aset3d/rocketbox/' + window.ARG + '.glb');
window.__file = {}; const seen = new Set();
G.scene.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) { if (!m.map || seen.has(m.name)) continue; seen.add(m.name); const im = m.map.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); window.__file[window.ARG + '-' + m.name + '.jpg'] = c.toDataURL('image/jpeg', 0.85); } });
window.__hasil = [...seen]; window.__ready = true;
