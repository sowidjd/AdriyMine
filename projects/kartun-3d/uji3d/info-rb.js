import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const out = {};
for (const f of window.ARG.split(',')) { const G = await L.loadAsync('/aset3d/rocketbox/' + f); const bones = [], mats = new Set(), meshes = [];
  G.scene.traverse((o) => { if (o.isBone) bones.push(o.name); if (o.isMesh) { meshes.push(o.name + ':' + (o.morphTargetDictionary ? Object.keys(o.morphTargetDictionary).length : 0)); [].concat(o.material).forEach((m) => mats.add(m.name + (m.map ? '(tex)' : ''))); } });
  out[f] = { bones: bones.join(' '), mats: [...mats], meshes, anims: G.animations.map((a) => a.name + ' ' + a.duration.toFixed(1) + 's ' + a.tracks.length + 'tr ' + a.tracks.slice(0, 4).map((t) => t.name).join('|')) }; }
window.__hasil = out; window.__ready = true;
