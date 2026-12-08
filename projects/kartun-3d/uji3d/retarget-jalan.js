// Pindahkan klip jalan/lari 100STYLE (tulang UE) ke tulang Rocketbox (Bip01). Hasil: aset3d/rocketbox/gerak/<nama>.json (klip satu siklus, di tempat) + kecepatan.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const [srcF, nama, siklusN = '2'] = window.ARG.split(',');
const T = (await L.loadAsync('/aset3d/rocketbox/male-adult-10.glb')).scene, S0 = await L.loadAsync('/aset3d/rocketbox/gerak/' + srcF + '.glb'), S = S0.scene;
T.updateMatrixWorld(true); S.updateMatrixWorld(true);
const MAP = { pelvis: 'Pelvis', spine_01: 'Spine', spine_02: 'Spine1', spine_03: 'Spine2', neck_01: 'Neck', Head: 'Head',
  clavicle_l: 'L_Clavicle', upperarm_l: 'L_UpperArm', lowerarm_l: 'L_Forearm', hand_l: 'L_Hand', clavicle_r: 'R_Clavicle', upperarm_r: 'R_UpperArm', lowerarm_r: 'R_Forearm', hand_r: 'R_Hand',
  thigh_l: 'L_Thigh', calf_l: 'L_Calf', foot_l: 'L_Foot', ball_l: 'L_Toe0', thigh_r: 'R_Thigh', calf_r: 'R_Calf', foot_r: 'R_Foot', ball_r: 'R_Toe0' };
// arah tulang → anak (untuk koreksi arah); [sumberAnak, targetAnak]
const ARAH = { upperarm_l: ['lowerarm_l', 'L_Forearm'], lowerarm_l: ['hand_l', 'L_Hand'], hand_l: ['middle_01_l', 'L_Finger2'], upperarm_r: ['lowerarm_r', 'R_Forearm'], lowerarm_r: ['hand_r', 'R_Hand'], hand_r: ['middle_01_r', 'R_Finger2'],
  clavicle_l: ['upperarm_l', 'L_UpperArm'], clavicle_r: ['upperarm_r', 'R_UpperArm'], thigh_l: ['calf_l', 'L_Calf'], calf_l: ['foot_l', 'L_Foot'], foot_l: ['ball_l', 'L_Toe0'], thigh_r: ['calf_r', 'R_Calf'], calf_r: ['foot_r', 'R_Foot'], foot_r: ['ball_r', 'R_Toe0'], neck_01: ['Head', 'Head'] };
const sb = (n) => S.getObjectByName(n), tb = (n) => T.getObjectByName('Bip01_' + n);
const wq = (o) => o.getWorldQuaternion(new THREE.Quaternion()), wp = (o) => o.getWorldPosition(new THREE.Vector3());
const bindS = {}, bindT = {}; for (const [s, t] of Object.entries(MAP)) { bindS[s] = wq(sb(s)); bindT[s] = wq(tb(t)); }
var bindDirs = {}; const restT = new Map(); T.traverse((b) => { if (b.isBone) restT.set(b, [b.quaternion.clone(), b.position.clone()]); });
const mix = new THREE.AnimationMixer(S), act = mix.clipAction(S0.animations[0]); act.play();
const dur = S0.animations[0].duration, FPS = 30, N = Math.floor(dur * FPS);
const set = (t) => { act.time = t; mix.update(0); S.updateMatrixWorld(true); };
// 1. lintasan akar & tinggi kaki
const root = sb('root'), rec = [];
for (let i = 0; i < N; i++) { set(i / FPS); rec.push({ r: wp(root), p: wp(sb('pelvis')), bl: wp(sb('ball_l')).y, fl: wp(sb('foot_l')) }); }
const hd = (i) => { const a = rec[Math.max(0, i - 3)].p, b = rec[Math.min(N - 1, i + 3)].p; return [Math.atan2(b.x - a.x, b.z - a.z), Math.hypot(b.x - a.x, b.z - a.z) / (6 / FPS)]; };
// 2. kontak kaki kiri: tumit (foot_l) paling rendah lokal
const tumit = rec.map((r) => r.fl.y), kontak = []; for (let i = 5; i < N - 5; i++) { if (tumit[i] <= Math.min(...tumit.slice(i - 5, i + 6)) && tumit[i] < Math.min(...tumit) + 0.03) kontak.push(i); }
// pilih jendela 'siklusN' siklus dengan arah paling lurus & kecepatan stabil
let best = null; const k = +siklusN;
for (let j = 0; j + k < kontak.length; j++) { const a = kontak[j], b = kontak[j + k]; if (b - a < 20 || b - a > 160) continue; let dev = 0; const h0 = hd(a)[0], sp = []; for (let i = a; i <= b; i++) { const [h, v] = hd(i); dev = Math.max(dev, Math.abs(Math.atan2(Math.sin(h - h0), Math.cos(h - h0)))); sp.push(v); }
  const vm = sp.reduce((x, y) => x + y) / sp.length, vs = Math.sqrt(sp.reduce((x, y) => x + (y - vm) ** 2, 0) / sp.length); const sc = dev + vs / vm; if (vm > 0.4 && (!best || sc < best.sc)) best = { a, b, sc, vm, dev }; }
