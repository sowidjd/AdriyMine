// PART 1 episode 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan!". Naskah: ../06-rumah-ruangan/NASKAH.md
// Latar: lorongrumah (lorong rumah kontrakan, pintu baru di ujung) → ruangtengah (makan malam) → kamararka (kamar berdebu).
export const CAST = { raka: 'raka', ayah: 'ayah', ibu: 'ibu-raka', nayla: 'nayla' };
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  lorong: { raka: [0.3, -0.2], nayla: [-0.4, -0.5], ayah: [-0.35, 0.6], ibu: [0.45, 0.8] },
  makan: { ayah: [-1.05, -1.75], ibu: [1.05, -1.75], nayla: [-0.4, -2.15], raka: [0.45, -2.15] },
  kamar: { raka: [-0.2, -1.0], ibu: [1.1, 0.4] },
};
const L0 = { waktu: 'malam', tempat: 'rumah', pos: 'lorong', latar: 'lorongrumah', opsi: { baru: 0 } };
const L1 = { ...L0, opsi: { baru: 1 } };
const MK = { waktu: 'malam', tempat: 'rumah', pos: 'makan', latar: 'ruangtengah', opsi: { tahun: '2026' }, depan: [['mejamakan', 0, -1.15]] };
const KR = { waktu: 'malam', tempat: 'rumah', pos: 'kamar', latar: 'kamararka' };
const DUDUK = { duduk: true };
export const SHOTS = [
  // ===== PENGAIT =====
  { id: 'H1', ...L1, lines: ['a1'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.4, f: 1100, hy: 900 }, pre: 0.3, post: 0.4, sfx: [['dum', 1.9]],
    kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }], [1.8, { back: false, expr: 'takut', look: 0.5 }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  { id: 'H2', ...L0, opsi: { baru: 2 }, lines: ['a2'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.4, z: 2.6, f: 1100, hy: 900 }, pre: 0.2, post: 0.7, fx: ['zoom'], sfx: [['tegang', 0.2]], tokoh: {} },
  // ===== KELUARGA =====
  { id: 'K1', ...MK, lines: ['a3'], kamera: ['closeup', 'raka'], pre: 0.5, post: 0.2,
    kunci: { raka: [[0, { ...DUDUK, expr: 'senang', look: 0.1, pose: 'angkat' }], [1.2, { pose: 'diam' }]] }, tokoh: { raka: { ...DUDUK, expr: 'senang' } } },
  { id: 'K2', ...MK, lines: ['a4'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 1.5, f: 1050, hy: 820 }, pre: 0.2, post: 0.3,
    kunci: { ayah: [[0.4, { ...DUDUK, pose: 'angkat', expr: 'senang' }], [1.4, { pose: 'diam' }]], ibu: [[1.4, { ...DUDUK, expr: 'senang', look: -0.6 }]], nayla: [[2.6, { ...DUDUK, pose: 'angkat', expr: 'senang' }]] },
    tokoh: { ayah: { ...DUDUK, expr: 'senang', look: 0.6 }, ibu: { ...DUDUK, expr: 'senang', look: -0.6 }, nayla: { ...DUDUK, expr: 'senang', look: 0.4 }, raka: { ...DUDUK, expr: 'senang', look: -0.4 } } },
  { id: 'K3', ...L0, lines: ['a5'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.6, f: 1050, hy: 900 }, pre: 0.2, post: 0.3, sfx: [['langkah', 0.2]],
    gerak: { raka: { dari: [0.1, 2.4], ke: [0.1, -1.6], t: [0, 3.5] } }, kunci: { raka: [[0, { back: true }]] }, tokoh: { raka: { back: true } } },
  { id: 'K4', ...L0, lines: ['a6'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: -0.4, f: 1100, hy: 920 }, pre: 0.2, post: 0.9, sfx: [['jam', 0.1]], tokoh: {} },
  // ===== PINTU PERTAMA =====
  { id: 'N1', ...L1, lines: ['a7'], kamera: ['medium', 'nayla'], pre: 0.3, post: 0.3, sfx: [['dum', 0.1]],
    kunci: { nayla: [[0, { expr: 'takut', pose: 'tunjuk', look: -0.3 }]] }, tokoh: { nayla: { expr: 'takut' }, raka: { expr: 'bingung', look: -0.5 } } },
  { id: 'N2', ...L1, lines: ['a8'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.4, z: 2.6, f: 1100, hy: 900 }, pre: 0.2, post: 0.3,
    kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  { id: 'N3', ...L1, lines: ['a9'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.15, z: -1.0, f: 1100, hy: 940 }, pre: 0.2, post: 0.4, tokoh: {} },
  { id: 'N4', ...L1, lines: ['a10'], kamera: ['medium', 'ayah'], pre: 0.2, post: 0.3,
    kunci: { ayah: [[0, { expr: 'bingung', pose: 'garuk', look: 0.3 }], [1.6, { pose: 'pinggang', expr: 'senang' }]] }, tokoh: { ayah: { expr: 'bingung' }, ibu: { expr: 'takut', look: -0.4 } } },
  { id: 'N5', ...L1, lines: ['a11'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.3,
    kunci: { raka: [[0, { expr: 'curiga', look: -0.4 }]] }, tokoh: { raka: { expr: 'curiga' } } },
  { id: 'N6', ...L1, lines: ['a12'], kamera: ['closeup', 'ibu'], pre: 0.3, post: 0.5,
    kunci: { ibu: [[0, { expr: 'takut', look: -0.3, lookY: -0.2 }], [1.0, { expr: 'kesal', look: -0.6, lookY: 0 }]] }, tokoh: { ibu: { expr: 'takut' } } },
  // ===== TENGAH MALAM =====
  { id: 'M1', ...L1, lines: ['a13'], kamera: ['bebas'], cam2d: { x: -0.2, h: 1.5, z: 3.4, f: 1100, hy: 900 }, pre: 0.6, post: 0.2,
    gerak: { raka: { dari: [-0.9, 1.0], ke: [0.0, -1.6], t: [0.2, 3.0] } }, kunci: { raka: [[0, { back: true }]] }, tokoh: { raka: { back: true } } },
  { id: 'M2', ...L1, opsi: { baru: 1, buka: 0 }, lines: ['a14'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.4, z: 0.4, f: 1100, hy: 920 }, pre: 0.4, post: 0.4, sfx: [['pintu', 0.4]],
    gerak: { raka: { dari: [0.0, -1.5], ke: [0.0, -2.6], t: [0.6, 2.4] } }, kunci: { raka: [[0, { back: true }]] }, tokoh: { raka: { back: true } } },
  // ===== KAMAR ARKA =====
  { id: 'R1', ...KR, lines: ['a15'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.35, z: 2.3, f: 1100, hy: 900 }, pre: 0.4, post: 0.3, sfx: [['kilau', 0.2]],
    kunci: { raka: [[0, { expr: 'terkejut', look: -0.5, lookY: 0.3 }], [2.0, { expr: 'takut', look: 0.4 }]] }, tokoh: { raka: { expr: 'terkejut' } } },
  { id: 'R2', ...KR, lines: ['a16'], kamera: ['bebas'], cam2d: { x: 0.9, h: 0.75, z: 1.4, f: 1100, hy: 820 }, pre: 0.2, post: 0.3, tokoh: {} },
  { id: 'R3', ...KR, lines: ['a17'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 0.6, f: 1100, hy: 920 }, pre: 0.2, post: 0.4, sfx: [['tegang', 0.3]], tokoh: {} },
  { id: 'R4', ...KR, lines: ['a18'], sisipan: 'krayon', pre: 0.3, post: 0.8, sfx: [['dum', 2.6]] },
  { id: 'R5', ...KR, lines: ['a19'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.4,
    kunci: { raka: [[0, { expr: 'bingung', look: 0.1, lookY: 0.2 }]] }, tokoh: { raka: { expr: 'bingung' } } },
  { id: 'R6', ...KR, lines: ['a20'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.3, sfx: [['dum', 1.2]],
    kunci: { raka: [[0, { expr: 'gugup', look: 0.1 }], [1.2, { expr: 'takut', look: 0.7 }]] }, tokoh: { raka: { expr: 'gugup' } } },
  { id: 'R7', ...KR, lines: ['a21'], kamera: ['medium', 'ibu'], pre: 0.2, post: 0.3,
    kunci: { ibu: [[0, { expr: 'takut', look: -0.6 }]] }, tokoh: { ibu: { expr: 'takut' }, raka: { expr: 'takut', look: 0.6 } } },
  { id: 'R8', ...KR, lines: ['a22'], kamera: ['closeup', 'ibu'], pre: 0.2, post: 0.6,
    kunci: { ibu: [[0, { expr: 'takut', look: -0.5, lookY: 0.2 }], [2.2, { expr: 'sedih', lookY: 0.3, gemetar: true }]] }, tokoh: { ibu: { expr: 'takut' } } },
  { id: 'R9', ...KR, lines: ['a23'], kamera: ['closeup', 'ibu'], pre: 0.3, post: 0.5, sfx: [['dum', 0.3]],
    kunci: { ibu: [[0, { expr: 'marah', look: -0.6, gemetar: true }]] }, tokoh: { ibu: { expr: 'marah' } } },
  // ===== BESOKNYA =====
  { id: 'P1', ...L0, waktu: 'pagi', lines: ['a24'], kamera: ['bebas'], cam2d: { x: 0.2, h: 1.45, z: 2.8, f: 1100, hy: 900 }, pre: 0.4, post: 0.3, sfx: [['palu', 0.3]],
    gerak: { ayah: { dari: [0.1, -2.6], ke: [0.1, -2.6], t: [0, 0.05] } }, kunci: { ayah: [[0, { back: true, pose: 'angkat' }], [2.4, { back: false, pose: 'pinggang', expr: 'bingung', look: 0 }]] }, tokoh: { ayah: { back: true } } },
  { id: 'P2', ...L0, lines: ['a25'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.4, z: 2.2, f: 1100, hy: 900 }, pre: 0.6, post: 0.8, tokoh: {} },
  { id: 'P3', ...L0, opsi: { baru: 2 }, lines: ['a26'], kamera: ['closeup', 'nayla'], pre: 0.2, post: 0.3,
    kunci: { nayla: [[0, { expr: 'takut', look: -0.2, gemetar: true }]] }, tokoh: { nayla: { expr: 'takut' } } },
  { id: 'P4', ...L0, opsi: { baru: 2 }, lines: ['a27'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.8, fx: ['zoom'], sfx: [['dum', 0.1], ['tegang', 3.2]],
    kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  { id: 'P5', ...L0, lines: ['a28'], sisipan: 'lanjut', part: 'PART 2', pre: 0.3, post: 1.0 },
];
