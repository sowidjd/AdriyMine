// Tokoh manusia Rocketbox (Microsoft Rocketbox, MIT): tulang Bip01 berjari + 175 bentuk wajah (ARKit/FACS/visem).
// Gerak dari klip mocap Rocketbox (diam, duduk, HP, telepon, bicara, garuk, menguap) + jalan/lari 100STYLE (CC-BY 4.0, Ian Mason)
// yang dipindah ke tulang Bip01 (uji3d/retarget-jalan.js). Antarmuka sama dengan tokoh3d.js (buatTokoh/terapkan) supaya film3d.js tetap dipakai.
// Aturan: ATURAN-KARAKTER.md (A/T/W/J/P/G/E). Batas sendi leher (J7) dijepit di sini.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SU from 'three/addons/utils/SkeletonUtils.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const DIR = '/aset3d/rocketbox/';
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cacheM = {}, cacheK = {};
const muatModel = (id) => (cacheM[id] ||= loader.loadAsync(DIR + id + '.glb'));
async function muatKlip(n) {
  if (cacheK[n]) return cacheK[n];
  return (cacheK[n] = (async () => {
    if (n.endsWith('.json')) { const j = await (await fetch(DIR + 'gerak/' + n)).json(); const c = THREE.AnimationClip.parse(j.klip); c.kecepatan = j.kecepatan; return c; }
    const G = await loader.loadAsync(DIR + 'gerak/' + n + '.glb'); const c = G.animations[0]; c.tracks = c.tracks.filter((t) => !t.name.endsWith('.scale')); return c; })());
}
// klip per keadaan; [nama, detik mulai (bagian yang tenang), wanita (f-) bila ada]
const KLIP = {
  Idle: ['m-idle-neutral-01', 0, 'f-idle-neutral-01'], cemas: ['m-idle-nervous-01', 2], Sitting: ['m-sit-chair-idle-neutral-01', 2, 'f-sit-chair-idle-neutral-01'], duduKcemas: ['m-sit-chair-idle-nervous-01', 2],
  hp: ['m-cell-phone-textmessage', 6, 'f-cell-phone-textmessage'], telepon: ['m-cell-phone-talk-01', 4], bicara: ['m-gestic-talk-neutral-01', 1], bicaraCemas: ['m-gestic-talk-nervous-01', 1],
  garuk: ['m-idle-scratch-head-01', 0], menguapDuduk: ['m-sit-chair-idle-yawn', 0], Walk: ['jalan.json', 0], Run: ['lari.json', 0],
};
const ATAS = /Spine|Neck|Head|Clavicle|UpperArm|Forearm|Hand|Finger/;   // tulang badan atas (lapisan aksi tangan)
const v3 = () => new THREE.Vector3();
const WAJAH = /Caninus|Cheek|Eye|Eyebrow|Masseter|Mouth|Lip|Jaw|Tongue|Nose|Upperlip/;

// ---- ubah warna tekstur (pakaian beda / uban) ----
function rgb2hsl(r, g, b) { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) return [0, 0, l]; const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h / 6, s, l]; }
function hsl2rgb(h, s, l) { if (!s) return [l, l, l]; const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; const f = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return [f(h + 1 / 3), f(h), f(h - 1 / 3)]; }
function olahTekstur(tex, fn) {
  const im = tex.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width); const r = fn(a[i] / 255, a[i + 1] / 255, a[i + 2] / 255, px / c.width, py / c.height); if (r) { a[i] = r[0] * 255; a[i + 1] = r[1] * 255; a[i + 2] = r[2] * 255; } }
  g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.flipY = tex.flipY; t.colorSpace = tex.colorSpace; t.wrapS = tex.wrapS; t.wrapT = tex.wrapT; t.channel = tex.channel; t.anisotropy = 4; return t;
}
// ganti: [{ hue: [h0,h1] (0..1), satMin, ke: '#hex' }] → piksel pakaian yang warnanya cocok diganti warna lain (terang-gelap kain tetap)
function gantiWarna(tex, aturan) {
  const ke = aturan.map((A) => { const c = new THREE.Color(A.ke); return { ...A, hsl: rgb2hsl(c.r, c.g, c.b) }; });
  return olahTekstur(tex, (r, g, b) => { const [h, s, l] = rgb2hsl(r, g, b);
    for (const A of ke) { const cocok = A.hue[0] <= A.hue[1] ? h >= A.hue[0] && h <= A.hue[1] : h >= A.hue[0] || h <= A.hue[1]; if (cocok && s >= (A.satMin ?? 0.3) && l > 0.04) { const l2 = Math.min(0.95, l * (A.hsl[2] / (A.lRef ?? 0.32))); return hsl2rgb(A.hsl[0], A.hsl[1] * Math.min(1, s / 0.6), l2); } } return null; });
}
// uban: rambut & alis gelap → abu-abu (hanya bagian kepala atas peta tekstur, mata tidak tersentuh)
function uban(tex, batasY = 0.62, kuat = 1) {
  return olahTekstur(tex, (r, g, b, x, y) => { if (y > batasY) return null; const [, s, l] = rgb2hsl(r, g, b); if (l > 0.32 || s > 0.75) return null; const k = Math.min(1, (0.32 - l) / 0.12) * kuat;
    const ab = 0.4 + l * 0.9; return [r + (ab - r) * k, g + (ab * 0.98 - g) * k, b + (ab * 0.94 - b) * k]; });
}

