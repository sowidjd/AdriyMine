// PART 2 episode 03 "Nenek Gue Tiap Hari Nunggu di Halte": rangkuman (R1–R3) + shot 20–35 (lihat ../03-nenek-halte/NASKAH.md).
// fx 'kenang' = kilas balik (sepia + bingkai gelap). duduk: true = duduk di bangku halte (z -2.85).
import { SHOTS as P1, CAST } from '../03-nenek-halte-part1/shots.js';
export { CAST };
export const POS = {
  halte:  { nenek: [-0.7, -2.85], arya: [5.15, -2.55], udin: [1.0, -2.85] },        // sama dengan Part 1 (untuk rangkuman)
  rumah:  { nenek: [-0.6, -2.6], arya: [0.6, -2.4] },
  datang: { nenek: [-0.7, -2.85], arya: [1.3, -2.3] },                              // Arya berjalan mendekati bangku
  duduk:  { nenek: [-0.7, -2.85], arya: [0.3, -2.85] },                             // Nenek & Arya duduk berdua
  dulu:   { nenek: [-0.7, -2.85], kakek: [0.3, -2.85] },                            // kilas balik: Kakek di sebelah Nenek
  udin:   { nenek: [-0.7, -2.85], udin: [0.3, -2.85] },
  tiga:   { nenek: [-0.7, -2.85], arya: [0.3, -2.85], udin: [1.3, -2.85] },
};
const ambil = (id) => P1.find((s) => s.id === id);
const ulang = (id, baru, line) => ({ ...ambil(id), id: baru, lines: [line], gerak: undefined, fx: undefined, bus: undefined, pre: 0.15, post: 0.25 });
const H = 'halte', D = { duduk: true };
const KEN = ['kenang'];
export const SHOTS = [
  ulang('1', 'R1', 'r1'),
  ulang('11', 'R2', 'r2'),
  ulang('17', 'R3', 'r3'),
  { id: '20', waktu: 'sore', tempat: H, pos: 'datang', lines: ['n20'], kamera: ['wide', 'nenek'], pusat: 0.3, pre: 0.3,
    gerak: { arya: { dari: [4.6, -2.3], t: [0, 2.2] } },
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', ...D, look: 0.6 }, arya: { expr: 'gugup', look: -0.6 } } },
  { id: '21', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d21'], kamera: ['mw', 'nenek', 'arya'], pre: 0.3, post: 0.4,
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', ...D, look: 0.6 }, arya: { expr: 'gugup', ...D, look: -0.6 } } },
  { id: '22', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d22'], kamera: ['closeup', 'nenek'], post: 0.5,
    tokoh: { nenek: { expr: 'sedih', ...D, look: 0.5 } } },
  { id: '23', waktu: 'sore', tempat: H, pos: 'dulu', lines: ['d23'], kamera: ['bebas'], cam: [0.75, 1.6, 3.3, 0.05, 1.12, -2.85, 42, 0.5], fx: KEN, pre: 0.5, post: 0.3,
    tokoh: { kakek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus2', ...D, look: 0.5 } } },
  { id: '24', waktu: 'sore', tempat: H, pos: 'dulu', lines: ['d24'], kamera: ['mw', 'nenek', 'kakek'], fx: KEN, post: 0.6,
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: 0.6 }, kakek: { expr: 'senang', pose: 'beri', pegang: 'bungkus', ...D, look: -0.6 } } },
  { id: '25', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d25'], kamera: ['closeup', 'nenek'], post: 0.4,
    tokoh: { nenek: { expr: 'sedih', ...D, look: 0.3, lookY: 0.3 } } },
  { id: '26', waktu: 'malam', tempat: H, pos: 'dulu', lines: ['n26'], kamera: ['medium', 'kakek'], fx: KEN, pre: 0.6, post: 0.8,
    tokoh: { kakek: { expr: 'sedih', pose: 'pegang', pegang: 'bungkus2', ...D, look: 0.7, lookY: 0.4 } } },
  { id: '27', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d27'], kamera: ['closeup', 'nenek'], pre: 0.3, post: 0.7,
    tokoh: { nenek: { expr: 'menangis', ...D, look: 0.4 } } },
  { id: '28', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['n28'], kamera: ['closeup', 'arya'], post: 0.6,
    tokoh: { arya: { expr: 'menangis', ...D, look: -0.5 } } },
  { id: '29', waktu: 'sore', tempat: H, pos: 'udin', lines: ['n29'], kamera: ['mw', 'nenek', 'udin'], pre: 0.2,
    tokoh: { nenek: { expr: 'senang', pose: 'beri', pegang: 'bungkus', ...D, look: 0.7 }, udin: { expr: 'senang', pose: 'pegang', pegang: 'koran', ...D, look: -0.6 } } },
  { id: '30', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d30'], kamera: ['closeup', 'nenek'], post: 0.5,
    tokoh: { nenek: { expr: 'senang', ...D, look: 0.5 } } },
  { id: '31', waktu: 'sore', tempat: H, pos: 'duduk', lines: ['d31'], kamera: ['mw', 'nenek', 'arya'], post: 1.0,
    tokoh: { nenek: { expr: 'senang', pose: 'beri', pegang: 'bungkus', ...D, look: 0.7 }, arya: { expr: 'menangis', ...D, look: -0.5 } } },
  { id: '32', waktu: 'sore', tempat: H, pos: 'tiga', lines: ['n32'], kamera: ['wide', 'arya'], pre: 0.4,
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: 0.5 }, arya: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: -0.4 }, udin: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: -0.5 } } },
  { id: '33', waktu: 'sore', tempat: H, pos: 'tiga', lines: ['n33'], kamera: ['closeup', 'arya'], pre: 0.3, post: 0.6,
    tokoh: { arya: { expr: 'senang', ...D, look: 0.0 } } },
  { id: '34', waktu: 'sore', tempat: H, pos: 'tiga', lines: ['n34'], kamera: ['bebas'], cam: [0.6, 2.2, 9.5, 0.2, 1.3, -2.6, 46, 0.12], pre: 0.2, post: 0.4,
    tokoh: { nenek: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: 0.5 }, arya: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: -0.4 }, udin: { expr: 'senang', pose: 'pegang', pegang: 'bungkus', ...D, look: -0.5 } } },
  { id: '35', waktu: 'sore', tempat: H, pos: 'tiga', dur: 2.8, sisipan: 'penutup3', kamera: ['closeup', 'arya'], tokoh: {} },
];
export const POKOKNYA = {};
