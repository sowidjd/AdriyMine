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
  // ratakan bibir pahatan bawaan (bentuknya bikin mulut kartun terlihat aneh): haluskan titik di sekitar mulut
  kulit.receiveShadow = false;
  if (opsi.rataBibir !== false) { const g0 = kulit.geometry.clone(), pa = g0.attributes.position, n = pa.count, idx = g0.index.array, mulut = tengah.clone().addScaledVector(up, -jarakMata * 0.87), w = new Float32Array(n), q = v3();
    for (let i = 0; i < n; i++) { if (tulangUtama(kulit, i) !== 'Head') continue; const d = posDunia(kulit, i, q).sub(mulut); if (d.dot(fwd) < -0.03) continue;
      const e = (d.dot(right) / (jarakMata * 0.8)) ** 2 + (d.dot(up) / (jarakMata * 0.34)) ** 2; if (e < 1) w[i] = (1 - e) ** 1.5; }
    const tetangga = Array.from({ length: n }, () => new Set()); for (let k = 0; k < idx.length; k += 3) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b) tetangga[idx[k + a]].add(idx[k + b]);
    const P = Float32Array.from(pa.array); for (let it = 0; it < 60; it++) { const B = Float32Array.from(P); for (let i = 0; i < n; i++) { if (!w[i]) continue; let ax = 0, ay = 0, az = 0, c = 0; for (const j of tetangga[i]) { ax += B[j * 3]; ay += B[j * 3 + 1]; az += B[j * 3 + 2]; c++; } if (!c) continue; const f = 0.6 * Math.min(1, w[i] * 2); P[i * 3] += f * (ax / c - B[i * 3]); P[i * 3 + 1] += f * (ay / c - B[i * 3 + 1]); P[i * 3 + 2] += f * (az / c - B[i * 3 + 2]); } }
    pa.array.set(P); pa.needsUpdate = true; g0.computeVertexNormals(); kulit.geometry = g0; kulit.receiveShadow = false; }
  // brewok 3D bawaan (menutup mulut) dibuang; brewok digambar di tekstur wajah
  if (opsi.brewok) { o.traverse((m) => { if (!m.isSkinnedMesh || m.material.name !== 'Hair') return; const g = m.geometry.clone(), idx = g.index.array, baru = [], q = v3();
    const bawah = (i) => posDunia(m, i, q).sub(tengah).dot(up) < -0.022; for (let k = 0; k < idx.length; k += 3) if (!(bawah(idx[k]) && bawah(idx[k + 1]) && bawah(idx[k + 2]))) baru.push(idx[k], idx[k + 1], idx[k + 2]); g.setIndex(baru); m.geometry = g; }); }
  // alis 3D bawaan (bagian dari 'Hair') dibuang: alis sudah digambar di wajah (kalau tidak, alis jadi dobel)
  o.traverse((m) => { if (m.isMesh && m.material.name === 'Eyebrows') m.visible = false; });   // model yang punya material alis tersendiri
  o.traverse((m) => { if (!m.isSkinnedMesh || !/^Hair\d*$/.test(m.material.name)) return; const g = m.geometry.clone(), idx = g.index.array, baru = [], q = v3();
    const alis = (i) => { const d = posDunia(m, i, q).sub(tengah); return d.dot(up) > -0.005 && d.dot(up) < 0.05 && Math.abs(d.dot(right)) < 0.08 && d.dot(fwd) > -0.03; };
    for (let k = 0; k < idx.length; k += 3) if (!(alis(idx[k]) && alis(idx[k + 1]) && alis(idx[k + 2]))) baru.push(idx[k], idx[k + 1], idx[k + 2]); g.setIndex(baru); m.geometry = g; });
  // buang mata/alis hitam bawaan
  buang(o, (mat, b) => mat === 'Eyes' && b === 'Head');
  // kulit wajah bagian depan → cangkang tipis bertekstur kanvas
  const S = 0.4, B = 0.19, C = tengah.clone().addScaledVector(up, -0.03), inti = tengah.clone().addScaledVector(fwd, -0.085);
  const g = kulit.geometry, idx = g.index.array, pos = [], uv = [], ind = [], peta = new Map();
  const ambil = (i) => { if (peta.has(i)) return peta.get(i); const q = posDunia(kulit, i, v3()), d = q.clone().sub(C);
    const n = q.clone().sub(inti).normalize(); q.addScaledVector(n, 0.0012); const lok = head.worldToLocal(q.clone());
    pos.push(lok.x, lok.y, lok.z); uv.push(0.5 + d.dot(right) / S, 0.5 + d.dot(up) / S); peta.set(i, pos.length / 3 - 1); return pos.length / 3 - 1; };
  for (let k = 0; k < idx.length; k += 3) { const t = [idx[k], idx[k + 1], idx[k + 2]]; if (!t.every((i) => /^(Head|Neck)$/.test(tulangUtama(kulit, i)))) continue;
    const ok = t.every((i) => { const d = posDunia(kulit, i, p).sub(C); return d.dot(fwd) > -0.05 && Math.abs(d.dot(right)) < B && Math.abs(d.dot(up)) < B; });
    if (ok) ind.push(...t.map(ambil)); }
  { const baru = []; for (let k = 0; k < ind.length; k += 3) { const t = [ind[k], ind[k + 1], ind[k + 2]]; if (t.every((i) => uv[i * 2] > 0.01 && uv[i * 2] < 0.99 && uv[i * 2 + 1] > 0.01 && uv[i * 2 + 1] < 0.99)) baru.push(...t); } ind.length = 0; ind.push(...baru); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(ind); geo.computeVertexNormals();
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -4, depthWrite: false });
  const mesh = new THREE.Mesh(geo, window.__merah ? new THREE.MeshBasicMaterial({ color: 'red', wireframe: true }) : mat); mesh.renderOrder = 2; head.add(mesh);
  const gaya = { kulit: opsi.kulit || '#d2a274', alis: opsi.alis || '#2a1d14', iris: opsi.iris || '#5a3a22', tua: !!opsi.tua, wanita: !!opsi.wanita, bibir: opsi.bibir || (opsi.wanita ? '#c0605e' : null) };
  { const c0 = new THREE.Color(gaya.iris); gaya.irisTerang = '#' + c0.clone().lerp(new THREE.Color('#e0b070'), 0.35).getHexString(); gaya.irisGelap = '#' + c0.clone().multiplyScalar(0.45).getHexString(); }
  let akhir = '';
  function gambar(e = {}) {
    const kunci = JSON.stringify(e); if (kunci === akhir) return; akhir = kunci;
    const c = cv.getContext('2d'), W = cv.width, D = 1280, f = (W / S) / D; c.clearRect(0, 0, W, W);
    if (opsi.polos) { tex.needsUpdate = true; return; }   // sosok tanpa wajah (bayangan)
    c.save(); c.translate(W / 2, W / 2); c.scale(f, f); c.translate(-256, -256);   // satuan gambar: 1280 per meter
    const X0 = 256, Y = 256 - 0.03 * D, dx = (jarakMata / 2) * D, ek = e.ekspresi || 'datar', bk = Math.max(0, Math.min(1, e.buka || 0));
    const P = { // bukaan kelopak atas (0 tutup..1 lebar), miring kelopak, alis: naik, miring (+ = ujung dalam turun = marah/curiga), mulut: lengkung (+ senyum)
      senang: { lid: 1.0, lidMiring: 0, aN: 4, aM: -2, lk: 14, pipi: 0.24, pipiNaik: 5 }, datar: { lid: 0.86, lidMiring: 0, aN: 0, aM: 0, lk: 5, pipi: 0.12 },
      sedih: { lid: 0.62, lidMiring: -5, aN: 3, aM: -9, lk: -7, pipi: 0.05 }, kaget: { lid: 1.05, lidMiring: 0, aN: 12, aM: -3, lk: 0, pipi: 0.05, o: 1 },
      curiga: { lid: 0.5, lidMiring: 4, aN: -3, aM: 8, lk: -2, pipi: 0.05 }, takut: { lid: 1.0, lidMiring: -3, aN: 9, aM: -10, lk: -5, pipi: 0.02 },
      cemas: { lid: 0.78, lidMiring: -3, aN: 6, aM: -7, lk: -3, pipi: 0.05 } }[ek] || {};
    const lid = (P.lid ?? 0.8) * (1 - (e.kedip || 0)), [lx, ly] = e.lihat || [0, 0];
    // pipi merona tipis (ramah)
    for (const sx of [-1, 1]) { const gr = c.createRadialGradient(X0 + sx * dx * 1.05, Y + 42, 2, X0 + sx * dx * 1.05, Y + 42, 26); gr.addColorStop(0, `rgba(230,110,100,${P.pipi ?? 0.1})`); gr.addColorStop(1, 'rgba(230,110,100,0)'); c.fillStyle = gr; c.fillRect(X0 + sx * dx - 40, Y + 10, 80, 70); }
    for (const sx of [-1, 1]) {   // sx -1 = mata kiri gambar. Mata besar & bulat (gaya kartun modern: ramah, tidak 'mati')
      const cx = X0 + sx * dx, rx = gaya.wanita ? 19 : 18, ry = gaya.wanita ? 17.5 : 16, Yc = Y + 1;
      c.save(); c.beginPath(); c.ellipse(cx, Yc, rx, ry, 0, 0, Math.PI * 2); c.clip();
      c.fillStyle = '#fdfbf6'; c.fillRect(cx - rx, Yc - ry, rx * 2, ry * 2);
      c.fillStyle = 'rgba(120,90,70,0.16)'; c.fillRect(cx - rx, Yc - ry, rx * 2, 6);   // bayangan kelopak di bola mata (memberi kedalaman)
      const ix = cx + lx * 6, iy = Yc + ly * 5 + 1, ir = 11.5;
      const gi = c.createRadialGradient(ix, iy - 2, 2, ix, iy, ir); gi.addColorStop(0, gaya.irisTerang); gi.addColorStop(0.75, gaya.iris); gi.addColorStop(1, gaya.irisGelap);
      c.fillStyle = gi; c.beginPath(); c.arc(ix, iy, ir, 0, 7); c.fill();
      c.fillStyle = '#100a07'; c.beginPath(); c.arc(ix, iy, 5.6, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ix - 4, iy - 4.5, 3.4, 0, 7); c.fill(); c.globalAlpha = 0.85; c.beginPath(); c.arc(ix + 4, iy + 3.5, 1.5, 0, 7); c.fill(); c.globalAlpha = 1;
      if (P.pipiNaik) { c.fillStyle = gaya.kulit; c.beginPath(); c.ellipse(cx, Yc + ry * 1.7 - P.pipiNaik, rx * 1.6, ry, 0, 0, Math.PI * 2); c.fill(); }
      const tepi = Yc - ry + (1 - Math.min(lid, 1)) * ry * 2, m = (P.lidMiring || 0) * (lid < 1 ? 1 : 0);
      c.fillStyle = gaya.kulit; c.beginPath(); c.moveTo(cx - rx - 2, Yc - ry - 4); c.lineTo(cx + rx + 2, Yc - ry - 4); c.lineTo(cx + rx + 2, tepi + sx * -m); c.lineTo(cx - rx - 2, tepi + sx * m); c.closePath(); c.fill();
      c.restore();
      // garis bulu mata atas (tebal, ujung luar sedikit naik) + garis bawah tipis
      const tepi2 = Yc - ry + (1 - Math.min(lid, 1)) * ry * 2, m2 = P.lidMiring || 0, luarX = cx + sx * rx, dalamX = cx - sx * rx;
      c.strokeStyle = '#24160f'; c.lineCap = 'round'; c.lineJoin = 'round';
      if (lid < 0.08) { c.lineWidth = 3.6; c.beginPath(); c.moveTo(cx - rx, Yc + 2); c.quadraticCurveTo(cx, Yc + (ek === 'senang' ? -7 : 6), cx + rx, Yc + 2); c.stroke(); }
      else {
        c.lineWidth = 4.2; c.beginPath();
        if (lid < 1) { c.moveTo(dalamX, tepi2 - sx * sx * m2 * (sx > 0 ? 1 : -1) * 0 + (sx > 0 ? m2 : -m2) * 0); c.moveTo(cx - rx, tepi2 + sx * m2); c.lineTo(cx + rx, tepi2 - sx * m2); }
        else c.ellipse(cx, Yc, rx, ry, 0, Math.PI + 0.28, -0.28);   // ujung garis di atas garis tengah mata (tidak melorot ke bawah)
        c.stroke();
        if (gaya.wanita) {   // ujung luar (perempuan): menyambung dari ujung garis bulu mata, mengarah ke atas-luar
          const ux = cx + sx * rx * Math.cos(0.28), uy = lid < 1 ? tepi2 - sx * m2 : Yc - ry * Math.sin(0.28);
          c.lineWidth = 3.2; c.beginPath(); c.moveTo(ux, uy); c.lineTo(ux + sx * 6, uy - 7); c.stroke(); }
        if (gaya.wanita) { c.lineWidth = 1.8; for (const k of [0, 1, 2]) { const a = -0.35 - k * 0.32, bx = cx + sx * Math.cos(a) * rx, by = Math.min(Yc + Math.sin(a) * ry, tepi2 + 2); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + sx * (4 + k), by - 6 + k); c.stroke(); } }
        c.strokeStyle = 'rgba(60,35,25,0.45)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(cx, Yc, rx, ry, 0, 0.35, Math.PI - 0.35); c.stroke();
      }
      // alis: bentuk berisi meruncing ke luar (pangkal dalam lebih tebal); perempuan lebih tipis & melengkung
      const ay = Yc - ry - 13 - (P.aN || 0), mi = P.aM || 0, tb = gaya.wanita ? 4.2 : 6.5;
      const ax0 = cx - sx * (rx * 0.75), ax1 = cx + sx * (rx + 4), ay0 = ay + mi * 0.5, ay1 = ay + 3 - mi * 0.5, puncak = ay - (gaya.wanita ? 7 : 4) - mi * 0.1;
      c.fillStyle = gaya.alis; c.beginPath(); c.moveTo(ax0, ay0 - tb * 0.5); c.quadraticCurveTo(cx + sx * 2, puncak - tb * 0.6, ax1, ay1); c.quadraticCurveTo(cx + sx * 2, puncak + tb * 0.55, ax0, ay0 + tb * 0.55); c.closePath(); c.fill();
      if (gaya.tua) { c.strokeStyle = 'rgba(90,55,35,0.45)'; c.lineWidth = 1.5; for (const k of [0, 1]) { c.beginPath(); c.moveTo(cx + sx * (rx + 3), Yc - 3 + k * 6); c.lineTo(cx + sx * (rx + 10), Yc - 6 + k * 9); c.stroke(); } }
    }
    // lubang hidung (bayangan lembut di bawah ujung hidung)
    { const ny = Y + jarakMata * 0.6 * D; c.save(); c.filter = 'blur(1.2px)'; c.fillStyle = 'rgba(80,35,25,0.5)'; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(X0 + sx * 6.5, ny, 3.6, 2.2, sx * 0.35, 0, 7); c.fill(); } c.restore(); }
    if (gaya.tua) { c.strokeStyle = 'rgba(90,55,35,0.35)'; c.lineWidth = 1.6; for (const k of [0, 1, 2]) { c.beginPath(); c.moveTo(X0 - 34, Y - 52 - k * 9); c.quadraticCurveTo(X0, Y - 56 - k * 9, X0 + 34, Y - 52 - k * 9); c.stroke(); }
      for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(X0 + sx * 20, Y + 50); c.quadraticCurveTo(X0 + sx * 30, Y + 72, X0 + sx * 27, Y + 90); c.stroke(); } }
    if (opsi.brewok) { const my0 = Y + jarakMata * 0.87 * D; c.save(); c.filter = 'blur(1.5px)'; c.fillStyle = opsi.brewok; c.beginPath();
      c.moveTo(X0 - 84, Y + 12); c.quadraticCurveTo(X0 - 90, Y + 150, X0, Y + 178); c.quadraticCurveTo(X0 + 90, Y + 150, X0 + 84, Y + 12); c.lineTo(X0 + 66, Y + 22);
      c.quadraticCurveTo(X0 + 58, my0 - 30, X0 + 26, my0 - 22); c.quadraticCurveTo(X0, my0 - 30, X0 - 26, my0 - 22); c.quadraticCurveTo(X0 - 58, my0 - 30, X0 - 66, Y + 22); c.closePath(); c.fill();
      c.filter = 'none'; c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.ellipse(X0, my0 + 2, 27, 9, 0, 0, 7); c.fill(); c.globalCompositeOperation = 'source-over';
      c.fillStyle = 'rgba(255,255,255,0.18)'; for (let i = 0; i < 260; i++) { const a = Math.random() * 6.28, r = Math.random(); c.fillRect(X0 + Math.cos(a) * 80 * r, my0 + 10 + Math.sin(a) * 55 * r, 1.4, 2.2); } c.restore(); }
    // luka: plester di dahi + goresan di pipi
    if (opsi.luka) { c.save(); c.translate(X0 + 38, Y - 70); c.rotate(-0.4); c.fillStyle = '#e8c8a0'; c.beginPath(); c.roundRect(-34, -11, 68, 22, 8); c.fill(); c.fillStyle = '#d4ae86'; c.fillRect(-10, -9, 20, 18); c.restore();
      c.strokeStyle = 'rgba(150,40,40,0.75)'; c.lineWidth = 2.5; for (const k of [0, 1, 2]) { c.beginPath(); c.moveTo(X0 - 62 + k * 7, Y + 30 + k * 4); c.lineTo(X0 - 36 + k * 7, Y + 52 + k * 4); c.stroke(); }
      c.fillStyle = 'rgba(110,60,120,0.25)'; c.beginPath(); c.ellipse(X0 + dx, Y + 4, 26, 21, 0, 0, 7); c.fill(); }
    // air mata
    if (e.air) { c.fillStyle = 'rgba(140,200,255,0.75)'; for (const sx of [-1, 1]) { const cx = X0 + sx * dx; c.beginPath(); c.moveTo(cx + sx * 6, Y + 12); c.quadraticCurveTo(cx + sx * 12, Y + 45, cx + sx * 8, Y + 70); c.lineTo(cx + sx * 3, Y + 70); c.quadraticCurveTo(cx + sx * 6, Y + 40, cx + sx * 6, Y + 12); c.fill(); c.beginPath(); c.arc(cx + sx * 6, Y + 72, 5, 0, 7); c.fill(); } }
    // mulut
    const my = Y + jarakMata * 0.87 * D, lebar = ek === 'kaget' ? 10 : 22, lk = P.lk || 0;
    let m = c; if (tempel) { c.restore(); m = cv2.getContext('2d'); m.clearRect(0, 0, cv2.width, cv2.height); m.save(); if (opsi.brewok) { m.fillStyle = opsi.brewok; m.beginPath(); m.roundRect(4, 4, cv2.width - 8, cv2.height - 8, 60); m.fill(); } m.translate(cv2.width / 2, cv2.height / 2); m.scale(cv2.width / (LM * D), cv2.width / (LM * D)); m.translate(-X0, -my); }
    m.lineCap = 'round'; m.lineJoin = 'round';
    if (bk > 0.05 || P.o) { const h = P.o ? 22 + bk * 8 : 6 + bk * 22, w = P.o ? 12 : lebar + bk * 3;
      m.fillStyle = '#5a1e1e'; m.beginPath(); m.moveTo(X0 - w, my - lk * 0.3); m.quadraticCurveTo(X0, my + lk * 0.4 - h * 0.25, X0 + w, my - lk * 0.3); m.quadraticCurveTo(X0, my + h, X0 - w, my - lk * 0.3); m.fill();
      m.save(); m.clip(); m.fillStyle = '#f4f0ea'; m.fillRect(X0 - w, my - 12, w * 2, 12 + h * 0.18); m.fillStyle = '#c8605a'; m.beginPath(); m.ellipse(X0, my + h * 0.85, w * 0.6, h * 0.4, 0, 0, 7); m.fill(); m.restore();
      m.strokeStyle = gaya.bibir || '#4a1e18'; m.lineWidth = gaya.bibir ? 3.4 : 2.4; m.beginPath(); m.moveTo(X0 - w, my - lk * 0.3); m.quadraticCurveTo(X0, my + h, X0 + w, my - lk * 0.3); m.quadraticCurveTo(X0, my + lk * 0.4 - h * 0.25, X0 - w, my - lk * 0.3); m.stroke();
    } else {
      if (gaya.bibir) { m.fillStyle = gaya.bibir; m.beginPath(); m.moveTo(X0 - lebar, my - lk * 0.45); m.quadraticCurveTo(X0 - 8, my - 8, X0, my - 5); m.quadraticCurveTo(X0 + 8, my - 8, X0 + lebar, my - lk * 0.45); m.quadraticCurveTo(X0, my + 12 + lk * 0.4, X0 - lebar, my - lk * 0.45); m.fill(); }
      else { m.strokeStyle = 'rgba(110,50,40,0.28)'; m.lineWidth = 3; m.beginPath(); m.moveTo(X0 - 9, my + 9); m.quadraticCurveTo(X0, my + 12, X0 + 9, my + 9); m.stroke(); }   // bayangan bibir bawah
      m.strokeStyle = '#5a2620'; m.lineWidth = 3.4; m.beginPath(); m.moveTo(X0 - lebar, my - lk * 0.45); m.quadraticCurveTo(X0, my + lk * 0.75, X0 + lebar, my - lk * 0.45); m.stroke();
      m.lineWidth = 2; for (const sx of [-1, 1]) { m.beginPath(); m.moveTo(X0 + sx * (lebar - 1), my - lk * 0.45); m.lineTo(X0 + sx * (lebar + 3), my - lk * 0.45 - 2 - Math.max(0, lk) * 0.2); m.stroke(); } }   // sudut bibir
    if (tempel) { m.restore(); tex2.needsUpdate = true; c.save(); }
    c.restore(); tex.needsUpdate = true;
  }
  // mulut tempel: untuk wajah yang mulutnya tertutup brewok/lapisan lain, mulut digambar di lempeng kecil yang ditempel di permukaan terdepan
  const tempel = !!opsi.mulutTempel, LM = opsi.lebarMulut || 0.05, cv2 = document.createElement('canvas'); cv2.width = 256; cv2.height = 192; const tex2 = new THREE.CanvasTexture(cv2); tex2.colorSpace = THREE.SRGBColorSpace;
  if (tempel) { const pm = tengah.clone().addScaledVector(up, -jarakMata * 0.87); let titik = pm.clone(), terbaik = -1; { const q = v3(); for (let i = 0; i < kulit.geometry.attributes.position.count; i++) { const d = posDunia(kulit, i, q).clone().sub(pm), maju = d.dot(fwd); const samping = d.clone().addScaledVector(fwd, -maju).length(); if (samping < 0.008 && maju > terbaik) { terbaik = maju; titik = q.clone(); } } }
    const lem = new THREE.Mesh(new THREE.PlaneGeometry(LM, LM * cv2.height / cv2.width), new THREE.MeshStandardMaterial({ map: tex2, transparent: true, roughness: 0.75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
    lem.position.copy(titik).addScaledVector(fwd, 0.002); lem.lookAt(lem.position.clone().add(fwd)); lem.renderOrder = 3; head.attach(lem); }
  gambar({});
  return { atur: gambar, mesh, kanvas: cv, tengah: tengah.clone(), jarakMata, fwd: fwd.clone(), up: up.clone(), right: right.clone() };
}

// ---------------- TANGAN ----------------
// pose per jari [telunjuk, tengah, manis, kelingking] = tekuk 0..1 ; jempol: tekuk 0..1
const POSE = { santai: { j: [0.22, 0.28, 0.32, 0.36], jp: 0.2 }, genggam: { j: [1, 1, 1, 1], jp: 0.9 }, tunjuk: { j: [0, 1, 1, 1], jp: 0.8 }, pegang: { j: [0.55, 0.62, 0.68, 0.72], jp: 0.55 }, hp: { sudut: [[1.5, 1.25, 0.35], [1.5, 1.3, 0.35], [1.5, 1.3, 0.4], [1.45, 1.25, 0.4]], jpSudut: [0.15, 0.25, 0.2], jpRot: -0.15 }, buka: { j: [0, 0, 0, 0], jp: 0 } };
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
    const pergelangan = mesh(new THREE.CapsuleGeometry(0.022, 0.03, 6, 14)); pergelangan.scale.set(1.15, 1, 0.75); pergelangan.position.y = -0.005; akar.add(pergelangan);
    const gt = new THREE.SphereGeometry(1, 28, 20), pt = gt.attributes.position; for (let i = 0; i < pt.count; i++) { const sg = (a, e) => Math.sign(a) * Math.pow(Math.abs(a), e); let x = sg(pt.getX(i), 0.45) * 0.037, y = sg(pt.getY(i), 0.55) * 0.043, z = sg(pt.getZ(i), 0.8) * 0.016; const k = (y + 0.043) / 0.086; x *= 0.82 + 0.18 * k; z *= 1.1 - 0.2 * k; pt.setXYZ(i, x, y, z); } gt.computeVertexNormals(); const telapak = mesh(gt); telapak.position.set(0, 0.046, 0); akar.add(telapak);
    // buku jari (kecil) supaya telapak menyambung ke jari
    for (const [x, y, r] of [[0.026, 0.082, 0.0092], [0.009, 0.085, 0.0095], [-0.009, 0.083, 0.0092], [-0.025, 0.077, 0.0083]]) { const k = mesh(new THREE.SphereGeometry(r, 14, 10)); k.position.set(x, y, 0); akar.add(k); }
    // jari = satu tabung halus yang ditekuk (bukan ruas manik-manik); dibangun ulang tiap ganti pose
    const daftarJari = [];   // {g: group pangkal, L: [ruas], r, m: mesh, k: kuku}
    const tambahJari = (induk, L, r) => { const m = mesh(new THREE.BufferGeometry()), k = mesh(new THREE.SphereGeometry(r * 0.72, 10, 8), kuku), u = mesh(new THREE.SphereGeometry(r * 0.8, 12, 10)); induk.add(m, k, u); const o2 = { m, k, u, L, r }; daftarJari.push(o2); return o2; };
    const bentuk = (J, sudut) => { const pts = [new THREE.Vector3()]; let th = 0, p0 = new THREE.Vector3(); J.L.forEach((L, i) => { th += sudut[i]; const d = new THREE.Vector3(0, Math.cos(th), sp * Math.sin(th)); const mid = p0.clone().addScaledVector(d, L * 0.5); p0 = p0.clone().addScaledVector(d, L); pts.push(mid, p0.clone()); });
      const ujungR = J.r * 0.66, kurva = new THREE.CatmullRomCurve3(pts), TS = 30, RS = 14, g = new THREE.TubeGeometry(kurva, TS, J.r, RS, false), pa = g.attributes.position, c = new THREE.Vector3(), q = new THREE.Vector3();
      for (let i = 0; i <= TS; i++) { kurva.getPointAt(i / TS, c); const sk = 1 - 0.34 * (i / TS); for (let j = 0; j <= RS; j++) { const n = i * (RS + 1) + j; q.fromBufferAttribute(pa, n).sub(c); q.z *= 0.92; q.multiplyScalar(sk).add(c); pa.setXYZ(n, q.x, q.y, q.z); } }
      g.computeVertexNormals(); J.m.geometry.dispose(); J.m.geometry = g; J.u.position.copy(p0); J.u.scale.setScalar(ujungR / (J.r * 0.8));
      const tg = kurva.getTangentAt(0.93), bel = new THREE.Vector3(0, tg.z * sp, -tg.y * sp).normalize(); J.k.position.copy(kurva.getPointAt(0.93)).addScaledVector(bel, ujungR * 0.62); J.k.lookAt(J.k.position.clone().add(bel)); J.k.scale.set(0.85, 1, 0.3); J.k.rotateX(Math.PI / 2); J.k.scale.set(0.85, 1.2, 0.32); };
    const jariObj = [[0.026, 0.084, 0.074, 0.0082, -0.06], [0.009, 0.087, 0.081, 0.0085, -0.01], [-0.009, 0.085, 0.076, 0.008, 0.04], [-0.025, 0.079, 0.061, 0.0071, 0.1]].map(([x, y, L, r, mi]) => { const g = new THREE.Group(); g.position.set(x, y, 0); g.rotation.z = mi; akar.add(g); return tambahJari(g, [L * 0.46, L * 0.31, L * 0.25], r); });
    // jempol
    const jp = new THREE.Group(); jp.position.set(0.028, 0.016, sp * 0.006); jp.rotation.set(sp * 0.12, 0, -0.5); akar.add(jp);
    const jpPangkal = mesh(new THREE.SphereGeometry(0.0115, 14, 10)); jpPangkal.scale.set(0.95, 1.7, 0.85); jpPangkal.position.set(-0.004, 0.008, 0); jp.add(jpPangkal);
    const jempol = tambahJari(jp, [0.034, 0.03, 0.026], 0.0098); if (window.__warnaUji) { jempol.m.material = new THREE.MeshStandardMaterial({ color: 'red' }); jariObj[0].m.material = new THREE.MeshStandardMaterial({ color: 'lime' }); }
    const atur = (nama) => { const p = typeof nama === 'string' ? POSE[nama] || POSE.santai : nama;
      if (p.sudut) { jariObj.forEach((J, f) => bentuk(J, p.sudut[f])); bentuk(jempol, p.jpSudut); jp.rotation.z = p.jpRot; return; }
      jariObj.forEach((J, f) => { const t = p.j[f]; bentuk(J, [t * 1.4, t * 1.6, t * 1.1]); });
      bentuk(jempol, [0.08 + p.jp * 0.5, p.jp * 0.55, p.jp * 0.5]); jp.rotation.z = -0.5 + p.jp * 0.25; };
    atur(opsi.pose?.[sisi] || opsi.pose || 'santai'); tangan[sisi] = { atur, akar, sp };
  }
  return tangan;
}