// kerut tokoh tua: garis dahi, kaki gagak, kantung mata, lipatan pipi (koordinat peta wajah Rocketbox pria: mata di (0.416/0.586, 0.283))
function kerut(tex, K) {
  const c = tex.image; const g = c.getContext ? c.getContext('2d') : null; if (!g) return; const W = c.width, H = c.height; g.save(); g.lineCap = 'round'; g.filter = `blur(${Math.max(1, W / 700)}px)`;
  const garis = (pts, a, lw) => { g.strokeStyle = `rgba(70,40,24,${a * 1.1 * K.kuat})`; g.lineWidth = lw * W / 1024; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo : g.moveTo).call(g, x * W, y * H)); g.stroke(); };
  for (const [y, a] of [[0.196, 0.22], [0.214, 0.26], [0.232, 0.22]]) garis([[0.44, y + 0.004], [0.47, y], [0.5, y - 0.002], [0.53, y], [0.56, y + 0.004]], a, 2.2);
  for (const sx of [-1, 1]) { const ex = 0.5 + sx * 0.085, ox = 0.5 + sx * 0.122;
    for (const dy of [-0.012, 0, 0.012]) garis([[ox - sx * 0.004, 0.283 + dy * 0.4], [ox + sx * 0.02, 0.283 + dy]], 0.28, 1.8);   // kaki gagak
    garis([[ex - sx * 0.03, 0.302], [ex, 0.309], [ex + sx * 0.03, 0.303]], 0.3, 2.4);   // kantung mata
    garis([[0.5 + sx * 0.047, 0.35], [0.5 + sx * 0.06, 0.375], [0.5 + sx * 0.058, 0.405]], 0.3, 2.6); }   // lipatan pipi
  g.restore(); tex.needsUpdate = true;
}
export async function buatTokohRB(scene, def) {
  const wn = !!def.wanita, G = await muatModel(def.rb);
  const o = SU.clone(G.scene); const pembungkus = new THREE.Group(); pembungkus.add(o);
  o.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(o), tinggi0 = box.max.y - box.min.y;
  o.scale.multiplyScalar((def.tinggi || (wn ? 1.6 : 1.7)) / tinggi0); o.position.y = -box.min.y * o.scale.y / (o.scale.y || 1) * 0;   // kaki di y=0 (model Rocketbox sudah berdiri di 0)
  const mats = [], meshes = [];
  o.traverse((m) => { if (!m.isMesh) return; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true;
    m.material = m.material.clone(); const mt = m.material; mt.roughness = 0.72; mt.metalness = 0;
    if (/body/.test(mt.name) && def.ganti && mt.map) mt.map = gantiWarna(mt.map, def.ganti);
    if (def.uban && mt.map && /head/.test(mt.name)) mt.map = uban(mt.map, 0.62, def.uban);
    if (def.uban && mt.map && /opacity/.test(mt.name)) mt.map = uban(mt.map, 1.01, def.uban);
    if (def.kerut && mt.map && /head/.test(mt.name)) kerut(mt.map, def.kerut);
    if (def.kulit && /head|body/.test(mt.name)) mt.color.set(def.kulit);
    mats.push(mt); if (m.morphTargetDictionary) meshes.push(m); });
  scene.add(pembungkus);
  const B = (n) => o.getObjectByName('Bip01_' + n);
  // alias 'Head' untuk kamera film3d (kepala(k) memakai getObjectByName('Head'))
  const alias = new THREE.Object3D(); alias.name = 'Head'; B('Head').add(alias); pembungkus.updateMatrixWorld(true);
  { const hw = B('Head').getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.035, 0.0)); alias.position.copy(B('Head').worldToLocal(hw)); }
  const tulang = []; o.traverse((b) => { if (b.isBone) tulang.push(b); });
  const rest = tulang.map((b) => [b, b.quaternion.clone(), b.position.clone()]);
  // klip
  const mix = new THREE.AnimationMixer(o), aksi = {};
  for (const [k, [n, , nf]] of Object.entries(KLIP)) { const c = await muatKlip(wn && nf ? nf : n); aksi[k] = { a: mix.clipAction(c), dur: c.duration, kec: c.kecepatan, mulai: KLIP[k][1] }; }
  // HP (di telapak kanan)
  const hp = new THREE.Group(), badan = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.15, 0.009), new THREE.MeshStandardMaterial({ color: '#1c1f26', roughness: 0.4 }));
  const layar = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.138), new THREE.MeshBasicMaterial({ color: '#cfe6ff' })); layar.position.z = 0.0047; hp.add(badan, layar); hp.visible = false; pembungkus.add(hp);
  // air mata
  const airM = new THREE.MeshStandardMaterial({ color: '#f4fbff', roughness: 0.02, metalness: 0.1, emissive: '#405060', transparent: true, opacity: 0.85 }), air = [];
  for (const s of ['L', 'R']) { const e = B(s + 'Eye'); const d = new THREE.Mesh(new THREE.SphereGeometry(0.0042, 12, 8), airM); d.scale.set(1, 2.6, 0.8); d.visible = false; pembungkus.add(d); air.push([e, d]); }
  const T = { rb: true, o: pembungkus, model: o, def, mats, meshes, mix, aksi, rest, B, hp, hpLayar: layar, air, wanita: wn, tulang };
  // kamus bentuk wajah per mesh
  T.morf = meshes.map((m) => [m, m.morphTargetDictionary]);
  terapkanRB(T, { pos: [0, 0, 0], t: 0 });
  return T;
}

