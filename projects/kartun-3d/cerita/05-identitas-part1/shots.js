// PART 1 episode 05 "Semua Orang Mengenal Saya, Kecuali Saya Sendiri". Naskah: ../05-identitas-hilang/NASKAH.md
// Latar: lorong (gang kampung pagi) → kamar (kos Aril) → warung → gapura (pos ronda Pak Darto) → lorong → warung (dinding foto).
export const CAST = { aril: 'aril', lala: 'anak-perempuan', tetangga: 'tante', warung: 'bu-narti', darto: 'darto', mbah: 'mbah-sri', kakek: 'kakek', pemuda: 'pemuda' };
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  gang: { aril: [0.0, -0.6], lala: [1.2, -1.0], tetangga: [-1.35, -1.6], kakek: [-2.5, -2.3], pemuda: [2.4, -2.1], mbah: [3.7, -2.8], darto: [1.5, -2.4] },
  kamar: { aril: [0.3, -1.4] },
  warung: { warung: [0.4, -3.35], aril: [-1.25, -1.6], mbah: [5.0, -5.4] },
  gapura: { aril: [0.2, -1.2], darto: [2.6, -2.1], mbah: [-2.7, -4.9] },
};
const G = { waktu: 'pagi', tempat: 'gang', pos: 'gang', latar: 'lorong' };
const K = { waktu: 'pagi', tempat: 'gang', pos: 'kamar', latar: 'kamar' };
const WR = { waktu: 'pagi', tempat: 'gang', pos: 'warung', latar: 'warung', depan: [['etalase', 0.4, -2.65]] };
const GP = { waktu: 'pagi', tempat: 'gang', pos: 'gapura', latar: 'gapura' };
const WARGA = { lala: { expr: 'senang', look: -0.6 }, tetangga: { expr: 'senang', look: 0.6 }, kakek: { expr: 'senang', look: 0.6 }, pemuda: { expr: 'senang', look: -0.6 }, mbah: { expr: 'sedih', look: -0.7 } };
export const SHOTS = [
  // ===== PEMBUKA (pengait) =====
  { id: 'H1', ...G, lines: ['a1'], kamera: ['bebas'], cam2d: { x: 0.4, h: 1.35, z: 2.7, f: 1100, hy: 900 }, pre: 0.2, post: 0.4, sfx: [['langkah', 0.1]],
    gerak: { lala: { dari: [4.6, -0.3], t: [0.0, 1.3], lari: true } },
    kunci: { aril: [[0, { expr: 'senang', look: 0.4 }], [1.4, { expr: 'bingung', look: 0.6 }]], lala: [[1.3, { pose: 'angkat', expr: 'senang' }]], kakek: [[0.6, { pose: 'angkat' }]] },
    tokoh: { aril: { expr: 'senang' }, ...WARGA } },
  { id: 'H2', ...G, lines: ['a2'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.6, sfx: [['dum', 2.3]],
    kunci: { aril: [[0, { expr: 'bingung', look: -0.4 }], [1.2, { look: 0.5 }], [2.3, { expr: 'takut', look: 0, lookY: 0 }]] }, tokoh: { aril: { expr: 'bingung' } } },
  // ===== KAMAR: pagi biasa =====
  { id: 'K1', ...K, lines: ['a3'], kamera: ['medium', 'aril'], pre: 0.5, post: 0.3, sfx: [['jam', 0.0]],
    kunci: { aril: [[0, { pose: 'angkat', expr: 'senang', kedip: true }], [1.3, { pose: 'diam', kedip: false, expr: 'senang', look: 0.4 }]] }, tokoh: { aril: { expr: 'senang' } } },
  { id: 'K2', ...K, lines: ['a4'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.3,
    kunci: { aril: [[0, { pose: 'garuk', expr: 'senang', look: 0.3, lookY: 0.4 }], [1.8, { pose: 'diam', lookY: 0 }]] }, tokoh: { aril: { expr: 'senang' } } },
  { id: 'K3', ...K, opsi: { pintuBuka: true }, lines: ['a5'], kamera: ['bebas'], cam2d: { x: 0.3, h: 1.45, z: 2.6, f: 1100, hy: 900 }, pre: 0.4, post: 0.5, sfx: [['pintu', 0.2], ['tegang', 1.6]],
    gerak: { aril: { ke: [0.55, -3.0], t: [0.4, 2.6] } },
    kunci: { aril: [[0, { back: true }]] }, tokoh: { aril: { back: true } } },
  // ===== GANG: orang-orang yang kenal =====
  { id: 'G1', ...G, lines: ['a6'], kamera: ['bebas'], cam2d: { x: -0.9, h: 1.4, z: 2.4, f: 1200, hy: 900 }, pre: 0.3, post: 0.3,
    gerak: { aril: { dari: [-3.0, -0.4], t: [0, 1.6] } },
    kunci: { tetangga: [[0, { pose: 'angkat', expr: 'senang', look: 0.6 }], [1.6, { pose: 'diam' }]], aril: [[1.6, { expr: 'bingung', look: -0.6 }]] },
    tokoh: { tetangga: { expr: 'senang' }, aril: { expr: 'senang', look: 0.6 }, kakek: { expr: 'senang', look: 0.6 } } },
  { id: 'G2', ...G, lines: ['a7'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.4,
    kunci: { aril: [[0, { expr: 'senang', look: -0.5, pose: 'angkat' }], [1.0, { pose: 'diam' }], [1.6, { expr: 'gugup', look: 0.2 }]] }, tokoh: { aril: { expr: 'senang' } } },
  // ===== WARUNG: kopi yang cuma dia yang tahu =====
  { id: 'W1', ...WR, lines: ['a8'], kamera: ['bebas'], cam2d: { x: -0.4, h: 1.4, z: 1.5, f: 1100, hy: 900 }, pre: 0.3, post: 0.3,
    gerak: { aril: { dari: [-4.2, -1.2], t: [0, 1.6] } },
    kunci: { warung: [[0, { pose: 'beri', expr: 'senang', look: -0.6 }], [1.8, { pose: 'diam' }]], aril: [[1.6, { expr: 'bingung', look: 0.6 }]] },
    tokoh: { warung: { expr: 'senang' }, aril: { expr: 'senang', look: 0.6 }, mbah: { expr: 'sedih', look: -0.7 } } },
  { id: 'W2', ...WR, lines: ['a9'], sisipan: 'kopi', pre: 0.3, post: 1.0, sfx: [['sendok', 0.4]] },
  { id: 'W3', ...WR, lines: ['a10'], kamera: ['medium', 'warung'], pre: 0.2, post: 0.4,
    kunci: { warung: [[0, { expr: 'senang', look: -0.6, pose: 'tunjuk' }], [2.0, { pose: 'diam', tilt: 4 }]] }, tokoh: { warung: { expr: 'senang' } } },
  { id: 'W4', ...WR, lines: ['a11'], kamera: ['closeup', 'aril'], pre: 0.3, post: 0.5, sfx: [['dum', 0.2]],
    kunci: { aril: [[0, { expr: 'terkejut', look: 0.5 }], [2.2, { expr: 'takut', look: 0.1, lookY: -0.2 }]] }, tokoh: { aril: { expr: 'terkejut' } } },
  { id: 'W5', ...WR, lines: ['a12'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.3,
    kunci: { aril: [[0, { expr: 'gugup', look: 0.6, pose: 'dada' }]] }, tokoh: { aril: { expr: 'gugup' } } },
  { id: 'W6', ...WR, lines: ['a13'], kamera: ['closeup', 'warung'], pre: 0.9, post: 0.8,
    kunci: { warung: [[0, { expr: 'sedih', look: -0.6 }], [0.9, { expr: 'senang', tilt: -4 }], [2.4, { expr: 'sedih', lookY: -0.3 }]] }, tokoh: { warung: { expr: 'sedih' } } },
  // ===== GAPURA: Pak Darto =====
  { id: 'D1', ...GP, lines: ['a14'], kamera: ['bebas'], cam2d: { x: 1.0, h: 1.45, z: 2.7, f: 1150, hy: 880 }, pre: 0.3, post: 0.3,
    gerak: { aril: { dari: [-2.6, 0.4], t: [0, 1.4] } },
    kunci: { darto: [[0, { pose: 'angkat', expr: 'senang', look: -0.6 }], [1.4, { pose: 'tunjuk' }]], aril: [[1.4, { expr: 'bingung', look: 0.6 }]] },
    tokoh: { darto: { expr: 'senang' }, aril: { expr: 'senang', look: 0.6 }, mbah: { expr: 'sedih', look: 0.6 } } },
  { id: 'D2', ...GP, lines: ['a15'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.4,
    kunci: { aril: [[0, { expr: 'terkejut', look: 0.5, pose: 'dada' }], [1.6, { expr: 'gugup', look: 0.1, lookY: -0.3 }]] }, tokoh: { aril: { expr: 'terkejut' } } },
  { id: 'D3', ...GP, lines: ['a16'], kamera: ['medium', 'darto'], pre: 0.3, post: 0.4,
    kunci: { darto: [[0, { expr: 'senang', look: -0.6 }], [1.0, { expr: 'sedih', look: -0.5, lookY: -0.2 }]] }, tokoh: { darto: { expr: 'senang' } } },
  { id: 'D4', ...GP, lines: ['a17'], kamera: ['closeup', 'aril'], pre: 0.2, post: 0.3,
    kunci: { aril: [[0, { expr: 'bingung', look: 0.6, pose: 'garuk' }]] }, tokoh: { aril: { expr: 'bingung' } } },
  { id: 'D5', ...GP, lines: ['a18'], kamera: ['bebas'], cam2d: { x: 1.2, h: 1.4, z: 2.6, f: 1250, hy: 880 }, pre: 0.3, post: 0.5,
    gerak: { darto: [{ ke: [0.95, -1.4], t: [0.2, 1.2] }, { ke: [3.6, -3.6], t: [3.0, 4.6] }] },
    kunci: { darto: [[0, { expr: 'sedih', look: -0.6 }], [1.3, { pose: 'beri' }], [2.6, { pose: 'diam' }], [3.0, { back: true }]], aril: [[0, { expr: 'bingung', look: 0.6 }], [3.2, { expr: 'sedih', look: 0.7 }]] },
    tokoh: { aril: { expr: 'bingung' }, darto: { expr: 'sedih' } } },
  // ===== GANG: "Dia lupa lagi" =====
  { id: 'L1', ...G, lines: ['a19'], kamera: ['medium', 'aril'], fx: ['goyang'], pre: 0.3, post: 0.3, sfx: [['dum', 0.3]],
    kunci: { aril: [[0, { expr: 'marah', pose: 'angkat', look: 0.4 }]] }, tokoh: { aril: { expr: 'marah' } } },
  { id: 'L2', ...G, lines: ['a20'], kamera: ['bebas'], cam2d: { x: 0.5, h: 1.4, z: 3.0, f: 1150, hy: 900 }, pre: 0.6, post: 0.3, sfx: [['tegang', 0.4]],
    kunci: { tetangga: [[1.2, { look: 0.9 }]], kakek: [[1.0, { look: 0.9 }]], pemuda: [[1.3, { look: -0.9 }]], lala: [[1.6, { look: -0.9 }]] },
    tokoh: { aril: { expr: 'marah', look: 0.2 }, darto: { expr: 'sedih', look: -0.6 }, lala: { expr: 'bingung', look: -0.6 }, tetangga: { expr: 'sedih', look: 0.6 }, kakek: { expr: 'sedih', look: 0.6 }, pemuda: { expr: 'sedih', look: -0.6 }, mbah: { expr: 'sedih', look: -0.7 } } },
  { id: 'L3', ...G, lines: ['a21'], kamera: ['closeup', 'tetangga'], pre: 0.3, post: 0.6,
    kunci: { tetangga: [[0, { expr: 'sedih', look: -0.7, pose: 'dada', tilt: -6 }]] }, tokoh: { tetangga: { expr: 'sedih' } } },
  { id: 'L4', ...G, lines: ['a22'], kamera: ['ecu', 'aril'], pre: 0.5, post: 1.0, fx: ['zoom'], sfx: [['dum', 0.4]],
    kunci: { aril: [[0, { expr: 'terkejut', look: 0.1 }]] }, tokoh: { aril: { expr: 'terkejut' } } },
  // ===== WARUNG: foto-foto lama =====
  { id: 'F1', ...WR, lines: ['a23'], kamera: ['bebas'], cam2d: { x: -2.5, h: 1.85, z: -1.0, f: 1500, hy: 820 }, pre: 0.4, post: 0.4,
    tokoh: { aril: { expr: 'curiga', look: -0.6 } } },
  { id: 'F2', ...WR, lines: ['a24'], kamera: ['medium', 'warung'], pre: 0.2, post: 0.4,
    kunci: { warung: [[0, { expr: 'senang', look: -0.6 }], [2.6, { expr: 'sedih', pose: 'dada' }]] }, tokoh: { warung: { expr: 'senang' } } },
  { id: 'F3', ...WR, lines: ['a25'], sisipan: 'foto-dinding', pre: 0.4, post: 0.8 },
  { id: 'F4', ...WR, lines: ['a26'], kamera: ['bebas'], cam2d: { x: -0.4, h: 1.45, z: 1.5, f: 1250, hy: 880 }, pre: 0.5, post: 0.4,
    kunci: { warung: [[0, { pose: 'beri', pegang: 'foto', expr: 'sedih', look: -0.6 }]], aril: [[0.6, { expr: 'curiga', look: 0.6, lookY: -0.2 }]] },
    tokoh: { warung: { expr: 'sedih' }, aril: { expr: 'bingung', look: 0.6 } } },
  { id: 'F5', ...WR, lines: ['a27'], sisipan: 'foto-lama', pre: 1.2, post: 0.8, sfx: [['kertas', 1.1], ['dum', 2.8]] },
  { id: 'F6', ...WR, lines: ['a28'], kamera: ['closeup', 'aril'], pre: 0.3, post: 0.8, sfx: [['detak', 2.0]],
    kunci: { aril: [[0, { expr: 'tidak-percaya', look: 0.2, lookY: -0.3 }], [2.8, { expr: 'takut', look: 0.0, lookY: 0, gemetar: true }]] }, tokoh: { aril: { expr: 'tidak-percaya', pegang: 'foto', pose: 'pegang' } } },
  { id: 'F7', ...WR, lines: ['a29'], sisipan: 'lanjut', part: 'PART 2', pre: 0.3, post: 1.4, sfx: [['ting', 0.4]] },
];
