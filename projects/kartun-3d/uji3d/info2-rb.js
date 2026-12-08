import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const G = await L.loadAsync('/aset3d/rocketbox/male-adult-10.glb'); const o = G.scene; o.updateMatrixWorld(true);
const P = (n) => o.getObjectByName(n).getWorldPosition(new THREE.Vector3()).toArray().map((x) => +x.toFixed(3));
let morf = []; o.traverse((m) => { if (m.morphTargetDictionary && !morf.length) morf = Object.keys(m.morphTargetDictionary); });
const S = await L.loadAsync('/aset3d/rocketbox/gerak/Neutral_FW.glb'); const s = S.scene; s.updateMatrixWorld(true);
const Q = (n) => s.getObjectByName(n).getWorldPosition(new THREE.Vector3()).toArray().map((x) => +x.toFixed(3));
const box = new THREE.Box3().setFromObject(o), box2 = new THREE.Box3().setFromObject(s);
window.__hasil = { rb: { Lth: P('Bip01_L_Thigh'), Rth: P('Bip01_R_Thigh'), toe: P('Bip01_L_Toe0'), foot: P('Bip01_L_Foot'), head: P('Bip01_Head'), hand: P('Bip01_L_Hand'), pelvis: P('Bip01_Pelvis'), box: [box.min.toArray(), box.max.toArray()] },
  ue: { Lth: Q('thigh_l'), Rth: Q('thigh_r'), ball: Q('ball_l'), foot: Q('foot_l'), head: Q('Head'), hand: Q('hand_l'), pelvis: Q('pelvis'), root: Q('root'), box: [box2.min.toArray(), box2.max.toArray()], rootScale: s.getObjectByName('root').getWorldScale(new THREE.Vector3()).toArray() }, morf: morf.join(' ') };
window.__ready = true;
