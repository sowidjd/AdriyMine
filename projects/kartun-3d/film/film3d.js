// Perender film GAYA 3D PENUH (shots.js: SET = { mode: '3d' }). Antarmuka sama dengan film2d.js (window.setTimeline,
// window.renderFrame), jadi render-film.mjs & rakit.py tetap dipakai. Aturan gaya: ATURAN-GAYA.md §14.
// Shot: { tempat, opsi, tokoh: { k: { pos:[x,z,arah], anim, eks, hp, tengok, tunduk, lihat, tangan, tunjuk, gemetar } },
//   kunci: { k: [[detik, {...}]] }, gerak: { k: { dari|ke:[x,z], t:[a,b], anim } }, kamera: ['dekat'|'sedang'|'ots'|'bebas', a, b],
//   cam: [[x,y,z],[lx,ly,lz],fov], cam2 (posisi akhir), fx: ['zoom','goyang','glitch','rekaman','putih','hitam'], sisipan }
import * as THREE from 'three';
import { TEMPAT as TEMPAT0, MUATAN } from './dunia3d.js';
import { TEMPAT07 } from './dunia3d07.js';
const TEMPAT = { ...TEMPAT0, ...TEMPAT07 };
import { buatTokoh, terapkan, transparan, LAMA_AKSI } from './tokoh3d.js';
import { draw as drawSisipan } from './sisipan.js';
import { drawHUD, hudState } from './hud.js';

const q = new URLSearchParams(location.search), EP = q.get('ep'), W = 1080, H = 1920;
await document.fonts.load('900 40px Inter');
const { SHOTS, CAST3D } = await import(`../cerita/${EP}/shots.js`);
const ren = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); ren.setSize(W, H); ren.setPixelRatio(1);
ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.outputColorSpace = THREE.SRGBColorSpace; ren.toneMapping = THREE.NeutralToneMapping; ren.toneMappingExposure = 1.0;   // Neutral: warna kartun tetap cerah (ACES membuat kusam/kelabu)
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, W / H, 0.05, 80);
const kanvas = document.createElement('canvas'); kanvas.width = W; kanvas.height = H; const g = kanvas.getContext('2d'); window.__g = g; document.body.append(kanvas);
const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H; const gt = tmp.getContext('2d');
// cahaya wajah: lembut dari arah kamera, tanpa bayangan (§14)
const wajahL = new THREE.DirectionalLight('#fff0e0', 0.8); scene.add(wajahL, wajahL.target);
// cahaya tepi (rim) dari belakang tokoh: memisahkan tokoh dari latar, kesan 3D kartun modern
const rimL = new THREE.DirectionalLight('#dfe8ff', 1.1); scene.add(rimL, rimL.target);
// tempat
const dipakai = new Set(SHOTS.map((s) => s.tempat).filter(Boolean)), tempat = {};
for (const n of dipakai) { tempat[n] = TEMPAT[n](scene); tempat[n].grup.visible = false; }
await Promise.all(MUATAN);   // perabot/kendaraan model CC0 selesai dimuat
// tokoh
const tokoh = {}, inst = {};   // inst: peran → kunci cast yang dipakai di shot ini (varian pakaian)
for (const [k, def] of Object.entries(CAST3D)) { tokoh[k] = await buatTokoh(scene, def); tokoh[k].o.visible = false; }
// layar wajah (tokoh tampil di layar mesin): kamera + render target
const rt = new THREE.WebGLRenderTarget(1024, 576, { colorSpace: THREE.SRGBColorSpace }); const camRT = new THREE.PerspectiveCamera(24, 1024 / 576, 0.05, 20);
const rtL = new THREE.PointLight('#e8f4ff', 0, 8, 1.2), rtL2 = new THREE.PointLight('#ffd8b0', 0, 8, 1.2); scene.add(rtL, rtL2);   // cahaya khusus tokoh di layar
const rtCanvas = document.createElement('canvas'); rtCanvas.width = 1024; rtCanvas.height = 576; const rtG = rtCanvas.getContext('2d'); const rtBuf = new Uint8Array(1024 * 576 * 4), rtImg = rtG.createImageData(1024, 576);

