// PART 2 episode 02: rangkuman singkat (R1–R4) + shot 22–36 dari ../02-uang-jajan/shots.js.
import { SHOTS as SEMUA, CAST, POS } from '../02-uang-jajan/shots.js';
export { CAST, POS };
const ambil = (id) => SEMUA.find((s) => s.id === id);
const ulang = (id, baru, line) => ({ ...ambil(id), id: baru, lines: [line], gerak: undefined, fx: undefined, teks: undefined, pre: 0.15, post: 0.25 });
const mulai = SEMUA.findIndex((s) => s.id === '22');
export const SHOTS = [
  ulang('4', 'R1', 'r1'),
  ulang('12', 'R2', 'r2'),
  ulang('18', 'R3', 'r3'),
  { id: 'R4', waktu: 'malam', tempat: 'kamar', pos: 'kamar', lines: ['r4'], kamera: ['bebas'], cam: [-0.3, 0.72, -1.75, -0.7, 0.32, -3.13, 38, 0.9], pre: 0.15, post: 0.4, tokoh: {} },
  ...SEMUA.slice(mulai),
];
export const POKOKNYA = {};
