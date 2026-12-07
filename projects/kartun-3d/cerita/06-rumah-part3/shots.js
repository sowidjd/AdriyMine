// PART 3 episode 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan!". Naskah: ../06-rumah-ruangan/NASKAH.md
// Latar: lorongrumah (pintu cokelat terbuka) → ruangtengah 2014 (keluarga 12 tahun lalu) → lorongrumah (pintu-pintu hilang) → pintu kecil → tamat.
export const CAST = { raka: 'raka', ayah: 'ayah', ibu: 'ibu-raka', nayla: 'nayla', ayahm: 'ayah-muda', ibum: 'ibu-muda-raka', balita: 'raka-balita', arka: 'arka' };
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  ujung: { raka: [0.1, -11.4], ayah: [-0.6, -10.4], ibu: [0.6, -10.2], nayla: [-0.1, -9.8] },
  dulu: { ayahm: [-1.05, -1.75], ibum: [1.05, -1.75], balita: [0.35, -2.15], arka: [-0.35, -2.15], raka: [1.15, 0.5], ibu: [-1.2, 0.5], ayah: [-2.1, -0.1], nayla: [2.0, 0.0] },
  sekarang: { raka: [0.6, -0.8], ibu: [-0.5, -1.0], ayah: [-1.5, -1.6], nayla: [1.5, -1.3] },
  lantai: { ayah: [-0.6, -0.9], ibu: [0.55, -1.1], raka: [0.2, 0.2], nayla: [-0.5, 0.4] },
  pagi: { raka: [0.2, 0.0], arka: [-0.35, -2.7] },
};
const L4 = { waktu: 'malam', tempat: 'rumah', pos: 'ujung', latar: 'lorongrumah', opsi: { baru: 4, paku: true, ekstra: 3.5, kunci: true } };
const DL = { waktu: 'malam', tempat: 'rumah', pos: 'dulu', latar: 'ruangtengah', opsi: { dulu: true, tahun: '2014' }, depan: [['mejamakan', 0, -1.15]] };
const SK = { waktu: 'malam', tempat: 'rumah', pos: 'sekarang', latar: 'ruangtengah', opsi: { tahun: '2026' } };
const LT = { waktu: 'malam', tempat: 'rumah', pos: 'lantai', latar: 'lorongrumah' };
const LANTAI = { duduk: true, turun: 0.33 };
const PG = { waktu: 'pagi', tempat: 'rumah', pos: 'pagi', latar: 'lorongrumah', opsi: { baru: 0, kecil: true, fotoLima: true } };
const DUDUK = { duduk: true };
const LAMA = { ayahm: { ...DUDUK, expr: 'senang', look: 0.4 }, ibum: { ...DUDUK, expr: 'senang', look: 0.5 }, balita: { ...DUDUK, expr: 'senang', look: -0.6 }, arka: { ...DUDUK, expr: 'senang', look: 0.6 } };
const KINI = { raka: { back: true }, ibu: { back: true }, ayah: { back: true }, nayla: { back: true } };
const pudar = (a0, a1, t1, n = 6) => Array.from({ length: n + 1 }, (_, i) => [t1 * i / n, { alpha: a0 + (a1 - a0) * i / n }]);
export const SHOTS = [
  { id: 'S1', ...L4, pos: 'ujung', lines: ['c1'], kamera: ['bebas'], cam2d: { x: 0.25, h: 1.25, z: -9.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.3, sfx: [['dum', 0.1]],
    kunci: { raka: [[0, { back: true }]] }, tokoh: { raka: { back: true } } },
  { id: 'S2', ...L4, opsi: { ...L4.opsi, kunci: false, buka: 3 }, lines: ['c2'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.4, z: -7.6, f: 1100, hy: 900 }, pre: 0.3, post: 0.4, sfx: [['pintu', 0.1], ['langkah', 1.6]],
    gerak: { ayah: { dari: [-0.6, -7.0], t: [1.4, 3.0] }, ibu: { dari: [0.6, -6.8], t: [1.5, 3.1] } }, kunci: { raka: [[0, { back: true }]], ayah: [[0, { back: true }]], ibu: [[0, { back: true }]], nayla: [[0, { back: true }]] },
    tokoh: { raka: { back: true }, ayah: { back: true }, ibu: { back: true } } },
  // ===== KELUARGA 2014 =====
  { id: 'T1', ...DL, lines: ['c3'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.3, f: 1100, hy: 880 }, pre: 0.4, post: 0.3, fx: ['kenang'], sfx: [['kilau', 0.1]],
    tokoh: { ...LAMA, ...KINI } },
  { id: 'T2', ...DL, lines: ['c4'], kamera: ['mw', 'ibum', 'balita'], pre: 0.2, post: 0.4, fx: ['kenang'],
    kunci: { ibum: [[0, { ...DUDUK, pose: 'beri', expr: 'senang', look: -0.6 }]] }, tokoh: { ...LAMA } },
  { id: 'T3', ...DL, lines: ['c5'], kamera: ['bebas'], cam2d: { x: 1.35, h: 1.85, z: -1.5, f: 1100, hy: 920 }, pre: 0.2, post: 0.5, fx: ['kenang'], sfx: [['dum', 1.8]], tokoh: {} },
  { id: 'T4', ...DL, lines: ['c6'], kamera: ['mw', 'arka', 'balita'], pre: 0.2, post: 0.4, fx: ['kenang'],
    kunci: { arka: [[0, { ...DUDUK, pose: 'beri', expr: 'senang', look: 0.6 }]], balita: [[0, { ...DUDUK, expr: 'senang', look: -0.6 }]] }, tokoh: { ...LAMA } },
  { id: 'T5', ...DL, lines: ['c7'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.6,
    kunci: { raka: [[0, { expr: 'terkejut', look: -0.6 }]] }, tokoh: { raka: { expr: 'terkejut' } } },
  { id: 'T6', ...DL, lines: ['c8'], kamera: ['closeup', 'ibu'], pre: 0.6, post: 0.6,
    kunci: { ibu: [[0, { expr: 'menangis', look: 0.6 }]] }, tokoh: { ibu: { expr: 'menangis' } } },
  { id: 'T7', ...SK, lines: ['c9'], kamera: ['mw', 'ibu', 'raka'], pre: 0.3, post: 0.3,
    kunci: { ibu: [[0, { expr: 'menangis', look: 0.6 }]], raka: [[0, { expr: 'sedih', look: -0.6 }]] }, tokoh: { ibu: { expr: 'menangis' }, raka: { expr: 'sedih' } } },
  { id: 'T8', ...SK, lines: ['c10'], kamera: ['closeup', 'ibu'], pre: 0.2, post: 0.6,
    kunci: { ibu: [[0, { expr: 'menangis', look: 0.5, lookY: -0.2, pose: 'dada' }]] }, tokoh: { ibu: { expr: 'menangis' } } },
  { id: 'T9', ...SK, lines: ['c11'], kamera: ['medium', 'ibu'], pre: 0.2, post: 0.5,
    kunci: { ibu: [[0, { expr: 'sedih', look: 0.6 }]] }, tokoh: { ibu: { expr: 'sedih' }, raka: { expr: 'sedih', look: -0.6 } } },
  { id: 'T10', ...SK, lines: ['c12'], kamera: ['closeup', 'ayah'], pre: 0.3, post: 0.5,
    kunci: { ayah: [[0, { expr: 'sedih', look: 0.5, lookY: -0.2 }], [3.0, { expr: 'menangis' }]] }, tokoh: { ayah: { expr: 'sedih' } } },
  { id: 'T11', ...SK, lines: ['c13'], kamera: ['medium', 'ayah'], pre: 0.2, post: 0.6,
    kunci: { ayah: [[0, { expr: 'menangis', look: 0.4, lookY: -0.3 }]] }, tokoh: { ayah: { expr: 'menangis' }, ibu: { expr: 'menangis', look: -0.6 } } },
  { id: 'T12', ...DL, lines: ['c14'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.3, f: 1100, hy: 880 }, pre: 0.3, post: 0.6, fx: ['kenang'],
    kunci: { ayahm: pudar(1, 0.15, 2.2), ibum: pudar(1, 0.15, 2.2), balita: pudar(1, 0.15, 2.2), arka: pudar(1, 0.15, 2.2) }, tokoh: { ...LAMA, ...KINI } },
  { id: 'T13', ...L4, opsi: { ...L4.opsi, kunci: false }, lines: ['c15'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.4, tokoh: {} },
  // ===== AKHIRNYA DIOMONGIN =====
  { id: 'U1', ...SK, lines: ['c16'], kamera: ['medium', 'nayla'], pre: 0.3, post: 0.3,
    kunci: { nayla: [[0, { expr: 'bingung', look: -0.6 }]] }, tokoh: { nayla: { expr: 'bingung' }, raka: { expr: 'sedih', look: 0.6 } } },
  { id: 'U2', ...SK, lines: ['c17'], kamera: ['closeup', 'ibu'], pre: 0.2, post: 0.6,
    kunci: { ibu: [[0, { expr: 'menangis', look: 0.6 }], [1.0, { expr: 'senang' }]] }, tokoh: { ibu: { expr: 'menangis' } } },
  { id: 'U3', ...LT, opsi: { baru: 4, paku: true, ekstra: 3.5 }, lines: ['c18'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 2.6, f: 1100, hy: 900 }, pre: 0.4, post: 0.3,
    tokoh: { ayah: { ...LANTAI, expr: 'sedih', look: 0.4 }, ibu: { ...LANTAI, expr: 'sedih', look: -0.5 }, raka: { ...LANTAI, expr: 'sedih', back: true }, nayla: { ...LANTAI, back: true } } },
  { id: 'U4', ...LT, opsi: { baru: 4, paku: true, ekstra: 3.5 }, lines: ['c19'], kamera: ['bebas'], cam2d: { x: -0.55, h: 0.95, z: 0.5, f: 1500, hy: 860 }, pre: 0.2, post: 0.5,
    kunci: { ayah: [[0, { ...LANTAI, expr: 'senang', look: 0.5 }], [2.0, { expr: 'menangis' }]] }, tokoh: { ayah: { ...LANTAI, expr: 'senang' } } },
  { id: 'U5', ...LT, opsi: { baru: 4, paku: true, ekstra: 3.5 }, pos: 'sekarang', lines: ['c20'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.4,
    kunci: { raka: [[0, { expr: 'senang', look: -0.3 }], [0.9, { expr: 'menangis' }], [1.8, { expr: 'senang' }]] }, tokoh: { raka: { expr: 'senang' } } },
  // ===== PINTU-PINTU HILANG =====
  { id: 'V1', ...LT, opsi: { baru: 3, paku: true, ekstra: 1.5 }, lines: ['c21'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.2, z: 3.0, f: 1100, hy: 900 }, pre: 0.3, post: 0.3, sfx: [['kilau', 0.2]],
    tokoh: { ayah: { ...LANTAI, expr: 'senang', look: 0.4 }, ibu: { ...LANTAI, expr: 'senang', look: -0.5 }, raka: { ...LANTAI, back: true }, nayla: { ...LANTAI, back: true } } },
  { id: 'V2', ...LT, opsi: { baru: 1 }, lines: ['c22'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.3, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.3, sfx: [['kilau', 0.1]], tokoh: {} },
  { id: 'V3', ...LT, opsi: { baru: 0 }, lines: ['c23'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.2, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.6,
    tokoh: { ayah: { ...LANTAI, expr: 'senang', look: 0.4 }, ibu: { ...LANTAI, expr: 'senang', look: -0.5 }, raka: { ...LANTAI, back: true }, nayla: { ...LANTAI, back: true } } },
  // ===== PINTU KECIL =====
  { id: 'W1', ...PG, lines: ['c24'], kamera: ['bebas'], cam2d: { x: 0.2, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.6, post: 0.3, sfx: [['tegang', 0.3]],
    kunci: { raka: [[0, { back: true }]] }, tokoh: { raka: { back: true } } },
  { id: 'W2', ...PG, opsi: { ...PG.opsi, kecilBuka: true }, lines: ['c25'], kamera: ['bebas'], cam2d: { x: 0.55, h: 0.7, z: -1.6, f: 1100, hy: 980 }, pre: 0.2, post: 0.4, sfx: [['pintu', 0.1], ['kertas', 1.6]], tokoh: {} },
  { id: 'W3', ...PG, lines: ['c26'], sisipan: 'kertas06', pre: 0.4, post: 1.0 },
  { id: 'W4', ...PG, opsi: { ...PG.opsi, kecilBuka: true }, lines: ['c27'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.3, post: 1.2, sfx: [['kilau', 1.5]],
    kunci: { raka: [[0, { back: true }]], arka: [[0, { hilang: true }], [1.2, { hilang: false, alpha: 0.15, pose: 'angkat', expr: 'senang', look: 0 }], [1.5, { alpha: 0.3 }], [1.8, { alpha: 0.4 }], [3.4, { alpha: 0.25 }], [3.8, { alpha: 0.12 }], [4.2, { hilang: true }]] },
    tokoh: { raka: { back: true }, arka: { expr: 'senang' } } },
  { id: 'W5', ...PG, lines: ['c28'], kamera: ['closeup', 'raka'], pre: 0.3, post: 0.8,
    kunci: { raka: [[0, { expr: 'sedih', look: 0 }], [2.0, { expr: 'senang' }]] }, tokoh: { raka: { expr: 'sedih' } } },
  { id: 'W6', ...PG, sisipan: 'tamat06', dur: 4.0, sfx: [['ting', 0.4]] },
];
