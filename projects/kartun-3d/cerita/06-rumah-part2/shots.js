// PART 2 episode 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan!". Naskah: ../06-rumah-ruangan/NASKAH.md
// Latar: lorongrumah (2-4 pintu baru) → ruangayah (kuitansi) → ruangibu (baju anak) → kamar (kamar Raka, jam 3 pagi) → lubang kunci.
export const CAST = { raka: 'raka', ayah: 'ayah', ibu: 'ibu-raka', nayla: 'nayla' };
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  lorong: { raka: [0.3, -0.2], nayla: [-0.4, -0.5], ayah: [-0.35, 0.6], ibu: [0.45, 0.8] },
  hijau: { ayah: [0.0, -4.4], raka: [0.45, -2.6], ibu: [-0.4, -2.2] },
  ayahr: { ayah: [-0.3, -0.8], raka: [1.2, 0.2] },
  ibur: { ibu: [-1.0, -0.6], raka: [1.0, -0.1], ayah: [1.9, 0.7] },
  kamar: { raka: [0.9, -0.9], nayla: [-0.3, -0.5] },
  ujung: { raka: [0.1, -11.5], nayla: [-0.45, -11.0] },
};
const L2 = { waktu: 'malam', tempat: 'rumah', pos: 'lorong', latar: 'lorongrumah', opsi: { baru: 2 } };
const L3 = { ...L2, opsi: { baru: 3 } };
const L3P = { ...L2, opsi: { baru: 3, paku: true } };
const L4 = { ...L2, opsi: { baru: 4, paku: true, ekstra: 3.5, kunci: true } };
const RA = { waktu: 'malam', tempat: 'rumah', pos: 'ayahr', latar: 'ruangayah' };
const RI = { waktu: 'malam', tempat: 'rumah', pos: 'ibur', latar: 'ruangibu' };
export const SHOTS = [
  // ===== PENGINGAT =====
  { id: 'S1', ...L2, lines: ['b1'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.3, sfx: [['dum', 0.1]],
    kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  // ===== PINTU HIJAU: RUANGAN AYAH =====
  { id: 'A1', ...L2, pos: 'hijau', lines: ['b2'], kamera: ['bebas'], cam2d: { x: 0.1, h: 1.5, z: 0.6, f: 1100, hy: 900 }, pre: 0.3, post: 0.3, sfx: [['langkah', 0.3]],
    gerak: { ayah: { dari: [0.0, -1.6], t: [0.2, 2.4] } }, kunci: { ayah: [[0, { back: true }]], raka: [[0, { back: true }]], ibu: [[0, { back: true }]] }, tokoh: { ayah: { back: true }, raka: { back: true }, ibu: { back: true } } },
  { id: 'A2', ...RA, lines: ['b3'], kamera: ['closeup', 'ayah'], pre: 0.4, post: 0.6, sfx: [['pintu', 0.0], ['dum', 0.5]],
    kunci: { ayah: [[0, { expr: 'terkejut', look: 0.2, lookY: 0.2 }], [1.2, { expr: 'takut', gemetar: true }]] }, tokoh: { ayah: { expr: 'terkejut' } } },
  { id: 'A3', ...RA, lines: ['b4'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.0, f: 1100, hy: 900 }, pre: 0.2, post: 0.3, sfx: [['kertas', 0.4]],
    kunci: { ayah: [[0, { back: true }]], raka: [[0, { expr: 'takut', look: -0.3, lookY: 0.3 }]] }, tokoh: { ayah: { back: true }, raka: { expr: 'takut' } } },
  { id: 'A4', ...RA, lines: ['b5'], sisipan: 'kuitansi', pre: 0.3, post: 1.0, sfx: [['dum', 1.2]] },
  { id: 'A5', ...RA, lines: ['b6'], kamera: ['bebas'], cam2d: { x: 0.1, h: 1.8, z: -0.7, f: 1100, hy: 960 }, pre: 0.2, post: 0.4, tokoh: {} },
  { id: 'A6', ...RA, lines: ['b7'], kamera: ['medium', 'raka'], pre: 0.2, post: 0.2,
    kunci: { raka: [[0, { expr: 'bingung', pose: 'tunjuk', look: -0.6 }], [1.4, { pose: 'diam', expr: 'curiga' }]] }, tokoh: { raka: { expr: 'bingung' }, ayah: { expr: 'takut', look: 0.6 } } },
  { id: 'A7', ...RA, lines: ['b8'], kamera: ['closeup', 'ayah'], pre: 0.2, post: 0.4, fx: ['zoom'],
    kunci: { ayah: [[0, { expr: 'marah', look: 0.6, pose: 'tunjuk' }]] }, tokoh: { ayah: { expr: 'marah' } } },
  { id: 'A8', ...L2, pos: 'hijau', lines: ['b9'], kamera: ['bebas'], cam2d: { x: 0.25, h: 1.45, z: -2.2, f: 1100, hy: 900 }, pre: 0.2, post: 0.4, sfx: [['pintu', 0.3]],
    kunci: { ayah: [[0, { back: true, pose: 'pegang', pegang: 'kunci', gemetar: true }]] }, tokoh: { ayah: { back: true } } },
  // ===== MALAM KETIGA: RUANGAN IBU =====
  { id: 'B1', ...L3, lines: ['b10'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.5, post: 0.3, fx: ['zoom'], sfx: [['tegang', 0.2]], tokoh: {} },
  { id: 'B2', ...L3, pos: 'hijau', lines: ['b11'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 0.6, f: 1100, hy: 900 }, pre: 0.2, post: 0.3,
    gerak: { ibu: { dari: [-0.4, -2.2], ke: [0.0, -6.0], t: [0.2, 2.8] } }, kunci: { ibu: [[0, { back: true }]], raka: [[0, { back: true }]] }, tokoh: { ibu: { back: true }, raka: { back: true } } },
  { id: 'B3', ...RI, lines: ['b12'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 3.2, f: 1100, hy: 900 }, pre: 0.3, post: 0.3, sfx: [['kilau', 0.2]],
    kunci: { ibu: [[0, { expr: 'sedih', look: 0.6, lookY: 0.3 }]], raka: [[0, { expr: 'bingung', look: -0.6 }]] }, tokoh: { ibu: { expr: 'sedih' }, raka: { expr: 'bingung' } } },
  { id: 'B4', ...RI, lines: ['b13'], sisipan: 'baju10', pre: 0.3, post: 0.6 },
  { id: 'B5', ...RI, lines: ['b14'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.75, z: 0.5, f: 1100, hy: 900 }, pre: 0.2, post: 0.5, tokoh: {} },
  { id: 'B6', ...RI, lines: ['b15'], kamera: ['closeup', 'ibu'], pre: 0.4, post: 0.6,
    kunci: { ibu: [[0, { expr: 'menangis', look: 0.5, lookY: 0.2 }]] }, tokoh: { ibu: { expr: 'menangis' } } },
  { id: 'B7', ...RI, lines: ['b16'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.4,
    kunci: { raka: [[0, { expr: 'sedih', look: -0.6 }]] }, tokoh: { raka: { expr: 'sedih' } } },
  { id: 'B8', ...RI, lines: ['b17'], kamera: ['mw', 'raka', 'ibu'], pre: 0.3, post: 0.5,
    kunci: { raka: [[0, { expr: 'sedih', look: -0.6, pose: 'dada' }]], ibu: [[0, { expr: 'menangis', look: 0.6 }]] }, tokoh: { raka: { expr: 'sedih' }, ibu: { expr: 'menangis' } } },
  { id: 'B9', ...RI, lines: ['b18'], kamera: ['medium', 'ayah'], pre: 0.1, post: 0.4, fx: ['goyang'], sfx: [['dum', 0.1]],
    kunci: { ayah: [[0, { expr: 'marah', look: -0.6, pose: 'tunjuk' }]] }, tokoh: { ayah: { expr: 'marah' }, raka: { expr: 'takut', look: 0.6 } } },
  // ===== AYAH MEMAKU PINTU =====
  { id: 'C1', ...L3P, pos: 'hijau', lines: ['b19'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 1.6, f: 1100, hy: 900 }, pre: 0.3, post: 0.3, sfx: [['palu', 0.3]],
    gerak: { ayah: { dari: [-0.7, -4.3], ke: [-0.7, -4.3], t: [0, 0.05] } }, kunci: { ayah: [[0, { back: true, pose: 'angkat' }], [1.0, { pose: 'diam' }], [1.4, { pose: 'angkat' }], [2.2, { pose: 'diam' }]] }, tokoh: { ayah: { back: true } } },
  { id: 'C2', ...L3P, opsi: { baru: 3, paku: true, ekstra: 3.5 }, lines: ['b20'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.5, z: 1.6, f: 1100, hy: 900 }, pre: 0.2, post: 0.6, fx: ['zoom'], sfx: [['dum', 1.6], ['tegang', 0.2]], tokoh: {} },
  // ===== JAM 3 PAGI =====
  { id: 'D1', waktu: 'malam', tempat: 'rumah', pos: 'kamar', latar: 'kamar', lines: ['b21'], kamera: ['bebas'], cam2d: { x: 0.4, h: 1.4, z: 2.6, f: 1100, hy: 900 }, pre: 0.4, post: 0.3, sfx: [['jam', 0.0]],
    kunci: { nayla: [[0, { expr: 'takut', pose: 'tunjuk', look: 0.6 }]], raka: [[0, { expr: 'bingung', pose: 'garuk', look: -0.6 }]] }, tokoh: { nayla: { expr: 'takut' }, raka: { expr: 'bingung' } } },
  { id: 'D2', waktu: 'malam', tempat: 'rumah', pos: 'kamar', latar: 'kamar', lines: ['b22'], kamera: ['closeup', 'nayla'], pre: 0.2, post: 0.5,
    kunci: { nayla: [[0, { expr: 'takut', look: 0.5, gemetar: true }]] }, tokoh: { nayla: { expr: 'takut' } } },
  { id: 'D3', ...L4, lines: ['b23'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 3.0, f: 1100, hy: 900 }, pre: 0.3, post: 0.4, sfx: [['tegang', 0.3], ['dum', 2.6]],
    kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  { id: 'D4', ...L4, pos: 'ujung', lines: ['b24'], kamera: ['bebas'], cam2d: { x: 0.25, h: 1.25, z: -9.6, f: 1100, hy: 900 }, pre: 0.2, post: 0.4, sfx: [['langkah', 0.1]],
    gerak: { raka: { dari: [0.1, -10.2], t: [0, 1.6] } }, kunci: { raka: [[0, { back: true }]], nayla: [[0, { back: true }]] }, tokoh: { raka: { back: true }, nayla: { back: true } } },
  { id: 'D5', ...L4, lines: ['b25', 'b26', 'b27'], sisipan: 'lubangkunci', pre: 0.3, post: 0.5, sfx: [['dum', 0]] },
  { id: 'D6', ...L4, lines: ['b28'], sisipan: 'lubangkunci', dekat: true, pre: 0.2, post: 0.8, sfx: [['dum', 0.1]] },
  { id: 'D7', ...L4, pos: 'ujung', lines: [], dur: 1.3, kamera: ['closeup', 'raka'], sfx: [['detak', 0]],
    kunci: { raka: [[0, { expr: 'takut', look: 0, gemetar: true }]] }, tokoh: { raka: { expr: 'takut' } } },
  { id: 'D8', ...L4, lines: ['b29'], sisipan: 'lanjut', part: 'PART 3', pre: 0.3, post: 1.0 },
];
