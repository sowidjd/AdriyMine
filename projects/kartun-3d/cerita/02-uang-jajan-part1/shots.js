// PART 1 episode 02: shot 1–21 dari ../02-uang-jajan/shots.js + penutup penasaran (kaleng di bawah ranjang).
import { SHOTS as SEMUA, CAST, POS } from '../02-uang-jajan/shots.js';
export { CAST, POS };
const akhir = SEMUA.findIndex((s) => s.id === '21');
export const SHOTS = [
  ...SEMUA.slice(0, akhir + 1),
  // penutup penasaran: kaleng (detak jantung) -> tutup dibuka, isi buram, hanya "JANGAN BILANG…" -> ajakan Bayu -> layar Part 2
  { id: '21c', waktu: 'malam', tempat: 'kamar', pos: 'kamar', lines: ['n21c'], kamera: ['bebas'], cam: [0.15, 1.0, -0.95, -0.75, 0.38, -3.2, 44, 0.7], pre: 1.2, post: 0.3, tokoh: {} },
  { id: '21d', waktu: 'malam', tempat: 'kamar', pos: 'kamar', lines: ['n21d'], sisipan: 'intip', kamera: ['closeup', 'bayu'], pre: 0.9, post: 0.6, tokoh: {} },
  { id: '21e', waktu: 'malam', tempat: 'kamar', pos: 'kamar', lines: ['n21e'], kamera: ['closeup', 'bayu'], pre: 0.3, post: 0.4,
    tokoh: { bayu: { expr: 'sedih', look: 0.0 } } },
  { id: '21f', waktu: 'malam', tempat: 'kamar', pos: 'kamar', dur: 2.6, sisipan: 'penutup1', kamera: ['closeup', 'bayu'], tokoh: {} },
];
export const POKOKNYA = {};
