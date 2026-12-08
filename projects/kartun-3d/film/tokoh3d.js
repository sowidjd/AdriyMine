// Tokoh 3D (Quaternius CC0 + wajah/tangan dari rapi3d.js): muat, warnai, pose lengan dengan IK, HP di tangan, tengok kepala.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { pasangWajah, pasangTangan } from './rapi3d.js';
import { buatTokohRB, terapkanRB } from './tokohrb.js';

const MODEL = { casual: '/aset3d/animatedmen__Smooth_Male_Casual.glb', kemeja: '/aset3d/animatedmen__Smooth_Male_Shirt.glb', panjang: '/aset3d/animatedmen__Smooth_Male_LongSleeve.glb', jas: '/aset3d/animatedmen__Smooth_Male_Suit.glb', wanita: '/aset3d/animatedwomen__Smooth_Female_Casual.glb',
  wanitaGaun: '/aset3d/animatedwomen__Smooth_Female_Dress.glb', wanitaTank: '/aset3d/animatedwomen__Smooth_Female_TankTop.glb', wanitaAlt: '/aset3d/animatedwomen__Smooth_Female_Alternative.glb' };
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
// koreksi proporsi badan model aset (tulang: sumbu y = panjang tulang). Nilai anak = koreksi relatif terhadap induknya.
// [x, y, z] dikalikan ke skala tulang setelah animasi. Lihat ATURAN-KARAKTER.md bagian 1 (A) & riwayat.
export const SKALA_PRIA = {};
export const SKALA_WANITA = {};
export async function buatTokoh(scene, def) {
  if (def.rb) return buatTokohRB(scene, def);   // tokoh Rocketbox (lulus aturan karakter lebih baik)
  const G = await muat(def.model || 'casual');
  const o = SU.clone(G.scene); const box3 = new THREE.Box3().setFromObject(o); o.scale.setScalar((def.tinggi || 1.72) / (box3.max.y - box3.min.y));
  const mats = [];
  o.traverse((m) => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.material = m.material.clone(); const c = def.warna?.[m.material.name]; if (c === 'sembunyi') m.visible = false; else if (c) m.material.color.set(c); m.material.roughness = 0.75; mats.push(m.material); } });
  scene.add(o);
  const mix = new THREE.AnimationMixer(o), aksi = {};
  for (const c of G.animations) aksi[c.name.replace(/^(Man|Female)_/, '')] = mix.clipAction(c);
  const T = { o, mix, aksi, def, mats, anim: null };
  { const wn = (def.model || '').startsWith('wanita'), K = { ...(wn ? SKALA_WANITA : SKALA_PRIA), ...(def.badan || {}) };
    T.skala = Object.entries(K).map(([n, v]) => [o.getObjectByName(n), ...v]).filter((a) => a[0]); }
  setAnim(T, 'Idle', 0.5); o.updateMatrixWorld(true);
  const wanita = (def.model || '').startsWith('wanita');
  // kepala sedikit lebih besar (proporsi kartun modern: lebih ramah & ekspresif, bukan 'manekin')
  const headB = o.getObjectByName('Head'); if (def.kepala) { headB.scale.setScalar(def.kepala); o.updateMatrixWorld(true); }
  T.wajah = pasangWajah(o, { kulit: def.warna?.Skin, wanita, ...(def.wajah || {}) });
  if (!wanita && def.jakun !== false) {   // jakun kecil di leher pria
    const nk = o.getObjectByName('Neck'), kulitM = mats.find((m) => m.name === 'Skin'); const j = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), kulitM); j.scale.set(1, 1.5, 0.7);
    const fw = new THREE.Vector3(0, 0, 1), np = nk.getWorldPosition(v3()), hp0 = headB.getWorldPosition(v3()); const pos = np.clone().lerp(hp0, 0.3).addScaledVector(fw, 0.05);
    nk.attach(j); j.position.copy(nk.worldToLocal(pos.clone())); T.jakun = j; }
  T.tangan = pasangTangan(o, { kulit: def.warna?.Skin });
  o.traverse((m) => { m.frustumCulled = false; });   // rambut/kulit tidak boleh 'hilang': batas bawaan SkinnedMesh dihitung dari pose awal
  pasangAksesori(T, def.aksesori || []);
  T.rest = []; o.traverse((b) => { if (b.isBone) T.rest.push([b, b.quaternion.clone(), b.position.clone()]); });
  // HP (dipasang di telapak kanan saat dipakai)
  const hp = new THREE.Group(), badan = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.15, 0.009), new THREE.MeshStandardMaterial({ color: '#1c1f26', roughness: 0.4 }));
  const layar = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.138), new THREE.MeshBasicMaterial({ color: '#cfe6ff' })); layar.position.z = 0.0047; hp.add(badan, layar);
  const tR = T.tangan.R; hp.position.set(-0.01, 0.046, tR.sp * 0.0215); hp.rotation.z = Math.PI / 2; if (tR.sp < 0) hp.rotation.y = Math.PI; hp.visible = false; tR.akar.add(hp); T.hp = hp; T.hpLayar = layar;
  return T;
}
// aksesori kecil yang membuat tokoh terasa nyata & beda satu sama lain (ATURAN-GAYA §15)
function pasangAksesori(T, daftar) {
  const o = T.o, W = T.wajah, head = o.getObjectByName('Head'), hitam = new THREE.MeshStandardMaterial({ color: '#1a1a1e', roughness: 0.4, metalness: 0.2 });
  for (const a0 of daftar) { const [a, warna] = Array.isArray(a0) ? a0 : [a0];
    if (a === 'kacamata') { const g = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ color: warna || '#1c1c20', roughness: 0.35 }), r = W.jarakMata * 0.36;
      for (const sx of [-1, 1]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.0024, 8, 28), mat); ring.scale.y = 0.82; ring.position.set(sx * W.jarakMata / 2, 0, 0); g.add(ring);
        const kaca = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshStandardMaterial({ color: '#cfe4ff', transparent: true, opacity: 0.1, roughness: 0.05, depthWrite: false })); kaca.renderOrder = 4; kaca.scale.y = 0.82; kaca.position.copy(ring.position); g.add(kaca);
        const gagang = new THREE.Mesh(new THREE.BoxGeometry(0.003, 0.004, 0.1), mat); gagang.position.set(sx * (W.jarakMata / 2 + r), 0.004, -0.05); g.add(gagang); }
      const jem = new THREE.Mesh(new THREE.BoxGeometry(W.jarakMata - 2 * r, 0.003, 0.003), mat); jem.position.y = 0.006; g.add(jem);
      const pos = W.tengah.clone().addScaledVector(W.fwd, 0.016).addScaledVector(W.up, 0.002); g.position.copy(pos); g.lookAt(pos.clone().add(W.fwd)); head.attach(g); }
    if (a === 'jam') { const la = o.getObjectByName('LowerArmL'), pa = o.getObjectByName('PalmL'); o.updateMatrixWorld(true); const A = la.getWorldPosition(v3()), B = pa.getWorldPosition(v3()), ax = B.clone().sub(A).normalize();
      const g = new THREE.Group(); const tali = new THREE.Mesh(new THREE.TorusGeometry(0.029, 0.007, 8, 20), new THREE.MeshStandardMaterial({ color: warna || '#1e1e22', roughness: 0.6 })); g.add(tali);
      const muka = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.008, 0.03), hitam); muka.position.set(0, 0.032, 0); g.add(muka); g.position.copy(A.lerp(B, 0.86)); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), ax); la.attach(g); }
    if (a === 'lanyard') { const torso = o.getObjectByName('Torso'), nk = o.getObjectByName('Neck'); o.updateMatrixWorld(true); const fw = new THREE.Vector3(0, 0, 1), np = nk.getWorldPosition(v3()), H = o.scale.y;
      const kartu = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.084, 0.003), new THREE.MeshStandardMaterial({ color: '#c9d8ec', roughness: 0.3 })); const pita = new THREE.MeshStandardMaterial({ color: warna || '#2a5aa8', roughness: 0.7 });
      const pK = np.clone().add(new THREE.Vector3(0, -0.3, 0)).addScaledVector(fw, 0.112); kartu.position.copy(pK); torso.attach(kartu);
      const hdr = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.018, 0.0035), pita); hdr.position.copy(pK).add(new THREE.Vector3(0, 0.031, 0)); torso.attach(hdr); const foto = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.026, 0.0036), new THREE.MeshStandardMaterial({ color: '#7a6a5e', roughness: 0.6 })); foto.position.copy(pK).add(new THREE.Vector3(-0.012, 0.0, 0)); torso.attach(foto);
      for (const sx of [-1, 1]) { const a1 = np.clone().add(new THREE.Vector3(sx * 0.054, -0.07, 0)).addScaledVector(fw, 0.098), m1 = np.clone().add(new THREE.Vector3(sx * 0.036, -0.17, 0)).addScaledVector(fw, 0.128), b1 = pK.clone().add(new THREE.Vector3(sx * 0.012, 0.04, 0));
        for (const [p0, p1] of [[a1, m1], [m1, b1]]) { const L = p0.distanceTo(p1) + 0.006; const tl = new THREE.Mesh(new THREE.BoxGeometry(0.012, L, 0.002), pita); tl.position.copy(p0).lerp(p1, 0.5); tl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p0.clone().sub(p1).normalize()); torso.attach(tl); } } }
    if (a === 'helm') { const h = new THREE.Mesh(new THREE.SphereGeometry(W.jarakMata * 1.64, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), new THREE.MeshStandardMaterial({ color: warna || '#2e7d32', roughness: 0.35 }));
      h.scale.set(0.98, 0.94, 1.3); h.position.copy(W.tengah).addScaledVector(W.fwd, -0.085).addScaledVector(W.up, 0.03); head.attach(h);
      const lis = new THREE.Mesh(new THREE.TorusGeometry(W.jarakMata * 1.64 * Math.sin(Math.PI * 0.56), 0.006, 6, 40), hitam); lis.rotation.x = Math.PI / 2; lis.scale.set(0.98, 1.3, 1); lis.position.copy(h.position).addScaledVector(W.up, Math.cos(Math.PI * 0.56) * W.jarakMata * 1.64); head.attach(lis); }
  }
}
export function setAnim(T, nama, t) {
  const a = T.aksi[nama] || T.aksi.Idle;
  T.mix.stopAllAction(); a.reset().play(); T.anim = a;   // selalu ulang: tanpa ini pose bisa bergeser antar shot
  T.mix.setTime(t);
  for (const [b, x, y, z] of T.skala || []) b.scale.set(b.scale.x * x, b.scale.y * y, b.scale.z * z);   // koreksi proporsi (ATURAN-KARAKTER A)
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
// keadaan per frame: st = { anim, t, pos:[x,z,rot], eks, buka, kedip, lihat:[x,y], tengok (rad), tunduk (rad), tangan, hp, gemetar,
//   ketik (HP dipegang dua tangan + ibu jari mengetik), lelah (bahu turun, kelopak berat), aksi: { jenis, u (detik sejak mulai) } }
// aksi (gerak pendukung, lihat ATURAN-GAYA §16): ambilHp, simpanHp, telepon, batuk, bersin, menguap, garuk, lambai, usapMata, angkatBahu
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const puncak = (u, c, w) => Math.exp(-(((u - c) / w) ** 2));
export const LAMA_AKSI = { ambilHp: 1.3, simpanHp: 1.1, telepon: 0.9, batuk: 1.6, bersin: 1.9, menguap: 2.4, garuk: 1.8, lambai: 1.8, usapMata: 1.6, angkatBahu: 1.2 };
export function terapkan(T, st) {
  if (T.rb) return terapkanRB(T, st);
  for (const [b, q, p] of T.rest) { b.quaternion.copy(q); b.position.copy(p); }
  T.o.position.set(st.pos[0], st.naik || 0, st.pos[1]); T.o.rotation.y = st.pos[2] || 0;
  setAnim(T, st.anim || 'Idle', st.t);
  T.o.updateMatrixWorld(true);
  const A = st.aksi, j = A?.jenis, u = A?.u ?? 0, tt = st.t || 0;
  // efek wajah & kepala dari aksi
  let pitch = (st.tunduk || 0) + (st.gemetar ? Math.sin(tt * 40) * 0.01 : 0), yaw = st.tengok || 0, buka = st.buka || 0, kedip = st.kedip || 0, eks = st.eks || 'datar';
  if (st.lelah) { pitch += 0.12; kedip = Math.max(kedip, 0.35); }
  if (j === 'batuk') { const k = puncak(u, 0.5, 0.07) + puncak(u, 0.9, 0.07) + 0.7 * puncak(u, 1.25, 0.06); pitch += 0.2 * k; buka = Math.max(buka, 0.7 * k); kedip = Math.max(kedip, 0.7 * Math.min(1, k * 1.5)); eks = 'sedih'; }
  if (j === 'bersin') { const tarik = sm(u / 0.75) * (1 - sm((u - 0.8) / 0.08)), hentak = puncak(u, 0.95, 0.12); pitch += -0.24 * tarik + 0.38 * hentak; buka = Math.max(buka, 0.45 * tarik + 0.8 * hentak); kedip = Math.max(kedip, sm((u - 0.35) / 0.4) * (1 - sm((u - 1.4) / 0.2))); eks = u < 1.5 ? 'kaget' : eks; }
  if (j === 'menguap') { const k = sm(u / 0.5) * (1 - sm((u - 1.8) / 0.5)); pitch -= 0.14 * k; buka = Math.max(buka, k); kedip = Math.max(kedip, k * 0.95); eks = k > 0.3 ? 'kaget' : eks; }
  if (j === 'usapMata') { kedip = Math.max(kedip, sm((u - 0.2) / 0.2) * (1 - sm((u - 1.3) / 0.2))); pitch += 0.08; }
  const head = T.o.getObjectByName('Head'), neck = T.o.getObjectByName('Neck');
  // napas: dada naik-turun pelan (lelah: lebih dalam & lambat, badan membungkuk)
  { const torso = T.o.getObjectByName('Torso'), abd = T.o.getObjectByName('Abdomen'); const f = st.lelah ? 0.9 : 1.6, a = st.lelah ? 0.03 : 0.013;
    torso.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.sin(tt * f) * a, 0, 0)));
    if (st.lelah) abd.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.1, 0, 0)));
    if (j === 'angkatBahu') { const k = sm(u / 0.3) * (1 - sm((u - 0.8) / 0.3)); for (const s2 of ['L', 'R']) { const sh = T.o.getObjectByName('Shoulder' + s2); sh.position.y += 0.02 * k / (T.o.scale.y || 1); } } }
  if (yaw || pitch) { const e = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * 0.6, yaw * 0.5, 0)); head.quaternion.multiply(e); neck.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch * 0.4, yaw * 0.5, 0))); }
  T.o.updateMatrixWorld(true);
  const fwd = new THREE.Vector3(Math.sin(T.o.rotation.y), 0, Math.cos(T.o.rotation.y)), kanan = new THREE.Vector3(-fwd.z, 0, fwd.x), UP = new THREE.Vector3(0, 1, 0);   // kanan tokoh
  const kepala = head.getWorldPosition(v3()), leher = neck.getWorldPosition(v3()), pinggul = T.o.getObjectByName('Hips').getWorldPosition(v3());
  const hpT = leher.clone().addScaledVector(fwd, st.ketik ? 0.32 : 0.3).addScaledVector(kanan, st.ketik ? 0.045 : 0.12).add(new THREE.Vector3(0, -0.27 + (st.hpTinggi ?? 0) + (st.gemetar ? Math.sin(tt * 37) * 0.006 : 0), 0));
  const saku = (s2) => pinggul.clone().addScaledVector(kanan, s2 === 'R' ? 0.17 : -0.17).addScaledVector(fwd, 0.05).add(new THREE.Vector3(0, -0.08, 0));
  const poleR = new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.5).addScaledVector(fwd, -0.8), poleL = new THREE.Vector3(0, -1, 0).addScaledVector(kanan, -0.5).addScaledVector(fwd, -0.8);
  const pegangHp = (tgt) => { ikLengan(T, 'R', tgt, poleR); const muka = kepala.clone().sub(tgt).normalize(); aturTelapak(T, 'R', kanan.clone().multiplyScalar(-0.85).add(new THREE.Vector3(0, 0.2, 0)).addScaledVector(fwd, 0.15), muka); };
  const lr = (a, b, k) => a.clone().lerp(b, k);
  // siapa yang sibuk
  let hpVis = !!st.hp, poseR = null, poseL = null, sibukR = !!(st.hp || st.tunjuk), sibukL = !!st.ketik;
  if (['ambilHp', 'simpanHp', 'telepon', 'garuk', 'lambai'].includes(j)) sibukR = true;
  if (['batuk', 'bersin', 'menguap', 'usapMata'].includes(j)) sibukL = true;
  // lengan santai + gestur saat bicara (tangan terbuka bergantian, bukan diam di bawah)
  if (['Idle', 'Standing'].includes(st.anim || 'Idle') && st.lengan !== false) {
    const g = st.bicara || 0;
    for (const sisi of ['L', 'R']) {
      if ((sisi === 'R' && sibukR) || (sisi === 'L' && sibukL)) continue;
      const luar = kanan.clone().multiplyScalar(sisi === 'R' ? 1 : -1), H = T.o.getObjectByName('Palm' + sisi).getWorldPosition(v3());
      const utama = sibukR ? 'L' : (Math.sin(tt * 0.37 + (T.def.tinggi || 1.7) * 9) > -0.2 ? 'R' : 'L');   // tangan utama berganti sesekali
      const aktif = sisi === utama ? g : g * 0.45, w = tt * 2.1 + (sisi === 'L' ? 0 : 1.9);
      const gs = aktif * (0.5 + 0.5 * Math.sin(w)) * (0.75 + 0.25 * Math.sin(tt * 0.9 + (sisi === 'L' ? 2 : 0)));
      const diam = H.clone().addScaledVector(fwd, 0.07).add(new THREE.Vector3(0, 0.045, 0)).addScaledVector(luar, -0.03);
      const gerak = leher.clone().addScaledVector(fwd, 0.32).addScaledVector(luar, 0.2).add(new THREE.Vector3(0, -0.36 + 0.06 * Math.sin(w * 1.7), 0));   // tangan naik ke depan perut/dada saat menjelaskan
      const tgt = diam.lerp(gerak, Math.min(1, aktif * 0.5 + gs * 0.6));   // saat bicara tangan 'siap' di depan perut, lalu naik-turun mengikuti kalimat
      ikLengan(T, sisi, tgt, new THREE.Vector3(0, -0.3, 0).addScaledVector(fwd, -1).addScaledVector(luar, 0.12));
      if (aktif * 0.5 + gs * 0.6 > 0.45) { aturTelapak(T, sisi, fwd.clone().multiplyScalar(0.7).add(new THREE.Vector3(0, 0.55, 0)).addScaledVector(luar, 0.2), UP.clone().multiplyScalar(0.8).addScaledVector(luar, -0.4).addScaledVector(fwd, -0.2)); if (sisi === 'R') poseR = 'buka'; else poseL = 'buka'; }
    }
  }
  // aksi lengan kanan
  if (j === 'ambilHp') { const k1 = sm(u / 0.45), k2 = sm((u - 0.55) / 0.65), H0 = T.o.getObjectByName('PalmR').getWorldPosition(v3());
    const tgt = k2 > 0 ? lr(saku('R'), hpT, k2) : lr(H0.clone().add(new THREE.Vector3(0, 0.02, 0)), saku('R'), k1); hpVis = u > 0.5;
    if (k2 > 0.2) pegangHp(tgt); else ikLengan(T, 'R', tgt, new THREE.Vector3(0, -0.3, 0).addScaledVector(fwd, -1).addScaledVector(kanan, 0.3)); poseR = hpVis ? 'hp' : 'pegang'; }
  else if (j === 'simpanHp') { const k1 = sm(u / 0.55), k2 = sm((u - 0.65) / 0.4), tgt = k1 < 1 ? lr(hpT, saku('R'), k1) : lr(saku('R'), saku('R').add(new THREE.Vector3(0, 0.04, 0)).addScaledVector(fwd, -0.04), k2);
    hpVis = u < 0.6; if (k1 < 0.6) pegangHp(tgt); else ikLengan(T, 'R', tgt, new THREE.Vector3(0, -0.3, 0).addScaledVector(fwd, -1).addScaledVector(kanan, 0.3)); poseR = hpVis ? 'hp' : 'santai'; }
  else if (j === 'telepon') { const k = sm(u / 0.8), telinga = kepala.clone().addScaledVector(kanan, 0.1).addScaledVector(fwd, 0.01).add(new THREE.Vector3(0, -0.03, 0));
    const tgt = lr(hpT, telinga, k); ikLengan(T, 'R', tgt, new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.8).addScaledVector(fwd, -0.2));
    aturTelapak(T, 'R', UP.clone().multiplyScalar(0.9).addScaledVector(fwd, 0.3 * k).addScaledVector(kanan, -0.6 * (1 - k)), lr(kepala.clone().sub(tgt).normalize(), kanan.clone().multiplyScalar(-1), k)); hpVis = true; poseR = 'hp'; }
  else if (j === 'garuk' || j === 'lambai') { const k = sm(u / 0.4) * (1 - sm((u - 1.4) / 0.4));
    const H0 = saku('R').add(new THREE.Vector3(0, 0.1, 0)), atas = j === 'garuk' ? kepala.clone().add(new THREE.Vector3(0, 0.09, 0)).addScaledVector(fwd, -0.03).addScaledVector(kanan, 0.06) : kepala.clone().addScaledVector(kanan, 0.32).addScaledVector(fwd, 0.12).add(new THREE.Vector3(0, 0.05, 0));
    const ayun = j === 'garuk' ? new THREE.Vector3(0, 0, 0).addScaledVector(fwd, 0.02 * Math.sin(u * 22)) : kanan.clone().multiplyScalar(0.07 * Math.sin(u * 11));
    const tgt = lr(H0, atas, k).addScaledVector(ayun, k); ikLengan(T, 'R', tgt, new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.9).addScaledVector(fwd, -0.3));
    if (j === 'lambai') aturTelapak(T, 'R', UP.clone().addScaledVector(kanan, 0.15 * Math.sin(u * 11)), fwd); poseR = j === 'lambai' ? 'buka' : 'santai'; }
  else if (st.hp) { pegangHp(hpT.clone().add(new THREE.Vector3(0, st.ketik ? Math.abs(Math.sin(tt * 9)) * 0.003 : 0, 0))); poseR = 'hp'; }
  if (st.ketik && hpVis) {   // tangan kiri ikut memegang & ibu jari mengetik
    const tgt = hpT.clone().addScaledVector(kanan, -0.075).addScaledVector(fwd, -0.01).add(new THREE.Vector3(0, -0.02 + Math.abs(Math.sin(tt * 7.3 + 1)) * 0.004, 0));
    ikLengan(T, 'L', tgt, poleL); aturTelapak(T, 'L', kanan.clone().multiplyScalar(0.85).add(new THREE.Vector3(0, 0.2, 0)).addScaledVector(fwd, 0.15), kepala.clone().sub(tgt).normalize()); poseL = 'pegang'; }
  // aksi lengan kiri (tangan ke mulut / mata)
  if (['batuk', 'bersin', 'menguap', 'usapMata'].includes(j)) {
    const [a, b] = { batuk: [0.25, 1.35], bersin: [0.55, 1.6], menguap: [0.35, 1.9], usapMata: [0.15, 1.35] }[j], k = sm((u - a + 0.25) / 0.25) * (1 - sm((u - b) / 0.3));
    const mulutP = kepala.clone().addScaledVector(fwd, 0.14).add(new THREE.Vector3(0, j === 'usapMata' ? 0.01 : -0.075, 0)).addScaledVector(kanan, j === 'usapMata' ? -0.03 + 0.015 * Math.sin(u * 14) : 0);
    const tgt = lr(saku('L').add(new THREE.Vector3(0, 0.1, 0)), mulutP, k); ikLengan(T, 'L', tgt, new THREE.Vector3(0, -1, 0).addScaledVector(kanan, -0.9).addScaledVector(fwd, -0.1));
    if (k > 0.3) aturTelapak(T, 'L', UP.clone().addScaledVector(kanan, 0.6), fwd.clone().multiplyScalar(-1)); poseL = j === 'batuk' ? 'genggam' : 'santai'; }
  if (st.tunjuk) {   // menunjuk ke titik dunia
    const sh = T.o.getObjectByName('UpperArmR').getWorldPosition(v3()), d = new THREE.Vector3(...st.tunjuk).sub(sh).normalize();
    ikLengan(T, 'R', sh.clone().addScaledVector(d, 0.55), new THREE.Vector3(0, -1, 0).addScaledVector(kanan, 0.5));
    aturTelapak(T, 'R', d, new THREE.Vector3(0, -1, 0)); poseR = 'tunjuk';
  }
  T.hp.visible = hpVis; if (hpVis) T.hpLayar.material.color.set(st.hpNyala === false ? '#111318' : '#cfe6ff');
  poseR = poseR || st.tangan || 'santai'; poseL = poseL || st.tanganKiri || (st.tangan && !['tunjuk', 'hp'].includes(st.tangan) ? st.tangan : 'santai');
  if (T._poseR !== poseR) { T.tangan.R.atur(poseR); T._poseR = poseR; }
  if (T._poseL !== poseL) { T.tangan.L.atur(poseL); T._poseL = poseL; }
  T.wajah.atur({ ekspresi: eks, buka: Math.round(Math.min(1, buka) * 20) / 20, kedip: Math.round(Math.min(1, kedip) * 10) / 10, lihat: (st.lihat || [0, 0]).map((x) => Math.round(x * 10) / 10), air: st.air ? 1 : 0 });
  T.o.visible = !st.hilang;
  T.o.updateMatrixWorld(true);
}
export function transparan(T, a) { for (const m of T.mats) { m.transparent = a < 1; m.opacity = a; } T.o.traverse((m) => { if (m.isMesh && !T.mats.includes(m.material)) { m.material.transparent = a < 1 || m.material.transparent; m.material.opacity = a; } }); }
