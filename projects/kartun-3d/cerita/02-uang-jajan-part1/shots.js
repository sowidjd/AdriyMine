// PART 1 episode 02: shot 1–21 dari ../02-uang-jajan/shots.js + penutup penasaran (kaleng di bawah ranjang).
import { SHOTS as SEMUA, CAST, POS } from '../02-uang-jajan/shots.js';
export { CAST, POS };
const akhir = SEMUA.findIndex((s) => s.id === '21');
export const SHOTS = [
  ...SEMUA.slice(0, akhir + 1),
  { id: '21c', waktu: 'malam', tempat: 'kamar', pos: 'kamar', lines: ['n21c'], kamera: ['bebas'], cam: [-0.3, 0.72, -1.75, -0.7, 0.32, -3.13, 38, 0.9], pre: 0.6, post: 2.2, tokoh: {} },
];
export const POKOKNYA = {};
