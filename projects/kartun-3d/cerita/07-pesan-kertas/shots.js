// PART 1 episode 07 "Dia Menerima Pesan dari Dirinya Sendiri 10 Tahun ke Depan!". Naskah: ../07-pesan-masa-depan/NASKAH.md
// Mengikuti susunan adegan dari pemilik apa adanya. Latar: kamar7 (malam) → halte (pagi) → ruangdepan (malam, 19.30).
export const CAST = { raka: 'raka7', tua: 'raka-tua', p1: 'ibu', p2: 'bapak' };   // p1, p2: orang menunggu di halte (figuran, tanpa dialog)
export const SET = { mode: '2d', gaya: 2, kertas: true, toples: false, mobil: null, motor: [] };
export const POS = {
  kamar: { raka: [2.2, -2.0] },
  halte: { raka: [-0.6, 0.3], p1: [-2.7, -0.4], p2: [-1.7, -0.6] },
  rumah: { raka: [-0.2, 0.0], tua: [0.7, -3.0] },
  jendela: { raka: [-1.6, -2.3] },
  pintu: { raka: [0.2, -1.5], tua: [0.7, -3.0] },
};
const KASUR = { duduk: true, turun: -0.06, pose: 'pegang', pegang: 'hp' };
const KM = { waktu: 'malam', tempat: 'rumah', pos: 'kamar', latar: 'kamar7', depan: [['kasur07', 0, -1.2]] };
const ORANG = { p1: { expr: 'bingung', look: 0.6 }, p2: { expr: 'curiga', look: 0.4, pose: 'pegang', pegang: 'koran' } };
const ORANG_HP = { p1: { expr: 'terkejut', look: 0.2, pose: 'pegang', pegang: 'hp' }, p2: { expr: 'takut', look: 0.3, pose: 'pegang', pegang: 'hp' } };
const HL = { waktu: 'pagi', tempat: 'jalan', pos: 'halte', latar: 'halte' };
const RD = { waktu: 'malam', tempat: 'rumah', pos: 'rumah', latar: 'ruangdepan', opsi: { jam: [19, 30] } };
const PT = { ...RD, pos: 'pintu', opsi: { jam: [19, 31], buka: 1 } };
const C1 = 'Besok pukul 08.15, jangan naik bus yang biasa kamu naiki.';
const C2 = 'Aku tahu kamu mulai percaya.', C3 = 'Siapa kamu sebenarnya?', C4 = 'Aku adalah kamu. Sepuluh tahun dari sekarang.';
const C5 = 'Lucu sekali. Kalau memang kamu aku, apa yang sedang kupikirkan sekarang?';
const C6 = 'Kamu sedang melihat foto ibu di atas meja, dan kamu masih merasa bersalah karena kejadian tiga tahun lalu.';
const C7 = 'Besok pukul 19.30, jangan percaya kepada siapa pun yang datang ke rumahmu.', C8 = 'Kenapa? Apa yang akan terjadi?', C9 = 'Karena mereka akan mencarimu.';
const dia = (s, t = 0) => ({ d: 'dia', s, t }), aku = (s, t = 0) => ({ d: 'aku', s, t });
const KAMAR_CU = { kamera: ['bebas'], cam2d: { x: 2.25, h: 1.62, z: -0.75, f: 1500, hy: 880 } };
export const SHOTS = [
  // ===== PENGAIT =====
  { id: 'H1', ...KM, lines: ['a1'], sisipan: 'chat07', chat: [dia(C4, 0.3)], pre: 0.5, post: 0.5, sfx: [['ting', 0.3], ['dum', 0.5]] },
  // ===== PESAN PERTAMA (kamar, malam) =====
  { id: 'K1', ...KM, lines: ['a2'], kamera: ['bebas'], cam2d: { x: 2.0, h: 1.3, z: 1.4, f: 1150, hy: 960 }, pre: 0.3, post: 0.3,
    tokoh: { raka: { ...KASUR, expr: 'senang', look: 0.2, lookY: 0.5 } } },
  { id: 'K2', ...KM, lines: ['a3'], ...KAMAR_CU, pre: 0.5, post: 0.2, sfx: [['ting', 0.2]],
    kunci: { raka: [[0, { ...KASUR, expr: 'senang', lookY: 0.5 }], [0.3, { expr: 'bingung', lookY: 0.4 }]] }, tokoh: { raka: { ...KASUR } } },
  { id: 'K3', ...KM, lines: ['a4'], sisipan: 'chat07', chat: [dia(C1, 0.2)], pre: 0.6, post: 0.4 },
  { id: 'K4', ...KM, lines: ['a5'], ...KAMAR_CU, pre: 0.2, post: 0.3, tokoh: { raka: { ...KASUR, expr: 'curiga', look: 0.3, lookY: 0.3 } } },
  { id: 'K5', ...KM, lines: ['a6'], kamera: ['bebas'], cam2d: { x: 2.1, h: 1.3, z: 1.0, f: 1150, hy: 960 }, pre: 0.2, post: 0.4,
    tokoh: { raka: { ...KASUR, expr: 'senang', lookY: 0.5 } } },
  // ===== PAGI: HALTE =====
  { id: 'B1', ...HL, lines: ['a7'], opsi: { bus: 3.6, busBuka: 1 }, kamera: ['bebas'], cam2d: { x: 0.6, h: 1.5, z: 6.5, f: 1100, hy: 980 }, sfx: [['jalan', 0]], pre: 0.2, post: 0.3,
    gerak: { raka: { dari: [-6.5, 0.6], t: [0, 2.6], lari: true } }, sfx: [['langkah', 0.1]],
    tokoh: { ...ORANG, raka: { expr: 'gugup', look: 0.8, pose: 'pegang', pegang: 'tas' } } },
  { id: 'B2', ...HL, lines: ['a8'], opsi: { bus: 3.6, busBuka: 1 }, kamera: ['bebas'], cam2d: { x: -0.2, h: 1.45, z: 5.0, f: 1150, hy: 960 }, pre: 0.2, post: 0.3,
    tokoh: { ...ORANG, raka: { expr: 'senang', look: 0.9, pose: 'pegang', pegang: 'tas' } } },
  { id: 'B3', ...HL, lines: ['a9'], opsi: { bus: 3.6, busBuka: 1 }, kamera: ['closeup', 'raka'], pre: 0.2, post: 0.4, sfx: [['tegang', 0]],
    kunci: { raka: [[0, { expr: 'senang', look: 0.8 }], [0.4, { expr: 'bingung', look: 0.2, lookY: 0.3 }]] }, tokoh: { raka: { pose: 'pegang', pegang: 'tas' } } },
  { id: 'B4', ...HL, lines: ['a10'], opsi: { bus: 3.6, busBuka: 1, tutupT: 1.0, pergiT: 1.6 }, kamera: ['bebas'], cam2d: { x: 0.9, h: 1.45, z: 5.2, f: 1150, hy: 960 }, sfx: [['pintubus', 1.0], ['buspergi', 1.5]], pre: 0.2, post: 1.2,
    gerak: { raka: { ke: [-1.1, 0.5], t: [0.2, 0.9] } }, tokoh: { ...ORANG, raka: { expr: 'gugup', look: 0.8, pose: 'pegang', pegang: 'tas' } } },
  { id: 'B5', ...HL, lines: ['a11'], kamera: ['bebas'], cam2d: { x: -0.4, h: 1.45, z: 4.0, f: 1200, hy: 960 }, pre: 0.3, post: 0.2, sfx: [['ting', 0.2]],
    kunci: { raka: [[0, { expr: 'senang', look: 0.8, pose: 'diam' }], [0.3, { expr: 'bingung', pose: 'pegang', pegang: 'hp', lookY: 0.5, look: 0.2 }]] }, tokoh: { ...ORANG_HP, raka: { pegang: 'tas' } } },
  { id: 'B6', ...HL, lines: ['a12'], sisipan: 'berita07', pre: 0.3, post: 0.4, sfx: [['dum', 0.3], ['sirene', 0]] },
  { id: 'B7', ...HL, lines: ['a13'], kamera: ['closeup', 'raka'], pre: 0.2, post: 1.0, fx: ['zoom'],
    tokoh: { raka: { expr: 'tidak-percaya', look: 0.1, lookY: 0.2, pose: 'pegang', pegang: 'hp', gemetar: true } } },
  // ===== MALAM BERIKUTNYA =====
  { id: 'M1', ...KM, lines: ['a14'], kamera: ['bebas'], cam2d: { x: 2.0, h: 1.3, z: 1.4, f: 1150, hy: 960 }, pre: 0.3, post: 0.2, sfx: [['ting', 1.2]],
    tokoh: { raka: { ...KASUR, expr: 'gugup', lookY: 0.5 } } },
  { id: 'M2', ...KM, lines: ['a15'], sisipan: 'chat07', chat: [dia(C1), dia(C2, 0.2)], pre: 0.5, post: 0.3 },
  { id: 'M3', ...KM, lines: ['a16'], sisipan: 'chat07', chat: [dia(C1), dia(C2), aku(C3, 0.1)], sfx: [['ketik', 0]], pre: 0.3, post: 0.4 },
  { id: 'M4', ...KM, lines: ['a17'], sisipan: 'chat07', chat: [dia(C2), aku(C3), dia(C4, 0.3)], pre: 0.6, post: 0.5, sfx: [['dum', 0.3]] },
  { id: 'M5', ...KM, lines: ['a18'], ...KAMAR_CU, pre: 0.2, post: 0.3, tokoh: { raka: { ...KASUR, expr: 'senang', look: 0.3, lookY: 0.3 } } },
  { id: 'M6', ...KM, lines: ['a19'], sisipan: 'chat07', chat: [dia(C4), aku(C5), dia(C6, 1.0)], sfx: [['getar', 0.9]], pre: 0.2, post: 0.2 },
  { id: 'M7', ...KM, lines: ['a20'], sisipan: 'chat07', chat: [aku(C5), dia(C6)], pre: 0.2, post: 0.5, sfx: [['tegang', 0.3]] },
  { id: 'M8', ...KM, lines: ['a21'], ...KAMAR_CU, pre: 0.2, post: 0.2,
    kunci: { raka: [[0, { ...KASUR, expr: 'senang', lookY: 0.5 }], [0.5, { expr: 'sedih', lookY: 0.4 }], [1.8, { look: -0.9, lookY: 0.1 }]] }, tokoh: { raka: { ...KASUR } } },
  { id: 'M9', ...KM, lines: ['a22'], sisipan: 'fotoibu07', pre: 0.3, post: 0.8, sfx: [['kilau', 0.2]] },
  { id: 'M10', ...HL, lines: ['a23'], kamera: ['bebas'], cam2d: { x: -0.4, h: 1.45, z: 4.0, f: 1200, hy: 960 }, pre: 0.2, post: 0.2,
    tokoh: { ...ORANG, raka: { expr: 'curiga', pose: 'pegang', pegang: 'hp', lookY: 0.5, look: 0.2 } } },
  { id: 'M11', ...KM, lines: ['a24'], kamera: ['bebas'], cam2d: { x: 2.0, h: 1.3, z: 1.4, f: 1150, hy: 960 }, pre: 0.3, post: 0.2, sfx: [['ting', 1.3]],
    tokoh: { raka: { ...KASUR, expr: 'gugup', lookY: 0.5 } } },
  { id: 'M12', ...KM, lines: ['a25'], sisipan: 'chat07', chat: [dia(C7, 0.2)], pre: 0.6, post: 0.4, sfx: [['tegang', 0.2]] },
  { id: 'M13', ...KM, lines: ['a26'], sisipan: 'chat07', chat: [dia(C7), aku(C8, 0.1)], sfx: [['ketik', 0]], pre: 0.2, post: 0.3 },
  { id: 'M14', ...KM, lines: ['a27'], sisipan: 'chat07', chat: [dia(C7), aku(C8), dia(C9, 0.3)], pre: 0.6, post: 0.4, sfx: [['dum', 0.3]] },
  { id: 'M15', ...KM, lines: ['a28'], ...KAMAR_CU, pre: 0.2, post: 0.5, tokoh: { raka: { ...KASUR, expr: 'takut', lookY: 0.4, gemetar: true } } },
  // ===== 19.30: KETUKAN =====
  { id: 'R1', ...RD, lines: ['a29'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.45, z: 4.2, f: 1150, hy: 960 }, pre: 0.4, post: 0.6, sfx: [['ketuk', 2.4], ['ruang', 0]],
    kunci: { raka: [[0, { expr: 'gugup', look: -0.2 }], [2.5, { expr: 'terkejut', look: 0.9 }]] }, tokoh: { raka: {} } },
  { id: 'R2', ...RD, pos: 'jendela', opsi: { jam: [19, 30], intip: true, teras: true }, lines: ['a30'], kamera: ['bebas'], cam2d: { x: -1.2, h: 1.5, z: 0.4, f: 1200, hy: 940 }, pre: 0.2, post: 0.2,
    tokoh: { raka: { back: true } } },
  { id: 'R3', ...RD, lines: ['a31'], sisipan: 'jendela07', pre: 0.3, post: 0.2 },
  { id: 'R4', ...RD, lines: ['a32', 'a33'], sisipan: 'jendela07', angkat: 1.0, pre: 0.3, post: 0.5, sfx: [['jantung', 1.0]] },
  // ===== PINTU DIBUKA =====
  { id: 'R5', ...PT, lines: ['a34'], kamera: ['bebas'], cam2d: { x: 0.3, h: 1.5, z: 1.6, f: 1150, hy: 930 }, pre: 0.6, post: 0.3, sfx: [['pintu', 0.1]],
    tokoh: { raka: { back: true }, tua: { expr: 'sedih', look: 0 } } },
  { id: 'R6', ...PT, lines: ['a35'], kamera: ['closeup', 'tua'], pre: 0.2, post: 0.3, tokoh: { tua: { expr: 'sedih', look: -0.3 } } },
  { id: 'R7', ...PT, lines: ['a36'], kamera: ['bebas'], cam2d: { x: 0.3, h: 1.5, z: 2.4, f: 1150, hy: 930 }, pre: 0.2, post: 0.3, ikut: true,
    gerak: { raka: { ke: [-0.3, -0.4], t: [0, 0.9] } }, tokoh: { raka: { expr: 'takut', look: 0.7 }, tua: { expr: 'sedih', look: -0.4 } } },
  { id: 'R8', ...PT, lines: ['a37'], kamera: ['medium', 'tua'], pre: 0.2, post: 0.3, tokoh: { tua: { expr: 'gugup', look: -0.4, pose: 'tunjuk' } } },
  { id: 'R9', ...PT, pos: 'rumah', lines: ['a38'], kamera: ['closeup', 'raka'], pre: 0.2, post: 0.4, tokoh: { raka: { expr: 'curiga', look: 0.7 } } },
  { id: 'R10', ...PT, lines: ['a39'], kamera: ['closeup', 'tua'], pre: 0.2, post: 0.4,
    kunci: { tua: [[0, { expr: 'sedih', look: -0.2, lookY: 0.5 }], [2.2, { lookY: 0 }]] }, tokoh: { tua: {} } },
  { id: 'R11', ...PT, lines: ['a40'], kamera: ['closeup', 'tua'], pre: 0.4, post: 1.2, fx: ['zoom'], sfx: [['dum', 0.2], ['gemuruh', 0.1]], tokoh: { tua: { expr: 'curiga', look: -0.3 } } },
  { id: 'R12', ...PT, lines: ['a41'], sisipan: 'lanjut', part: 'PART 2', pre: 0.2, post: 1.0 },
];
