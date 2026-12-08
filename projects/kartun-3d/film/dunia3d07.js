// Tempat 3D tambahan Ep07 (versi panjang): kantor, jalan, gang (gedung tua), lorong. Format sama dengan dunia3d.js.
import * as THREE from 'three';
import { std, kotak, silinder, kanvasTex, teksLantai, lantai, dinding, dindingSamping, lampuGantung, jam, mobilAset, aset } from './dunia3d.js';

// hujan: garis-garis tipis jatuh (Points dengan tekstur garis)
function buatHujan(G, lebar, dalam, cx, cz, n = 2500) {
  const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = cx + (Math.random() - 0.5) * lebar; pos[i * 3 + 1] = Math.random() * 6; pos[i * 3 + 2] = cz + (Math.random() - 0.5) * dalam; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const awal = pos.slice();
  const tx = kanvasTex(16, 64, (g) => { const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(220,230,255,0)'); gr.addColorStop(1, 'rgba(220,230,255,0.8)'); g.fillStyle = gr; g.fillRect(7, 0, 2, 64); });
  const P = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.25, map: tx, transparent: true, depthWrite: false, opacity: 0.7 })); P.userData.tembus = true; P.visible = false; G.add(P);
  return { P, atur(t, on) { P.visible = !!on; if (!on) return; for (let i = 0; i < n; i++) pos[i * 3 + 1] = ((awal[i * 3 + 1] - t * 9) % 6 + 6) % 6; geo.attributes.position.needsUpdate = true; } };
}
function rumah(G, x, z, w, warna, jendelaNyala = true) { const h = 3.2; kotak(G, w, h, 4, warna, x, h / 2, z, { cast: false }); kotak(G, w + 0.4, 0.25, 4.6, '#7a3a2a', x, h + 0.1, z, { cast: false });
  const kaca = new THREE.MeshBasicMaterial({ color: jendelaNyala ? '#ffd890' : '#1a2030' }); for (const dx of [-w / 4, w / 4]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.9), kaca); m.position.set(x + dx, 1.7, z - 2.01); m.rotation.y = Math.PI; G.add(m); }
  kotak(G, 0.9, 2.0, 0.05, '#5a3a24', x, 1.0, z - 2.02); }
function tiangLampu(G, x, z, arah = 1) { silinder(G, 0.06, 4.2, '#3a3e44', x, 2.1, z); kotak(G, 0.9, 0.06, 0.08, '#3a3e44', x + arah * 0.45, 4.15, z);
  const kap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.22), new THREE.MeshBasicMaterial({ color: '#ffe8b0' })); kap.position.set(x + arah * 0.85, 4.08, z); G.add(kap);
  const L = new THREE.SpotLight('#ffd9a0', 18, 14, 0.9, 0.6, 1.4); L.position.set(x + arah * 0.85, 4.0, z); L.target.position.set(x + arah * 0.85, 0, z); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.normalBias = 0.03; G.add(L, L.target); return { L, kap }; }