// ---- sampel pose dari klip ----
function sampel(T, k, t) {
  const A = T.aksi[k]; for (const [b, q, p] of T.rest) { b.quaternion.copy(q); b.position.copy(p); }
  T.mix.stopAllAction(); A.a.reset().play(); A.a.time = ((t % A.dur) + A.dur) % A.dur; T.mix.update(0);
  const m = new Map(); for (const b of T.tulang) m.set(b, [b.quaternion.clone(), b.position.clone()]); return m;
}
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// ekspresi: bobot bentuk wajah (seluruh wajah ikut: alis, kelopak, pipi, mulut — E8/W15)
const EKS = {
  datar: {},
  senang: { AK_44_MouthSmileLeft: 0.95, AK_45_MouthSmileRight: 0.95, AU_12_LipCornerPuller: 0.5, AK_07_CheekSquintLeft: 0.55, AK_08_CheekSquintRight: 0.55, AU_06_CheekRaiser: 0.5, AK_04_BrowOuterUpLeft: 0.15, AK_05_BrowOuterUpRight: 0.15, AK_19_EyeSquintLeft: 0.15, AK_20_EyeSquintRight: 0.15 },
  sedih: { AK_03_BrowInnerUp: 0.75, AK_30_MouthFrownLeft: 0.55, AK_31_MouthFrownRight: 0.55, AU_41_LidDroop: 0.3, AU_17_ChinRaiser: 0.35, AK_42_MouthShrugLower: 0.25 },
  kaget: { AK_03_BrowInnerUp: 1, AK_04_BrowOuterUpLeft: 1, AK_05_BrowOuterUpRight: 1, AU_01_InnerBrowRaiser: 0.5, AU_05_UpperLidRaiser: 0.7, AK_21_EyeWideLeft: 1, AK_22_EyeWideRight: 1, AK_25_JawOpen: 0.35, AK_32_MouthFunnel: 0.2 },
  curiga: { AK_01_BrowDownLeft: 0.65, AK_02_BrowDownRight: 0.25, AK_19_EyeSquintLeft: 0.55, AK_20_EyeSquintRight: 0.45, AK_36_MouthPressLeft: 0.35, AK_37_MouthPressRight: 0.35, AK_33_MouthLeft: 0.2 },
  takut: { AK_03_BrowInnerUp: 0.95, AK_04_BrowOuterUpLeft: 0.3, AK_05_BrowOuterUpRight: 0.3, AK_21_EyeWideLeft: 0.7, AK_22_EyeWideRight: 0.7, AK_46_MouthStretchLeft: 0.5, AK_47_MouthStretchRight: 0.5, AK_25_JawOpen: 0.12 },
  cemas: { AK_03_BrowInnerUp: 0.6, AK_36_MouthPressLeft: 0.4, AK_37_MouthPressRight: 0.4, AK_30_MouthFrownLeft: 0.2, AK_31_MouthFrownRight: 0.2, AK_19_EyeSquintLeft: 0.12, AK_20_EyeSquintRight: 0.12 },
  marah: { AK_01_BrowDownLeft: 1, AK_02_BrowDownRight: 1, AU_04_BrowLowerer: 0.8, AU_23_LipTightener: 0.5, AK_19_EyeSquintLeft: 0.2, AK_19_EyeSquintLeft: 0.5, AK_20_EyeSquintRight: 0.5, AK_50_NoseSneerLeft: 0.45, AK_51_NoseSneerRight: 0.45, AK_36_MouthPressLeft: 0.4, AK_37_MouthPressRight: 0.4 },
  tertawa: { AK_44_MouthSmileLeft: 0.9, AK_45_MouthSmileRight: 0.9, AK_07_CheekSquintLeft: 0.7, AK_08_CheekSquintRight: 0.7, AU_06_CheekRaiser: 0.7, AK_25_JawOpen: 0.45, AK_19_EyeSquintLeft: 0.5, AK_20_EyeSquintRight: 0.5, AK_48_MouthUpperUpLeft: 0.3, AK_49_MouthUpperUpRight: 0.3 },
};
const acak = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function aturWajah(T, w) {
  for (const [m, dict] of T.morf) { const inf = m.morphTargetInfluences; inf.fill(0); for (const [k, v] of Object.entries(w)) { const i = dict[k]; if (i != null) inf[i] = Math.max(0, Math.min(1, v)); } }
}
function tambah(w, o2, k = 1) { for (const [n, v] of Object.entries(o2)) w[n] = (w[n] || 0) + v * k; return w; }