let TL = null; window.setTimeline = (tl) => { TL = tl; };
const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const seedOf = (k) => [...k].reduce((a, c) => a + c.charCodeAt(0), 0);
// acak tetap (deterministik) supaya render ulang sama persis
const acak = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// kedip hidup: jeda acak 1,8–5 dtk, sesekali kedip ganda; tutup cepat (~70 ms), buka lebih pelan (~120 ms)
function kedipOtomatis(T, sd, lambat) { let t0 = -acak(sd) * 3, i = 0; while (t0 < T + 1) { const lama = lambat ? 0.32 : 0.19, x = T - t0; if (x >= 0 && x < lama) { const c = lambat ? 0.12 : 0.07; return x < c ? x / c : 1 - (x - c) / (lama - c); }
    const ganda = acak(sd + i * 7.3) < 0.18; if (ganda && x >= lama && x < lama + 0.08 + lama) { const y = x - lama - 0.08; if (y >= 0) { return y < 0.07 ? y / 0.07 : Math.max(0, 1 - (y - 0.07) / 0.12); } }
    t0 += 1.8 + acak(sd + i * 3.1) * 3.2 + (ganda ? 0.4 : 0); i++; } return 0; }
// lirikan mata (saccade): titik pandang berganti tiap 0,6–2 dtk, pindah cepat (~3 frame)
function lirik(T, sd, skala) { let t0 = -acak(sd + 5) * 2, i = 0, a = [0, 0], b = [0, 0]; while (t0 <= T) { a = b; b = acak(sd + i * 1.7) < 0.45 ? [0, 0] : [(acak(sd + i * 2.3) - 0.5) * 0.7 * skala, (acak(sd + i * 4.1) - 0.5) * 0.35 * skala]; const nx = t0 + 0.6 + acak(sd + i * 9.7) * 1.4; if (nx > T) { const k = Math.min(1, (T - t0) / 0.12); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } t0 = nx; i++; } return b; }
// aksi aktif dari daftar [[jenis, mulai], ...]; status HP sesudah ambil/simpan
function aksiAktif(daftar, t) { let akt = null, hp; for (const [jenis, t0] of daftar || []) { if (t < t0) continue; const L = LAMA_AKSI[jenis] || 1.5; if (t - t0 < L) akt = { jenis, u: t - t0 }; if (jenis === 'ambilHp' && t - t0 >= L) hp = true; if (jenis === 'simpanHp' && t - t0 >= L) hp = false; if (jenis === 'telepon') hp = true; } return { akt, hp }; }
function mulut(k, T) {   // 0..1 dari selubung suara (rata-rata 2 frame supaya halus)
  k = window.__suaraDari?.[k] || k;
  for (const L of TL.lines) if (L.char === k && T >= L.start && T < L.start + L.env.length / TL.fps) { const i = Math.floor((T - L.start) * TL.fps); return ((L.env[i] || 0) + (L.env[i - 1] ?? L.env[i] ?? 0)) / 4; }
  return 0;
}
function tingkatBicara(k, T) { k = window.__suaraDari?.[k] || k; let m = 0; for (const L of TL.lines) if (L.char === k) { const a = L.start, b = L.start + L.env.length / TL.fps; m = Math.max(m, Math.min(1, Math.max(0, (T - a + 0.2) / 0.5), Math.max(0, (b + 0.3 - T) / 0.5))); } return m; }
function bicara(k, T) { k = window.__suaraDari?.[k] || k; for (const L of TL.lines) if (L.char === k && T >= L.start - 0.1 && T < L.start + L.env.length / TL.fps + 0.1) return true; return false; }
function keadaan(S, k, t, dasar) { let st = { ...dasar }; for (const [tk, ub] of S.kunci?.[k] || []) if (t >= tk) st = { ...st, ...ub }; return st; }
const EKS = { gugup: 'cemas', bingung: 'cemas', terkejut: 'kaget', 'tidak-percaya': 'kaget', marah: 'curiga' };
const v3 = (a) => new THREE.Vector3(...a);
function kepala(k) { return tokoh[inst[k] || k].o.getObjectByName('Head').getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.07, 0)); }
function arahTokoh(k) { const r = tokoh[inst[k] || k].o.rotation.y; return [new THREE.Vector3(Math.sin(r), 0, Math.cos(r)), new THREE.Vector3(-Math.cos(r), 0, Math.sin(r))]; }   // depan, kanan-tokoh
const ray = new THREE.Raycaster();
function tampak(o) { for (; o; o = o.parent) if (!o.visible) return false; return true; }
function kamera(S, t, dur) {
  const [tipe, a, b, o = {}] = S.kamera || ['bebas'];
  let p, l, fov;
  if (tipe === 'bebas' || !a) { [p, l, fov] = S.cam; p = v3(p); l = v3(l); if (S.cam2) { const e = ease(t / dur); p.lerp(v3(S.cam2[0]), e); l.lerp(v3(S.cam2[1]), e); fov += ((S.cam2[2] ?? fov) - fov) * e; } }
  else {
    const h = kepala(a), [f, kn] = arahTokoh(a), sisi = o.sisi ?? 0.15;
    if (tipe === 'dekat') { p = h.clone().addScaledVector(f, o.jarak ?? 1.2).addScaledVector(kn, -sisi).add(new THREE.Vector3(0, o.naik ?? 0.02, 0)); l = h.clone().add(new THREE.Vector3(0, -0.04, 0)); fov = o.fov ?? 26; }
    else if (tipe === 'sedang') { const d = h.clone().add(new THREE.Vector3(0, -0.35, 0)); p = d.clone().addScaledVector(f, o.jarak ?? 2.0).addScaledVector(kn, -(o.sisi ?? 0.3)).add(new THREE.Vector3(0, 0.12, 0)); l = d.clone().add(new THREE.Vector3(0, 0.08, 0)); fov = o.fov ?? 30; }
    else if (tipe === 'ots') { const hb = kepala(b); p = h.clone().addScaledVector(f, -(o.mundur ?? 0.85)).addScaledVector(kn, o.sisi ?? 0.42).add(new THREE.Vector3(0, 0.1, 0)); l = hb.clone().add(new THREE.Vector3(0, -0.12, 0)); fov = o.fov ?? 32; }
  }
  const dorong = (S.dorong ?? 0.05) * (t / Math.max(dur, 0.1)); p.lerp(l, dorong);
  // kamera tidak boleh masuk tembok/benda: bila ada penghalang antara sasaran dan kamera, kamera maju ke depan penghalang
  if (!S.tembus && S.tempat) { tempat[S.tempat].grup.updateMatrixWorld(true); const arah = p.clone().sub(l), D = arah.length(); arah.normalize(); ray.set(l, arah); ray.far = D + 0.12;
    const kena = ray.intersectObject(tempat[S.tempat].grup, true).find((h) => tampak(h.object) && !h.object.userData.tembus && h.object.material?.visible !== false);
    if (kena) { const baru = Math.max(0.25, kena.distance - 0.15); window.__tabrak = Math.max(window.__tabrak || 0, D - baru); window.__tabrakApa = nama(kena.object); p.copy(l).addScaledVector(arah, baru); } }
  if (S.fx?.includes('zoom')) fov /= 1 + 0.22 * ease(t / 0.25);
  if (S.fx?.includes('goyang')) { const s = 0.015 * Math.max(0, 1 - t / 1.2); p.x += Math.sin(t * 61) * s; p.y += Math.cos(t * 53) * s; }
  const hidup = 0.004; p.x += Math.sin(t * 0.9) * hidup; p.y += Math.sin(t * 0.7 + 1) * hidup;   // kamera "dipegang", sedikit hidup
  cam.position.copy(p); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(l);
  const d = new THREE.Vector3(); cam.getWorldDirection(d); wajahL.position.copy(p).addScaledVector(d, -1).add(new THREE.Vector3(0.4, 0.6, 0)); wajahL.target.position.copy(p).addScaledVector(d, 3); wajahL.target.updateMatrixWorld();
  { const P = tempat[S.tempat]; rimL.color.set(P?.rim || '#dfe8ff'); rimL.intensity = P?.rimKuat ?? 1.1; rimL.position.copy(l).addScaledVector(d, 3).add(new THREE.Vector3(0, 2.2, 0)); rimL.target.position.copy(l); rimL.target.updateMatrixWorld(); }
}
function efekGlitch(kuat, t) {   // gambar digital rusak: irisan bergeser + warna terpisah
  gt.drawImage(kanvas, 0, 0); const n = Math.floor(t * 24);
  for (let i = 0; i < 14 * kuat; i++) { const r = Math.sin(n * 91.7 + i * 13.1) * 0.5 + 0.5, y = Math.floor(r * H), h = 10 + Math.floor((Math.sin(i * 7.3 + n) * 0.5 + 0.5) * 90), dx = Math.sin(n * 3.1 + i) * 80 * kuat; g.drawImage(tmp, 0, y, W, h, dx, y, W, h); }
  g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.35 * kuat; g.drawImage(tmp, 12 * kuat, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}
function efekRekaman(t) {   // rekaman video lama: biru keabu, garis pindai, REC
  g.save(); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(70,110,130,0.55)'; g.fillRect(0, 0, W, H); g.restore();
  for (let y = 0; y < H; y += 6) { g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, y, W, 3); }
  const n = Math.floor(t * 24); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`; g.fillRect((Math.sin(i * 12.9 + n) * 0.5 + 0.5) * W, (Math.cos(i * 7.7 + n * 3) * 0.5 + 0.5) * H, 3, 3); }
  g.fillStyle = '#fff'; g.font = '700 42px DejaVu Sans Mono, monospace'; g.textAlign = 'left'; g.textBaseline = 'middle';
  if ((t % 1) < 0.6) { g.fillStyle = '#ff3030'; g.beginPath(); g.arc(110, 330, 16, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.fillText('REC', 140, 332);
  g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,0.8)'; for (const [x, y, sx, sy] of [[70, 260, 1, 1], [1010, 260, 1, 1], [70, 1650, 1, 1], [1010, 1650, 1, 1]]) { g.beginPath(); g.moveTo(x + (x < 500 ? 60 : -60), y); g.lineTo(x, y); g.lineTo(x, y + (y < 900 ? 60 : -60)); g.stroke(); }
}

window.renderFrame = (idx, t) => {
  const S = SHOTS[idx], info = TL.shots[idx], T = info.start + t, dur = info.dur;
  if (S.sisipan) { drawSisipan(S.sisipan, g, t, dur, S); const hs0 = hudState(SHOTS, TL, idx, t); if (hs0) drawHUD(g, hs0); return kanvas.toDataURL('image/jpeg', 0.92); }
  for (const [n, P] of Object.entries(tempat)) P.grup.visible = n === S.tempat;
  const P = tempat[S.tempat]; scene.background = new THREE.Color(P.latar);
  const op = { ...(S.opsi || {}) }; for (const [k, v] of Object.entries(op)) if (typeof v === 'function' && !['layar', 'busX', 'motorX', 'jam'].includes(k)) op[k] = v(t, dur);
  // tokoh
  window.__suaraDari = S.suaraDari;   // tokoh di layar memakai suara tokoh lain (mis. rekaman Raka)
  const spk = info.speaker;
  // pakaian sesuai situasi: S.pakaian {peran: kunciCast} atau CAST3D[peran].varian {tempat: kunciCast}; figuran (orang latar) muncul otomatis di tempatnya
  const peran = {}; for (const kk in inst) delete inst[kk];
  for (const [k, d] of Object.entries(S.tokoh || {})) { const ki = S.pakaian?.[k] || CAST3D[k]?.varian?.[S.tempat] || k; peran[ki] = [k, d]; inst[k] = ki; }
  for (const [ki, def] of Object.entries(CAST3D)) { const F = def.figuran; if (F && S.figuran !== false && !peran[ki] && [].concat(F.tempat).includes(S.tempat) && (!F.waktu || [].concat(F.waktu).includes(S.waktu || info.waktu)) && !(S.tanpa || []).includes(ki)) peran[ki] = [ki, F.st]; }
  for (const [ki, T3] of Object.entries(tokoh)) {
    const pr0 = peran[ki]; if (!pr0) { T3.o.visible = false; continue; } const [k, d0] = pr0;
    const st = keadaan(S, k, t, d0); for (const [kk, v] of Object.entries(st)) if (typeof v === 'function') st[kk] = v(t, dur); let pos = [...(st.pos || [0, 0, 0])], anim = st.anim || 'Idle';
    const gr = S.gerak?.[k]; if (gr) { const D = Math.max(0.01, gr.t[1] - gr.t[0]), e = (gr.linear ? Math.max(0, Math.min(1, (t - gr.t[0]) / D)) : ease((t - gr.t[0]) / D)), a0 = gr.dari || pos, a1 = gr.ke || pos;
      pos = [a0[0] + (a1[0] - a0[0]) * e, a0[1] + (a1[1] - a0[1]) * e, pos[2]]; st.jarak = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) * e; if (t >= gr.t[0] && t <= gr.t[1]) { anim = gr.anim || 'Walk'; if (gr.hadap !== false) pos[2] = Math.atan2(a1[0] - a0[0], a1[1] - a0[1]); } }
    if (st.jalan) { const J = st.jalan, f = (((T + (J.mulai || 0)) % J.lama) + J.lama) % J.lama / J.lama, bolak = J.bolak && f > 0.5, ff = J.bolak ? (f < 0.5 ? f * 2 : 2 - f * 2) : f;   // pejalan kaki berulang
      const a0 = J.dari, a1 = J.ke; pos = [a0[0] + (a1[0] - a0[0]) * ff, a0[1] + (a1[1] - a0[1]) * ff, bolak ? Math.atan2(a0[0] - a1[0], a0[1] - a1[1]) : Math.atan2(a1[0] - a0[0], a1[1] - a0[1])]; anim = J.anim || 'Walk'; st.jarak = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) * (J.bolak ? f * 2 : ff); }
    // menoleh otomatis ke yang bicara
    let tengok = st.tengok;
    if (tengok === undefined && spk && spk !== k && S.tokoh?.[spk]) { const sp = S.tokoh[spk].pos, ang = Math.atan2(sp[0] - pos[0], sp[1] - pos[1]) - pos[2]; tengok = Math.max(-0.7, Math.min(0.7, Math.atan2(Math.sin(ang), Math.cos(ang)))); }
    const sd = seedOf(k), kedip = st.kedip ?? kedipOtomatis(T, sd, st.lelah);
    const AK = aksiAktif(st.aksi, t); if (AK.hp !== undefined && st.hp === undefined) st.hp = AK.hp; if (AK.akt?.jenis === 'telepon' || (st.aksi || []).some(([jn, t0]) => jn === 'telepon' && t >= t0)) st.aksiTetap = { jenis: 'telepon', u: Math.max(0, t - (st.aksi.find(([jn]) => jn === 'telepon')[1])) };
    if (!st.lihat) st.lihat = lirik(T, sd, bicara(k, T) ? 0.6 : 1);
    const bk = S.diam ? 0 : mulut(k, T);
    terapkan(T3, { ...st, pos, anim, t: (st.animT ?? T) + sd * 0.1, tengok: (tengok || 0) + (bicara(k, T) ? Math.sin(T * 1.7 + sd) * 0.05 : Math.sin(T * 0.5 + sd) * 0.04), tunduk: (st.tunduk || 0) + (bicara(k, T) ? Math.sin(T * 2.3) * 0.03 : 0), buka: bk, kedip, bicara: tingkatBicara(k, T), aksi: AK.akt && AK.akt.jenis !== 'telepon' ? AK.akt : st.aksiTetap || AK.akt, air: st.air, eks: EKS[st.eks] || st.eks || 'datar' });
    if (st.alpha != null) transparan(T3, st.alpha); else if (T3._alpha) transparan(T3, 1); T3._alpha = st.alpha != null;
    if (st.hilang) T3.o.visible = false;
  }
  // tokoh di layar mesin (render target)
  const ctx = {};
  const layarTokoh = typeof S.layarTokoh === 'function' ? S.layarTokoh(t, dur) : S.layarTokoh;
  if (op.layar === 'wajah' && S.layarCam) {   // siaran langsung: kamera tetap di dalam ruangan
    camRT.position.set(...S.layarCam[0]); camRT.lookAt(...S.layarCam[1]); camRT.fov = S.layarCam[2] || 40; camRT.updateProjectionMatrix();
    const lama = scene.background; scene.background = new THREE.Color('#05080c'); ren.setRenderTarget(rt); ren.render(scene, camRT); ren.setRenderTarget(null); scene.background = lama;
    ren.readRenderTargetPixels(rt, 0, 0, 1024, 576, rtBuf); for (let y = 0; y < 576; y++) rtImg.data.set(rtBuf.subarray((575 - y) * 4096, (576 - y) * 4096), y * 4096); rtG.putImageData(rtImg, 0, 0); ctx.wajahCanvas = rtCanvas; }
  else if (op.layar === 'wajah' && layarTokoh) { camRT.fov = 24; camRT.updateProjectionMatrix(); const k = layarTokoh, h = kepala(k), [f] = arahTokoh(k); camRT.position.copy(h).addScaledVector(f, 1.0).add(new THREE.Vector3(0, 0.0, 0)); camRT.lookAt(h.clone().add(new THREE.Vector3(0, -0.05, 0)));
    rtL.position.copy(camRT.position).add(new THREE.Vector3(0.4, 0.5, 0)); rtL2.position.copy(h).add(new THREE.Vector3(-0.8, 0.2, -0.6)); rtL.intensity = 6; rtL2.intensity = 3;
    const lama = scene.background; scene.background = new THREE.Color('#0a2a40'); ren.setRenderTarget(rt); ren.render(scene, camRT); ren.setRenderTarget(null); scene.background = lama; rtL.intensity = rtL2.intensity = 0;
    ren.readRenderTargetPixels(rt, 0, 0, 1024, 576, rtBuf); for (let y = 0; y < 576; y++) rtImg.data.set(rtBuf.subarray((575 - y) * 4096, (576 - y) * 4096), y * 4096); rtG.putImageData(rtImg, 0, 0); ctx.wajahCanvas = rtCanvas; }
  P.update(t, op, ctx); scene.background = new THREE.Color(P.latar);
  kamera(S, t, dur);
  if (window.__periksa) return periksa(S);
  ren.render(scene, cam);
  g.drawImage(ren.domElement, 0, 0);
  // efek layar
  if (S.fx?.includes('glitch')) { const k = typeof S.glitch === 'function' ? S.glitch(t, dur) : 1; if (k > 0) efekGlitch(k, t); }
  if (S.fx?.includes('rekaman')) efekRekaman(t);
  if (S.fx?.includes('kenangan')) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.85)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(40,30,20,0.18)'; g.fillRect(0, 0, W, H); g.restore(); }
  if (S.fx?.includes('putih')) { g.fillStyle = `rgba(255,252,240,${ease((t - (S.putihT ?? dur - 1.4)) / 1.2)})`; g.fillRect(0, 0, W, H); }
  if (S.fx?.includes('hitam')) { g.fillStyle = `rgba(0,0,0,${ease((t - (S.hitamT ?? dur - 1.4)) / 1.2)})`; g.fillRect(0, 0, W, H); }
  if (S.fx?.includes('kilat')) { const a = Math.max(0, 1 - Math.abs(t - (S.kilatT ?? 0.3)) / 0.35); g.fillStyle = `rgba(220,240,255,${a})`; g.fillRect(0, 0, W, H); }
  if (S.teksLayar) { const [tx, t0, warna] = S.teksLayar; if (t >= t0 && (Math.floor(t * 3) % 4 !== 0 || t > t0 + 1.2)) { g.save(); g.fillStyle = warna || '#7fe0f0'; g.font = '900 96px DejaVu Sans Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = warna || '#7fe0f0'; g.shadowBlur = 30; g.fillText(tx, W / 2, H / 2); g.restore(); } }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.38, W / 2, H / 2, H * 0.78); v.addColorStop(0, 'rgba(10,8,16,0)'); v.addColorStop(1, 'rgba(10,8,16,0.32)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const hs = hudState(SHOTS, TL, idx, t); if (hs) drawHUD(g, hs);
  return kanvas.toDataURL('image/jpeg', 0.92);
};
// pemeriksaan otomatis: kepala tokoh menembus benda/tembok, kamera terlalu dekat tokoh, tokoh menembus kamera
const _b = new THREE.Box3(), _s = new THREE.Sphere();
function nama(m) { const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3()), u = b.getSize(new THREE.Vector3()); return `${m.name || m.geometry.type}[${c.toArray().map((x) => x.toFixed(2))} uk ${u.toArray().map((x) => x.toFixed(2))}]`; }
function periksa(S) {
  const msg = []; if (window.__tabrak > 0.05) msg.push(`kamera digeser ${window.__tabrak.toFixed(2)} m (terhalang ${window.__tabrakApa})`); window.__tabrak = 0;
  const benda = []; if (S.tempat) tempat[S.tempat].grup.traverse((m) => { if (m.isMesh && tampak(m) && !m.userData.tembus) benda.push(m); });
  const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  for (const [k, T3] of Object.entries(tokoh)) { if (!T3.o.visible) continue; const h = kepala(k).add(new THREE.Vector3(0, -0.02, 0)); _s.set(h, 0.11);
    if (!fr.intersectsSphere(_s)) continue;
    for (const m of benda) { _b.setFromObject(m); const uk = _b.getSize(new THREE.Vector3()); if (Math.min(uk.x, uk.y, uk.z) > 3) continue; if (_b.intersectsSphere(_s)) { msg.push(`kepala ${k} menembus ${nama(m)}`); break; } }
    const pr = h.clone().project(cam), dk0 = cam.position.distanceTo(h), uk = 0.11 / (dk0 * Math.tan(cam.fov * Math.PI / 360));   // jari-jari kepala di layar (satuan setengah tinggi)
    const ots = S.kamera?.[0] === 'ots' && S.kamera[1] === k; if (!ots && pr.z < 1 && Math.abs(pr.y) < 1 + uk && (Math.abs(pr.x) > 0.72 || pr.y > 0.8) && uk > 0.05) msg.push(`kepala ${k} terpotong tepi layar`);
    const dk = dk0; if (dk < 0.6) msg.push(`kamera terlalu dekat kepala ${k} (${dk.toFixed(2)} m)`);
    T3.o.traverse((m) => { if (m.isSkinnedMesh && !msg.some((x) => x.includes('dalam kamera ' + k))) { _b.setFromObject(m); if (_b.containsPoint(cam.position)) msg.push('kamera di dalam badan ' + k); } }); }
  return msg;
}
window.__tokoh = tokoh; window.__ready = true;
