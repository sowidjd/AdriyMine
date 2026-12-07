// PART 3 (TERAKHIR) episode 04 "Yang Tinggal di Rumah Nomor 13" — jalur pilihan B (buka pintunya), lanjutan Part 2 jalur A (kontrak sudah ditandatangani, Nisa tersangka).
// Latar: rumah13 (luar, pintu tertutup/terbuka) → dalam13 (dalam rumah kosong) → halaman rumah Nisa (penutup). Lihat ../04-kucing-uang/NASKAH.md.
export const CAST = {
  nisa: 'nisa', oyen: 'kucing-oyen', wati: 'bu-wati', karto: 'pak-karto', bram: 'pria-berjas', polisi: 'polisi', pemburu: 'kurir', asing: 'pemburu-hadiah', warung: 'mbak-warung', pemuda: 'pemuda', e1: 'mas-kantoran',
};
export const SET = { mode: '2d', gaya: 2, toples: false, mobil: null, motor: [] };
export const POS = {
  r13: { nisa: [-0.9, -3.4], oyen: [0.45, -6.0], wati: [-2.1, -2.4], karto: [0.0, -6.3], bram: [1.5, -2.4], asing: [2.5, -3.6], pemburu: [-2.6, -4.2], pemuda: [3.1, -1.6], warung: [-2.7, -1.3], polisi: [0.4, -1.2], e1: [2.9, -0.6] },
  dalam: { karto: [-0.5, -1.9], oyen: [-1.25, -1.6], nisa: [0.9, -0.7], wati: [-1.9, -0.5], polisi: [1.9, -0.3] },
  halaman: { nisa: [-0.4, -2.3], oyen: [0.35, -2.0], wati: [-1.35, -2.45], karto: [1.0, -2.2] },
};
const R = { waktu: 'sore', tempat: 'gang', pos: 'r13', latar: 'rumah13' };
const RB = { ...R, opsi: { pintuBuka: true, bungkus: false } };
const D = { waktu: 'sore', tempat: 'gang', pos: 'dalam', latar: 'dalam13' };
const HM = { waktu: 'sore', tempat: 'gang', pos: 'halaman' };
export const SHOTS = [
  // ===== BABAK 0: SEBELUMNYA =====
  { id: 'S1', ...R, opsi: { bungkus: false }, lines: ['p3_r1'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.3, z: -1.4, f: 1250, hy: 900 }, pre: 0.3, post: 1.9, hud: false, sfx: [['ketuk', 4.0]] },
  { id: 'S2', ...R, lines: ['p3_r2'], sisipan: 'hasil-pilihan', hasil: { h: 'B', s: 'BUKA PINTUNYA', c: '#3a8cff', part: 'PART 3', sub: 'TERAKHIR' }, pre: 1.2, post: 0.6, sfx: [['whoosh', 0.2], ['dum', 0.3], ['ting', 0.95]] },
  // ===== BABAK 1: PINTU DIBUKA =====
  { id: 'B1', ...R, opsi: { bungkus: false }, lines: ['p3_b1'], kamera: ['closeup', 'nisa'], pre: 0.4, post: 0.5, hud: { tawaran: 10000000000, cap: 'DITOLAK', capT: 0.9 }, sfx: [['dum', 0.9]],
    kunci: { nisa: [[0, { expr: 'gugup', look: 0.6 }], [0.8, { expr: 'marah', look: 0.6, pose: 'pinggang' }]] }, tokoh: { nisa: { expr: 'gugup' } } },
  { id: 'B2', ...R, opsi: { bungkus: false }, lines: ['p3_b2'], kamera: ['closeup', 'bram'], pre: 0.2, post: 0.5, hud: { sembunyi: true },
    kunci: { bram: [[0, { expr: 'marah', look: -0.6, condong: 0.04 }]] }, tokoh: { bram: { expr: 'marah' } } },
  { id: 'B3', ...R, opsi: { bungkus: false }, lines: ['p3_b3', 'p3_b4'], kamera: ['mw', 'wati', 'nisa'], pre: 0.3, post: 0.5, sfx: [['koin', 0.6]],
    kunci: { wati: [[0.3, { pose: 'beri', pegang: 'kunci', expr: 'sedih' }]], nisa: [[1.0, { expr: 'terkejut', look: -0.6, lookY: 0.3 }], [2.6, { expr: 'tidak-percaya', look: -0.6 }]] },
    tokoh: { wati: { expr: 'sedih', look: 0.6 }, nisa: { expr: 'bingung', look: -0.6 } } },
  { id: 'B4', ...R, opsi: { bungkus: false }, dur: 2.4, kamera: ['bebas'], cam2d: { x: -0.2, h: 1.1, z: -2.6, f: 1300, hy: 960 }, sfx: [['gembok', 0.9], ['detak', 1.4]],
    gerak: { nisa: { dari: [-0.9, -4.4], ke: [-0.55, -5.7], t: [0.0, 0.8] } },
    kunci: { nisa: [[0, { back: true, pose: 'beri', pegang: 'kunci' }]] }, tokoh: { nisa: { back: true, pose: 'beri', pegang: 'kunci' } } },
  { id: 'B5', ...RB, lines: ['p3_b5'], kamera: ['bebas'], cam2d: { x: 0.0, h: 1.3, z: -1.6, f: 1250, hy: 900 }, pre: 1.0, post: 0.6, sfx: [['derit', 0.0], ['dengkur', 2.5]],
    kunci: { karto: [[0, { expr: 'gugup', look: 0.3 }], [3.5, { expr: 'sedih', look: -0.3 }]], oyen: [[0.8, { kedip: true, ekor: 'tegak' }]] },
    tokoh: { karto: { expr: 'gugup' }, oyen: { expr: 'senang', look: -0.6 } } },
  { id: 'B6', ...RB, lines: ['p3_b6'], kamera: ['closeup', 'karto'], pre: 0.3, post: 0.6,
    kunci: { karto: [[0, { expr: 'sedih', look: -0.4 }], [1.6, { expr: 'senang', lookY: 0.4, look: 0.3 }]] }, tokoh: { karto: { expr: 'sedih' } } },
  { id: 'B7', ...RB, lines: ['p3_b7'], kamera: ['closeup', 'polisi'], pre: 0.2, post: 0.4, fx: ['zoom'], sfx: [['dum', 0.1]],
    kunci: { polisi: [[0, { expr: 'terkejut', look: -0.5, condong: -0.05 }]] }, tokoh: { polisi: { expr: 'terkejut' } } },
  { id: 'B8', ...R, subY: 1620, lines: ['p3_b8'], sisipan: 'koran-satpam', pre: 0.4, post: 0.6, sfx: [['kertas', 0.1]] },
  // ===== BABAK 2: DI DALAM RUMAH, PENGAKUAN PAK KARTO =====
  { id: 'C1', ...D, lines: ['p3_c1'], kamera: ['bebas'], cam2d: { x: 0.4, h: 1.4, z: 4.2, f: 1050, hy: 900 }, pre: 0.8, post: 0.6, sfx: [['whoosh', 0.0], ['tegang', 0.7]],
    gerak: { nisa: { dari: [0.9, 2.5], t: [0.0, 1.4] }, polisi: { dari: [1.9, 3.0], t: [0.2, 1.6] } },
    kunci: { nisa: [[1.6, { expr: 'terkejut', look: 0.8 }]], polisi: [[1.8, { expr: 'terkejut', look: 0.8 }]] },
    tokoh: { karto: { expr: 'sedih', look: 0.6 }, oyen: { expr: 'senang' }, nisa: { expr: 'takut' }, polisi: { expr: 'curiga' }, wati: { expr: 'sedih', look: 0.6 } } },
  { id: 'C2', ...D, lines: ['p3_c2'], kamera: ['closeup', 'karto'], pre: 0.4, post: 0.7,
    kunci: { karto: [[0, { expr: 'sedih', look: 0.4 }], [2.2, { expr: 'menangis', lookY: -0.2 }]] }, tokoh: { karto: { expr: 'sedih' } } },
  { id: 'C3', ...D, lines: ['p3_c3'], kamera: ['medium', 'karto'], pre: 0.3, post: 0.5,
    kunci: { karto: [[0, { expr: 'sedih', look: 0.4 }], [3.6, { look: 0.9, pose: 'tunjuk', expr: 'gugup' }]] }, tokoh: { karto: { expr: 'sedih' }, oyen: { expr: 'senang', look: 0.6 } } },
  { id: 'C4', ...D, lines: ['p3_c4'], kamera: ['mw', 'karto', 'oyen'], pre: 0.3, post: 0.6, sfx: [['kertas', 2.4], ['meong', 5.0]],
    kunci: { karto: [[0, { pose: 'pegang', pegang: 'segitiga', expr: 'sedih', look: -0.6, lookY: -0.4 }], [3.4, { pose: 'beri', pegang: 'segitiga' }], [4.2, { pose: 'diam', pegang: undefined, expr: 'senang' }]],
      oyen: [[4.2, { pegang: 'segitiga', ekor: 'tegak', expr: 'senang' }]] },
    tokoh: { karto: { expr: 'sedih' }, oyen: { expr: 'senang', look: 0.6 } } },
  { id: 'C5', ...D, lines: ['p3_c5'], kamera: ['closeup', 'karto'], pre: 0.3, post: 0.8,
    kunci: { karto: [[0, { expr: 'sedih', look: 0.5, lookY: 0.2 }]] }, tokoh: { karto: { expr: 'sedih' } } },
  { id: 'C6', ...D, lines: ['p3_c6'], kamera: ['closeup', 'nisa'], pre: 0.3, post: 0.7,
    kunci: { nisa: [[0, { expr: 'sedih', look: -0.6 }], [1.2, { expr: 'menangis' }]] }, tokoh: { nisa: { expr: 'sedih' } } },
  { id: 'C7', ...D, lines: ['p3_c7'], kamera: ['ots', 'nisa', 'wati'], pre: 0.3, post: 0.6,
    kunci: { wati: [[0, { expr: 'sedih', look: 0.5 }], [3.2, { look: -0.7, expr: 'menangis' }]] }, tokoh: { wati: { expr: 'sedih' }, nisa: { expr: 'menangis' } } },
  // ===== BABAK 3: PAK BRAM TERBONGKAR =====
  { id: 'D1', ...RB, lines: ['p3_d1'], kamera: ['closeup', 'bram'], fx: ['goyang'], pre: 0.2, post: 0.3, sfx: [['dum', 0.1]],
    kunci: { bram: [[0, { expr: 'marah', pose: 'tunjuk', look: -0.6, condong: 0.06 }]] }, tokoh: { bram: { expr: 'marah' } } },
  { id: 'D2', ...RB, lines: ['p3_d2'], kamera: ['ots', 'bram', 'nisa'], pre: 0.9, post: 0.6, sfx: [['tegang', 0.0]],
    kunci: { nisa: [[0, { expr: 'bingung', look: 0.5 }], [1.0, { expr: 'curiga', pose: 'tunjuk' }]], bram: [[2.2, { expr: 'takut' }]] }, tokoh: { nisa: { expr: 'bingung' }, bram: { expr: 'marah' } } },
  { id: 'D3', ...RB, lines: ['p3_d3'], kamera: ['medium', 'pemburu'], pre: 0.2, post: 0.4, live: [61204, 63950],
    kunci: { pemburu: [[0, { expr: 'senang', pose: 'angkat', pegang: 'hp', look: 0.4 }]] }, tokoh: { pemburu: { expr: 'senang', pose: 'angkat', pegang: 'hp' } } },
  { id: 'D4', ...RB, lines: ['p3_d4'], kamera: ['closeup', 'bram'], pre: 0.3, post: 0.4, sfx: [['detak', 0.0]],
    kunci: { bram: [[0, { expr: 'takut', look: 0.3, gemetar: true }], [2.4, { look: -0.6, lookY: -0.3 }]] }, tokoh: { bram: { expr: 'takut' } } },
  { id: 'D5', ...RB, lines: ['p3_d5'], kamera: ['closeup', 'bram'], pre: 0.2, post: 0.5,
    kunci: { bram: [[0, { expr: 'sedih', lookY: -0.4, look: -0.2 }]] }, tokoh: { bram: { expr: 'sedih' } } },
  { id: 'D6', ...RB, lines: ['p3_d6'], kamera: ['mw', 'polisi', 'bram'], pre: 0.5, post: 0.6, hud: { cap: 'DITANGKAP', capT: 0.4 }, sfx: [['borgol', 0.3], ['dum', 0.4]],
    gerak: { polisi: { ke: [1.0, -2.3], t: [0, 0.01] } },
    kunci: { bram: [[0, { expr: 'sedih', lookY: -0.4 }]], polisi: [[0, { expr: 'kesal', pose: 'beri', look: 0.6 }]] }, tokoh: { bram: { expr: 'sedih' }, polisi: { expr: 'kesal' } } },
  { id: 'D7', ...RB, lines: ['p3_d7'], kamera: ['ots', 'polisi', 'nisa'], pre: 0.3, post: 0.8, sfx: [['sobek', 3.5], ['sobek', 3.8]],
    kunci: { nisa: [[0, { expr: 'gugup', pose: 'pegang', pegang: 'kontrak', look: 0.5 }], [3.4, { expr: 'senang', pose: 'angkat', pegang: undefined }]] }, tokoh: { nisa: { expr: 'gugup' }, polisi: { expr: 'senang' } } },
  // ===== BABAK 4: PENUTUP =====
  { id: 'E1', ...RB, lines: ['p3_e1'], kamera: ['mw', 'polisi', 'nisa'], pre: 0.3, post: 0.4, sfx: [['kaching', 4.4]],
    kunci: { nisa: [[0, { expr: 'gugup', look: 0.6 }], [1.6, { expr: 'senang' }], [4.2, { expr: 'tidak-percaya', pose: 'dada' }]] }, tokoh: { polisi: { expr: 'senang', look: -0.6 }, nisa: { expr: 'gugup' } } },
  { id: 'E2', ...RB, lines: ['p3_e2'], kamera: ['ots', 'polisi', 'nisa'], pre: 0.8, post: 0.8, sfx: [['ting', 2.0]],
    kunci: { nisa: [[0, { expr: 'sedih', look: 0.5 }], [0.9, { expr: 'senang', look: -0.6, pose: 'tunjuk' }]] }, tokoh: { nisa: { expr: 'sedih' }, polisi: { expr: 'terkejut' } } },
  { id: 'E3', ...HM, lines: ['p3_e3'], kamera: ['wide'], pre: 0.6, post: 0.8, hud: false, sfx: [['whoosh', 0.0], ['dengkur', 1.6]],
    kunci: { karto: [[1.0, { expr: 'senang', pose: 'angkat' }]], wati: [[1.8, { expr: 'senang', look: 0.6 }]] },
    tokoh: { karto: { expr: 'senang', look: -0.6 }, wati: { expr: 'senang', look: 0.6 }, nisa: { expr: 'senang', look: 0.6 }, oyen: { expr: 'senang', kedip: true } } },
  { id: 'E4', ...HM, lines: ['p3_e4'], kamera: ['wide'], pusat: -0.6, pre: 0.6, post: 0.6, sfx: [['meong', 3.4]],
    gerak: { oyen: { dari: [-3.6, -0.4], t: [0.4, 3.2] } },
    kunci: { nisa: [[3.2, { expr: 'terkejut', look: 0.6, lookY: 0.4 }]], oyen: [[3.2, { expr: 'senang', ekor: 'tegak' }]] },
    tokoh: { nisa: { expr: 'senang', look: -0.5 }, oyen: { expr: 'senang', pegang: 'segitiga', ekor: 'tegak' } } },
  { id: 'E5', ...HM, subY: 1640, lines: ['p3_e5'], sisipan: 'pesan-segitiga', pre: 0.9, post: 3.2, sfx: [['kertas', 0.3], ['ting', 1.4]] },
  { id: 'E6', ...HM, subY: 1560, lines: ['p3_e6'], sisipan: 'tamat', pre: 0.5, post: 1.8, sfx: [['ting', 0.5]] },
];
