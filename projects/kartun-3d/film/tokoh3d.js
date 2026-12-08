// Tokoh 3D (Quaternius CC0 + wajah/tangan dari rapi3d.js): muat, warnai, pose lengan dengan IK, HP di tangan, tengok kepala.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { pasangWajah, pasangTangan } from './rapi3d.js';

const MODEL = { casual: '/aset3d/animatedmen__Smooth_Male_Casual.glb', kemeja: '/aset3d/animatedmen__Smooth_Male_Shirt.glb', panjang: '/aset3d/animatedmen__Smooth_Male_LongSleeve.glb', jas: '/aset3d/animatedmen__Smooth_Male_Suit.glb', wanita: '/aset3d/animatedwomen__Smooth_Female_Casual.glb' };
const cache = {};
function polos(geo) {   // atribut terkuantisasi (meshopt) → Float32 supaya bisa digabung & dihaluskan
  const g = new THREE.BufferGeometry(); g.setIndex(geo.index ? Array.from(geo.index.array) : null);
  for (const [n, a] of Object.entries(geo.attributes)) { const arr = n === 'skinIndex' ? new Uint16Array(a.count * a.itemSize) : new Float32Array(a.count * a.itemSize); for (let i = 0; i < a.count; i++) for (let k = 0; k < a.itemSize; k++) arr[i * a.itemSize + k] = a.getComponent(i, k); g.setAttribute(n, new THREE.BufferAttribute(arr, a.itemSize)); }
  for (const gr of geo.groups) g.addGroup(gr.start, gr.count, gr.materialIndex); return g; }
export async function muat(jenis) {
  if (cache[jenis]) return cache[jenis];
  const G = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(MODEL[jenis]);
  G.scene.traverse((m) => { if (m.isSkinnedMesh) { const g0 = polos(m.geometry); g0.deleteAttribute('normal'); const g = mergeVertices(g0, 1e-4); g.computeVertexNormals(); m.geometry = g; } });
  return (cache[jenis] = G);
}
const v3 = () => new THREE.Vector3();