// letak HP di telapak kanan: jari 1–4 setengah dibuka (menjepit tepi HP), ibu jari di layar
function pegangHP(T) {
  const B = T.B; for (const f of ['1', '2', '3', '4']) for (const r of ['', '1', '2']) { const b = B('R_Finger' + f + r); const rq = T.rest.find((x) => x[0] === b)[1]; b.quaternion.slerp(rq, 0.68); }
  T.o.updateMatrixWorld(true);
  const W = (n) => B(n).getWorldPosition(new THREE.Vector3()); const h = W('R_Hand'), f2 = W('R_Finger2'), f1 = W('R_Finger1'), f4 = W('R_Finger4');
  const jari = f2.clone().sub(h).normalize(), samping = f1.clone().sub(f4).normalize();   // ke arah telunjuk
  let n = new THREE.Vector3().crossVectors(jari, samping).normalize();   // normal telapak (kanan: telapak menghadap n)
  const tengah = h.clone().lerp(f2, 0.55); if (!T.hpBalik) n.negate();
  T._hpP = tengah.addScaledVector(n, 0.028); const y = jari.clone(), z = n.clone(), x = new THREE.Vector3().crossVectors(y, z);
  T._hpQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const LAMA = { ambilHp: 1.3, simpanHp: 1.1, telepon: 0.9, garuk: 1.8, menguap: 2.4, batuk: 1.6, usapMata: 1.6, angkatBahu: 1.2, lambai: 1.8, bersin: 1.9 };
export function terapkanRB(T, st) {
  const o = T.o, B = T.B, t = st.t || 0, A = st.aksi, j = A?.jenis, u = A?.u ?? 0;
  o.position.set(st.pos[0], st.naik || 0, st.pos[1]); o.rotation.y = st.pos[2] || 0;
  // ---- lapisan dasar (kaki & panggul) ----
  let anim = st.anim || 'Idle'; if (anim === 'Standing') anim = 'Idle';
  const duduk = anim === 'Sitting', cemasE = ['cemas', 'takut'].includes(st.eks);
  let dasarK = duduk ? (cemasE ? 'duduKcemas' : 'Sitting') : anim === 'Walk' || anim === 'Run' ? anim : cemasE ? 'cemas' : 'Idle';
  if (j === 'menguap' && duduk) dasarK = 'menguapDuduk';
  const D = T.aksi[dasarK]; let td = D.mulai + t;
  if (dasarK === 'menguapDuduk') td = u + 0.3;
  const dasar = sampel(T, dasarK, (dasarK === 'Walk' || dasarK === 'Run') && st.jarak != null ? st.jarak / D.kec : td);   // jalan: fase dari jarak tempuh → kaki tidak meluncur (E6)
  if (dasarK === 'Walk' || dasarK === 'Run') { const I = sampel(T, cemasE ? 'cemas' : 'Idle', T.aksi.Idle.mulai + t); for (const n of ['Spine1', 'Spine2', 'Neck', 'Head']) dasar.get(B(n))[0].copy(I.get(B(n))[0]);
    for (const [b, [q]] of I) if (/Finger/.test(b.name)) dasar.get(b)[0].copy(q); if (dasarK === 'Run') dasar.get(B('Spine1'))[0].multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -0.12))); }
  // ---- lapisan atas (lengan & badan atas) ----
  const lap = []; let hpVis = !!st.hp;
  const kHp = (() => { if (j === 'ambilHp') { hpVis = u > 0.45; return sm((u - 0.1) / 0.9); } if (j === 'simpanHp') { hpVis = u < 0.6; return 1 - sm(u / 0.9); } return st.hp ? 1 : 0; })();
  if (j === 'telepon' || st.aksiTetap?.jenis === 'telepon') { const uu = j === 'telepon' ? u : st.aksiTetap.u; lap.push(['telepon', sm(uu / 0.8), KLIP.telepon[1] + uu]); hpVis = true; }
  else if (kHp > 0) lap.push(['hp', kHp, KLIP.hp[1] + t * 0.6]);
  if (j === 'garuk') lap.push(['garuk', sm(u / 0.3) * (1 - sm((u - 1.5) / 0.3)), 0.6 + u * 1.4]);
  const bic = st.bicara || 0;
  if (!duduk && bic > 0 && !lap.length && st.lengan !== false) lap.push([cemasE ? 'bicaraCemas' : 'bicara', 0.85 * bic, KLIP.bicara[1] + t]);
  if (st.tangan === 'buka' && !lap.length) lap.push(['bicara', 1, KLIP.bicara[1] + t]);
  const pose = dasar;
  for (const [k, w, tk] of lap) { if (w <= 0) continue; const P = sampel(T, k, tk); for (const [b, [q]] of P) if (ATAS.test(b.name)) pose.get(b)[0].slerp(q, Math.min(1, w)); }
  for (const [b, [q, p]] of pose) { b.quaternion.copy(q); b.position.copy(p); }
  for (const [b, q, p] of T.rest) if (WAJAH.test(b.name)) { b.quaternion.copy(q); b.position.copy(p); }   // tulang wajah klip (dari avatar lain) → diam; wajah digerakkan bentuk wajah saja
  // napas kecil di dada
  B('Spine2').quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.sin(t * 1.6) * 0.008)));
  o.updateMatrixWorld(true);
  // ---- kepala: tunduk / tengok (dibagi ke leher & kepala, dijepit batas J7) ----
  const wHp = lap.find((x) => x[0] === 'hp' || x[0] === 'telepon')?.[1] || 0;
  let pitch = (st.tunduk || 0) * (1 - 0.75 * wHp) + (st.gemetar ? Math.sin(t * 40) * 0.012 : 0) + (st.lelah ? 0.12 : 0), yaw = st.tengok || 0;
  if (j === 'menguap' && !duduk) pitch -= 0.14 * sm(u / 0.5) * (1 - sm((u - 1.8) / 0.5));
  yaw = Math.max(-1.15, Math.min(1.15, yaw)); pitch = Math.max(-0.7, Math.min(0.75, pitch));
  if (yaw || pitch) { const r = o.rotation.y, kiri = new THREE.Vector3(Math.cos(r), 0, -Math.sin(r)), UP = new THREE.Vector3(0, 1, 0);
    for (const [n, f] of [['Neck', 0.45], ['Head', 0.55]]) { const b = B(n); const qw = b.getWorldQuaternion(new THREE.Quaternion()); const rot = new THREE.Quaternion().setFromAxisAngle(UP, yaw * f).multiply(new THREE.Quaternion().setFromAxisAngle(kiri, pitch * f));
      const qn = rot.multiply(qw), pq = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert(); b.quaternion.copy(pq.multiply(qn)); b.updateMatrixWorld(true); } }
  o.updateMatrixWorld(true);
  // ---- HP di tangan kanan ----
  T.hp.visible = hpVis;
  if (hpVis) { pegangHP(T); o.updateMatrixWorld(true); T.hp.position.copy(o.worldToLocal(T._hpP.clone())); T.hp.quaternion.copy(o.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(T._hpQ));
    T.hpLayar.material.color.set(st.hpNyala === false ? '#111318' : '#cfe6ff'); }
  // ---- wajah ----
  let eks = st.eks || 'datar'; if (j === 'menguap') eks = 'datar';
  const w = tambah(tambah({}, T.def.wajahDasar || {}), EKS[eks] || {});
  let kedip = st.kedip || 0, buka = st.buka || 0;
  if (j === 'menguap') { const k = sm(u / 0.5) * (1 - sm((u - 1.8) / 0.5)); w.AK_25_JawOpen = Math.max(w.AK_25_JawOpen || 0, 0.85 * k); w.AK_32_MouthFunnel = 0.3 * k; kedip = Math.max(kedip, 0.9 * k); w.AK_03_BrowInnerUp = 0.5 * k; }
  // bicara: rahang turun + bentuk mulut berganti (a/i/u/e/o), m-b-p tertutup di jeda (G9)
  if (buka > 0.01) { const a = Math.min(1, buka * 2.4), sl = Math.floor(t * 9), v = acak(sl * 3.7 + (T.def.tinggi || 1) * 11);
    const vok = v < 0.35 ? 'AA_VI_10_aa' : v < 0.55 ? 'AA_VI_11_E' : v < 0.72 ? 'AA_VI_13_O' : v < 0.86 ? 'AA_VI_12_I' : 'AA_VI_14_U'; w[vok] = (w[vok] || 0) + 0.6 * a; w.AK_52_TongueOut = 0; w.HB_08_TongueOut = 0; w.AK_25_JawOpen = (w.AK_25_JawOpen || 0) * (1 - a) + 0.12 * a;
    for (const n of ['AK_44_MouthSmileLeft', 'AK_45_MouthSmileRight', 'AK_46_MouthStretchLeft', 'AK_47_MouthStretchRight', 'AK_36_MouthPressLeft', 'AK_37_MouthPressRight']) if (w[n]) w[n] *= 1 - 0.5 * a; }
  w.AK_09_EyeBlinkLeft = Math.max(w.AK_09_EyeBlinkLeft || 0, kedip); w.AK_10_EyeBlinkRight = Math.max(w.AK_10_EyeBlinkRight || 0, kedip);
  if (kedip > 0.2) { w.AK_21_EyeWideLeft = (w.AK_21_EyeWideLeft || 0) * (1 - kedip); w.AK_22_EyeWideRight = (w.AK_22_EyeWideRight || 0) * (1 - kedip); }
  const [lx, ly] = st.lihat || [0, 0];
  if (lx > 0) { w.AK_15_EyeLookOutLeft = lx * 1.2; w.AK_14_EyeLookInRight = lx * 1.2; } else if (lx < 0) { w.AK_13_EyeLookInLeft = -lx * 1.2; w.AK_16_EyeLookOutRight = -lx * 1.2; }
  if (ly > 0) { w.AK_17_EyeLookUpLeft = ly * 1.5; w.AK_18_EyeLookUpRight = ly * 1.5; } else if (ly < 0) { w.AK_11_EyeLookDownLeft = -ly * 1.5; w.AK_12_EyeLookDownRight = -ly * 1.5; }
  if (st.tunduk > 0.15) { w.AK_11_EyeLookDownLeft = (w.AK_11_EyeLookDownLeft || 0) + 0.35; w.AK_12_EyeLookDownRight = (w.AK_12_EyeLookDownRight || 0) + 0.35; }
  if (st.morf) tambah(w, st.morf);
  aturWajah(T, w);
  // air mata
  for (const [e, d] of T.air) { d.visible = !!st.air; if (st.air) { const p = e.getWorldPosition(v3()), r = o.rotation.y, f = new THREE.Vector3(Math.sin(r), 0, Math.cos(r)); const turun = 0.02 + ((t * 0.02) % 0.03);
    d.position.copy(o.worldToLocal(p.addScaledVector(f, 0.022).add(new THREE.Vector3(0, -turun, 0)))); d.rotation.set(0, 0, 0); } }
  o.visible = !st.hilang; o.updateMatrixWorld(true);
}
