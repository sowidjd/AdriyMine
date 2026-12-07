// Merapikan tokoh 3D Quaternius: (1) wajah kartun berekspresi (kanvas yang ditempel pas di kulit wajah),
// (2) tangan baru dengan 5 jari beruas, menggantikan tangan "sarung" bawaan. Lihat ATURAN-GAYA §13.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const v3 = () => new THREE.Vector3();
function tulangUtama(m, i) { const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight; let b = 0, bi = 0; for (let c = 0; c < 4; c++) { const w = sw.getComponent(i, c); if (w > b) { b = w; bi = si.getComponent(i, c); } } return m.skeleton.bones[bi].name; }
function matDari(m, gi) { return Array.isArray(m.material) ? m.material[gi] : m.material; }
function posDunia(m, i, out) { m.getVertexPosition(i, out); return out.applyMatrix4(m.matrixWorld); }

// buang segitiga (per material) yang salah satu titiknya dikuasai tulang tertentu
function buang(o, uji) {
  o.traverse((m) => { if (!m.isSkinnedMesh) return; const g = m.geometry.clone(), idx = g.index.array, baru = [];
    for (let k = 0; k < idx.length; k += 3) { const mat = m.material.name; if (!(uji(mat, tulangUtama(m, idx[k])) || uji(mat, tulangUtama(m, idx[k + 1])) || uji(mat, tulangUtama(m, idx[k + 2])))) baru.push(idx[k], idx[k + 1], idx[k + 2]); }
    g.setIndex(baru); m.geometry = g; });
}

