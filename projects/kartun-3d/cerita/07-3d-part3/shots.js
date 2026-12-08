// PART 3 episode 07 — GAYA 3D PENUH (film3d.js). Kamar (malam) → laboratorium tua.
// Mengikuti kerangka Adegan 7–9 pemilik. Kalimat yang ditulis dari poin kerangka: lihat NASKAH.md.
import { CAST3D as C1 } from '../07-3d-part1/shots.js';
export const SET = { mode: '3d' };
export const CAST3D = {
  // Part 3 Raka keluar malam: jaket hijau zaitun + kaos hitam + celana navy (pakaian pergi malam)
  raka: { ...C1.raka, varian: { ruangdepan: 'raka_pergi', jalan: 'raka_pergi', gang: 'raka_pergi', lorong: 'raka_pergi', lab: 'raka_pergi' } },
  raka_pergi: { ...C1.raka, varian: undefined, warna: { ...C1.raka.warna, Shirt: '#4a5a3a', Shirt2: '#1e1e22', Pants: '#2a3040' }, aksesori: [['jam', '#2a2a2e']] },
  tua: C1.tua,
  // diri Raka yang kedua (tampil di layar mesin): rambut beruban, kemeja merah tua, tanpa jas
  kedua: { model: 'panjang', warna: { Shirt: '#6a2a2a', Pants: '#2a2a30', Hair: '#8a847c', Skin: '#c09060', Socks: '#222' }, wajah: { alis: '#7a746c', iris: '#4a3a2a', tua: true } },
  rekam: { ...C1.raka, varian: undefined },   // Raka di rekaman (tampil di layar mesin)
  // versi-versi Raka lain di rekaman lama
  rekJ: { ...C1.raka, varian: undefined, wajah: { ...C1.raka.wajah, brewok: '#2a1d14', mulutTempel: true, lebarMulut: 0.042 } },
  rekN: { ...C1.raka, varian: undefined },
  rekL: { ...C1.raka, varian: undefined, warna: { ...C1.raka.warna, Shirt: '#5a5e66' }, wajah: { ...C1.raka.wajah, luka: true } },
  ojek: { model: 'panjang', warna: { Shirt: '#2e7d32', Pants: '#2a2a30', Hair: '#1a1410', Skin: '#b07a4e' }, wajah: { alis: '#1a1410', iris: '#3a2a1a' }, tinggi: 1.68, aksesori: [['helm', '#2e7d32']] },
  sosok: { model: 'jas', warna: { Shirt: '#0c0d10', Pants: '#08090b', Hair: '#08090b', Skin: '#121316', TieTexture: 'sembunyi', Details: '#0c0d10' }, wajah: { polos: true, kulit: '#121316' }, tinggi: 1.8 },
};
const e = (t) => t * t * (3 - 2 * t), cl = (x) => Math.max(0, Math.min(1, x));
const dia = (s, t = 0) => ({ d: 'dia', s, t });
const KASUR = { pos: [-1.6, -0.1, 0], anim: 'Sitting', animT: 1.2, naik: 0.1, hp: true, hpTinggi: 0.0, tunduk: 0.35 };
const LEBAR_K = { kamera: ['bebas'], cam: [[-0.3, 1.4, 2.6], [-1.55, 0.9, -0.3], 38], cam2: [[-0.35, 1.38, 2.35], [-1.55, 0.9, -0.3], 38] };
const LAB = { tempat: 'lab' };
const RK = [0, -0.6, Math.PI];
const JAUH = { kedua: { pos: [30, 30, 0], eks: 'datar' } }, JAUH_R = { rekam: { pos: [40, 30, 0], eks: 'datar' } };
const LAYAR_K = { opsi: { mesin: 1, layar: 'wajah' }, layarTokoh: 'kedua' };
const LAYAR_R = { opsi: { mesin: 2, layar: 'wajah', semuaLayar: 1 }, layarTokoh: 'rekam' };
const DEKAT_LAYAR = { kamera: ['bebas'], cam: [[0, 1.85, -1.45], [0, 1.85, -3.2], 40], cam2: [[0, 1.85, -1.6], [0, 1.85, -3.2], 40] };
const BALIK = { kamera: ['bebas'], cam: [[0.3, 1.78, 1.1], [-0.05, 1.7, -3.2], 38], cam2: [[0.28, 1.78, 0.85], [-0.05, 1.7, -3.2], 36] };
const JAUH3 = { rekJ: { pos: [50, 30, 0], eks: 'curiga' }, rekN: { pos: [60, 30, 0], eks: 'sedih', air: true }, rekL: { pos: [70, 30, 0], eks: 'takut' } };
const JLM = { tempat: 'jalan', opsi: { malam: true, motorX: 1.0 } };
const OJ = { pos: [0.75, 1.6, Math.PI / 2], anim: 'Sitting', animT: 1.2, naik: 0.42, eks: 'cemas' }, RK_J = [1.0, 2.75, -2.6];
const GG = { tempat: 'gang' }, LR = { tempat: 'lorong' };
const SOSOK = [0.05, 0.35, Math.PI];   // berdiri tepat di belakang Raka
export const SHOTS = [
  // ===== PENGAIT =====
  { id: 'Q1', tempat: 'kamar', lines: ['c1'], ...LEBAR_K, pre: 0.4, post: 0.3, tokoh: { raka: { ...KASUR, eks: 'cemas' } } },
  { id: 'Q2', tempat: 'kamar', lines: ['c2'], kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.2, naik: -0.03 }], pre: 0.2, post: 0.2, tokoh: { raka: { ...KASUR, eks: 'cemas', tunduk: 0.2 } } },
  { id: 'Q3', tempat: 'kamar', lines: ['c3'], sisipan: 'chat07', chat: [dia('Datanglah ke lokasi ini.', 0.3)], pre: 0.6, post: 0.5 },
  // ===== BERANGKAT =====
  { id: 'G1', tempat: 'ruangdepan', opsi: { pintu: -1.42 }, lines: ['c3a'], kamera: ['bebas'], cam: [[-0.5, 1.55, 1.8], [0.5, 1.3, -2.2], 40], pre: 0.2, post: 0.4,
    gerak: { raka: { dari: [-0.2, -0.6], ke: [0.9, -4.6], t: [0.3, 3.2] } }, tokoh: { raka: { pos: [0.9, -4.6, Math.PI], eks: 'cemas' } } },
  // (tanpa dialog) di pinggir jalan malam: Raka mengeluarkan HP, cek peta lokasi, lalu menoleh ke arah suara motor yang datang
  { id: 'G1b', tempat: 'jalan', opsi: { malam: true }, dur: 4.2, kamera: ['dekat', 'raka', null, { jarak: 1.3, sisi: 0.3 }], dorong: 0.08,
    tokoh: { raka: { pos: [2.6, 4.4, Math.PI], eks: 'cemas', aksi: [['ambilHp', 0.3]] } }, kunci: { raka: [[1.6, { tunduk: 0.3 }], [2.8, { tunduk: 0, tengok: 0.7 }]] } },
  { id: 'G2', ...JLM, lines: ['c3b'], kamera: ['bebas'], cam: [[2.5, 1.6, 5.6], [0.95, 1.15, 2.3], 42], cam2: [[2.35, 1.6, 5.1], [0.95, 1.15, 2.3], 42], pre: 0.2, post: 0.3,
    gerak: { raka: { dari: [0.9, 2.0], ke: [RK_J[0], RK_J[1]], t: [0.2, 1.2] } }, tokoh: { ojek: OJ, raka: { pos: RK_J, eks: 'cemas' } } },
  { id: 'G3', ...JLM, lines: ['c3c'], kamera: ['dekat', 'ojek', null, { jarak: 1.3, sisi: 0.25 }], pre: 0.15, post: 0.4, tokoh: { ojek: { ...OJ, tengok: 0.6, aksi: [['garuk', 1.0]] }, raka: { pos: RK_J, eks: 'cemas' } } },
  { id: 'G4', ...GG, lines: ['c3d'], kamera: ['bebas'], cam: [[0.5, 1.7, 6.0], [0, 1.3, -8], 44], cam2: [[0.4, 1.7, 3.6], [0, 1.3, -8], 44], pre: 0.2, post: 0.6,
    gerak: { raka: { dari: [0, 4.6], ke: [0, -6.6], t: [0, 6.0], linear: true } }, tokoh: { raka: { pos: [0, -6.6, Math.PI], eks: 'cemas' } } },
  // (tanpa dialog) anjing menggonggong di belakang: Raka berhenti, menoleh ke belakang, lalu lanjut
  { id: 'G4b', ...GG, dur: 3.8, kamera: ['bebas'], cam: [[0.35, 1.62, -3.4], [0, 1.5, -6.0], 40], cam2: [[0.3, 1.6, -3.9], [0, 1.5, -6.0], 40],
    tokoh: { raka: { pos: [0, -5.4, Math.PI], eks: 'takut' } }, kunci: { raka: [[0.7, { tengok: 1.1 }], [2.4, { tengok: 1.1, eks: 'cemas' }], [2.9, { tengok: 0 }]] } },
  { id: 'G5', ...GG, lines: ['c3e'], kamera: ['bebas'], cam: [[0.75, 1.55, -6.6], [0.55, 1.5, -7.95], 36], cam2: [[0.65, 1.52, -7.0], [0.55, 1.5, -7.95], 36], dorong: 0, pre: 0.3, post: 0.5, tokoh: {} },
  { id: 'Q4', ...GG, tembus: true, opsi: { gerbang: (t) => 1.1 * e(cl((t - 0.3) / 1.6)) }, lines: ['c4'], kamera: ['bebas'], cam: [[0.7, 1.6, -4.2], [0, 1.4, -9.5], 46], pre: 0.3, post: 0.6,
    gerak: { raka: { dari: [0, -6.8], ke: [-0.2, -10.5], t: [1.3, 3.8] } }, tokoh: { raka: { pos: [0, -6.8, Math.PI], eks: 'cemas' } } },
  // ===== LORONG =====
  { id: 'G6', ...LR, lines: ['c4a'], kamera: ['bebas'], cam: [[0.45, 1.55, 6.3], [0, 1.4, -8], 46], cam2: [[0.4, 1.55, 3.0], [0, 1.4, -8], 46], pre: 0.2, post: 0.5,
    gerak: { raka: { dari: [0, 5.2], ke: [0, -1.0], t: [0, 5.0], linear: true } }, tokoh: { raka: { pos: [0, -1.0, Math.PI], eks: 'takut', aksi: [['batuk', 2.2]] } } },
  // (tanpa dialog) wajah Raka di lorong: lampu berkedip, matanya melirik kiri-kanan, napas berat
  { id: 'G6b', ...LR, dur: 3.6, kamera: ['bebas'], cam: [[0.2, 1.6, -3.1], [0, 1.55, -1.5], 36], cam2: [[0.18, 1.6, -2.85], [0, 1.55, -1.5], 34],
    tokoh: { raka: { pos: [0, -1.5, Math.PI], eks: 'takut' } }, kunci: { raka: [[0.8, { tengok: 0.45 }], [1.9, { tengok: -0.45 }], [2.9, { tengok: 0 }]] } },
  { id: 'G7', ...LR, tembus: true, opsi: { pintuBesi: (t) => 0.12 + 0.6 * e(cl((t - 2.4) / 1.4)) }, lines: ['c4b'], kamera: ['bebas'], cam: [[1.0, 1.5, -4.2], [-0.1, 1.2, -8.1], 40], pre: 0.2, post: 0.8,
    gerak: { raka: { dari: [0, -2.5], ke: [0.1, -7.3], t: [0, 2.4] } }, tokoh: { raka: { pos: [0.1, -7.3, Math.PI], eks: 'takut' } }, kunci: { raka: [[2.4, { tunjuk: [0.3, 1.1, -8.1] }]] } },
  // ===== LABORATORIUM =====
  { id: 'Q5', ...LAB, opsi: { mesin: 0 }, lines: ['c5'], kamera: ['bebas'], cam: [[2.4, 1.7, 4.4], [0, 1.5, -2.6], 40], cam2: [[2.1, 1.7, 3.6], [0, 1.6, -2.6], 38], pre: 0.3, post: 0.3,
    gerak: { raka: { dari: [0.9, 2.6], ke: [RK[0], RK[1]], t: [0, 2.6], anim: 'Walk' } }, tokoh: { raka: { pos: RK, eks: 'cemas' } } },
  // (tanpa dialog) kamera memutar pelan: Raka mendekati mesin cincin, ragu-ragu
  { id: 'Q5b', ...LAB, opsi: { mesin: 0 }, dur: 3.8, kamera: ['bebas'], cam: [[-2.1, 1.45, 1.3], [0.3, 1.4, -0.9], 44], cam2: [[-1.5, 1.45, 1.75], [0.3, 1.4, -0.9], 44],
    gerak: { raka: { dari: [RK[0], RK[1]], ke: [0.1, -1.3], t: [0.4, 2.6] } }, tokoh: { raka: { pos: [0.1, -1.3, Math.PI], eks: 'cemas' } }, kunci: { raka: [[2.7, { tunduk: -0.1 }]] } },
  { id: 'Q6', ...LAB, opsi: { mesin: 0 }, lines: ['c6'], kamera: ['bebas'], cam: [[-1.1, 1.65, 1.6], [-4.9, 1.7, -0.6], 44], cam2: [[-1.3, 1.65, 1.3], [-4.9, 1.7, -0.6], 42], pre: 0.2, post: 0.3, tokoh: { raka: { pos: [-3.1, 0.3, -Math.PI / 2], eks: 'kaget' } } },
  { id: 'G8', ...LAB, opsi: { mesin: 0, layar: 'wajah' }, layarTokoh: (t, d) => (t < d * 0.36 ? 'rekJ' : t < d * 0.68 ? 'rekN' : 'rekL'), lines: ['c6a'], fx: ['rekaman'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { ...JAUH3 } },
  { id: 'G9', ...LAB, opsi: { mesin: 0, layar: 'wajah' }, layarTokoh: 'rekL', suaraDari: { rekL: 'rekam2' }, lines: ['c6b'], fx: ['rekaman'], ...DEKAT_LAYAR, dorong: 0.12, pre: 0.3, post: 0.6, tokoh: { rekL: { ...JAUH3.rekL, eks: 'takut' } } },
  { id: 'Q7', ...LAB, opsi: { mesin: 0 }, lines: ['c7'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.3, tokoh: { raka: { pos: [-3.1, 0.3, -Math.PI / 2], eks: 'cemas', tengok: 0.3 } } },
  { id: 'Q8', ...LAB, opsi: { mesin: 0 }, lines: ['c8'], kamera: ['bebas'], cam: [[1.6, 1.9, 2.6], [-0.2, 1.3, -2.0], 42], cam2: [[1.4, 1.9, 2.2], [-0.2, 1.35, -2.0], 40], pre: 0.2, post: 0.5, tokoh: { raka: { pos: RK, eks: 'cemas' } } },
  // ===== DIRI YANG KEDUA =====
  { id: 'Q9', ...LAB, opsi: { mesin: 1, layar: (t) => (t % 0.8 < 0.4 ? '_' : ' ') }, lines: ['c9'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q10', ...LAB, ...LAYAR_K, lines: ['c10'], ...BALIK, pre: 0.3, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q11', ...LAB, ...LAYAR_K, lines: ['c11'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK } } },
  { id: 'Q12', ...LAB, ...LAYAR_K, lines: ['c12'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } } },
  { id: 'Q13', ...LAB, ...LAYAR_K, lines: ['c13'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { kedua: { ...JAUH.kedua, eks: 'curiga' }, raka: { pos: RK } } },
  { id: 'Q14', ...LAB, ...LAYAR_K, lines: ['c14'], ...DEKAT_LAYAR, fx: ['zoom'], pre: 0.2, post: 0.5, tokoh: { kedua: { ...JAUH.kedua, eks: 'curiga' }, raka: { pos: RK } } },
  { id: 'Q15', ...LAB, ...LAYAR_K, lines: ['c15'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.2, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas', tunduk: 0.15 } } },
  { id: 'Q16', tempat: 'ruangdepan', opsi: { pintu: -1.42 }, lines: ['c16'], kamera: ['dekat', 'tua', null, { jarak: 1.05 }], fx: ['kenangan'], pre: 0.3, post: 0.4,
    tokoh: { raka: { pos: [0.45, -1.35, 2.94] }, tua: { pos: [0.9, -3.5, -0.2], eks: 'curiga' } } },
  { id: 'Q17', ...LAB, ...LAYAR_K, lines: ['c17'], kamera: ['bebas'], cam: [[2.4, 1.6, 0.6], [-0.2, 1.55, -2.3], 36], pre: 0.2, post: 0.3, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } } },
  { id: 'Q18', ...LAB, ...LAYAR_K, lines: ['c18'], kamera: ['dekat', 'raka'], pre: 0.2, post: 0.6, tokoh: { ...JAUH, raka: { pos: RK, eks: 'cemas' } }, kunci: { raka: [[1.6, { eks: 'curiga' }]] } },
  // ===== PILIHAN =====
  { id: 'G10', ...LAB, opsi: { mesin: 0 }, lines: ['c18a'], kamera: ['bebas'], cam: [[0.1, 1.6, -0.3], [1.5, 1.1, -2.7], 40], cam2: [[0.2, 1.58, -0.6], [1.5, 1.1, -2.7], 38], pre: 0.2, post: 0.3,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.6], eks: 'cemas', tunjuk: [1.9, 1.2, -2.85] } } },
  { id: 'G11', ...LAB, opsi: { mesin: 0 }, lines: ['c18b'], kamera: ['dekat', 'raka', null, { jarak: 1.2, sisi: 0.2 }], pre: 0.2, post: 0.2, tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.6], eks: 'kaget', aksi: [['ambilHp', 0.3]] } }, kunci: { raka: [[1.5, { tunduk: 0.3 }]] } },
  { id: 'G12', ...LAB, lines: ['c18c'], sisipan: 'chat07', chat: [dia('Jangan percaya dia.'), dia('Jangan. Kalau kamu menyalakannya, kamu tidak akan bisa kembali.', 0.2)], pre: 0.6, post: 0.5 },
  { id: 'G13', ...LAB, opsi: { mesin: 0 }, lines: ['c18d'], kamera: ['bebas'], cam: [[2.45, 1.4, -1.7], [1.7, 1.15, -2.8], 30], dorong: 0.1, pre: 0.2, post: 0.9, diam: true,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.6], eks: 'takut', tunjuk: [1.9, 1.2, -2.85], gemetar: true } } },
  // ===== MESIN DINYALAKAN =====
  { id: 'Q19', ...LAB, opsi: { mesin: (t) => (t < 1.8 ? 1 : 2) }, lines: ['c19'], kamera: ['bebas'], cam: [[2.0, 1.6, 0.9], [0.4, 1.3, -2.4], 36], fx: ['kilat'], kilatT: 1.9, pre: 0.3, post: 0.5,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.6], eks: 'curiga' } }, kunci: { raka: [[0.9, { tunjuk: [1.9, 1.2, -2.85] }], [1.9, { eks: 'kaget' }]] } },
  { id: 'Q20', ...LAB, opsi: { mesin: 2, semuaLayar: (t) => Math.min(1, t / 1.5), layar: (t) => ['2016', '2021', '2026', '2031', '2036'][Math.floor(t * 3) % 5], layarBesar: 150 }, lines: ['c20'], kamera: ['bebas'], cam: [[1.9, 2.0, 2.8], [-0.8, 1.6, -2.4], 42], cam2: [[1.7, 2.0, 2.4], [-0.8, 1.6, -2.4], 40], fx: ['kilat'], kilatT: 0.1, pre: 0.3, post: 0.4,
    tokoh: { raka: { pos: [0.9, -2.2, Math.PI - 0.3], eks: 'kaget' } } },
  { id: 'Q21', ...LAB, ...LAYAR_R, lines: ['c21'], ...BALIK, pre: 0.2, post: 0.3, tokoh: { ...JAUH_R, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q22', ...LAB, ...LAYAR_R, lines: ['c22'], ...DEKAT_LAYAR, pre: 0.2, post: 0.3, tokoh: { ...JAUH_R } },
  { id: 'Q23', ...LAB, ...LAYAR_R, suaraDari: { rekam: 'raka' }, lines: ['c23'], ...DEKAT_LAYAR, pre: 0.3, post: 0.6, tokoh: { rekam: { ...JAUH_R.rekam, eks: 'senang' } } },
  { id: 'Q24', ...LAB, ...LAYAR_R, lines: ['c24'], kamera: ['dekat', 'raka'], diam: true, fx: ['zoom'], pre: 0.3, post: 0.9, tokoh: { ...JAUH_R, raka: { pos: RK, eks: 'kaget' } } },
  { id: 'Q25', ...LAB, opsi: { mesin: 2, semuaLayar: 1, layar: '07.12.2026', layarBesar: 110, layarKedip: true }, lines: ['c25'], kamera: ['bebas'], cam: [[0, 1.85, 1.2], [0, 1.85, -3.2], 36], cam2: [[0, 1.85, 0.2], [0, 1.85, -3.2], 36], pre: 0.2, post: 0.4, tokoh: {} },
  { id: 'Q26', ...LAB, opsi: { mesin: 2, semuaLayar: 1, layar: '07.12.2026', layarBesar: 110 }, lines: ['c26'], kamera: ['dekat', 'raka', null, { jarak: 1.0 }], fx: ['zoom'], pre: 0.3, post: 1.4, tokoh: { raka: { pos: RK, eks: 'takut' } } },
  // ===== SESEORANG DI BELAKANG =====
  { id: 'G14', ...LAB, opsi: { mesin: 2, layar: (t) => (t < 1.0 ? '07.12.2026' : t < 1.6 ? '▒▒▒▒' : 'LANGSUNG'), layarBesar: 110 }, lines: ['c26a'], ...DEKAT_LAYAR, fx: ['glitch'], glitch: (t) => (t > 0.9 && t < 1.7 ? 1 : 0), pre: 0.2, post: 0.3, tokoh: {} },
  { id: 'G15', ...LAB, opsi: { mesin: 2, layar: 'wajah' }, layarCam: [[0.6, 2.4, 2.6], [0, 1.2, -1.4], 46], lines: ['c26b'], ...DEKAT_LAYAR, pre: 0.2, post: 0.4, tokoh: { raka: { pos: RK, eks: 'takut' } } },
  { id: 'G16', ...LAB, opsi: { mesin: 2, layar: 'wajah' }, layarCam: [[0.6, 2.4, 2.6], [0, 1.2, -1.4], 40], lines: ['c26c'], kamera: ['bebas'], cam: [[0, 1.85, -1.5], [0, 1.85, -3.2], 40], cam2: [[0, 1.85, -2.1], [0, 1.85, -3.2], 40], pre: 0.3, post: 0.6,
    tokoh: { raka: { pos: RK, eks: 'takut' }, sosok: { pos: SOSOK, alpha: (t) => cl((t - 0.8) / 0.6) } } },
  { id: 'G17', ...LAB, opsi: { mesin: 2, semuaLayar: 1 }, lines: ['c26d'], kamera: ['dekat', 'raka', null, { jarak: 1.25, sisi: -0.12, naik: 0.08, fov: 30 }], dorong: 0.15, pre: 0.4, post: 0.6, diam: true,
    tokoh: { raka: { pos: RK, eks: 'takut', gemetar: true, tengok: 0 }, sosok: { pos: SOSOK, tengok: 0 } } },
  { id: 'G18', ...LAB, opsi: { mesin: 2, semuaLayar: 1 }, lines: ['c26e'], kamera: ['dekat', 'raka', null, { jarak: 1.25, sisi: -0.12, naik: 0.08, fov: 30 }], fx: ['hitam'], hitamT: 2.6, pre: 0.2, post: 1.6, diam: true,
    tokoh: { raka: { pos: RK, eks: 'takut', gemetar: true, tengok: (t) => 0.95 * e(cl((t - 0.4) / 2.2)), lihat: (t) => [cl((t - 0.3) / 1.0), 0] }, sosok: { pos: SOSOK } } },
  { id: 'Q27', ...LAB, lines: ['c27'], sisipan: 'lanjut', part: 'TAMAT', pre: 0.2, post: 1.2 },
];
const SFX = { Q5b: [['dengungmesin', 0], ['langkah', 0.2]], G6b: [['dengunglampu', 0.2], ['napas', 1.2]], G4b: [['anjing', 0.5], ['angin', 0]], G1b: [['kain', 0.4], ['motor', 2.6]], G1: [['pintu', 2.4], ['kunci', 3.0]], G2: [['motor', 0], ['motorpergi', 2.4]], G4: [['anjing', 3.0]], G5: [['tegang', 0.4]], Q4: [['gerbang', 0.3]], G6: [['batuk', 2.25], ['neon', 0]], G7: [['pintubesi', 2.4], ['tegang', 0.5]], G8: [['statis', 0], ['glitch', 1.6], ['glitch', 3.3]], G9: [['statis', 0]], G11: [['kain', 0.3], ['getar', 0.2]], G12: [['ting', 0.3]], G13: [['jantung', 0.4], ['jantung', 1.4]], G14: [['glitch', 0.9], ['layar', 1.6]], G15: [['statis', 0]], G16: [['tegang', 0.6], ['dum', 1.2]], G17: [['napas', 0.1]], G18: [['jantung', 0.2], ['dum', 2.5]], Q1: [['dum', 0.3]], Q2: [['ting', 0.3]], Q3: [['ting', 0.3]], Q4: [['langkah', 0.1], ['dengungmesin', 0]], Q5: [['tegang', 0.2]], Q6: [['statis', 0]], Q8: [['gemuruh', 0]], Q9: [['layar', 0.1]], Q10: [['glitch', 0.2]],
  Q14: [['dum', 0.3]], Q16: [['kilau', 0]], Q18: [['jantung', 1.5]], Q19: [['mesin', 1.2], ['dum', 1.9]], Q20: [['dengungmesin', 0], ['kilau', 0.2]], Q21: [['glitch', 0.1]], Q24: [['jantung', 0.3]], Q25: [['tegang', 0.1]], Q26: [['dum', 0.4], ['gemuruh', 0.3]] };
for (const s of SHOTS) if (SFX[s.id]) s.sfx = SFX[s.id];
