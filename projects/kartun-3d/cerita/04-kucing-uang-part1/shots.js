// PART 1 episode 04 "Kucingmu Ditawar 1 Miliar" (lihat ../04-kucing-uang/NASKAH.md). Gaya tokoh 2, tampilan layar (hud) dari film/hud.js.
// n.. = narasi Bima ("kamu"), d.. = dialog. Semua di gang depan rumah Nisa (rumah biru no. 7), sore.
export const CAST = {
  nisa: 'nisa', oyen: 'kucing-oyen', wati: 'bu-wati', asing: 'mas-gondrong', warung: 'mbak-warung', pemburu: 'kurir', pemuda: 'pemuda', bram: 'pria-berjas',
  e1: 'mas-kantoran', e2: 'satpam', e3: 'remaja', e4: 'tante', e5: 'bapak', e6: 'ibu-muda',
};
export const SET = { gaya: 2, mobil: [6.4, 1.4, 0], motor: [[2.9, 1.0, 0.25, '#d9483b']] };
const P = {
  nisa: [-0.4, -2.3], oyen: [0.35, -2.0], wati: [-1.35, -2.45], asing: [1.6, -1.6], warung: [-2.3, -1.5], pemburu: [2.9, -1.0], pemuda: [3.7, -1.35],
  bram: [0.9, -0.75], e1: [-2.2, -0.6], e2: [-3.0, -1.25], e3: [3.0, -1.95], e4: [-1.5, -0.15], e5: [1.9, -0.1], e6: [3.4, -0.6],
};
export const POS = { gang: P };
const G = { waktu: 'sore', tempat: 'gang', pos: 'gang' };
const EKSTRA = { e1: { expr: 'curiga', pegang: 'uang', pose: 'angkat' }, e2: { expr: 'gugup' }, e3: { expr: 'curiga', look: -0.6 }, e4: { expr: 'curiga', pose: 'pinggang' }, e5: { expr: 'kesal', pose: 'tunjuk', look: -0.5 }, e6: { expr: 'gugup', look: -0.6 } };
export const SHOTS = [
  { id: '1', ...G, lines: ['n1'], kamera: ['bebas'], cam: [0.5, 1.05, 3.4, 0.1, 0.75, -2.1, 42, 0.5], pre: 0.5, sfx: [['meong', 1.6]],
    gerak: { oyen: { dari: [3.2, -1.3], t: [0, 1.8] } },
    tokoh: { nisa: { expr: 'senang', look: 0.5, lookY: 0.6 }, oyen: { expr: 'senang', pegang: 'segitiga', look: -0.6 } } },
  { id: '2', ...G, lines: ['n2'], kamera: ['mw', 'nisa', 'asing'],
    tokoh: { nisa: { expr: 'bingung', look: 0.6 }, oyen: { expr: 'gugup', look: 0.6 }, asing: { expr: 'curiga', look: -0.6 } } },
  { id: '3', ...G, lines: ['d3'], kamera: ['closeup', 'asing'], hud: { tawaran: 5000000 }, sfx: [['kaching', 1.0]],
    tokoh: { asing: { expr: 'curiga', pose: 'pegang', pegang: 'uang', look: -0.5 } } },
  { id: '4', ...G, lines: ['n4'], kamera: ['closeup', 'nisa'],
    tokoh: { nisa: { expr: 'senang', pose: 'dada', look: 0.5 } } },
  { id: '5', ...G, lines: ['n5'], kamera: ['reaction', 'asing'], fx: ['zoom'], post: 0.5, sfx: [['dum', 0.0]],
    tokoh: { asing: { expr: 'marah', look: -0.5 } } },
  { id: '6', ...G, lines: ['d6'], kamera: ['mw', 'warung', 'nisa'], pre: 0.6, hud: { tawaran: 20000000 }, sfx: [['langkah', 0.0], ['kaching', 0.8]],
    gerak: { warung: { dari: [-5.5, 1.2], t: [0, 1.0], lari: true } },
    tokoh: { warung: { expr: 'takut', pose: 'angkat', look: 0.6 }, nisa: { expr: 'terkejut', look: -0.6 }, oyen: { expr: 'bingung', look: -0.6 }, asing: { expr: 'kesal', look: -0.6 } } },
  { id: '7', ...G, lines: ['n7', 'd7'], kamera: ['bebas'], cam: [2.2, 1.7, 6.2, 2.6, 1.2, -1.0, 44, 0.3], hud: { tawaran: 100000000 }, sfx: [['motor', 0.0], ['kaching', 2.4]],
    gerak: { pemburu: { dari: [2.6, 0.6], t: [0.6, 1.6], lari: true }, pemuda: { dari: [3.2, 0.7], t: [0.8, 1.8], lari: true } },
    tokoh: { pemburu: { expr: 'marah', pose: 'angkat', pegang: 'uang', look: -0.6 }, pemuda: { expr: 'terkejut', pose: 'tunjuk', look: -0.6 }, asing: { expr: 'kesal', look: 0.6 }, nisa: { expr: 'terkejut', look: 0.6 }, oyen: { expr: 'gugup', look: 0.6 } } },
  { id: '8', ...G, lines: ['n8'], kamera: ['bebas'], cam: [0.4, 3.4, 11.5, 0.4, 0.9, -1.0, 54, 0.15], sfx: [['ramai', 0.2]],
    tokoh: { nisa: { expr: 'takut', look: 0.3 }, oyen: { expr: 'gugup' }, asing: { expr: 'curiga', look: -0.5 }, warung: { expr: 'gugup', look: 0.5 }, pemburu: { expr: 'curiga', pegang: 'uang', pose: 'angkat', look: -0.5 }, pemuda: { expr: 'gugup', look: -0.5 }, ...EKSTRA } },
  { id: '9', ...G, lines: ['n9'], kamera: ['bebas'], cam: [3.4, 1.7, 7.4, 3.8, 1.1, -0.2, 46, 0.3], pre: 0.4, post: 0.6, hud: { jam: 3501 }, sfx: [['rem', 0.0], ['pintu', 1.0], ['dum', 1.4]],
    gerak: { bram: { dari: [4.6, 0.3], t: [0.8, 2.2] } },
    tokoh: { bram: { expr: 'curiga', look: -0.6 }, pemburu: { expr: 'terkejut', look: 0.6 }, pemuda: { expr: 'takut', look: 0.6 }, e3: { expr: 'terkejut', look: -0.6 }, e5: { expr: 'terkejut', look: 0.6 } } },
  { id: '10', ...G, lines: ['d10'], kamera: ['closeup', 'bram'], hud: { tawaran: 1000000000 }, sfx: [['kaching', 0.5], ['dum', 0.5]],
    tokoh: { bram: { expr: 'curiga', pose: 'beri', pegang: 'koran', look: -0.4 } } },
  { id: '11', ...G, lines: ['n11'], sisipan: 'hp-mati', kamera: ['closeup', 'nisa'], tokoh: {} },
  { id: '12', ...G, lines: ['d12'], kamera: ['mw', 'wati', 'nisa'], pre: 0.3, sfx: [['whoosh', 0.0]],
    gerak: { wati: { dari: [-2.2, -2.7], t: [0, 0.5], lari: true } },
    tokoh: { wati: { expr: 'marah', pose: 'beri', look: 0.6 }, nisa: { expr: 'terkejut', look: -0.6 }, oyen: { expr: 'gugup', look: -0.6 } } },
  { id: '13', ...G, lines: ['d13'], kamera: ['closeup', 'nisa'],
    tokoh: { nisa: { expr: 'bingung', pose: 'garuk', look: -0.5 } } },
  { id: '14', ...G, lines: ['d14'], kamera: ['closeup', 'wati'], post: 0.5,
    tokoh: { wati: { expr: 'kesal', pose: 'tunjuk', look: 0.7 } } },
  { id: '15', ...G, lines: ['n15'], kamera: ['bebas'], cam: [-0.6, 1.4, 5.4, -0.7, 0.8, -1.8, 48, 0.4], hud: { jam: 60 }, sfx: [['detak', 0.0], ['meong', 0.6]], pre: 0.4,
    gerak: { oyen: { ke: [-5.8, -1.3], t: [1.6, 6.5] } },
    tokoh: { oyen: { expr: 'senang', look: -0.6 }, nisa: { expr: 'terkejut', look: -0.6 }, wati: { expr: 'curiga', look: 0.5 }, asing: { expr: 'terkejut', look: -0.6 }, warung: { expr: 'terkejut', look: 0.4 } } },
  { id: '16', ...G, lines: ['d16'], kamera: ['closeup', 'bram'], fx: ['goyang'], sfx: [['dum', 0.0]],
    tokoh: { bram: { expr: 'marah', pose: 'tunjuk', look: -0.7 } } },
  { id: '17', ...G, lines: ['n17'], kamera: ['closeup', 'nisa'], fx: ['zoom'], post: 0.6, sfx: [['detak', 0.0]],
    tokoh: { nisa: { expr: 'gugup', look: -0.3 } } },
  { id: '18', ...G, lines: ['n18'], sisipan: 'pilihan', pilihan: { a: 'JUAL Rp1 MILIAR', b: 'IKUTIN OYEN' }, kamera: ['closeup', 'nisa'], tokoh: {}, post: 1.0, sfx: [['whoosh', 0.25], ['whoosh', 0.5]] },
  { id: '19', ...G, dur: 2.6, sisipan: 'penutup1', kamera: ['closeup', 'nisa'], tokoh: {} },
];