const { a, b } = best; const ah = Math.atan2(rec[b].p.x - rec[a].p.x, rec[b].p.z - rec[a].p.z), jarak = Math.hypot(rec[b].p.x - rec[a].p.x, rec[b].p.z - rec[a].p.z);
const skala = wp(tb('Pelvis')).y / wp(sb('pelvis')).y;
const Ry = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -ah);   // putar supaya arah jalan = +Z
// 3. bake
const names = Object.values(MAP).map((n) => 'Bip01_' + n), tracksQ = Object.fromEntries(names.map((n) => [n, []])), posP = [], times = [];
const pv = tb('Pelvis'), pvPar = pv.parent;
for (let i = a; i <= b; i++) { const u = (i - a) / (b - a); set(i / FPS);
  for (const [b2, [q, p]] of restT) { b2.quaternion.copy(q); b2.position.copy(p); } T.updateMatrixWorld(true);
  // posisi panggul: relatif garis lurus antara awal & akhir (di tempat), diskala
  const lin = rec[a].p.clone().lerp(rec[b].p, u), off = wp(sb('pelvis')).sub(lin).applyQuaternion(Ry).multiplyScalar(skala); off.y = wp(sb('pelvis')).y * skala;
  const pw = new THREE.Vector3(off.x, off.y, off.z); pv.position.copy(pvPar.worldToLocal(pw.clone()));
  for (const [s, t] of Object.entries(MAP)) { const bt = tb(t); bt.updateWorldMatrix(true, false);
    const dS = wq(sb(s)).multiply(bindS[s].clone().invert()); const dR = Ry.clone().multiply(dS);   // perubahan dunia (sudah diputar ke +Z)
    let qw = dR.multiply(bindT[s]);
    const ar = ARAH[s]; if (ar) { const sDir = wp(sb(ar[0])).sub(wp(sb(s))).applyQuaternion(Ry).normalize(); const tc = T.getObjectByName('Bip01_' + ar[1]) || tb(ar[1]);
      // arah anak target dengan qw: arah bind dari tulang ke anak, diputar
      const bindDir = (bindDirs[t] ||= wp(tc).sub(wp(bt)).normalize().applyQuaternion(wq(bt).invert())); const cur = bindDir.clone().applyQuaternion(qw); qw = new THREE.Quaternion().setFromUnitVectors(cur, sDir).multiply(qw); }
    const par = wq(bt.parent); bt.quaternion.copy(par.invert().multiply(qw)); bt.updateWorldMatrix(false, true); }
  for (const n of names) tracksQ[n].push(...T.getObjectByName(n).quaternion.toArray()); posP.push(...pv.position.toArray()); times.push((i - a) / FPS); }

const tracks = names.map((n) => new THREE.QuaternionKeyframeTrack(n + '.quaternion', times, tracksQ[n])); tracks.push(new THREE.VectorKeyframeTrack('Bip01_Pelvis.position', times, posP));
const clip = new THREE.AnimationClip(nama, (b - a) / FPS, tracks);
window.__file = { ['aset3d/rocketbox/gerak/' + nama + '.json']: JSON.stringify({ sumber: srcF + ' (100STYLE, CC-BY 4.0, Ian Mason)', kecepatan: +(jarak * skala / ((b - a) / FPS)).toFixed(3), klip: THREE.AnimationClip.toJSON(clip) }) };
window.__hasil = { a, b, siklus: k, detik: (b - a) / FPS, kecepatan: jarak * skala / ((b - a) / FPS), dev: best.dev, skala, kontak: kontak.length };
window.__ready = true;