export const TEMPAT07 = {
  // ===== KANTOR (siang): meja Raka di (0,-1.2) menghadap -z, jendela besar di dinding z -4, meja Bima di kanan =====
  kantor(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 10, 9, teksLantai('#8a8f96', 'rgba(40,40,50,0.25)', 4), 0, 0);
    dinding(G, -5, 5, 3, -4, '#e4e2dc', [[-4.2, -1.4, 0.9, 2.6], [-0.8, 2.0, 0.9, 2.6], [2.6, 4.6, 0.9, 2.6]]);
    dindingSamping(G, -4.5, 4.5, 3, -5, '#dcdad2'); dindingSamping(G, -4.5, 4.5, 3, 5, '#dcdad2'); kotak(G, 10, 0.1, 9, '#f2f2f0', 0, 3.05, 0, { cast: false });
    dinding(G, -5, 5, 3, 4.5, '#dcdad2');
    // pemandangan kota di balik jendela (+ hujan di kaca)
    const kota = kanvasTex(1024, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9cc8f0'); gr.addColorStop(1, '#dceaf6'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 22; i++) { const bw = 40 + (i * 37) % 60, bh = 120 + (i * 53) % 220, x = i * 48; g.fillStyle = ['#8a9aae', '#a8b4c4', '#7a8aa0'][i % 3]; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(230,240,255,0.6)'; for (let r = 0; r < bh / 22 - 1; r++) for (let c = 0; c < 3; c++) g.fillRect(x + 6 + c * 12, h - bh + 8 + r * 22, 7, 12); } });
    const latarKota = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshBasicMaterial({ map: kota })); latarKota.position.set(0, 1.8, -6); G.add(latarKota);
    const gelap = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshBasicMaterial({ color: '#2a3440', transparent: true, opacity: 0 })); gelap.position.set(0, 1.8, -5.9); gelap.userData.tembus = true; G.add(gelap);
    const hujan = buatHujan(G, 12, 1.5, 0, -5.0, 1800);
    for (const [a, b] of [[-4.2, -1.4], [-0.8, 2.0], [2.6, 4.6]]) { kotak(G, b - a + 0.1, 0.08, 0.16, '#5a5e66', (a + b) / 2, 0.9, -4); kotak(G, b - a + 0.1, 0.08, 0.16, '#5a5e66', (a + b) / 2, 2.6, -4); kotak(G, 0.05, 1.7, 0.1, '#5a5e66', (a + b) / 2, 1.75, -4); }
    // meja kerja: pemilik di sisi +z, monitor menghadap +z
    const meja = (x, z, layarWarna = '#1e2a3a', kode = true) => { kotak(G, 1.5, 0.05, 0.75, '#c8b08a', x, 0.74, z); kotak(G, 0.05, 0.72, 0.7, '#8a8f96', x - 0.7, 0.36, z); kotak(G, 0.45, 0.6, 0.65, '#9aa0a8', x + 0.48, 0.38, z);
      kotak(G, 0.55, 0.38, 0.03, '#15181c', x - 0.1, 1.07, z - 0.2); silinder(G, 0.02, 0.18, '#333', x - 0.1, 0.85, z - 0.22); kotak(G, 0.2, 0.02, 0.15, '#333', x - 0.1, 0.77, z - 0.22);
      const lt = kanvasTex(256, 176, (g, w, h) => { g.fillStyle = layarWarna; g.fillRect(0, 0, w, h); if (kode) for (let i = 0; i < 12; i++) { g.fillStyle = ['#7fd0a0', '#e0c070', '#80b0f0', '#c0c0c0'][i % 4]; g.fillRect(14 + (i % 3) * 14, 12 + i * 13, 60 + ((i * 47) % 140), 6); } });
      const l = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.35), new THREE.MeshBasicMaterial({ map: lt })); l.position.set(x - 0.1, 1.07, z - 0.18); G.add(l);
      kotak(G, 0.42, 0.02, 0.14, '#2a2d33', x - 0.1, 0.78, z + 0.12);   // keyboard
      // kursi
      kotak(G, 0.48, 0.07, 0.48, '#2a2d33', x - 0.1, 0.47, z + 0.65); kotak(G, 0.46, 0.5, 0.06, '#2a2d33', x - 0.1, 0.8, z + 0.9); silinder(G, 0.03, 0.42, '#555', x - 0.1, 0.22, z + 0.65);
      return { lt }; };
    meja(0, -1.2); meja(1.9, -1.2); meja(-1.9, -1.2, '#20262e'); meja(0, 1.4); meja(1.9, 1.4); meja(-1.9, 1.4);
    // laci Raka (opsi.laci 0..1) + buku catatan di dalam
    const laci = new THREE.Group(); laci.position.set(0.48, 0.6, -1.17); G.add(laci); const wl = '#b0b6be';
    kotak(laci, 0.42, 0.02, 0.6, wl, 0, -0.06, 0); kotak(laci, 0.02, 0.12, 0.6, wl, -0.2, 0, 0); kotak(laci, 0.02, 0.12, 0.6, wl, 0.2, 0, 0); kotak(laci, 0.42, 0.12, 0.02, wl, 0, 0, -0.29);
    kotak(laci, 0.44, 0.15, 0.02, '#c4cad2', 0, 0, 0.3); kotak(laci, 0.12, 0.015, 0.02, '#555', 0, 0.02, 0.315);   // laci terbuka di atas: buku terlihat
    const buku = kotak(laci, 0.22, 0.03, 0.3, '#3a5a8a', 0.02, -0.035, -0.04); buku.rotation.y = 0.12;
    kotak(G, 0.25, 0.3, 0.25, '#e8e8e8', -0.5, 0.92, -1.35);   // gelas/printer kecil
    // tanaman, dispenser, papan
    for (const [x, z] of [[-4.3, -3.3], [4.3, -3.3]]) aset(G, 'ph:potted_plant_01', { x, z, tinggi: 1.35 });
    aset(G, 'ph:steel_frame_shelves_01', { x: -4.1, z: 2.6, ry: Math.PI / 2, tinggi: 2.0 }); aset(G, 'ph:cardboard_box_01', { x: -3.9, z: 1.4, ry: 0.4, tinggi: 0.5 }); aset(G, 'ph:cardboard_box_01', { x: -3.85, y: 0.5, z: 1.45, ry: 1.1, tinggi: 0.4 });
    for (const [x, z] of [[-1.9, -1.2], [1.9, 1.4], [0, 1.4]]) aset(G, 'ph:binder_notebook', { x: x + 0.5, y: 0.765, z: z - 0.15, ry: 0.3, panjang: 0.3 });
    aset(G, 'ph:office_notepads', { x: -0.45, y: 0.765, z: -1.0, ry: 0.2, panjang: 0.25 }); aset(G, 'ph:metal_trash_can', { x: 0.75, z: -0.5, panjang: 0.32 }); aset(G, 'ph:potted_plant_04', { x: 0.55, y: 0.765, z: -1.4, tinggi: 0.22 });
    kotak(G, 0.35, 1.1, 0.35, '#e8eef4', 4.3, 0.55, 0.5); silinder(G, 0.14, 0.4, '#8ac0f0', 4.3, 1.3, 0.5);
    jam(G, -4.93, 2.3, 0.5, Math.PI / 2, 8, 45);
    // cahaya
    const hemi = new THREE.HemisphereLight('#eef4ff', '#8a8070', 1.4); G.add(hemi);
    const siang = new THREE.DirectionalLight('#fff4e0', 2.2); siang.position.set(-2, 6, -8); siang.target.position.set(0, 0, 0); siang.castShadow = true; siang.shadow.mapSize.set(2048, 2048); siang.shadow.camera.left = -7; siang.shadow.camera.right = 7; siang.shadow.camera.top = 6; siang.shadow.camera.bottom = -6; siang.shadow.normalBias = 0.03; G.add(siang, siang.target);
    const panel = []; for (const x of [-2.5, 0, 2.5]) for (const z of [-2, 1.5]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.5), new THREE.MeshBasicMaterial({ color: '#fbfbf4' })); p.position.set(x, 3.0, z); G.add(p); panel.push(p); }
    const isi = new THREE.PointLight('#fff8e8', 12, 10, 1.4); isi.position.set(0, 2.8, 0); G.add(isi);
    return { grup: G, latar: '#9cc8f0', update(t, op = {}) {
      laci.position.z = -1.2 + 0.03 + (op.laci ?? 0) * 0.42; buku.visible = (op.laci ?? 0) > 0.05;
      hujan.atur(t, op.hujan); gelap.material.opacity = op.hujan ? 0.55 : 0; siang.intensity = op.hujan ? 0.6 : 2.2; hemi.intensity = op.hujan ? 1.0 : 1.4;
      if (op.hujan && Math.sin(t * 3.1) > 0.985) { gelap.material.opacity = 0.1; }   // kilat
    } };
  },

  // ===== JALAN (depan rumah / jalan kota): jalan di z -3..3 (sumbu x), trotoar z 3..5, deretan rumah di z 7 =====
  // opsi: malam (bool), kedip (lampu jalan berkedip), macet (deretan mobil + pohon tumbang), motor (ojek berhenti di x opsi.motorX)
  jalan(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 60, 6, teksLantai('#45474c', 'rgba(0,0,0,0)', 1), 0, 0, 1);
    for (let x = -30; x < 30; x += 3) kotak(G, 1.6, 0.01, 0.14, '#e8e8e8', x, 0.006, 0, { cast: false });
    kotak(G, 60, 0.15, 0.25, '#a8a49a', 0, 0.075, 3.0); kotak(G, 60, 0.15, 0.25, '#a8a49a', 0, 0.075, -3.0);
    const tr = lantai(G, 60, 3, teksLantai('#b8ae9c', 'rgba(80,70,50,0.35)', 6), 0, 4.5, 1); tr.position.y = 0.15; const tr2 = lantai(G, 60, 3, teksLantai('#b8ae9c', 'rgba(80,70,50,0.35)', 6), 0, -4.5, 1); tr2.position.y = 0.15;
    const warna = ['#d8c8a8', '#b8c8b0', '#e0c8b8', '#c8c0d8', '#d0d8c0'];
    for (let i = 0; i < 9; i++) rumah(G, -24 + i * 6, 8.2, 5.2, warna[i % 5], i % 3 !== 1);
    for (let i = 0; i < 9; i++) { const r = new THREE.Group(); G.add(r); rumah(r, -24 + i * 6, -8.2, 5.2, warna[(i + 2) % 5], i % 2 === 0); r.rotation.y = 0; r.scale.z = -1; }
    for (const x of [-12, 0, 12]) kotak(G, 0.08, 1.2, 6, '#6a6a6a', x + 3, 0.75, 6.0, { cast: false });
    const lampu = [tiangLampu(G, -8, 5.6, -1), tiangLampu(G, 3, 5.6, -1), tiangLampu(G, 14, 5.6, -1)];
    // pohon (satu bisa tumbang melintang jalan)
    const pohon = []; for (const x of [-14, -4, 8]) { const p = new THREE.Group(); p.position.set(x, 0, 5.4); G.add(p); silinder(p, 0.18, 3.2, '#5a4028', 0, 1.6, 0); const d = new THREE.Mesh(new THREE.SphereGeometry(1.4, 14, 10), std('#3f7a34')); d.position.set(0, 3.6, 0); d.castShadow = true; p.add(d); pohon.push(p); }
    // benda trotoar (Poly Haven CC0): warung kecil dengan kursi plastik, galon, tabung gas, krat; tong sampah; pembatas beton
    for (const [x, ry] of [[-6.2, 0.4], [-5.4, -0.3]]) aset(G, 'ph:plastic_monobloc_chair_01', { x, y: 0.15, z: 6.0, ry, tinggi: 0.84 });
    aset(G, 'ph:plastic_bottle_gallon', { x: -7.0, y: 0.15, z: 6.1, tinggi: 0.42 }); aset(G, 'ph:small_lpg_tank', { x: -7.4, y: 0.15, z: 6.15, tinggi: 0.4 }); aset(G, 'ph:plastic_crate_01', { x: -4.7, y: 0.15, z: 6.2, ry: 0.2, tinggi: 0.3 });
    for (const x of [-10, 6]) aset(G, 'ph:metal_trash_can', { x, y: 0.15, z: 3.6, panjang: 0.5 }); aset(G, 'ph:concrete_road_barrier', { x: 11, y: 0.15, z: 3.5, panjang: 1.5 });
    for (const x of [-18, 1, 16]) aset(G, 'ph:shrub_01', { x, y: 0.15, z: 6.3, panjang: 2.4 });
    // mobil macet
    const macet = new THREE.Group(); G.add(macet); const wm = ['#c83a3a', '#e8e8e8', '#3a5a8a', '#2a2a2a', '#d8b040', '#6a8a6a', '#e8e8e8', '#8a3a5a'];
    for (let i = 0; i < 8; i++) mobilAset(macet, -26 + i * 5.2, -1.5, i, 0); for (let i = 0; i < 6; i++) mobilAset(macet, -22 + i * 5.6, 1.5, i + 3, Math.PI);
    // lalu lintas siang (tidak saat macet / malam): dua lajur berlawanan arah
    const lalu = [0, 1, 2, 3].map((i) => mobilAset(G, 0, i % 2 ? 1.5 : -1.5, i + 1, i % 2 ? Math.PI : 0));
    // motor ojek
    const motor = new THREE.Group(); G.add(motor); kotak(motor, 1.5, 0.35, 0.3, '#b8282c', 0, 0.62, 0); kotak(motor, 0.6, 0.12, 0.32, '#111', -0.2, 0.86, 0); silinder(motor, 0.3, 0.1, '#111', 0.62, 0.3, 0, { rx: Math.PI / 2 }); silinder(motor, 0.3, 0.1, '#111', -0.62, 0.3, 0, { rx: Math.PI / 2 });
    silinder(motor, 0.025, 0.6, '#888', 0.6, 0.95, 0, { rz: 0.3 }); kotak(motor, 0.05, 0.04, 0.6, '#333', 0.68, 1.22, 0); const lampuMotor = new THREE.SpotLight('#fff4d0', 0, 12, 0.5, 0.5, 1.5); lampuMotor.position.set(0.8, 0.9, 0); lampuMotor.target.position.set(6, 0, 0); motor.add(lampuMotor, lampuMotor.target);
    const hemi = new THREE.HemisphereLight('#cfe4ff', '#a08a6a', 1.3); G.add(hemi);
    const mat = new THREE.DirectionalLight('#fff0d8', 2.4); mat.position.set(-6, 9, 8); mat.castShadow = true; mat.shadow.mapSize.set(2048, 2048); mat.shadow.camera.left = -14; mat.shadow.camera.right = 14; mat.shadow.camera.top = 12; mat.shadow.camera.bottom = -8; mat.shadow.normalBias = 0.03; G.add(mat, mat.target);
    const bulan = new THREE.DirectionalLight('#7f9ad8', 0.5); bulan.position.set(4, 8, -6); G.add(bulan);
    const obj = { grup: G, latar: '#a8cfee', update(t, op = {}) {
      const malam = !!op.malam; obj.latar = malam ? '#070a14' : op.sore ? '#e8a868' : '#a8cfee';
      hemi.intensity = malam ? 0.35 : 1.3; hemi.color.set(malam ? '#5a6aa0' : op.sore ? '#ffd0a0' : '#cfe4ff'); mat.intensity = malam ? 0 : op.sore ? 1.6 : 2.4; mat.color.set(op.sore ? '#ffb070' : '#fff0d8'); bulan.intensity = malam ? 0.5 : 0;
      lampu.forEach((l, i) => { let k = malam ? 1 : 0; if (malam && op.kedip && i === 1) k = (Math.sin(t * 23) > 0.3 || Math.sin(t * 7.1) > 0.7) ? 0.08 : 1; l.L.intensity = 30 * k; l.kap.material.color.set(k > 0.5 ? '#ffe8b0' : '#3a3a3a'); });
      lalu.forEach((m, i) => { m.visible = !malam && !op.macet && op.lalu !== false; const x = ((t * 8 + i * 17.3) % 64) - 32; m.position.x = i % 2 ? -x : x; });
      macet.visible = !!op.macet; pohon[1].rotation.x = op.macet ? -Math.PI / 2.1 : 0; pohon[1].position.z = op.macet ? 4.6 : 5.4;
      motor.visible = op.motorX != null; if (op.motorX != null) { motor.position.set(typeof op.motorX === 'function' ? op.motorX(t) : op.motorX, 0, 1.6); lampuMotor.intensity = malam ? 40 : 0; }
    } };
    return obj;
  },

  // ===== GANG menuju gedung tua (malam): gang sempit sepanjang z 6..-8, gerbang besi berkarat di z -8, gedung tua di belakangnya =====
  gang(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 3, 18, teksLantai('#4a4842', 'rgba(20,20,20,0.4)', 3), 0, -1);
    lantai(G, 14, 8, teksLantai('#3a3a34', 'rgba(10,10,10,0.4)', 4), 0, -12);
    for (const s of [-1, 1]) { kotak(G, 0.3, 3.4, 16, '#5a564c', s * 1.45, 1.7, -0.5, { cast: false }); for (let z = 6; z > -8; z -= 2.4) kotak(G, 0.32, 0.06, 2.3, '#4a463e', s * 1.45, 3.4, z - 1.2, { cast: false }); }
    // coretan & pipa
    silinder(G, 0.05, 3.4, '#6a6a60', -1.25, 1.7, 1.5); silinder(G, 0.05, 3.4, '#6a6a60', 1.25, 1.7, -3.5);
    // gerbang + pagar
    const engKi = new THREE.Group(), engKa = new THREE.Group(); engKi.position.set(-1.3, 0, -8); engKa.position.set(1.3, 0, -8); G.add(engKi, engKa);
    const karat = std('#6a3a22', 0.9, { metalness: 0.3 });
    for (const [E, s] of [[engKi, 1], [engKa, -1]]) { for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.2, 0.04), karat); b.position.set(s * (0.08 + i * 0.16), 1.1, 0); b.castShadow = true; E.add(b); } for (const y of [0.3, 1.2, 2.1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.05), karat); b.position.set(s * 0.65, y, 0); E.add(b); } }
    for (const s of [-1, 1]) kotak(G, 0.3, 2.6, 0.3, '#4a463e', s * 1.45, 1.3, -8);
    for (const s of [-1, 1]) for (let i = 0; i < 14; i++) kotak(G, 0.04, 2.0, 0.04, '#5a3020', s * (1.7 + i * 0.35), 1.0, -8, { mat: karat });
    // papan tulisan
    const papan = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshStandardMaterial({ map: kanvasTex(440, 220, (g, w, h) => { g.fillStyle = '#d8d0b8'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(90,50,20,0.35)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, Math.random() * h, 12, 6);
      g.fillStyle = '#8a1a1a'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.fillText('DITUTUP', w / 2, 80); g.fillStyle = '#2a1a10'; g.font = 'bold 34px sans-serif'; g.fillText('SEJAK 2016', w / 2, 140); g.font = '22px sans-serif'; g.fillText('DILARANG MASUK', w / 2, 188); }), roughness: 0.8 }));
    papan.position.set(0.55, 1.5, -7.95); papan.rotation.z = -0.06; G.add(papan);
    // gedung tua
    kotak(G, 12, 7, 0.3, '#4a4a46', 0, 3.5, -14, { cast: false });
    for (let i = 0; i < 5; i++) for (let r = 0; r < 2; r++) { const k = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.3), new THREE.MeshBasicMaterial({ color: (i + r) % 3 === 0 ? '#0a1a28' : '#060708' })); k.position.set(-4.4 + i * 2.2, 2.2 + r * 2.4, -13.84); G.add(k); }
    const pintuG = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.4), new THREE.MeshBasicMaterial({ color: '#030304' })); pintuG.position.set(0, 1.2, -13.84); G.add(pintuG);
    const papanLab = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.5), new THREE.MeshBasicMaterial({ map: kanvasTex(640, 80, (g, w, h) => { g.fillStyle = '#2a2a28'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a8a80'; g.font = 'bold 42px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LAB  P E N E L I T I A N', w / 2, h / 2); }) }));
    papanLab.position.set(0, 4.8, -13.84); G.add(papanLab);
    // cahaya: bulan + satu lampu gang redup + cahaya biru samar dari dalam gedung
    const hemi = new THREE.HemisphereLight('#4a5a88', '#1a1612', 0.45); G.add(hemi);
    const bulan = new THREE.DirectionalLight('#8aa0e0', 0.9); bulan.position.set(3, 10, 2); bulan.castShadow = true; bulan.shadow.mapSize.set(2048, 2048); bulan.shadow.camera.left = -8; bulan.shadow.camera.right = 8; bulan.shadow.camera.top = 12; bulan.shadow.camera.bottom = -16; bulan.shadow.normalBias = 0.03; G.add(bulan, bulan.target);
    const lg = new THREE.PointLight('#ffcf8a', 6, 7, 1.8); lg.position.set(0.9, 3.0, 2.5); G.add(lg); const bh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffe0a0' })); bh.position.copy(lg.position); G.add(bh);
    const biru = new THREE.PointLight('#3a8aff', 5, 8, 2); biru.position.set(0, 1.5, -13.2); G.add(biru); const lgGerbang = new THREE.PointLight('#ffc070', 5, 7, 1.8); lgGerbang.position.set(-0.9, 2.7, -6.6); G.add(lgGerbang);
    return { grup: G, latar: '#05070e', update(t, op = {}) {
      const a = op.gerbang ?? 0; engKi.rotation.y = a; engKa.rotation.y = -a * 0.15;
      lg.intensity = 6 * ((Math.sin(t * 17) > 0.85) ? 0.3 : 1); bh.material.color.set(lg.intensity < 3 ? '#554' : '#ffe0a0');
    } };
  },

  // ===== LORONG gedung tua (malam): lorong lebar 2.4 dari z 6 ke -8, pintu besi di z -8 (opsi.pintuBesi 0..1 terbuka) =====
  lorong(scene) {
    const G = new THREE.Group(); scene.add(G);
    lantai(G, 2.4, 16, teksLantai('#5a5a56', 'rgba(20,20,20,0.5)', 2), 0, -1);
    for (const s of [-1, 1]) dindingSamping(G, -9, 7, 3, s * 1.2, '#7a7a70');
    kotak(G, 2.6, 0.1, 16, '#4a4a46', 0, 3.05, -1, { cast: false });
    for (const s of [-1, 1]) kotak(G, 0.02, 1.0, 16, '#5a6a5a', s * 1.18, 0.5, -1, { cast: false });   // cat bawah kusam
    // pintu-pintu samping (tertutup) + papan
    for (const z of [3, -1, -5]) for (const s of [-1, 1]) { kotak(G, 0.06, 2.1, 0.95, '#4a3a2a', s * 1.15, 1.05, z + s * 0.6); }
    // pintu besi di ujung: kusen + daun berengsel, celah bercahaya biru
    kotak(G, 2.4, 3.0, 0.1, '#6a6a62', 0, 1.5, -8.2, { cast: false });
    const celah = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.15), new THREE.MeshBasicMaterial({ color: '#4aa8ff' })); celah.position.set(0, 1.08, -8.14); G.add(celah);
    const eng = new THREE.Group(); eng.position.set(-0.55, 0, -8.12); G.add(eng); const daun = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.15, 0.06), std('#5a6068', 0.5, { metalness: 0.6 })); daun.position.set(0.55, 1.08, 0); daun.castShadow = true; eng.add(daun);
    const gg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.06), std('#aaa', 0.3, { metalness: 0.8 })); gg.position.set(0.95, 0, 0.06); daun.add(gg);
    const biru = new THREE.PointLight('#3a9aff', 0, 6, 1.6); biru.position.set(0.2, 1.2, -7.6); G.add(biru);
    // lampu neon: sebagian mati, satu berkedip
    const neon = []; for (const [z, st] of [[4.5, 1], [1.5, 0], [-1.5, 2], [-4.5, 1], [-7, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 1.2), new THREE.MeshBasicMaterial({ color: st ? '#e8f0ff' : '#333' })); m.position.set(0, 2.98, z); G.add(m);
      const L = new THREE.PointLight('#d8e4ff', st ? 9 : 0, 5, 1.6); L.position.set(0, 2.8, z); if (st) { L.castShadow = true; L.shadow.mapSize.set(512, 512); L.shadow.normalBias = 0.03; } G.add(L); neon.push({ m, L, st }); }
    const hemi = new THREE.HemisphereLight('#5a6a88', '#1a1814', 0.3); G.add(hemi);
    return { grup: G, latar: '#050608', update(t, op = {}) {
      const b = op.pintuBesi ?? 0.12; eng.rotation.y = -b * 1.3; biru.intensity = 4 + b * 10; celah.visible = true;
      for (const n of neon) if (n.st === 2) { const k = Math.sin(t * 29) > 0.5 || Math.sin(t * 5.3) > 0.8 ? 0.05 : 1; n.L.intensity = 9 * k; n.m.material.color.set(k > 0.5 ? '#e8f0ff' : '#333'); }
    } };
  },
};
