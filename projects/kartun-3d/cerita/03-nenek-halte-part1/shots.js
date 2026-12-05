// PART 1 episode 03 "Nenek Gue Tiap Hari Nunggu di Halte" (lihat ../03-nenek-halte/NASKAH.md).
// lines: n.. = narasi Arya (tanpa gerak mulut), d.. = dialog. duduk: true = duduk di bangku halte (z -2.85, di balik papan bangku).
export const CAST = { arya: 'arya', nenek: 'nenek', siti: 'bu-siti', udin: 'udin', kakek: 'kakek' };
export const POS = {
  halte:  { nenek: [-0.7, -2.85], arya: [5.15, -2.55], udin: [1.0, -2.85] },
  rumah:  { nenek: [-0.6, -2.6], arya: [0.6, -2.4] },
  gang:   { siti: [-0.5, -1.5], arya: [0.55, -1.8] },
};
const H = 'halte', R = 'rumah', G = 'gang';
const FOTO = [-1.0, 2.05, -2.7, -1.3, 2.3, -4.62, 34, 0.8];   // kamera ke foto Kakek di dinding ruang tengah
export const SHOTS = [
  { id: '1', waktu: 'sore', tempat: H, pos: H, lines: ['n1'], kamera: ['wide', 'nenek'], pusat: -0.4, pre: 0.3,
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', duduk: true, look: 0.5 } } },
  { id: '2', waktu: 'sore', tempat: R, pos: R, lines: ['n2'], kamera: ['closeup', 'arya'],
    tokoh: { arya: { expr: 'sedih', look: -0.3, lookY: 0.4 } } },
  { id: '3', waktu: 'pagi', tempat: R, pos: R, lines: ['n3'], kamera: ['wide', 'arya'],
    tokoh: { arya: { expr: 'senang', look: -0.6 }, nenek: { expr: 'senang', look: 0.6 } } },
  { id: '4', waktu: 'sore', tempat: R, pos: R, lines: ['n4', 'd4'], kamera: ['medium', 'nenek'],
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', look: 0.6 } } },
  { id: '5', waktu: 'sore', tempat: R, pos: R, lines: ['d5', 'n5'], kamera: ['closeup', 'arya'],
    tokoh: { arya: { expr: 'bingung', look: -0.6 } } },
  { id: '6', waktu: 'sore', tempat: G, pos: G, lines: ['d6'], kamera: ['mw', 'siti', 'arya'],
    gerak: { siti: { dari: [-2.2, -1.6], t: [0, 1.2] } },
    tokoh: { siti: { expr: 'gugup', pose: 'tunjuk', look: 0.6 }, arya: { expr: 'bingung', look: -0.6 } } },
  { id: '7', waktu: 'sore', tempat: G, pos: G, lines: ['d7', 'n7'], kamera: ['reaction', 'siti'],
    tokoh: { siti: { expr: 'sedih', pose: 'dada', look: 0.6 }, arya: { expr: 'bingung' } } },
  { id: '8', waktu: 'sore', tempat: G, pos: G, lines: ['n8'], kamera: ['closeup', 'arya'],
    tokoh: { arya: { expr: 'kesal', look: -0.3 } } },
  { id: '9', waktu: 'sore', tempat: H, pos: H, lines: ['n9'], kamera: ['ots', 'arya', 'nenek'],
    tokoh: { arya: { back: true, expr: 'curiga' }, nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', duduk: true, look: 0.4 } } },
  { id: '10', waktu: 'sore', tempat: H, pos: H, lines: ['n10'], kamera: ['bebas'], cam: [3.5, 2.4, 13, 0, 1.5, -1, 42, 0.2], pre: 0.4, post: 0.5,
    bus: [{ dari: 32, ke: -32, t: [0.2, 2.4] }, { dari: 32, ke: -32, t: [3.2, 5.4] }],
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', duduk: true, look: 0.4 } } },
  { id: '11', waktu: 'sore', tempat: H, pos: H, lines: ['n11'], kamera: ['medium', 'nenek'], pusat: -0.2,
    tokoh: { nenek: { expr: 'senang', pose: 'beri', pegang: 'bungkus', duduk: true, look: 0.8 } } },
  { id: '12', waktu: 'sore', tempat: H, pos: H, lines: ['n12'], kamera: ['closeup', 'arya'], fx: ['zoom'], pre: 0.2, post: 0.9,
    tokoh: { arya: { expr: 'takut', look: -0.8 } } },
  { id: '13', waktu: 'malam', tempat: G, pos: G, lines: ['n13'], kamera: ['wide', 'arya'], pusat: 0.4, post: 0.3, tokoh: {} },
  { id: '14', waktu: 'malam', tempat: R, pos: R, lines: ['d14'], kamera: ['ots', 'arya', 'nenek'],
    tokoh: { arya: { back: true }, nenek: { expr: 'senang', look: 0.5 } } },
  { id: '15', waktu: 'malam', tempat: R, pos: R, lines: ['d15'], kamera: ['closeup', 'nenek'], pre: 0.4, post: 0.5,
    tokoh: { nenek: { expr: 'senang', look: 0.4 } } },
  { id: '16', waktu: 'malam', tempat: R, pos: R, lines: ['n16'], kamera: ['closeup', 'arya'], fx: ['zoom'], post: 0.8,
    tokoh: { arya: { expr: 'terkejut', look: -0.5 } } },
  { id: '17', waktu: 'malam', tempat: R, pos: R, lines: ['n17'], kamera: ['bebas'], cam: FOTO, pre: 1.0, post: 0.5, tokoh: {} },
  { id: '18', waktu: 'malam', tempat: R, pos: R, lines: ['n18'], kamera: ['closeup', 'arya'], pre: 0.3, post: 0.4,
    tokoh: { arya: { expr: 'sedih', look: 0.0 } } },
  { id: '19', waktu: 'malam', tempat: R, pos: R, dur: 2.6, sisipan: 'penutup1', kamera: ['closeup', 'arya'], tokoh: {} },
];
export const POKOKNYA = {};
