// PART 3 (TERAKHIR) episode 05 "Semua Orang Mengenal Saya, Kecuali Saya Sendiri". Naskah: ../05-identitas-hilang/NASKAH.md
// Latar: gapura → rumah Mbah (dinding garis kapur) → gapura senja (cahaya) → rumah Mbah malam.
export const CAST = { aril: 'aril', mbah: 'mbah-sri', darto: 'darto', warung: 'bu-narti', lala: 'anak-perempuan', tetangga: 'tante' };
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  gapura: { aril: [0.6, -1.2], mbah: [-0.5, -1.4], darto: [2.7, -2.2] },
  rumah: { mbah: [-0.7, -1.9], aril: [0.9, -1.1], darto: [3.1, -0.2] },
  senja: { aril: [0.0, -2.6], mbah: [-0.9, -1.0], warung: [-2.3, -1.9], darto: [2.2, -1.6], lala: [1.1, -0.7], tetangga: [-3.2, -2.6] },
};
const GP = { waktu: 'pagi', tempat: 'gang', pos: 'gapura', latar: 'gapura' };
const RM = { waktu: 'sore', tempat: 'rumah', pos: 'rumah', latar: 'rumahmbah' };
const SJ = { waktu: 'sore', tempat: 'gang', pos: 'senja', latar: 'gapura', opsi: { cahaya: true } };
const RMM = { ...RM, waktu: 'malam', opsi: { kotak: false } };
const WARGA = { warung: { expr: 'sedih', look: 0.5 }, darto: { expr: 'sedih', look: -0.6 }, lala: { expr: 'senang', look: -0.6 }, tetangga: { expr: 'sedih', look: 0.6 } };
export const SHOTS = [
  // ===== SEBELUMNYA =====
  { id: 'S1', ...GP, lines: ['c1'], sisipan: 'terowongan', pre: 0.2, post: 0.5 },
  { id: 'S2', ...GP, lines: ['c2'], kamera: ['mw', 'mbah', 'aril'], pre: 0.4, post: 0.4,
    kunci: { mbah: [[0, { expr: 'sedih', look: 0.6, pose: 'beri' }], [2.6, { pose: 'diam' }]], aril: [[0, { expr: 'sedih', look: -0.6 }]] },
    tokoh: { mbah: { expr: 'sedih' }, aril: { expr: 'sedih' }, darto: { expr: 'sedih', look: -0.6 } } },
  // ===== BABAK 1: dinding garis kapur =====
  { id: 'B1', ...RM, lines: ['c3'], kamera: ['bebas'], cam2d: { x: 0.3, h: 1.5, z: 2.3, f: 1050, hy: 880 }, pre: 0.6, post: 0.5, sfx: [['pintu', 0.1], ['tegang', 2.6]],
    gerak: { aril: { dari: [1.4, 1.8], t: [0, 1.8] } },
    kunci: { aril: [[0, { back: true }]], mbah: [[0, { back: true }], [2.0, { back: false, expr: 'sedih', look: 0.6 }]] }, tokoh: { aril: { back: true }, mbah: { back: true } } },
  { id: 'B2', ...RM, lines: ['c4'], kamera: ['medium', 'mbah'], pre: 0.3, post: 0.6,
    kunci: { mbah: [[0, { expr: 'sedih', look: -0.5, pose: 'tunjuk' }], [1.6, { pose: 'diam', look: 0.6 }]] }, tokoh: { mbah: { expr: 'sedih' } } },
  { id: 'B3', ...RM, lines: ['c5'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.4,
    kunci: { aril: [[0, { expr: 'tidak-percaya', look: -0.6 }]] }, tokoh: { aril: { expr: 'tidak-percaya' } } },
  { id: 'B4', ...RM, lines: ['c6'], kamera: ['closeup', 'mbah'], pre: 0.5, post: 0.6,
    kunci: { mbah: [[0, { expr: 'senang', look: 0.5, tilt: -4 }], [1.8, { expr: 'sedih', lookY: -0.2 }]] }, tokoh: { mbah: { expr: 'senang' } } },
  { id: 'B5', ...RM, lines: ['c7'], kamera: ['bebas'], cam2d: { x: 0.1, h: 1.35, z: 1.9, f: 1150, hy: 880 }, pre: 0.3, post: 0.5,
    kunci: { mbah: [[0, { expr: 'sedih', look: 0.6 }], [3.0, { pose: 'dada' }], [6.0, { pose: 'diam', lookY: -0.2 }]], aril: [[0, { expr: 'bingung', look: -0.6 }], [5.0, { expr: 'sedih' }]] },
    tokoh: { mbah: { expr: 'sedih' }, aril: { expr: 'bingung' } } },
  { id: 'B6', ...RM, lines: ['c8'], kamera: ['closeup', 'mbah'], pre: 0.3, post: 0.6,
    kunci: { mbah: [[0, { expr: 'sedih', look: 0.6 }]] }, tokoh: { mbah: { expr: 'sedih' } } },
  { id: 'B7', ...RM, lines: ['c9', 'c10'], sisipan: 'kotak-barang', pre: 0.4, post: 0.6, jeda: 0.5, sfx: [['kotak', 0.2]] },
  { id: 'B8', ...RM, lines: ['c11'], kamera: ['closeup', 'mbah'], pre: 0.3, post: 0.7,
    kunci: { mbah: [[0, { expr: 'sedih', look: 0.6 }], [1.8, { expr: 'senang', tilt: 4 }]] }, tokoh: { mbah: { expr: 'sedih' } } },
  { id: 'B9', ...RM, lines: ['c12'], kamera: ['medium', 'aril'], pre: 0.3, post: 0.4,
    kunci: { aril: [[0, { expr: 'sedih', look: -0.6 }]] }, tokoh: { aril: { expr: 'sedih' } } },
  // ===== BABAK 2: "Mbah ini ibumu" =====
  { id: 'C1', ...RM, lines: ['c13'], kamera: ['bebas'], cam2d: { x: 0.1, h: 1.35, z: 1.9, f: 1150, hy: 880 }, pre: 1.0, post: 0.4,
    kunci: { mbah: [[0, { expr: 'sedih', lookY: -0.3, look: 0.2 }], [3.0, { pose: 'pegang', pegang: 'kuda', lookY: -0.4 }]], aril: [[0, { expr: 'sedih', look: -0.6 }]] },
    tokoh: { mbah: { expr: 'sedih' }, aril: { expr: 'sedih' } } },
  { id: 'C2', ...RM, lines: ['c14'], sisipan: 'kuda-kayu', pre: 0.4, post: 0.7 },
  { id: 'C3', ...RM, lines: ['c15'], kamera: ['closeup', 'mbah'], pre: 1.0, post: 1.2, sfx: [['dum', 2.0]],
    kunci: { mbah: [[0, { expr: 'sedih', look: 0.6, pegang: 'kuda', pose: 'pegang' }], [1.6, { expr: 'menangis' }]] }, tokoh: { mbah: { expr: 'sedih' } } },
  { id: 'C4', ...RM, lines: ['c16'], kamera: ['ecu', 'aril'], pre: 0.4, post: 1.0,
    kunci: { aril: [[0, { expr: 'tidak-percaya', look: -0.3 }], [1.6, { expr: 'menangis' }]] }, tokoh: { aril: { expr: 'tidak-percaya' } } },
  { id: 'C5', ...RM, lines: ['c17'], kamera: ['closeup', 'mbah'], pre: 0.4, post: 0.6,
    kunci: { mbah: [[0, { expr: 'menangis', look: 0.6 }], [3.5, { expr: 'sedih', lookY: -0.2 }], [6.0, { expr: 'senang', tilt: -4 }]] }, tokoh: { mbah: { expr: 'menangis' } } },
  { id: 'C6', ...RM, lines: ['c18'], kamera: ['ots', 'aril', 'mbah'], pre: 0.3, post: 0.8,
    kunci: { mbah: [[0, { expr: 'menangis', look: 0.6 }]] }, tokoh: { mbah: { expr: 'menangis' }, aril: { expr: 'menangis' } } },
  { id: 'C7', ...RM, lines: ['c19'], kamera: ['bebas'], cam2d: { x: 0.1, h: 1.35, z: 1.9, f: 1150, hy: 880 }, pre: 0.4, post: 0.6,
    gerak: { aril: { ke: [0.15, -1.4], t: [3.0, 4.2] } },
    kunci: { aril: [[0, { expr: 'menangis', look: -0.6, pose: 'dada' }], [4.2, { pose: 'beri' }]], mbah: [[0, { expr: 'menangis', look: 0.6 }], [4.4, { expr: 'senang', pose: 'beri' }]] },
    tokoh: { aril: { expr: 'menangis' }, mbah: { expr: 'menangis' } } },
  { id: 'C8', ...RM, lines: ['c20'], kamera: ['medium', 'darto'], pre: 0.6, post: 0.5, sfx: [['kilau', 0.1]],
    kunci: { darto: [[0, { expr: 'sedih', look: -0.6 }]] }, tokoh: { darto: { expr: 'sedih' } } },
  // ===== BABAK 3: gapura menyala =====
  { id: 'D1', ...SJ, lines: ['c21'], kamera: ['bebas'], cam2d: { x: -0.3, h: 1.45, z: 3.0, f: 1100, hy: 880 }, pre: 0.6, post: 0.4, sfx: [['kilau', 0.3]],
    kunci: { aril: [[0, { back: true }]] }, tokoh: { aril: { back: true }, mbah: { expr: 'sedih', look: 0.4 }, ...WARGA } },
  { id: 'D2', ...SJ, lines: ['c22'], kamera: ['closeup', 'aril'], pre: 0.3, post: 0.4,
    kunci: { aril: [[0, { expr: 'menangis', look: -0.6, pose: 'beri' }]] }, tokoh: { aril: { expr: 'menangis' } } },
  { id: 'D3', ...SJ, lines: ['c23'], kamera: ['closeup', 'mbah'], pre: 0.6, post: 0.6,
    kunci: { mbah: [[0, { expr: 'senang', look: 0.6, tilt: 4 }], [2.6, { expr: 'menangis' }]] }, tokoh: { mbah: { expr: 'senang' } } },
  { id: 'D4', ...SJ, lines: ['c24'], kamera: ['medium', 'lala'], pre: 0.3, post: 0.4,
    kunci: { lala: [[0, { expr: 'senang', look: -0.4, pose: 'angkat' }]] }, tokoh: { lala: { expr: 'senang' } } },
  { id: 'D5', ...SJ, lines: ['c25'], kamera: ['bebas'], cam2d: { x: -0.2, h: 1.45, z: 2.8, f: 1150, hy: 880 }, pre: 0.4, post: 1.0, sfx: [['langkah', 0.4]],
    gerak: { aril: { ke: [0.0, -5.4], t: [0.3, 2.6] } },
    kunci: { aril: [[0, { back: true }], [3.4, { back: false, expr: 'sedih', look: 0 }]] }, tokoh: { aril: { back: true }, mbah: { expr: 'sedih', look: 0.4 }, ...WARGA } },
  { id: 'D6', ...SJ, lines: ['c26'], kamera: ['bebas'], cam2d: { x: 0.05, h: 1.55, z: -3.9, f: 1500, hy: 860 }, pre: 1.0, post: 1.0,
    gerak: { aril: { ke: [0.0, -5.4], t: [0, 0.01] } },
    kunci: { aril: [[0, { expr: 'sedih', look: 0 }], [0.6, { expr: 'senang', look: 0, lookY: -0.1 }]] }, tokoh: { aril: { expr: 'sedih' } } },
  { id: 'D7', ...SJ, lines: ['c27'], kamera: ['closeup', 'mbah'], pre: 0.3, post: 0.4,
    kunci: { mbah: [[0, { expr: 'terkejut', look: 0.2, lookY: 0.2 }], [1.6, { expr: 'menangis' }]] }, tokoh: { mbah: { expr: 'terkejut' } } },
  { id: 'D8', ...SJ, lines: ['c28'], kamera: ['closeup', 'mbah'], pre: 0.4, post: 1.2,
    kunci: { mbah: [[0, { expr: 'menangis', look: 0.2, pose: 'dada' }], [3.0, { expr: 'senang', tilt: -4 }]] }, tokoh: { mbah: { expr: 'menangis' } } },
  { id: 'D9', ...SJ, lines: ['c29'], kamera: ['bebas'], cam2d: { x: -0.2, h: 1.45, z: 2.8, f: 1150, hy: 880 }, fx: ['putih'], pre: 0.6, post: 1.6, sfx: [['kilau', 0.2]],
    gerak: { aril: [{ ke: [0.0, -5.4], t: [0, 0.01] }, { ke: [0.0, -7.3], t: [0.4, 2.2] }] },
    kunci: { aril: [[0, { back: true }], [2.1, { hilang: true }]], mbah: [[0, { pose: 'angkat', expr: 'senang' }]], lala: [[0, { pose: 'angkat' }]] },
    tokoh: { aril: { back: true }, mbah: { expr: 'senang', look: 0.4 }, ...WARGA } },
  // ===== PENUTUP: satu garis lagi =====
  { id: 'E1', ...RMM, lines: ['c30'], sisipan: 'kapur', pre: 1.4, post: 1.0, sfx: [['kapur', 0.6]] },
  { id: 'E2', ...RMM, lines: ['c31'], kamera: ['bebas'], cam2d: { x: -0.4, h: 1.4, z: 1.4, f: 1100, hy: 880 }, pre: 0.6, post: 1.4,
    kunci: { mbah: [[0, { back: true }]] }, tokoh: { mbah: { back: true } } },
  { id: 'E3', ...RMM, sisipan: 'tamat05', dur: 4.0, sfx: [['ting', 0.4]] },
];
