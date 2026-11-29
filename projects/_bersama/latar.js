// PUSTAKA LATAR (aturan §6): tempat kejadian siap pakai, digambar dengan GAYA aktif. Muat setelah gaya.js.
// Di data adegan: { pakai: 'daftar', latar: 'kelas', ... }   atau langsung: gambarLatar('kelas', t, { redup: .35 })
// Latar dibuat agak redup (lapisan tipis warna latar) supaya isi adegan tetap terbaca. redup: 0 = penuh, 1 = hilang.
// Lantai ada di y ±1500–1560 (kaki tokoh orang di 1610).
const LATAR = {};
{
  const S = (p, c, id, o = {}) => GAYA.shape(p, c, id, o), L = (p, w, c, id, a = 1) => GAYA.line(p, w, c, id, a);
  const kotak = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const lantai = (y, c) => S(kotak(-20, y, W + 40, H - y + 20), c, 9600, { lw: 3 });
  const dinding = c => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
  const jendela = (x, y, w, h, langit, id) => { S(rr(x, y, w, h, 10), langit, id, { lw: 6 }); L([[x + w / 2, y], [x + w / 2, y + h]], 6, GAYA.ink, id + 1); L([[x, y + h / 2], [x + w, y + h / 2]], 6, GAYA.ink, id + 2); };
  const pohon = (x, y, s, c, id) => { S(rr(x - 12 * s, y - 120 * s, 24 * s, 120 * s, 4), '#8C6A48', id); S(ell(x, y - 170 * s, 80 * s, 90 * s, 24), c, id + 1); };
  const awan = (x, y, s, id) => { const P = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * TAU, r = 1 + .2 * Math.sin(a * 5 + id); P.push([x + Math.cos(a) * 110 * s * r, y + Math.sin(a) * 42 * s * r]); } S(P, '#FFFFFF', id, { lw: 3 }); };
  Object.assign(LATAR, {
    kamar(t) { dinding('#E9DCC8'); jendela(640, 240, 300, 340, '#9CC8EC', 9601); S(kotak(-20, 1180, 520, 60), '#D9B98E', 9605); S(rr(40, 1060, 420, 140, 20), '#B8C9E6', 9606); S(rr(60, 1020, 140, 70, 20), '#FFFFFF', 9607);
      S(rr(780, 900, 130, 300, 6), '#C7A77E', 9608); S(ell(845, 880, 60, 40, 20), '#F2C94C', 9609); lantai(1480, '#C9A982'); },
    kelas(t) { dinding('#EFE6D2'); S(rr(140, 220, 800, 420, 12), '#2F5D50', 9610, { lw: 8 }); L([[200, 330], [520, 330]], 5, '#E8F0EA', 9611, .7); L([[200, 420], [700, 420]], 5, '#E8F0EA', 9612, .7);
      S(ell(960, 180, 60, 60, 30), '#FFFFFF', 9613); L([[960, 180], [960, 140]], 5, GAYA.ink, 9614); for (let i = 0; i < 3; i++) { S(rr(80 + i * 340, 1250, 240, 30, 6), '#D9B98E', 9615 + i); } lantai(1480, '#BFA27E'); },
    dapur(t) { dinding('#F3E9DD'); for (let y = 200; y < 900; y += 70) L([[0, y], [W, y]], 2, '#D8C9B5', 9620 + y, .6); S(rr(60, 760, 960, 40, 6), '#8C6A48', 9621); S(kotak(60, 800, 960, 380), '#E7D3B6', 9622);
      S(rr(720, 360, 260, 400, 14), '#EDEFF2', 9623); L([[740, 520], [960, 520]], 5, GAYA.ink, 9624, .6); S(rr(140, 660, 200, 100, 10), '#9AA3AD', 9625); S(rr(400, 300, 220, 140, 8), '#FFFFFF', 9626); lantai(1480, '#D9C3A0'); },
    kota(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9CC8EC'); g.addColorStop(1, '#E9F3FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); awan(260 + t * 8 % 200, 260, 1, 9630);
      for (let i = 0; i < 7; i++) { const w = 120 + hash(i) * 80, h = 380 + hash(i + 9) * 500, x = i * 160 - 20; S(kotak(x, 1300 - h, w, h), ['#7A8FA6', '#8FA3B8', '#A3B4C6'][i % 3], 9631 + i, { lw: 3 });
        for (let j = 0; j < 6; j++) S(rr(x + 20 + (j % 2) * (w / 2 - 10), 1300 - h + 40 + Math.floor(j / 2) * 90, w / 2 - 40, 50, 4), '#E9F3FB', 9640 + i * 6 + j, { lw: 0, line: false }); }
      lantai(1300, '#5B6270'); for (let x = 40; x < W; x += 200) S(kotak(x, 1430, 110, 18), '#F2F2F2', 9690 + x, { line: false }); },
    hutan(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#CFE8D2'); g.addColorStop(1, '#EAF4E2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) pohon(i * 200 + (k % 2) * 100 - 40, 1000 + k * 200, 1.3 + k * .4, ['#9CCB8F', '#6FAE6A', '#4E8E55'][k], 9700 + k * 10 + i); lantai(1500, '#7BB06B'); },
    pantai(t) { const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#8FD0F2'); g.addColorStop(1, '#D9F1FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); S(ell(820, 300, 90, 90, 30), '#FFD86B', 9750);
      awan(240, 260, .9, 9751); const P = [[-20, 900]]; for (let x = -20; x <= W + 20; x += 30) P.push([x, 900 + Math.sin(x * .02 + t * 1.5) * 12]); P.push([W + 20, 1300], [-20, 1300]); S(P, '#4FA9D8', 9752, { lw: 3 });
      const P2 = [[-20, 1250]]; for (let x = -20; x <= W + 20; x += 30) P2.push([x, 1250 + Math.sin(x * .03 + t * 2) * 10]); P2.push([W + 20, H + 20], [-20, H + 20]); S(P2, '#F2DDB0', 9753, { lw: 3 }); pohon(120, 1300, 1.2, '#6FAE6A', 9754); },
    'bawah-laut'(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2E8BC0'); g.addColorStop(1, '#0B3C5D'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) { const y = H - ((t * 60 + hash(i) * H) % H), x = hash(i + 3) * W + Math.sin(t + i) * 10; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 8 + hash(i) * 8, 0, TAU); ctx.stroke(); }
      for (let i = 0; i < 6; i++) { const x = 60 + i * 190, P = []; for (let k = 0; k <= 10; k++) P.push([x + Math.sin(k * .7 + t * 1.5 + i) * 14, 1560 - k * 40]); L(P, 14, '#3FA36B', 9780 + i); } lantai(1540, '#D8C08E'); },
    angkasa(t) { ctx.fillStyle = '#0B1026'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 160; i++) { const tw = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,255,255,${.3 + .6 * tw * hash(i + 5)})`; ctx.fillRect(hash(i) * W, hash(i + 1) * H, 2 + hash(i + 2) * 3, 2 + hash(i + 2) * 3); }
      S(ell(860, 360, 130, 130, 40), '#E3A33B', 9790); L(ell(860, 360, 220, 50, 50, -.3), 8, '#F2C94C', 9791, .8); S(ell(150, 1500, 600, 260, 60), '#5A6178', 9792); },
    lab(t) { dinding('#E6EEF2'); for (const y of [360, 600]) { S(rr(80, y, 920, 24, 4), '#9AA3AD', 9800 + y); for (let i = 0; i < 5; i++) { const x = 140 + i * 180; S([[x - 25, y], [x + 25, y], [x + 12, y - 70], [x + 12, y - 110], [x - 12, y - 110], [x - 12, y - 70]], ['#8FD3C9', '#F4B7C5', '#F7D98B', '#BFDDF2', '#C7B8EA'][i], 9810 + i + y, { lw: 3 }); } }
      S(rr(-20, 1180, 1120, 50, 6), '#FFFFFF', 9830); lantai(1480, '#C9D3DA'); },
    kantor(t) { dinding('#ECE8E1'); jendela(80, 220, 380, 420, '#BFDDF2', 9840); S(rr(560, 980, 460, 30, 5), '#8C6A48', 9844); S(rr(640, 760, 300, 200, 10), '#3C4350', 9845); S(rr(655, 775, 270, 160, 4), '#BFE3FF', 9846, { line: false });
      S(rr(940, 640, 60, 340, 10), '#6FAE6A', 9847); lantai(1480, '#B8A88F'); },
    taman(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#A9DBF5'); g.addColorStop(1, '#EAF7FD'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); awan(780 - t * 6 % 300, 260, 1, 9850);
      pohon(140, 1300, 2, '#6FAE6A', 9851); pohon(960, 1300, 1.6, '#86BF73', 9853); lantai(1300, '#9CCB72'); S(rr(560, 1330, 300, 24, 6), '#B07A4A', 9855); for (const x of [580, 840]) L([[x, 1354], [x, 1420]], 8, '#6B4A2E', 9856 + x); },
    malam(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#141B33'); g.addColorStop(1, '#2B3561'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(255,255,230,${.3 + .5 * hash(i)})`; ctx.fillRect(hash(i) * W, hash(i + 4) * 900, 3, 3); } S(ell(820, 320, 80, 80, 30), '#FFF3CC', 9860);
      for (let i = 0; i < 5; i++) { const x = i * 230 - 30, h = 260 + hash(i) * 200; S([[x, 1400], [x, 1400 - h], [x + 100, 1400 - h - 90], [x + 200, 1400 - h], [x + 200, 1400]], '#3B3F78', 9861 + i, { lw: 3 }); S(rr(x + 70, 1400 - h + 60, 60, 70, 4), '#FFD36E', 9870 + i, { line: false }); } lantai(1400, '#1F2547'); },
    panggung(t) { ctx.fillStyle = '#2A1F2D'; ctx.fillRect(0, 0, W, H); for (const d of [-1, 1]) { const P = [[d < 0 ? -20 : W + 20, -20]]; for (let y = 0; y <= 1500; y += 50) P.push([(d < 0 ? 160 : W - 160) + Math.sin(y * .03) * 18 * d, y]); P.push([d < 0 ? -20 : W + 20, 1500]); S(P, '#B33A3A', 9880 + d, { lw: 3 }); }
      for (const x of [300, 780]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, 1300, 10, x, 1300, 420); g.addColorStop(0, 'rgba(255,230,160,0.35)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(x - 420, 880, 840, 840); ctx.restore(); }
      lantai(1500, '#6B4A2E'); },
    rumah(t) { dinding('#F1E3CF'); jendela(120, 260, 280, 320, '#BFDDF2', 9890); S(rr(520, 980, 480, 200, 30), '#D27D5A', 9894); S(rr(540, 900, 140, 120, 24), '#D27D5A', 9895); S(rr(840, 900, 140, 120, 24), '#D27D5A', 9896);
      S(rr(640, 280, 280, 200, 8), '#FFFFFF', 9897); S(ell(780, 380, 60, 60, 24), '#F4B183', 9898, { lw: 3 }); lantai(1480, '#C89F74'); },
    'rumah-sakit'(t) { dinding('#EAF2F4'); S(rr(-20, 880, 1120, 30, 4), '#BFD6DC', 9900); S(rr(80, 980, 560, 120, 16), '#FFFFFF', 9901); S(rr(80, 940, 160, 70, 18), '#DDEBF0', 9902); for (const x of [120, 600]) L([[x, 1100], [x, 1300]], 8, '#9AA3AD', 9903 + x);
      S(rr(780, 260, 200, 200, 16), '#FFFFFF', 9905); S(rr(860, 290, 40, 140, 4), '#E0605A', 9906, { line: false }); S(rr(810, 340, 140, 40, 4), '#E0605A', 9907, { line: false }); L([[760, 600], [760, 1100]], 6, '#9AA3AD', 9908); S(rr(720, 560, 80, 110, 14), '#CDE8F5', 9909); lantai(1480, '#CFDCE0'); },
    pasar(t) { dinding('#F6E7CF'); for (let i = 0; i < 3; i++) { const x = 40 + i * 350; for (let j = 0; j < 5; j++) S([[x + j * 60, 400], [x + j * 60 + 60, 400], [x + j * 60 + 60, 470], [x + j * 60, 470]], j % 2 ? '#FFFFFF' : ['#E0605A', '#5B8FC7', '#6DBE8A'][i], 9910 + i * 5 + j, { lw: 3 });
        S(rr(x, 900, 300, 220, 8), '#C99A69', 9930 + i); for (let k = 0; k < 6; k++) S(ell(x + 40 + (k % 3) * 110, 880 - Math.floor(k / 3) * 50, 40, 32, 16), ['#F2C94C', '#E0605A', '#6DBE8A'][(k + i) % 3], 9940 + i * 6 + k, { lw: 3 }); L([[x + 10, 470], [x + 10, 1120]], 6, '#8C6A48', 9960 + i); L([[x + 290, 470], [x + 290, 1120]], 6, '#8C6A48', 9963 + i); }
      lantai(1480, '#BFA27E'); },
    sawah(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#A9DBF5'); g.addColorStop(1, '#EAF7FD'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); S([[-20, 900], [300, 640], [620, 900]], '#7FA88F', 9970); S([[380, 900], [760, 560], [1100, 900]], '#6E9C80', 9971); awan(700, 300, 1, 9972);
      for (let k = 0; k < 4; k++) { const y = 900 + k * 160; S(kotak(-20, y, W + 40, 160), ['#A8D08D', '#93C47D', '#7FB86A', '#6DAA5C'][k], 9973 + k, { lw: 3 }); for (let x = 20 + (k % 2) * 30; x < W; x += 60) L([[x, y + 120], [x + Math.sin(t * 2 + x) * 4, y + 70]], 4, '#4E8E55', 9980 + k * 20 + x); } },
    gunung(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9CC8EC'); g.addColorStop(1, '#E6F2FB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); awan(300, 300, 1.1, 9990);
      S([[-100, 1200], [330, 420], [760, 1200]], '#7A8FA6', 9991); S([[330, 420], [260, 560], [320, 530], [380, 580], [400, 540]], '#FFFFFF', 9992); S([[340, 1200], [800, 560], [1200, 1200]], '#8FA3B8', 9993); S([[800, 560], [740, 660], [800, 640], [850, 680]], '#FFFFFF', 9994);
      for (let i = 0; i < 7; i++) pohon(60 + i * 160, 1380, 1, '#4E8E55', 9995 + i * 2); lantai(1380, '#86BF73'); },
    perpustakaan(t) { dinding('#EFE3D0'); for (let r = 0; r < 4; r++) { S(rr(60, 260 + r * 230, 960, 22, 3), '#8C6A48', 10000 + r); for (let i = 0; i < 16; i++) { const w = 40 + hash(i + r * 16) * 20, h = 140 + hash(i * 3 + r) * 60;
        S(rr(80 + i * 58, 260 + r * 230 - h, w, h, 3), ['#B33A3A', '#3E7CB1', '#3BA36B', '#E3A33B', '#7A4FC2'][(i + r) % 5], 10010 + r * 16 + i, { lw: 2 }); } } lantai(1480, '#A88560'); },
    'kamar-mandi'(t) { dinding('#E8F4F6'); for (let y = 160; y < 1480; y += 90) L([[0, y], [W, y]], 2, '#C7DDE2', 10100 + y, .8); for (let x = 0; x < W; x += 90) L([[x, 0], [x, 1480]], 2, '#C7DDE2', 10200 + x, .8);
      S(rr(640, 300, 300, 380, 30), '#DDEFF5', 10300, { lw: 6 }); S(rr(600, 860, 380, 60, 10), '#FFFFFF', 10301); S(ell(790, 960, 170, 70, 30), '#FFFFFF', 10302); S(rr(60, 1000, 420, 240, 40), '#FFFFFF', 10303); lantai(1480, '#BCD5DB'); },
    warung(t) { dinding('#F4E3C3'); for (let j = 0; j < 9; j++) S([[j * 125 - 10, 240], [j * 125 + 115, 240], [j * 125 + 100, 330], [j * 125 + 5, 330]], j % 2 ? '#FFFFFF' : '#2F8F5B', 10400 + j, { lw: 3 });
      S(rr(60, 900, 960, 40, 6), '#8C6A48', 10410); S(kotak(60, 940, 960, 300), '#C99A69', 10411); for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) S(rr(110 + k * 130, 420 + r * 200, 90, 140, 8), ['#E0605A', '#F2C94C', '#5B8FC7', '#6DBE8A'][(k + r) % 4], 10420 + r * 7 + k, { lw: 3 });
      S(rr(120, 820, 150, 80, 10), '#F2DDB0', 10440); S(rr(760, 800, 120, 100, 50), '#E9F3FB', 10441); lantai(1480, '#B08C62'); },
    stasiun(t) { dinding('#E6E9EE'); S(kotak(-20, 200, W + 40, 60), '#3E5C76', 10450); for (let x = 60; x < W; x += 240) L([[x, 260], [x, 1180]], 14, '#7A8FA6', 10451 + x);
      const kx = 1200 - ((t * 260) % 2600); S(rr(kx, 640, 1100, 420, 40), '#E9EEF5', 10470); S(kotak(kx, 860, 1100, 60), '#D2463C', 10471, { lw: 3 }); for (let k = 0; k < 6; k++) S(rr(kx + 60 + k * 170, 690, 120, 120, 12), '#9CC8EC', 10472 + k, { lw: 3 });
      S(kotak(-20, 1180, W + 40, 60), '#F2C94C', 10480); lantai(1240, '#9AA3AD'); },
    museum(t) { dinding('#EFE7DA'); for (const x of [80, 920]) { S(rr(x, 260, 80, 1100, 6), '#E4D8C4', 10490 + x); S(rr(x - 20, 240, 120, 40, 6), '#D6C7AE', 10491 + x); }
      S(rr(300, 300, 480, 340, 6), '#C9A35B', 10495, { lw: 8 }); S(rr(330, 330, 420, 280, 2), '#6E8B9C', 10496); S([[360, 580], [470, 420], [560, 520], [640, 450], [720, 580]], '#4E6B5A', 10497, { lw: 2 });
      S(rr(420, 1000, 240, 260, 6), '#FFFFFF', 10498); S(ell(540, 960, 70, 50, 24), '#B5532B', 10499); lantai(1480, '#C2A27E'); },
    bioskop(t) { ctx.fillStyle = '#1A1220'; ctx.fillRect(0, 0, W, H); const k = .7 + .3 * Math.sin(t * 5); S(rr(80, 220, 920, 520, 10), '#C8DCFF', 10500, { lw: 6 });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(540, 1500, 540, 740); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(180,210,255,${.18 * k})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(480, 1500); ctx.lineTo(80, 740); ctx.lineTo(1000, 740); ctx.lineTo(600, 1500); ctx.fill(); ctx.restore();
      for (let r = 0; r < 3; r++) for (let k2 = 0; k2 < 6; k2++) S(rr(60 + k2 * 165, 1180 + r * 140, 140, 120, 20), '#8E2B3A', 10510 + r * 6 + k2, { lw: 3 }); },
    kebun(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#BFE6F7'); g.addColorStop(1, '#EAF7EA'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); awan(300, 280, 1, 10530);
      lantai(1100, '#8BBF6B'); for (let k = 0; k < 4; k++) { const y = 1150 + k * 120; S(rr(-20, y, W + 40, 60, 20), '#9C7A4F', 10540 + k); for (let x = 60 + (k % 2) * 60; x < W; x += 130) { S(ell(x, y - 10, 34, 40, 16), '#5FA857', 10550 + k * 10 + x); if ((x + k) % 3 === 0) S(ell(x + 10, y - 30, 14, 14, 12), '#E0605A', 10560 + k * 10 + x); } } },
    lapangan(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9FD3F7'); g.addColorStop(1, '#E9F6FD'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); S(ell(860, 260, 80, 80, 30), '#FFD86B', 10600);
      S(kotak(-20, 900, W + 40, H), '#6DB25A', 10601); for (let k = 0; k < 6; k++) S(kotak(-20, 900 + k * 180, W + 40, 90), '#7DC066', 10602 + k, { line: false });
      L([[540, 900], [540, H]], 8, '#FFFFFF', 10610, .9); L(ell(540, 1300, 160, 90, 40).concat([[700, 1300]]), 8, '#FFFFFF', 10611, .9); for (const x of [120, 960]) { L([[x - 60, 1000], [x - 60, 820], [x + 60, 820], [x + 60, 1000]], 10, '#FFFFFF', 10620 + x); } },
    kantin(t) { dinding('#F3EAD7'); S(rr(60, 260, 960, 200, 12), '#E0605A', 10700); for (let k = 0; k < 5; k++) S(rr(110 + k * 180, 300, 140, 120, 10), '#FFF4E0', 10701 + k, { lw: 3 });
      for (const x of [260, 820]) { S(rr(x - 200, 1120, 400, 30, 8), '#C99A69', 10710 + x); L([[x - 160, 1150], [x - 160, 1300]], 8, '#6B4A2E', 10711 + x); L([[x + 160, 1150], [x + 160, 1300]], 8, '#6B4A2E', 10712 + x); } lantai(1480, '#D9C3A0'); },
    minimarket(t) { dinding('#F2F6FA'); S(kotak(-20, 200, W + 40, 70), '#2F6FD6', 10720); for (let r = 0; r < 4; r++) { S(rr(40, 360 + r * 200, 1000, 18, 3), '#9AA3AD', 10730 + r); for (let k = 0; k < 12; k++) S(rr(60 + k * 82, 360 + r * 200 - 110, 62, 110, 6), ['#E0605A', '#F2C94C', '#6DBE8A', '#5B8FC7', '#F29CB7'][(k + r * 2) % 5], 10740 + r * 12 + k, { lw: 2 }); }
      S(rr(560, 1120, 480, 160, 10), '#D9DEE5', 10800); lantai(1480, '#E2E6EA'); },
    halte(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#A9D5F5'); g.addColorStop(1, '#EAF5FD'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); awan(300, 280, 1, 10810);
      S(kotak(80, 560, 920, 40), '#2F6FD6', 10811); for (const x of [120, 960]) L([[x, 600], [x, 1320]], 14, '#7A8FA6', 10812 + x); S(rr(200, 1180, 680, 30, 8), '#C99A69', 10815); S(rr(820, 420, 160, 120, 10), '#FFFFFF', 10816); lantai(1320, '#9AA3AD'); },
    angkot(t) { dinding('#3E6FA6'); for (const x of [60, 560]) { S(rr(x, 260, 460, 380, 30), '#BFDDF2', 10820 + x); const gx = (t * 420 + x) % 900 - 200; S(rr(x + 20 + gx % 380, 380, 90, 160, 4), '#7FA88F', 10821 + x, { line: false }); }
      S(rr(-20, 1050, W + 40, 120, 20), '#8E2B3A', 10830); S(rr(-20, 940, W + 40, 120, 30), '#B33A4A', 10831); L([[0, 720], [W, 720]], 8, '#C9CED6', 10832); for (let x = 100; x < W; x += 200) L([[x, 720], [x, 800]], 5, '#C9CED6', 10833 + x); lantai(1480, '#2A2D38'); },
    kos(t) { dinding('#EFE6D6'); jendela(700, 260, 280, 300, '#BFDDF2', 10840); S(rr(-20, 1120, 560, 220, 20), '#B8C9E6', 10844); S(rr(40, 1060, 160, 80, 20), '#FFFFFF', 10845);
      S(rr(620, 900, 200, 260, 6), '#C7A77E', 10846); S(rr(600, 1240, 120, 60, 10), '#E0605A', 10847); S(rr(760, 1250, 140, 50, 10), '#5B8FC7', 10848); S(ell(900, 700, 70, 70, 24), '#D9DEE5', 10849); lantai(1480, '#C9B190'); },
    gang(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#BFE3F7'); g.addColorStop(1, '#F2EADB'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (const d of [-1, 1]) { S(d < 0 ? [[-20, 200], [340, 420], [340, 1400], [-20, 1600]] : [[W + 20, 200], [740, 420], [740, 1400], [W + 20, 1600]], d < 0 ? '#E8C9A0' : '#D9B6C2', 10850 + d, { lw: 4 });
        for (let k = 0; k < 3; k++) S(rr(d < 0 ? 120 : 820, 520 + k * 280, 120, 150, 6), '#7FA8C9', 10855 + d * 5 + k); }
      L([[340, 600], [740, 560]], 3, '#3A3A3A', 10870); for (let k = 0; k < 6; k++) S(rr(380 + k * 60, 570 - k * 6, 30, 46, 3), ['#E0605A', '#F2C94C', '#5B8FC7'][k % 3], 10871 + k, { lw: 2 }); lantai(1400, '#B8B0A2'); },
    sungai(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#BCE3F5'); g.addColorStop(1, '#E9F6EE'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) pohon(i * 200 + 40, 1000, 1.2, '#5FA857', 10880 + i * 2);
      const P = [[-20, 1050]]; for (let x = -20; x <= W + 20; x += 30) P.push([x, 1050 + Math.sin(x * .02 + t * 2) * 10]); P.push([W + 20, 1450], [-20, 1450]); S(P, '#4FA9D8', 10895, { lw: 3 });
      for (let k = 0; k < 8; k++) L([[(k * 140 + t * 90) % (W + 100) - 50, 1150 + (k % 3) * 80], [(k * 140 + t * 90) % (W + 100) + 30, 1150 + (k % 3) * 80]], 4, '#E9F6FD', 10896 + k, .8); lantai(1450, '#9CC98A'); },
    'air-terjun'(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#CFEAF7'); g.addColorStop(1, '#E3F3E8'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      S([[-20, 300], [380, 260], [420, 1300], [-20, 1300]], '#7A8F7E', 10910); S([[W + 20, 300], [680, 260], [640, 1300], [W + 20, 1300]], '#6E8472', 10911); S(kotak(400, 270, 270, 1080), '#9ED8F0', 10912, { lw: 3 });
      for (let k = 0; k < 9; k++) { const x = 420 + k * 28, y = (t * 600 + k * 130) % 1000 + 280; L([[x, y], [x, y + 110]], 6, '#FFFFFF', 10913 + k, .8); } for (let i = 0; i < 14; i++) { const a = (t * 2 + i) % 1; ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - a)})`; ctx.beginPath(); ctx.arc(420 + hash(i) * 240, 1340 - a * 90, 14 + a * 30, 0, TAU); ctx.fill(); } lantai(1400, '#7DB06B'); },
    gurun(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#FFD58A'); g.addColorStop(1, '#FFF1D2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); S(ell(820, 330, 110, 110, 30), '#FFB347', 10930);
      for (let k = 0; k < 3; k++) { const P = [[-20, 1000 + k * 170]]; for (let x = -20; x <= W + 20; x += 40) P.push([x, 1000 + k * 170 - Math.sin(x * .006 + k * 2) * 80]); P.push([W + 20, H + 20], [-20, H + 20]); S(P, ['#F2C27B', '#E9B266', '#DDA055'][k], 10931 + k, { lw: 3 }); } },
    kutub(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9FD0F0'); g.addColorStop(1, '#E6F5FC'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      S([[-20, 1000], [200, 760], [420, 1000]], '#FFFFFF', 10940); S([[380, 1000], [700, 620], [1100, 1000]], '#EAF6FC', 10941); S(kotak(-20, 1000, W + 40, 200), '#4FA3E0', 10942); S(kotak(-20, 1180, W + 40, H), '#F4FBFF', 10943, { lw: 3 });
      for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc((hash(i) * W + Math.sin(t + i) * 20) % W, (hash(i + 3) * H + t * 50) % H, 3 + hash(i) * 3, 0, TAU); ctx.fill(); } },
    gua(t) { ctx.fillStyle = '#2A2420'; ctx.fillRect(0, 0, W, H); const P = [[-20, -20], [W + 20, -20], [W + 20, 600]]; for (let x = W; x >= 0; x -= 60) P.push([x, 260 + Math.abs(Math.sin(x * .03)) * 260]); P.push([-20, 600]); S(P, '#3B322B', 10950, { lw: 3 });
      for (let k = 0; k < 7; k++) S([[k * 160 + 40, 300], [k * 160 + 90, 300], [k * 160 + 65, 460 + hash(k) * 120]], '#4A3F35', 10951 + k, { lw: 2 });
      const gx = 540 + Math.sin(t * 2) * 6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = ctx.createRadialGradient(gx, 1050, 30, gx, 1050, 700); gl.addColorStop(0, 'rgba(255,190,100,0.35)'); gl.addColorStop(1, 'rgba(255,190,100,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); ctx.restore(); lantai(1450, '#3B322B'); },
    atap(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0F1530'); g.addColorStop(1, '#3B2C5E'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,230,${.3 + .5 * hash(i)})`; ctx.fillRect(hash(i) * W, hash(i + 4) * 700, 3, 3); }
      for (let i = 0; i < 9; i++) { const w = 90 + hash(i) * 80, h = 200 + hash(i + 2) * 420, x = i * 125 - 20; S(kotak(x, 1150 - h, w, h), '#252A4A', 10960 + i, { lw: 2 }); for (let k = 0; k < 8; k++) if (hash(i * 9 + k) > .45) S(rr(x + 14 + (k % 2) * (w / 2 - 6), 1150 - h + 24 + Math.floor(k / 2) * 60, w / 2 - 30, 30, 3), '#FFD36E', 10970 + i * 8 + k, { line: false }); }
      S(kotak(-20, 1150, W + 40, 60), '#4A4E6B', 11050); lantai(1210, '#363A57'); },
  });
}
const LATAR_GELAP = ['angkasa', 'malam', 'panggung', 'bawah-laut', 'bioskop', 'gua', 'atap'];
// gambar latar + lapisan redup. redup bawaan .3 (latar terang) / .25 (latar gelap gaya)
let _LATAR_KANVAS = null;
// Latar menyatu dengan gaya aktif: digambar dulu ke kanvas terpisah, lalu ditempel ke atas latar gaya (GAYA.bg)
//   gaya terang → tembus pandang (tekstur/warna gaya tetap terlihat) · gaya gelap → siluet berwarna aksen gaya
//   o.kuat: 0–1 (bawaan .62 terang / .34 gelap) · o.asli: true = warna asli latar tanpa penyesuaian (seperti dulu)
function gambarLatar(nama, t, o = {}) {
  const f = LATAR[nama]; if (!f) throw new Error(`latar "${nama}" tidak ada. Pilihan: ${Object.keys(LATAR).join(', ')}`);
  if (o.asli) { ctx.save(); f(t); ctx.restore(); const r = o.redup ?? .3; if (r > 0) { ctx.fillStyle = (PAL.gelap || LATAR_GELAP.includes(nama)) ? `rgba(10,12,24,${r})` : `rgba(255,253,247,${r})`; ctx.fillRect(0, 0, W, H); } return; }
  if (!_LATAR_KANVAS) { _LATAR_KANVAS = document.createElement('canvas'); _LATAR_KANVAS.width = W; _LATAR_KANVAS.height = H; }
  const utama = ctx, z = _LATAR_KANVAS.getContext('2d'); z.setTransform(1, 0, 0, 1, 0, 0); z.globalAlpha = 1; z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, W, H);
  ctx = z; try { ctx.save(); f(t); ctx.restore(); } finally { ctx = utama; }
  if (PAL.gelap) {   // siluet berwarna: bentuk latar diwarnai aksen gaya, digelapkan
    z.globalCompositeOperation = 'source-atop'; z.globalAlpha = .82; z.fillStyle = mixh(PAL.aksen2, '#000000', .45); z.fillRect(0, 0, W, H); z.globalAlpha = 1; z.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.globalAlpha = o.kuat ?? .34; ctx.drawImage(_LATAR_KANVAS, 0, 0); ctx.restore();
  } else { ctx.save(); ctx.globalAlpha = o.kuat ?? .62; ctx.drawImage(_LATAR_KANVAS, 0, 0); ctx.restore(); }
  const r = o.redup ?? .12; if (r > 0) { ctx.fillStyle = PAL.gelap ? `rgba(0,0,0,${r})` : `rgba(255,255,255,${r})`; ctx.fillRect(0, 0, W, H); }
}