// def = { model, warna: {Shirt:..}, wajah: {kulit, alis, iris, tua, mulutTempel}, tinggi }
export async function buatTokoh(scene, def) {
  const G = await muat(def.model || 'casual');
  const o = SU.clone(G.scene); const box3 = new THREE.Box3().setFromObject(o); o.scale.setScalar((def.tinggi || 1.72) / (box3.max.y - box3.min.y));
  const mats = [];
  o.traverse((m) => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.material = m.material.clone(); const c = def.warna?.[m.material.name]; if (c === 'sembunyi') m.visible = false; else if (c) m.material.color.set(c); m.material.roughness = 0.75; mats.push(m.material); } });
  scene.add(o);
  const mix = new THREE.AnimationMixer(o), aksi = {};
  for (const c of G.animations) aksi[c.name.replace(/^(Man|Female)_/, '')] = mix.clipAction(c);
  const T = { o, mix, aksi, def, mats, anim: null };
  setAnim(T, 'Idle', 0.5); o.updateMatrixWorld(true);
  T.wajah = pasangWajah(o, { kulit: def.warna?.Skin, ...(def.wajah || {}) });
  T.tangan = pasangTangan(o, { kulit: def.warna?.Skin });
  o.traverse((m) => { m.frustumCulled = false; });   // rambut/kulit tidak boleh 'hilang': batas bawaan SkinnedMesh dihitung dari pose awal
  T.rest = []; o.traverse((b) => { if (b.isBone) T.rest.push([b, b.quaternion.clone(), b.position.clone()]); });
  // HP (dipasang di telapak kanan saat dipakai)
  const hp = new THREE.Group(), badan = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.15, 0.009), new THREE.MeshStandardMaterial({ color: '#1c1f26', roughness: 0.4 }));
  const layar = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.138), new THREE.MeshBasicMaterial({ color: '#cfe6ff' })); layar.position.z = 0.0047; hp.add(badan, layar);
  const tR = T.tangan.R; hp.position.set(-0.01, 0.046, tR.sp * 0.0215); hp.rotation.z = Math.PI / 2; if (tR.sp < 0) hp.rotation.y = Math.PI; hp.visible = false; tR.akar.add(hp); T.hp = hp; T.hpLayar = layar;
  return T;
}
export function setAnim(T, nama, t) {
  const a = T.aksi[nama] || T.aksi.Idle;
  T.mix.stopAllAction(); a.reset().play(); T.anim = a;   // selalu ulang: tanpa ini pose bisa bergeser antar shot
  T.mix.setTime(t);
}
// ---- pose ----
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
function arahkan(bone, child, target) {   // putar tulang supaya arah ke anaknya menunjuk target (dunia)
  bone.updateWorldMatrix(true, true); const P = bone.getWorldPosition(v3()), C = child.getWorldPosition(v3());
  const cur = C.sub(P).normalize(), want = target.clone().sub(P).normalize(); if (cur.dot(want) > 0.99999) return;
  const qw = _q.setFromUnitVectors(cur, want), bw = bone.getWorldQuaternion(new THREE.Quaternion()), pw = bone.parent.getWorldQuaternion(new THREE.Quaternion());
  bone.quaternion.copy(pw.invert().multiply(qw.multiply(bw))); bone.updateWorldMatrix(false, true);
}
// IK dua tulang: tangan (Palm) ke titik target; pole = arah siku (dunia)
export function ikLengan(T, sisi, target, pole) {
  const o = T.o, ua = o.getObjectByName('UpperArm' + sisi), la = o.getObjectByName('LowerArm' + sisi), pa = o.getObjectByName('Palm' + sisi);
  o.updateMatrixWorld(true);
  const S = ua.getWorldPosition(v3()), E0 = la.getWorldPosition(v3()), H0 = pa.getWorldPosition(v3());
  const a = S.distanceTo(E0), b = E0.distanceTo(H0); let d = target.clone().sub(S); const D = Math.min(d.length(), (a + b) * 0.995); d.normalize();
  const x = (a * a - b * b + D * D) / (2 * D), h = Math.sqrt(Math.max(0, a * a - x * x));
  const pp = pole.clone().sub(d.clone().multiplyScalar(pole.dot(d))).normalize();
  const E = S.clone().addScaledVector(d, x).addScaledVector(pp, h), H = S.clone().addScaledVector(d, D);
  arahkan(ua, la, E); arahkan(la, pa, H);
}
// putar telapak: arah jari ke 'jari' (dunia), sisi telapak menghadap 'muka' (dunia)
export function aturTelapak(T, sisi, jari, muka) {
  const tg = T.tangan[sisi], pa = T.o.getObjectByName('Palm' + sisi); pa.updateWorldMatrix(true, true);
  const qa = tg.akar.getWorldQuaternion(new THREE.Quaternion());
  const Y = new THREE.Vector3(0, 1, 0).applyQuaternion(qa), Z = new THREE.Vector3(0, 0, tg.sp).applyQuaternion(qa);
  const y2 = jari.clone().normalize(), z2 = muka.clone().sub(y2.clone().multiplyScalar(muka.dot(y2))).normalize();
  const m1 = new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(Y, Z), Y, Z), m2 = new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y2, z2), y2, z2);
  const qw = new THREE.Quaternion().setFromRotationMatrix(m2).multiply(new THREE.Quaternion().setFromRotationMatrix(m1).invert());
  const bw = pa.getWorldQuaternion(new THREE.Quaternion()), pw = pa.parent.getWorldQuaternion(new THREE.Quaternion());
  pa.quaternion.copy(pw.invert().multiply(qw.multiply(bw))); pa.updateWorldMatrix(false, true);
}
// keadaan per frame: st = { anim, t, pos:[x,z,rot], eks, buka, kedip, lihat:[x,y], tengok (rad), tunduk (rad), tangan, hp, gemetar }
export function terapkan(T, st) {
  for (const [b, q, p] of T.rest) { b.quaternion.copy(q); b.position.copy(p); }
  T.o.position.set(st.pos[0], st.naik || 0, st.pos[1]); T.o.rotation.y = st.pos[2] || 0;
  setAnim(T, st.anim || 'Idle', st.t);
  T.o.updateMatrixWorld(true);
  const head = T.o.getObjectByName('Head'), neck = T.o.getObjectByName('Neck');
  const yaw = (st.tengok || 0), pitch = (st.tunduk || 0) + (st.gemetar ? Math.sin(st.t * 40) * 0.01 : 0);
  if (yaw || pitch) { const e = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * 0.6, yaw * 0.5, 0)); head.quaternion.multiply(e); neck.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * 0.4, yaw * 0.5, 0))); }
  T.o.updateMatrixWorld(true);
  const fwd = new THREE.Vector3(Math.sin(T.o.rotation.y), 0, Math.cos(T.o.rotation.y)), kanan = new THREE.Vector3(-fwd.z, 0, fwd.x);   // kanan tokoh
  const dada = T.o.getObjectByName('Torso').getWorldPosition(v3());
  // lengan santai: siku sedikit menekuk (bukan lurus kaku); saat bicara tangan bebas ikut bergerak (gestur)
  if (['Idle', 'Standing'].includes(st.anim || 'Idle') && st.lengan !== false) {
    const g = st.bicara || 0;
    for (const sisi of ['L', 'R']) {
      if (sisi === 'R' && (st.hp || st.tunjuk)) continue;
      const luar = kanan.clone().multiplyScalar(sisi === 'R' ? 1 : -1), H = T.o.getObjectByName('Palm' + sisi).getWorldPosition(v3());
      const aktif = sisi === (st.hp || st.tunjuk ? 'L' : 'R') ? g : g * 0.35, w = (st.t || 0) * 2.2 + (sisi === 'L' ? 0 : 1.9);
      const gs = aktif * (0.55 + 0.45 * Math.sin(w));
      const tgt = H.clone().addScaledVector(fwd, 0.07 + gs * 0.2).add(new THREE.Vector3(0, 0.045 + gs * 0.24 + aktif * 0.03 * Math.sin(w * 1.7), 0)).addScaledVector(luar, -0.03 + gs * 0.02);
      ikLengan(T, sisi, tgt, new THREE.Vector3(0, -0.3, 0).addScaledVector(fwd, -1).addScaledVector(luar, 0.12));
    }
  }
  if (st.hp) {   // HP di tangan kanan, di depan dada, layar menghadap muka
    const leher = neck.getWorldPosition(v3()); const tgt = leher.clone().addScaledVector(fwd, 0.3).addScaledVector(kanan, 0.12).add(new THREE.Vector3(0, -0.27 + (st.hpTinggi ?? 0) + (st.gemetar ? Math.sin(st.t * 37) * 0.006 : 0), 0));
    ikLengan(T, 'R', tgt, new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.5).addScaledVector(fwd, -0.8));
    const muka = head.getWorldPosition(v3()).sub(tgt).normalize();
    aturTelapak(T, 'R', kanan.clone().multiplyScalar(-0.85).add(new THREE.Vector3(0, 0.2, 0)).addScaledVector(fwd, 0.15), muka);
  }
  if (st.tunjuk) {   // menunjuk ke titik dunia
    const sh = T.o.getObjectByName('UpperArmR').getWorldPosition(v3()), d = new THREE.Vector3(...st.tunjuk).sub(sh).normalize();
    ikLengan(T, 'R', sh.clone().addScaledVector(d, 0.55), new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.5));
    aturTelapak(T, 'R', d, new THREE.Vector3(0, -1, 0));
  }
  T.hp.visible = !!st.hp; if (st.hp) T.hpLayar.material.color.set(st.hpNyala === false ? '#111318' : '#cfe6ff');
  const pose = st.hp ? 'hp' : st.tunjuk ? 'tunjuk' : st.tangan || 'santai';
  if (T._pose !== pose) { T.tangan.R.atur(pose); T.tangan.L.atur(st.tanganKiri || (pose === 'tunjuk' || pose === 'hp' ? 'santai' : pose)); T._pose = pose; }
  T.wajah.atur({ ekspresi: st.eks || 'datar', buka: Math.round((st.buka || 0) * 20) / 20, kedip: st.kedip || 0, lihat: st.lihat || [0, 0], air: st.air ? 1 : 0 });
  T.o.visible = !st.hilang;
  T.o.updateMatrixWorld(true);
}
export function transparan(T, a) { for (const m of T.mats) { m.transparent = a < 1; m.opacity = a; } T.o.traverse((m) => { if (m.isMesh && !T.mats.includes(m.material)) { m.material.transparent = a < 1 || m.material.transparent; m.material.opacity = a; } }); }
