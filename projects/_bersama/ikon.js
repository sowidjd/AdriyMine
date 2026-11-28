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

    // ---- tambahan ----
    mobil(c) { S([[-46, 10], [-40, -10], [-22, -12], [-12, -30], [16, -30], [30, -12], [46, -6], [46, 18], [-46, 18]], c || pal().aksen, 400); S(rr(-8, -26, 20, 14, 3), '#DFF1FB', 401); S(rr(-28, -24, 14, 12, 3), '#DFF1FB', 402);
      for (const x of [-26, 26]) { S(circ(x, 20, 12, 18), '#2E2C3A', 403 + x); S(circ(x, 20, 5, 12), '#C9CED6', 405 + x, { line: false }); } },
    pesawat(c) { S([[-48, 2], [30, -6], [46, 0], [30, 6], [-48, 6]], '#FFFFFF', 410); S([[-6, 0], [14, 0], [-16, 34], [-30, 34]], c || pal().aksen2, 411); S([[-6, 0], [14, 0], [-16, -30], [-30, -30]], c || pal().aksen2, 412); S([[-40, 2], [-30, 2], [-44, -18], [-50, -18]], c || pal().aksen2, 413); },
    sepeda(c) { for (const x of [-28, 28]) L(circ(x, 16, 20, 28).concat([[x + 20, 16]]), 6, ink(), 420 + x); L([[-28, 16], [-6, -12], [20, -12], [28, 16]], 6, c || pal().aksen, 421); L([[-6, -12], [2, 16], [20, -12]], 6, c || pal().aksen, 422); L([[-12, -22], [2, -22]], 6, ink(), 423); L([[18, -12], [14, -26], [24, -28]], 6, ink(), 424); },
    sekolah(c) { S(rr(-44, -8, 88, 52, 3), c || pal().aksen3, 430); S([[-50, -6], [0, -40], [50, -6]], pal().aksen, 431); S(rr(-9, 18, 18, 26, 2), pal().aksen2, 432); S(circ(0, -14, 8, 14), '#FFFFFF', 433); L([[0, -40], [0, -58]], 3, ink(), 434); S([[0, -58], [16, -53], [0, -48]], pal().aksen, 435); },
    tas(c) { S(rr(-34, -24, 68, 68, 12), c || pal().aksen2, 440); L(ell(0, -24, 18, 16, 20).slice(10, 21), 6, ink(), 441); S(rr(-20, 4, 40, 24, 6), mixh(c || pal().aksen2, '#FFFFFF', .3), 442); },
    pensil(c) { ctx.save(); ctx.rotate(-.7); S(rr(-10, -44, 20, 70, 2), c || pal().aksen3, 450); S([[-10, 26], [10, 26], [0, 46]], '#F2D2B6', 451); S([[-4, 38], [4, 38], [0, 46]], ink(), 452, { line: false }); S(rr(-10, -52, 20, 10, 3), '#F4B7C5', 453); ctx.restore(); },
    laptop(c) { S(rr(-36, -36, 72, 50, 5), '#3C4350', 460); S(rr(-30, -30, 60, 38, 2), c || '#BFE3FF', 461, { line: false }); S([[-48, 16], [48, 16], [42, 28], [-42, 28]], '#9AA3AD', 462); },
    'jam-pasir'(c) { L([[-30, -44], [30, -44]], 7, ink(), 470); L([[-30, 44], [30, 44]], 7, ink(), 471); S([[-24, -40], [24, -40], [3, 0], [24, 40], [-24, 40], [-3, 0]], '#FFFFFF', 472); const k = (T * .3) % 1; S([[-18 * (1 - k), -36 + 34 * k], [18 * (1 - k), -36 + 34 * k], [0, -2]], c || pal().aksen3, 473, { line: false }); S([[-20, 38], [20, 38], [0, 38 - 30 * k]], c || pal().aksen3, 474, { line: false }); },
    kunci(c) { S(circ(-24, 0, 20), c || pal().aksen3, 480); S(circ(-24, 0, 7, 14), GAYA.card || '#FFF', 481); S([[-6, -6], [46, -6], [46, 6], [38, 6], [38, 16], [30, 16], [30, 6], [-6, 6]], c || pal().aksen3, 482); },
    hadiah(c) { S(rr(-38, -10, 76, 52, 4), c || pal().aksen, 490); S(rr(-44, -24, 88, 18, 4), mixh(c || pal().aksen, '#FFFFFF', .2), 491); S(rr(-7, -24, 14, 66, 1), pal().aksen3, 492); for (const d of [-1, 1]) S(ell(d * 14, -32, 16, 9, 16, d * .5), pal().aksen3, 493 + d); },
    piala(c) { S([[-30, -40], [30, -40], [24, 0], [0, 12], [-24, 0]], c || '#F2C14E', 500); for (const d of [-1, 1]) L(ell(d * 32, -22, 12, 14, 16).slice(d < 0 ? 4 : 12, d < 0 ? 13 : 21), 6, c || '#F2C14E', 501 + d); S(rr(-6, 10, 12, 18, 2), c || '#F2C14E', 503); S(rr(-24, 28, 48, 14, 3), '#8C6A48', 504); },
    medali(c) { S([[-20, -48], [-4, -48], [6, -10], [-10, -10]], pal().aksen2, 510); S([[20, -48], [4, -48], [-6, -10], [10, -10]], pal().aksen, 511); S(circ(0, 14, 28), c || '#F2C14E', 512); S(star(0, 14, 15, 7), mixh(c || '#F2C14E', '#FFFFFF', .4), 513, { line: false }); },
    bendera(c) { L([[-30, -46], [-30, 46]], 6, ink(), 520); const P = []; for (let i = 0; i <= 12; i++) P.push([-30 + i * 6, -42 + Math.sin(i * .6 + T * 4) * 4]); for (let i = 12; i >= 0; i--) P.push([-30 + i * 6, -6 + Math.sin(i * .6 + T * 4) * 4]); S(P, c || pal().aksen, 521); },
    lokasi(c) { const P = []; for (let i = 0; i <= 30; i++) { const a = Math.PI * .8 + i / 30 * Math.PI * 1.4; P.push([Math.cos(a) * 30, -14 + Math.sin(a) * 30]); } P.push([0, 46]); S(P, c || pal().aksen, 530); S(circ(0, -14, 11, 16), '#FFFFFF', 531); },
    kompas(c) { S(circ(0, 0, 44), '#FFFFFF', 540); S([[0, -34], [9, 0], [-9, 0]], c || pal().aksen, 541); S([[0, 34], [9, 0], [-9, 0]], '#9AA3AD', 542); S(circ(0, 0, 4, 10), ink(), 543, { line: false }); },
    telinga(c) { const P = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI * .5 + i / 30 * Math.PI * 1.5; P.push([Math.cos(a) * 30 * (a > Math.PI * .5 ? .6 : 1), Math.sin(a) * 42]); } S(P, c || '#F2D2B6', 550); L([[-6, -14], [10, -18], [12, 2], [0, 10]], 5, ink(), 551, .7); },
    gigi(c) { S([[-30, -34], [-10, -40], [0, -32], [10, -40], [30, -34], [32, 0], [22, 40], [10, 40], [4, 10], [-4, 10], [-10, 40], [-22, 40], [-32, 0]], c || '#FFFFFF', 560); },
    tulang(c) { S(rr(-30, -9, 60, 18, 9), c || '#F7F2E7', 570); for (const x of [-34, 34]) for (const y of [-10, 10]) S(circ(x, y, 12, 16), c || '#F7F2E7', 571 + x + y); },
    virus(c) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + T * .3; L([[Math.cos(a) * 26, Math.sin(a) * 26], [Math.cos(a) * 42, Math.sin(a) * 42]], 5, c || pal().baik, 580 + i); S(circ(Math.cos(a) * 44, Math.sin(a) * 44, 6, 10), c || pal().baik, 590 + i); } S(circ(0, 0, 28), c || pal().baik, 600); for (let i = 0; i < 4; i++) S(circ(Math.cos(i * 1.7) * 12, Math.sin(i * 1.7) * 12, 4, 10), mixh(c || pal().baik, '#000000', .3), 601 + i, { line: false }); },
    pil(c) { ctx.save(); ctx.rotate(-.6); S([...ell(0, -18, 18, 18, 24).slice(12, 25), [18, 0], [-18, 0]], c || pal().aksen, 610); S([...ell(0, 18, 18, 18, 24).slice(0, 13), [-18, 0], [18, 0]], '#FFFFFF', 611); ctx.restore(); },
    apel(c) { const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 36 * (1 - .12 * Math.cos(a * 2) - .1 * Math.max(0, -Math.sin(a)) * Math.cos(a * 4)); P.push([Math.cos(a) * r, 6 + Math.sin(a) * r]); } S(P, c || '#E0605A', 620); L([[0, -26], [4, -42]], 5, '#6B4A2E', 621); S(ell(14, -36, 12, 6, 16, -.5), pal().baik, 622); },
    mangkuk(c) { S([[-46, -6], [46, -6], [32, 30], [-32, 30]], c || pal().aksen2, 630); S(ell(0, -8, 40, 12, 24), '#FFFFFF', 631); for (let i = 0; i < 3; i++) L([[-14 + i * 14, -22], [-18 + i * 14 + 6 * Math.sin(T * 3 + i), -40], [-14 + i * 14, -52]], 4, '#9AA3AD', 632 + i, .7); },
    kopi(c) { S([[-30, -24], [26, -24], [20, 38], [-24, 38]], c || '#FFFFFF', 640); L(ell(30, 6, 12, 14, 16).slice(12, 25), 6, ink(), 641); S(ell(-2, -22, 26, 6, 20), '#6B4A2E', 642); for (let i = 0; i < 2; i++) L([[-10 + i * 16, -32], [-14 + i * 16 + 5 * Math.sin(T * 3 + i), -46], [-10 + i * 16, -58]], 4, '#9AA3AD', 643 + i, .7); },
    hujan(c) { IKON.awan.call(null, c || '#C9D3DE'); ctx.save(); ctx.translate(0, -12); ctx.restore(); for (let i = 0; i < 4; i++) { const y = 30 + ((T * 60 + i * 13) % 24); L([[-24 + i * 16, y], [-28 + i * 16, y + 10]], 5, pal().aksen2, 650 + i); } },
    gunung(c) { S([[-48, 40], [-12, -30], [10, 4], [22, -12], [48, 40]], c || '#7A8FA6', 660); S([[-12, -30], [-22, -10], [-12, -16], [-2, -10]], '#FFFFFF', 661); },
    daun(c) { S([...ell(0, 0, 22, 42, 30, .5)], c || pal().baik, 670); L([[-18, 34], [16, -30]], 4, mixh(c || pal().baik, '#000000', .3), 671); },
    bunga(c) { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; S(circ(Math.cos(a) * 22, -8 + Math.sin(a) * 22, 15, 18), c || '#F29CB7', 680 + i); } S(circ(0, -8, 13, 18), pal().aksen3, 686); L([[0, 14], [0, 48]], 6, pal().baik, 687); },
    ikan(c) { S([...ell(-4, 0, 34, 20, 30)], c || pal().aksen2, 690); S([[26, 0], [48, -18], [48, 18]], c || pal().aksen2, 691); S(circ(-22, -4, 4, 10), ink(), 692, { line: false }); },
    wifi(c) { for (let i = 1; i <= 3; i++) L(ell(0, 30, i * 17, i * 17, 30).slice(18, 27), 7, c || pal().aksen2, 700 + i); S(circ(0, 30, 6, 12), c || pal().aksen2, 704); },
    musik(c) { S(ell(-18, 26, 14, 10, 20, -.4), c || ink(), 710); S(ell(22, 18, 14, 10, 20, -.4), c || ink(), 711); L([[-6, 24], [-6, -36], [34, -44], [34, 16]], 6, c || ink(), 712); },
    tidur(c) { S(rr(-46, 0, 92, 26, 6), c || pal().aksen2, 720); S(rr(-46, -16, 26, 18, 6), '#FFFFFF', 721); L([[-46, 26], [-46, 38]], 6, ink(), 722); L([[46, 26], [46, 38]], 6, ink(), 723); ctx.font = `700 28px ${FONT}`; ctx.fillStyle = pal().aksen2; ctx.fillText('z', 10, -20 - (T * 10 % 8)); ctx.fillText('Z', 24, -36 - (T * 10 % 8)); },
  });
}
// gambar ikon di (x, y). Animasi muncul (pantul) bila o.age diberikan; o.goyang = bergoyang pelan
function ikon(nama, x, y, ukuran = 200, o = {}) {
  const f = IKON[nama]; if (!f) { tag('?' + nama, x, y, 30); return; }
  const k = o.age == null ? 1 : backOut(seg(o.age, 0, .35)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.goyang ?? 1) * .05 * Math.sin(T * 2.2 + x * .01)); ctx.scale(k * ukuran / 100, k * ukuran / 100); f(o.warna); ctx.restore();
}