// ---------------- WAJAH ----------------
// e = { ekspresi: 'senang'|'datar'|'sedih'|'kaget'|'curiga'|'takut'|'cemas', buka: 0..1 (mulut bicara), kedip: 0..1, lihat: [x,y] -1..1 }
export function pasangWajah(o, opsi = {}) {
  o.updateMatrixWorld(true);
  const head = o.getObjectByName('Head'), fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion())).normalize();
  const up = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3().crossVectors(up, fwd).normalize();   // kanan GAMBAR (kiri tokoh)
  // titik mata asli → pusat mata
  const mata = []; let kulit = null; const p = v3();
  o.traverse((m) => { if (!m.isSkinnedMesh) return; if (m.material.name === 'Skin') kulit = m;
    if (m.material.name === 'Eyes') for (let i = 0; i < m.geometry.attributes.position.count; i++) if (tulangUtama(m, i) === 'Head') mata.push(posDunia(m, i, v3())); });
  const tengah = mata.reduce((a, b) => a.add(b), v3()).multiplyScalar(1 / mata.length);
  const ka = mata.filter((q) => q.clone().sub(tengah).dot(right) > 0), ki = mata.filter((q) => q.clone().sub(tengah).dot(right) <= 0);
  const pusat = (L) => L.reduce((a, b) => a.add(b), v3()).multiplyScalar(1 / L.length);
  const jarakMata = pusat(ka).sub(pusat(ki)).dot(right);
  // buang mata/alis hitam bawaan
  buang(o, (mat, b) => mat === 'Eyes' && b === 'Head');
  // kulit wajah bagian depan → cangkang tipis bertekstur kanvas
  const S = 0.17, B = 0.08, C = tengah.clone().addScaledVector(up, -0.03), inti = tengah.clone().addScaledVector(fwd, -0.085);
  const g = kulit.geometry, idx = g.index.array, pos = [], uv = [], ind = [], peta = new Map();
  const ambil = (i) => { if (peta.has(i)) return peta.get(i); const q = posDunia(kulit, i, v3()), d = q.clone().sub(C);
    const n = q.clone().sub(inti).normalize(); q.addScaledVector(n, 0.0012); const lok = head.worldToLocal(q.clone());
    pos.push(lok.x, lok.y, lok.z); uv.push(0.5 + d.dot(right) / S, 0.5 + d.dot(up) / S); peta.set(i, pos.length / 3 - 1); return pos.length / 3 - 1; };
  for (let k = 0; k < idx.length; k += 3) { const t = [idx[k], idx[k + 1], idx[k + 2]]; if (!t.every((i) => tulangUtama(kulit, i) === 'Head')) continue;
    const ok = t.every((i) => { const d = posDunia(kulit, i, p).sub(C); return d.dot(fwd) > -0.02 && Math.abs(d.dot(right)) < B && Math.abs(d.dot(up)) < B; });
    if (ok) ind.push(...t.map(ambil)); }
  { const baru = []; for (let k = 0; k < ind.length; k += 3) { const t = [ind[k], ind[k + 1], ind[k + 2]]; if (t.every((i) => uv[i * 2] > 0.01 && uv[i * 2] < 0.99 && uv[i * 2 + 1] > 0.01 && uv[i * 2 + 1] < 0.99)) baru.push(...t); } ind.length = 0; ind.push(...baru); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ind); geo.computeVertexNormals();
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -4, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 2; head.add(mesh);
  const gaya = { kulit: opsi.kulit || '#d2a274', alis: opsi.alis || '#2a1d14', iris: opsi.iris || '#5a3a22', tua: !!opsi.tua };
  let akhir = '';
  function gambar(e = {}) {
    const kunci = JSON.stringify(e); if (kunci === akhir) return; akhir = kunci;
    const c = cv.getContext('2d'), W = cv.width, D = 1280, f = (W / S) / D; c.clearRect(0, 0, W, W); c.save(); c.translate(W / 2, W / 2); c.scale(f, f); c.translate(-256, -256);   // satuan gambar: 1280 per meter
    const X0 = 256, Y = 256 - 0.03 * D, dx = (jarakMata / 2) * D, ek = e.ekspresi || 'datar', bk = Math.max(0, Math.min(1, e.buka || 0));
    const P = { // bukaan kelopak atas (0 tutup..1 lebar), miring kelopak, alis: naik, miring (+ = ujung dalam turun = marah/curiga), mulut: lengkung (+ senyum)
      senang: { lid: 1.0, lidMiring: 0, aN: 4, aM: -2, lk: 14, pipi: 0.24, pipiNaik: 5 }, datar: { lid: 0.8, lidMiring: 0, aN: 0, aM: 0, lk: 2, pipi: 0.1 },
      sedih: { lid: 0.62, lidMiring: -5, aN: 3, aM: -9, lk: -7, pipi: 0.05 }, kaget: { lid: 1.05, lidMiring: 0, aN: 12, aM: -3, lk: 0, pipi: 0.05, o: 1 },
      curiga: { lid: 0.5, lidMiring: 4, aN: -3, aM: 8, lk: -2, pipi: 0.05 }, takut: { lid: 1.0, lidMiring: -3, aN: 9, aM: -10, lk: -5, pipi: 0.02 },
      cemas: { lid: 0.78, lidMiring: -3, aN: 6, aM: -7, lk: -3, pipi: 0.05 } }[ek] || {};
    const lid = (P.lid ?? 0.8) * (1 - (e.kedip || 0)), [lx, ly] = e.lihat || [0, 0];
    // pipi merona tipis (ramah)
    for (const sx of [-1, 1]) { const gr = c.createRadialGradient(X0 + sx * dx * 1.05, Y + 42, 2, X0 + sx * dx * 1.05, Y + 42, 26); gr.addColorStop(0, `rgba(230,110,100,${P.pipi ?? 0.1})`); gr.addColorStop(1, 'rgba(230,110,100,0)'); c.fillStyle = gr; c.fillRect(X0 + sx * dx - 40, Y + 10, 80, 70); }
    for (const sx of [-1, 1]) {   // sx -1 = mata kiri gambar
      const cx = X0 + sx * dx, rx = 15.5, ry = 13;
      c.save(); c.beginPath(); c.ellipse(cx, Y, rx, ry, 0, 0, Math.PI * 2); c.clip();
      c.fillStyle = '#fbf8f1'; c.fillRect(cx - rx, Y - ry, rx * 2, ry * 2);
      const ix = cx + lx * 5, iy = Y + ly * 4 + 1; c.fillStyle = gaya.iris; c.beginPath(); c.arc(ix, iy, 9, 0, 7); c.fill();
      c.fillStyle = '#120c08'; c.beginPath(); c.arc(ix, iy, 4.6, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ix - 3, iy - 3.5, 2.6, 0, 7); c.fill(); c.beginPath(); c.arc(ix + 3, iy + 2.5, 1.1, 0, 7); c.fill();
      if (P.pipiNaik) { c.save(); c.restore(); c.fillStyle = gaya.kulit; c.beginPath(); c.ellipse(cx, Y + ry * 1.75 - P.pipiNaik, rx * 1.6, ry, 0, 0, Math.PI * 2); c.fill(); }
      // kelopak atas (warna kulit) — miring: ujung dalam lebih rendah bila lidMiring > 0
      const tepi = Y - ry + (1 - Math.min(lid, 1)) * ry * 2, m = (P.lidMiring || 0) * (lid < 1 ? 1 : 0);
      c.fillStyle = gaya.kulit; c.beginPath(); c.moveTo(cx - rx - 2, Y - ry - 4); c.lineTo(cx + rx + 2, Y - ry - 4); c.lineTo(cx + rx + 2, tepi + sx * -m); c.lineTo(cx - rx - 2, tepi + sx * m); c.closePath(); c.fill();
      c.restore();
      // garis kelopak (bulu mata) + garis luar
      const tepi2 = Y - ry + (1 - Math.min(lid, 1)) * ry * 2, m2 = P.lidMiring || 0;
      c.strokeStyle = '#2a1a12'; c.lineWidth = 3.2; c.lineCap = 'round';
      if (lid < 0.08) { c.beginPath(); c.moveTo(cx - rx, Y + 1); c.quadraticCurveTo(cx, Y + (ek === 'senang' ? -6 : 5), cx + rx, Y + 1); c.stroke(); }
      else if (lid < 1) { c.beginPath(); c.moveTo(cx - rx, tepi2 + sx * m2); c.lineTo(cx + rx, tepi2 - sx * m2); c.stroke(); c.lineWidth = 1.6; c.beginPath(); c.ellipse(cx, Y, rx, ry, 0, 0.15, Math.PI - 0.15); c.stroke(); }
      else { c.beginPath(); c.ellipse(cx, Y, rx, ry, 0, Math.PI + 0.1, -0.1); c.stroke(); if (!P.pipiNaik) { c.lineWidth = 1.6; c.beginPath(); c.ellipse(cx, Y, rx, ry, 0, 0.15, Math.PI - 0.15); c.stroke(); } }
      // alis: tebal membulat
      const ay = Y - 27 - (P.aN || 0), dalam = cx - sx * 13, luar = cx + sx * 15, mi = P.aM || 0;
      c.strokeStyle = gaya.alis; c.lineWidth = 6.5; c.beginPath(); c.moveTo(dalam, ay + mi * 0.5); c.quadraticCurveTo(cx, ay - 4 - mi * 0.1, luar, ay + 1 - mi * 0.5); c.stroke();
      if (gaya.tua) { c.strokeStyle = 'rgba(90,55,35,0.45)'; c.lineWidth = 1.5; for (const k of [0, 1]) { c.beginPath(); c.moveTo(cx + sx * (rx + 3), Y - 3 + k * 6); c.lineTo(cx + sx * (rx + 10), Y - 6 + k * 9); c.stroke(); } }
    }
    if (gaya.tua) { c.strokeStyle = 'rgba(90,55,35,0.35)'; c.lineWidth = 1.6; for (const k of [0, 1, 2]) { c.beginPath(); c.moveTo(X0 - 34, Y - 52 - k * 9); c.quadraticCurveTo(X0, Y - 56 - k * 9, X0 + 34, Y - 52 - k * 9); c.stroke(); }
      for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(X0 + sx * 20, Y + 50); c.quadraticCurveTo(X0 + sx * 30, Y + 72, X0 + sx * 27, Y + 90); c.stroke(); } }
    // mulut
    const my = Y + jarakMata * 0.87 * D, lebar = ek === 'kaget' ? 10 : 22, lk = P.lk || 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (bk > 0.05 || P.o) { const h = P.o ? 22 + bk * 8 : 6 + bk * 22, w = P.o ? 12 : lebar + bk * 3;
      c.fillStyle = '#5a1e1e'; c.beginPath(); c.moveTo(X0 - w, my - lk * 0.3); c.quadraticCurveTo(X0, my + lk * 0.4 - h * 0.25, X0 + w, my - lk * 0.3); c.quadraticCurveTo(X0, my + h, X0 - w, my - lk * 0.3); c.fill();
      c.save(); c.clip(); c.fillStyle = '#f4f0ea'; c.fillRect(X0 - w, my - 12, w * 2, 12 + h * 0.18); c.fillStyle = '#c8605a'; c.beginPath(); c.ellipse(X0, my + h * 0.85, w * 0.6, h * 0.4, 0, 0, 7); c.fill(); c.restore();
      c.strokeStyle = '#4a1e18'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(X0 - w, my - lk * 0.3); c.quadraticCurveTo(X0, my + h, X0 + w, my - lk * 0.3); c.quadraticCurveTo(X0, my + lk * 0.4 - h * 0.25, X0 - w, my - lk * 0.3); c.stroke();
    } else { c.strokeStyle = '#5a2620'; c.lineWidth = 3.6; c.beginPath(); c.moveTo(X0 - lebar, my - lk * 0.45); c.quadraticCurveTo(X0, my + lk * 0.75, X0 + lebar, my - lk * 0.45); c.stroke(); }
    c.restore(); tex.needsUpdate = true;
  }
  gambar({});
  return { atur: gambar, mesh, kanvas: cv };
}

