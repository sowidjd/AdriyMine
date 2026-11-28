// PUSTAKA IKON: gambar sederhana yang digambar dengan GAYA aktif (jadi otomatis ikut gaya cat air, cukil kayu, manga, dst.).
// ikon(nama, x, y, ukuran, o)  · ukuran = lebar kotak ikon (px) · o: { warna, age (animasi muncul), goyang }
// Daftar: Object.keys(IKON). Butuh dasar.js + gaya.js.
const IKON = {};
{
  const S = (p, c, id, o = {}) => GAYA.shape(p, c, id, o), L = (p, w, c, id, a = 1) => GAYA.line(p, w, c, id, a);
  const pal = () => PAL, ink = () => GAYA.ink || '#222';
  const circ = (x, y, r, n = 32) => ell(x, y, r, r, n);
  // semua ikon digambar di kotak -50..50 (satuan = ukuran/100)
  Object.assign(IKON, {
    lampu(c) { S(ell(0, -12, 30, 32, 28), c || pal().aksen3, 1); S(rr(-14, 18, 28, 18, 4), '#9AA3AD', 2); L([[-10, 42], [10, 42]], 5, ink(), 3);
      for (let i = 0; i < 5; i++) { const a = -Math.PI + (i + .5) * Math.PI / 5; L([[Math.cos(a) * 40, -12 + Math.sin(a) * 40], [Math.cos(a) * 50, -12 + Math.sin(a) * 50]], 5, pal().aksen3, 4 + i); } },
    jam(c) { S(circ(0, 0, 44), '#FFFFFF', 10); const a = T * .9; L([[0, 0], [0, -30]], 6, ink(), 11); L([[0, 0], [Math.cos(a) * 26, Math.sin(a) * 26]], 5, c || pal().aksen, 12);
      for (let i = 0; i < 12; i++) { const b = i / 12 * TAU; L([[Math.cos(b) * 36, Math.sin(b) * 36], [Math.cos(b) * 41, Math.sin(b) * 41]], 3, ink(), 13 + i); } },
    hati(c) { const P = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; P.push([16 * Math.pow(Math.sin(a), 3) * 2.8, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 2.8 - 4]); } S(P, c || pal().aksen, 30); },
    otak(c) { const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 40 + 5 * Math.sin(a * 7); P.push([Math.cos(a) * r * 1.1, Math.sin(a) * r * .85]); } S(P, c || '#F4B7C5', 40);
      L([[0, -32], [0, 30]], 4, ink(), 41, .7); for (const d of [-1, 1]) L([[d * 12, -20], [d * 26, -5], [d * 14, 10], [d * 28, 22]], 4, ink(), 42 + d, .6); },
    tetes(c) { const P = []; for (let i = 0; i <= 36; i++) { const u = i / 36 * TAU; P.push([46 * Math.sin(u) * Math.sin(u / 2), 4 - 46 * Math.cos(u)]); } S(P, c || '#5BA8E0', 50); L([[-12, 14], [-14, 24]], 5, '#FFFFFF', 51, .8); },
    api(c) { S([[0, -46], [26, -8], [30, 20], [14, 42], [-14, 42], [-30, 20], [-22, -6], [-8, 4]], c || pal().aksen, 60); S([[0, -6], [12, 16], [8, 36], [-8, 36], [-12, 18]], pal().aksen3, 61); },
    bintang(c) { S(star(0, 0, 46, 20), c || pal().aksen3, 70); },
    petir(c) { S([[8, -48], [-26, 6], [-2, 6], [-10, 48], [26, -8], [2, -8]], c || pal().aksen3, 80); },
    perisai(c) { S([[0, -46], [38, -32], [34, 10], [0, 46], [-34, 10], [-38, -32]], c || pal().aksen2, 90); L([[-14, 0], [-3, 12], [16, -12]], 8, '#FFFFFF', 91); },
    koin(c) { S(circ(0, 0, 42), c || '#F2C14E', 100); S(circ(0, 0, 32), mixh(c || '#F2C14E', '#FFFFFF', .25), 101); ctx.font = `700 40px ${FONT}`; ctx.fillStyle = ink(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('$', 0, 2); ctx.textAlign = 'left'; },
    uang(c) { S(rr(-46, -26, 92, 52, 6), c || '#8CC79A', 105); S(circ(0, 0, 14), mixh(c || '#8CC79A', '#FFFFFF', .4), 106); },
    hp(c) { S(rr(-26, -46, 52, 92, 9), '#2E2C3A', 110); S(rr(-20, -36, 40, 66, 4), c || '#BFE3FF', 111, { line: false }); },
    mata(c) { S(ell(0, 0, 46, 26, 30), '#FFFFFF', 120); S(circ(0, 0, 18), c || pal().aksen2, 121); S(circ(0, 0, 8), ink(), 122); },
    bicara(c) { S([...rr(-46, -38, 92, 62, 16), [-10, 24], [-26, 44], [-24, 24]], c || '#FFFFFF', 130); for (let i = -1; i <= 1; i++) S(circ(i * 20, -7, 6, 12), ink(), 131 + i); },
    'kaca-pembesar'(c) { L([[18, 18], [44, 44]], 14, ink(), 140); S(circ(-6, -6, 30), c || '#DFF1FB', 141, { lw: 7 }); },
    piring(c) { S(ell(0, 8, 48, 18, 30), '#FFFFFF', 150); S(ell(0, 2, 30, 10, 24), c || pal().aksen3, 151); L([[-48, -30], [-48, 0]], 4, ink(), 152); L([[48, -30], [48, 0]], 4, ink(), 153); },
    termometer(c) { S(rr(-10, -46, 20, 72, 10), '#FFFFFF', 160); S(circ(0, 32, 16), c || pal().aksen, 161); S(rr(-5, -10, 10, 40, 5), c || pal().aksen, 162, { line: false }); },
    bulan(c) { const P = []; for (let i = 0; i <= 24; i++) { const u = .75 + i / 24 * (TAU - 1.5); P.push([Math.cos(u) * 42, Math.sin(u) * 42]); }
      for (let i = 24; i >= 0; i--) { const u = 1.05 + i / 24 * (TAU - 2.1); P.push([16 + Math.cos(u) * 34, -6 + Math.sin(u) * 34]); } S(P, c || '#F3E3A0', 170); },
    matahari(c) { S(circ(0, 0, 26), c || '#F7C948', 180); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + T * .3; L([[Math.cos(a) * 34, Math.sin(a) * 34], [Math.cos(a) * 46, Math.sin(a) * 46]], 6, c || '#F7C948', 181 + i); } },
    awan(c) { const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 1 + .18 * Math.sin(a * 5); P.push([Math.cos(a) * 46 * r, 6 + Math.sin(a) * 26 * r]); } S(P, c || '#FFFFFF', 190); },
    centang(c) { S(circ(0, 0, 44), c || pal().baik, 200); L([[-20, 2], [-5, 18], [22, -16]], 11, '#FFFFFF', 201); },
    silang(c) { S(circ(0, 0, 44), c || pal().aksen, 210); L([[-17, -17], [17, 17]], 11, '#FFFFFF', 211); L([[17, -17], [-17, 17]], 11, '#FFFFFF', 212); },
    tanya(c) { S(circ(0, 0, 44), c || pal().aksen2, 220); ctx.font = `700 64px ${FONT}`; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, 4); ctx.textAlign = 'left'; },
    seru(c) { S([[0, -46], [46, 40], [-46, 40]], c || pal().aksen3, 230); S(rr(-5, -16, 10, 34, 4), ink(), 231, { line: false }); S(circ(0, 28, 6, 12), ink(), 232, { line: false }); },
    buku(c) { S([[-46, -30], [0, -22], [0, 40], [-46, 32]], c || pal().aksen2, 240); S([[46, -30], [0, -22], [0, 40], [46, 32]], mixh(c || pal().aksen2, '#FFFFFF', .3), 241); },
    gelas(c) { S([[-26, -40], [26, -40], [20, 42], [-20, 42]], '#FFFFFF', 250); S([[-23, -10], [23, -10], [20, 39], [-20, 39]], c || '#8FCFF5', 251, { line: false }); },
    kalender(c) { S(rr(-42, -36, 84, 78, 8), '#FFFFFF', 260); S(rr(-42, -36, 84, 22, 8), c || pal().aksen, 261); for (let i = 0; i < 6; i++) S(rr(-30 + (i % 3) * 22, -2 + Math.floor(i / 3) * 20, 14, 12, 2), '#C9CED6', 262 + i, { line: false }); },
    rumah(c) { S([[-40, -2], [0, -42], [40, -2]], c || pal().aksen, 270); S(rr(-32, -4, 64, 46, 3), '#FFFFFF', 271); S(rr(-9, 14, 18, 28, 2), pal().aksen2, 272); },
    pohon(c) { S(rr(-7, 10, 14, 36, 3), '#8C6A48', 280); S(circ(0, -14, 34), c || pal().baik, 281); },
    ombak(c) { for (let k = 0; k < 2; k++) { const P = []; for (let i = 0; i <= 30; i++) { const x = -48 + i * 3.2; P.push([x, k * 26 - 6 + Math.sin(i / 30 * TAU * 1.5 + T * 2) * 8]); } P.push([48, 46], [-48, 46]); S(P, k ? mixh(c || pal().aksen2, '#FFFFFF', .3) : (c || pal().aksen2), 290 + k); } },
    bumi(c) { S(circ(0, 0, 44), c || '#6FB7E6', 300); S([[-30, -18], [-8, -28], [4, -10], [-12, 6], [-28, 2]], pal().baik, 301, { lw: 2 }); S([[8, 10], [30, 4], [28, 26], [12, 30]], pal().baik, 302, { lw: 2 }); },
    roket(c) { S([[0, -48], [18, -16], [18, 22], [-18, 22], [-18, -16]], '#FFFFFF', 310); S(circ(0, -8, 8, 16), c || pal().aksen2, 311); S([[-18, 6], [-32, 28], [-18, 22]], c || pal().aksen, 312); S([[18, 6], [32, 28], [18, 22]], c || pal().aksen, 313); S([[-10, 24], [0, 24 + 16 + 6 * Math.sin(T * 30)], [10, 24]], pal().aksen3, 314); },
    gembok(c) { L(ell(0, -14, 20, 24, 24).slice(12, 25), 9, ink(), 320); S(rr(-30, -12, 60, 50, 8), c || pal().aksen3, 321); S(circ(0, 10, 6, 12), ink(), 322, { line: false }); },
    megafon(c) { S([[-30, -10], [26, -38], [26, 38], [-30, 10]], c || pal().aksen, 330); S(rr(-44, -12, 16, 24, 4), '#FFFFFF', 331); for (let i = 1; i <= 2; i++) L(ell(30, 0, 10 + i * 8, 14 + i * 9, 20).slice(15, 26), 4, ink(), 332 + i, .8); },
    baterai(c) { S(rr(-44, -22, 82, 44, 6), '#FFFFFF', 340); S(rr(38, -8, 8, 16, 2), ink(), 341, { line: false }); const v = .5 + .5 * Math.sin(T * 2); S(rr(-38, -16, 70 * v, 32, 3), c || pal().baik, 342, { line: false }); },
    kamera(c) { S(rr(-44, -24, 88, 58, 8), c || '#3C4350', 350); S(rr(-16, -36, 32, 14, 3), c || '#3C4350', 351); S(circ(0, 5, 18), '#BFE3FF', 352); },
    panah(c) { S([[-44, -12], [12, -12], [12, -30], [46, 0], [12, 30], [12, 12], [-44, 12]], c || pal().aksen, 360); },
  });
}
// gambar ikon di (x, y). Animasi muncul (pantul) bila o.age diberikan; o.goyang = bergoyang pelan
function ikon(nama, x, y, ukuran = 200, o = {}) {
  const f = IKON[nama]; if (!f) { tag('?' + nama, x, y, 30); return; }
  const k = o.age == null ? 1 : backOut(seg(o.age, 0, .35)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.goyang ?? 1) * .05 * Math.sin(T * 2.2 + x * .01)); ctx.scale(k * ukuran / 100, k * ukuran / 100); f(o.warna); ctx.restore();
}
