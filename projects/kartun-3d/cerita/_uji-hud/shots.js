// uji tampilan layar (HUD) episode 04 — bukan episode sungguhan
export const CAST = { nisa: 'nisa', bram: 'pria-berjas' };
export const SET = { gaya: 2, mobil: [2.4, 1.3, -0.5] };
export const POS = { depan: { nisa: [-1.4, -1.6], bram: [0.6, -1.4] } };
export const SHOTS = [
  { id: 'a', waktu: 'sore', tempat: 'gang', pos: 'depan', kamera: ['closeup', 'bram'], hud: { tawaran: 100000000, jam: 3501 }, tokoh: { bram: { expr: 'curiga', look: -0.5 } } },
  { id: 'b', waktu: 'sore', tempat: 'gang', pos: 'depan', kamera: ['mw', 'nisa', 'bram'], hud: { tawaran: 1000000000 }, tokoh: { nisa: { expr: 'terkejut' }, bram: { expr: 'curiga', pose: 'beri', look: -0.5 } } },
  { id: 'c', waktu: 'sore', tempat: 'gang', pos: 'depan', kamera: ['closeup', 'nisa'], hud: { jam: 45, cap: 'DITOLAK', capT: 0.2 }, tokoh: { nisa: { expr: 'kesal', look: 0.5 } } },
  { id: 'd', sisipan: 'hp-mati' }, { id: 'e', sisipan: 'hp-nyala' }, { id: 'f', sisipan: 'hp-berita' }, { id: 'g', sisipan: 'koran-satpam' },
  { id: 'h', sisipan: 'pilihan', pilihan: { a: 'JUAL Rp1 MILIAR', b: 'IKUTIN OYEN' } },
];