// ---------------- TANGAN ----------------
// pose per jari [telunjuk, tengah, manis, kelingking] = tekuk 0..1 ; jempol: tekuk 0..1
const POSE = { santai: { j: [0.22, 0.28, 0.32, 0.36], jp: 0.2 }, genggam: { j: [1, 1, 1, 1], jp: 0.9 }, tunjuk: { j: [0, 1, 1, 1], jp: 0.8 }, pegang: { j: [0.55, 0.62, 0.68, 0.72], jp: 0.55 }, buka: { j: [0, 0, 0, 0], jp: 0 } };
export function pasangTangan(o, opsi = {}) {
  o.updateMatrixWorld(true);
  buang(o, (mat, b) => mat === 'Skin' && /^(Palm|MiddleHand|Fingers|Thumb1|Thumb2)[LR]$/.test(b));
  const kulit = new THREE.MeshStandardMaterial({ color: opsi.kulit || '#d2a274', roughness: 0.72 }), kuku = new THREE.MeshStandardMaterial({ color: '#e8c0a8', roughness: 0.45 });
  const tangan = {};
  for (const sisi of ['L', 'R']) {
    const palm = o.getObjectByName('Palm' + sisi), jari = o.getObjectByName('Fingers' + sisi) || o.getObjectByName('MiddleHand' + sisi), jem = o.getObjectByName('Thumb1' + sisi);
    const wP = palm.getWorldPosition(v3()), dY = palm.worldToLocal(jari.getWorldPosition(v3())).normalize(), dT = palm.worldToLocal(jem.getWorldPosition(v3()));
    const dX = dT.sub(dY.clone().multiplyScalar(dT.dot(dY))).normalize(), dZ = new THREE.Vector3().crossVectors(dX, dY);
    const sp = sisi === 'R' ? 1 : -1;   // sisi telapak = +Z*sp
    const akar = new THREE.Group(); akar.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(dX, dY, dZ));
    const ws = palm.getWorldScale(v3()).x; akar.scale.setScalar(1 / ws); palm.add(akar);
    const mesh = (geo, m = kulit) => { const x = new THREE.Mesh(geo, m); x.castShadow = true; x.receiveShadow = true; return x; };
    const pergelangan = mesh(new THREE.CapsuleGeometry(0.026, 0.03, 6, 14)); pergelangan.scale.set(1.15, 1, 0.8); pergelangan.position.y = -0.005; akar.add(pergelangan);
    const gt = new THREE.SphereGeometry(1, 28, 20), pt = gt.attributes.position; for (let i = 0; i < pt.count; i++) { const sg = (a, e) => Math.sign(a) * Math.pow(Math.abs(a), e); let x = sg(pt.getX(i), 0.45) * 0.037, y = sg(pt.getY(i), 0.55) * 0.043, z = sg(pt.getZ(i), 0.8) * 0.016; const k = (y + 0.043) / 0.086; x *= 0.82 + 0.18 * k; z *= 1.1 - 0.2 * k; pt.setXYZ(i, x, y, z); } gt.computeVertexNormals(); const telapak = mesh(gt); telapak.position.set(0, 0.046, 0); akar.add(telapak);
    // buku jari (kecil) supaya telapak menyambung ke jari
    for (const [x, y, r] of [[0.026, 0.082, 0.0092], [0.009, 0.085, 0.0095], [-0.009, 0.083, 0.0092], [-0.025, 0.077, 0.0083]]) { const k = mesh(new THREE.SphereGeometry(r, 14, 10)); k.position.set(x, y, 0); akar.add(k); }
    // jari = satu tabung halus yang ditekuk (bukan ruas manik-manik); dibangun ulang tiap ganti pose
    const daftarJari = [];   // {g: group pangkal, L: [ruas], r, m: mesh, k: kuku}
    const tambahJari = (induk, L, r) => { const m = mesh(new THREE.BufferGeometry()), k = mesh(new THREE.SphereGeometry(r * 0.72, 10, 8), kuku), u = mesh(new THREE.SphereGeometry(r * 0.8, 12, 10)); induk.add(m, k, u); const o2 = { m, k, u, L, r }; daftarJari.push(o2); return o2; };
    const bentuk = (J, sudut) => { const pts = [new THREE.Vector3()]; let th = 0, p0 = new THREE.Vector3(); J.L.forEach((L, i) => { th += sudut[i]; const d = new THREE.Vector3(0, Math.cos(th), sp * Math.sin(th)); const mid = p0.clone().addScaledVector(d, L * 0.5); p0 = p0.clone().addScaledVector(d, L); pts.push(mid, p0.clone()); });
      const ujungR = J.r * 0.8, kurva = new THREE.CatmullRomCurve3(pts), TS = 30, RS = 14, g = new THREE.TubeGeometry(kurva, TS, J.r, RS, false), pa = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3();
      for (let i = 0; i <= TS; i++) { kurva.getPointAt(i / TS, c); const sk = 1 - 0.2 * (i / TS); for (let j = 0; j <= RS; j++) { const n = i * (RS + 1) + j; q.fromBufferAttribute(pa, n).sub(c); q.z *= 0.92; q.multiplyScalar(sk).add(c); pa.setXYZ(n, q.x, q.y, q.z); } }
      g.computeVertexNormals(); J.m.geometry.dispose(); J.m.geometry = g; J.u.position.copy(p0); J.u.scale.setScalar(ujungR / (J.r * 0.8));
      const tg = kurva.getTangentAt(0.93), bel = new THREE.Vector3(0, tg.z * sp, -tg.y * sp).normalize(); J.k.position.copy(kurva.getPointAt(0.93)).addScaledVector(bel, ujungR * 0.62); J.k.lookAt(J.k.position.clone().add(bel)); J.k.scale.set(0.85, 1, 0.3); J.k.rotateX(Math.PI / 2); J.k.scale.set(0.85, 1.2, 0.32); };
    const jariObj = [[0.026, 0.084, 0.074, 0.0092, -0.06], [0.009, 0.087, 0.081, 0.0095, -0.01], [-0.009, 0.085, 0.076, 0.009, 0.04], [-0.025, 0.079, 0.061, 0.0081, 0.1]].map(([x, y, L, r, mi]) => { const g = new THREE.Group(); g.position.set(x, y, 0); g.rotation.z = mi; akar.add(g); return tambahJari(g, [L * 0.46, L * 0.31, L * 0.25], r); });
    // jempol
    const jp = new THREE.Group(); jp.position.set(0.028, 0.016, sp * 0.006); jp.rotation.set(sp * 0.12, 0, -0.5); akar.add(jp);
    const jpPangkal = mesh(new THREE.SphereGeometry(0.0145, 14, 10)); jpPangkal.scale.set(1, 1.4, 0.9); jpPangkal.position.y = 0.012; jp.add(jpPangkal);
    const jempol = tambahJari(jp, [0.034, 0.03, 0.026], 0.0108); if (window.__warnaUji) { jempol.m.material = new THREE.MeshStandardMaterial({ color: 'red' }); jariObj[0].m.material = new THREE.MeshStandardMaterial({ color: 'lime' }); }
    const atur = (nama) => { const p = typeof nama === 'string' ? POSE[nama] || POSE.santai : nama;
      jariObj.forEach((J, f) => { const t = p.j[f]; bentuk(J, [t * 1.4, t * 1.6, t * 1.1]); });
      bentuk(jempol, [0.08 + p.jp * 0.5, p.jp * 0.55, p.jp * 0.5]); jp.rotation.z = -0.5 + p.jp * 0.25; };
    atur(opsi.pose?.[sisi] || opsi.pose || 'santai'); tangan[sisi] = { atur, akar };
  }
  return tangan;
}
