// PUSTAKA ADEGAN: video ditulis sebagai DATA, bukan kode gambar. Butuh dasar.js + gaya.js + ikon.js. Panduan: projects/_bersama/ADEGAN.md
//   ADEGAN([{ pakai: 'tanya', baris: 'h1-h3', judul: { h1: 'Perut bunyi pas *ujian?*' }, adriy: { h1: 'curious', h3: 'shock!' }, kata: { h3: 'KRUUUK!' } }, ...]);
// Kolom umum setiap adegan:
//   pakai  : nama templat (lihat TEMPLAT di bawah)          baris : 'h1-h4' | ['h1','h2'] | 'h1'   (kalimat narasi yang dicakup)
//   judul  : 'teks' | { id: 'teks', ... }   teks atas, *kata* = disorot, berganti mengikuti kalimat
//   adriy  : false | 'muka' | { id: 'muka' }   muka: neutral curious happy laugh worried sad surprised shock sleepy squint star
//            akhiran tanda: 'shock!' '?' 'idea' → 'curious?' 'happy*'(kilau) 'happy~'(not musik) 'worried;'(keringat) 'happy<3'
//   posisi : 'bawah' (bawaan) | 'kiri' | 'kanan' | 'tengah' | [x, y, u]
//   kata   : { id: 'KRUUUK!' }  kata besar bergetar + gelombang + kamera menyentak (+ SFX benturan otomatis)
//   sfx    : false (matikan SFX otomatis) | [[waktu, 'kit:pops/pop-medium-in.wav', vol], ...] tambahan. waktu: 'h3' | 'h3+0.5' | 1.2 (detik dari awal adegan)
//   pada   : waktu isi utama muncul (bawaan: awal adegan + 0,3 s)
// Waktu di mana pun: 'h3' (awal kalimat h3), 'h3+0.4', 'h3>' (akhir kalimat h3), atau angka (detik sejak adegan mulai).
const TEMPLAT = {}, _SPEK = [], _GBR = {}, _IMG_JANJI = [];
const _ADG = { sc: null };
function ADEGAN(list, umum = {}) {
  _SPEK.length = 0; list.forEach(s => _SPEK.push(s));
  _CAPTION_UMUM = umum.caption || 'kotak';
  for (const s of list) if (s.pakai === 'situasi') _siapkanSituasi(s);
  for (const s of list) for (const d of [s.atas, s.bawah]) if (d && typeof d === 'object') { d._b = d.objek ? { objek: d.objek, _src: objekSrc(d.objek) } : d.ikon ? { ikon: d.ikon } : null; if (d._b && d._b.objek && !d._b._src) d._b = { teks: d.objek }; }
  for (const s of list) { const sb = x => { if (x == null) return x; const b = typeof x === 'string' ? _benda(x) : { ...x }; if (b.objek && !b.src) { b._src = objekSrc(b.objek); if (!b._src) b.teks = b.label || b.objek.replace(/_/g, ' '); } else if (b.src) b._src = b.src; return b; };
    if (s.benda) s._bendaS = sb(s.benda); if (s.dari && typeof s.dari === 'object' || typeof s.dari === 'string' && s.pakai === 'transformasi') s.dari = sb(s.dari); if (s.pakai === 'transformasi') s.ke = sb(s.ke);
    if (s.peserta) s.peserta = s.peserta.map(p => p.objek ? sb(p) : p); if (s.urutan) s._urutan = s.urutan.map(sb); if (s.tahap) s._tahap = s.tahap.map(sb);
    if (s.rumus) s._rumus = s.rumus.map(x => typeof x === 'string' && /^[+\-×÷=→x]$/.test(x) ? { op: x === 'x' ? '×' : x } : sb(x)); if (s.bahan) s._bahan = s.bahan.map(sb); if (s.pakai === 'resep' && s.hasil) s._hasil = sb(s.hasil);
    for (const kk of ['ekspektasi', 'realita']) if (s[kk]) s['_' + kk] = sb(typeof s[kk] === 'string' ? { teks: s[kk] } : s[kk]);
    if (s.pakai === 'geser-kartu') s._kartu = (s.kartu || []).map(k => { const o = typeof k === 'string' ? { teks: k } : { ...k }; if (o.benda) o._b = sb(o.benda); return o; }); }
  for (const s of list) { if (umum.latar && s.latar === undefined && s.pakai !== 'akhir') s.latar = umum.latar;
    if (s.objek && !s.src) s.src = objekSrc(s.objek);
    for (const it of [...(s.item || []), ...(typeof s.lawan === 'object' ? [s.lawan] : []), s.kiri, s.kanan]) if (it && typeof it === 'object' && it.objek && !it.src) it.src = objekSrc(it.objek);
    if (typeof s.lawan === 'string') s.lawan = { objek: s.lawan, src: objekSrc(s.lawan) };
    for (const it of [...(s.item || []), s.lawan, s.kiri, s.kanan].filter(x => x && typeof x === 'object')) it._src = it.src; }
  for (const s of list) for (const src of [s.src, s.lawan && s.lawan.src, s.kiri && s.kiri.src, s.kanan && s.kanan.src, ...(s.item || []).map(i => i && i.src), ...(s._elem || []).map(e => e._src), s._bendaS?._src, s.dari?._src, s.ke?._src, ...(s.peserta || []).map(p => p._src), ...(s._urutan || []).map(u => u._src), ...(s._tahap || []).map(u => u._src), ...(s._rumus || []).map(u => u._src), ...(s._bahan || []).map(u => u._src), s._hasil?._src, s._ekspektasi?._src, s._realita?._src, ...(s._kartu || []).map(u => u._b?._src), s.atas?._b?._src, s.bawah?._b?._src].filter(Boolean)) if (!_GBR[src]) {
    const im = new Image(); _GBR[src] = im; _IMG_JANJI.push(new Promise(r => { im.onload = r; im.onerror = () => { console.log('gambar tidak ada: ' + src); r(); }; }));
    im.src = /^(\.|\/|https?:|data:)/.test(src) ? src : window.HF_MODE && src.startsWith('projects/karakter/aset/') ? src.replace('projects/karakter/aset/', 'aset/') : '../../' + src; }
  const libs = [...new Set(list.map(s => _BUTUH[s.pakai === 'khas' ? (KHAS_ALIAS(s.jenis || window.GAYA_AKTIF || '') || {}).pakai : s.pakai]).filter(Boolean))];
  window.ready = window.ready.then(() => Promise.all(_IMG_JANJI)).then(async () => { for (const f of libs) if (!eval(`typeof ${_GLOBAL[f]} !== 'undefined'`)) { await _muatSkrip(f); if (f === 'campuran') MM.init(); } return true; });
}
// ---- waktu & pilihan per kalimat ----
const _ids = () => TL.lines.map(l => l.id);
function _rentang(b) { if (Array.isArray(b)) return b; const [a, z] = String(b).split('-'); const I = _ids(); if (!z) return [a]; const i = I.indexOf(a), j = I.indexOf(z);
  if (i < 0 || j < 0) throw new Error('baris tidak dikenal: ' + b); return I.slice(i, j + 1); }
function wkt(v, sp = _ADG.sc) {
  if (v == null) return sp._a + .3;
  if (typeof v === 'number') return sp._a + v;
  if (/^[\d.]+$/.test(v)) return sp._a + parseFloat(v);
  const m = String(v).match(/^([a-z0-9_]+)(>)?([+-][\d.]+)?$/i); if (!m || !LN[m[1]]) throw new Error('waktu tidak dikenal: ' + v);
  return (m[2] ? LN[m[1]].t1 : LN[m[1]].t0) + (m[3] ? parseFloat(m[3]) : 0);
}
// pilih({h1:'a', h3:'b'}, t) → [nilai, umur sejak berlaku]. String biasa → [string, umur sejak adegan mulai]
function pilih(map, t, sp = _ADG.sc) {
  if (map == null) return [null, 0];
  if (typeof map !== 'object' || Array.isArray(map) || 'muka' in map) return [map, t - sp._a];
  let best = null, bt = -1e9, first = null, ft = 1e9;
  for (const [k, v] of Object.entries(map)) { const tk = wkt(k, sp); if (tk < ft) { ft = tk; first = v; } if (tk <= t && tk > bt) { bt = tk; best = v; } }
  return best == null ? [first, t - sp._a] : [best, t - bt];
}
const umur = (v, t) => t - wkt(v);
// ---- potongan bersama ----
function judulAtas(sp, t) { const [s, a] = pilih(sp.judul, t); if (!s) return; const n = s.replace(/\*/g, '').length;
  const uk = sp.judulUk ?? (n < 20 ? 84 : n < 32 ? 70 : n < 48 ? 60 : 52), y = sp.judulY ?? 330, g = sp.judulGerak;
  if (!g) return tag(s, 540, y, uk, { age: a, maxW: 900 });
  ctx.save(); let str = s, age = 1;
  if (g === 'ketik') { const huruf = Math.floor(a * 22); let i = 0, nyata = 0; while (i < s.length && nyata < huruf) { if (s[i] !== '*') nyata++; i++; } str = s.slice(0, i); if ((str.match(/\*/g) || []).length % 2) str += '*'; if (!str.replace(/\*/g, '')) { ctx.restore(); return; } }
  else if (g === 'naik') { ctx.globalAlpha *= seg(a, 0, .3); ctx.translate(0, 80 * (1 - easeOut(seg(a, 0, .4)))); }
  else if (g === 'stempel') { const k = a < .18 ? lerp(2.2, .95, easeIn(a / .18)) : 1 + .04 * Math.exp(-(a - .18) * 7) * Math.cos((a - .18) * 22); ctx.translate(540, y); ctx.rotate(-.05); ctx.scale(k, k); ctx.translate(-540, -y); ctx.globalAlpha *= seg(a, 0, .08); }
  else if (g === 'gelombang') { ctx.translate(540, y); ctx.rotate(Math.sin(T * 3) * .03); ctx.translate(-540, -y + Math.sin(T * 2.4) * 8); }
  else if (g === 'geser') { ctx.translate(-1100 * (1 - easeOut(seg(a, 0, .45))), 0); }
  else age = a;
  tag(str, 540, y, uk, { age, maxW: 900 }); ctx.restore(); }
const POSISI = { bawah: [540, 1335, 18], kiri: [230, 1335, 17], kanan: [850, 1335, 17], tengah: [540, 1260, 30] };
const POSISI_ORANG = { bawah: [250, 1610, 18], kiri: [250, 1610, 18], kanan: [830, 1610, 18], tengah: [540, 1630, 26] };   // tokoh orang (tokoh.js): tinggi = u×30
const ORANG = () => typeof TOKOH_ORANG !== 'undefined' && TOKOH_ORANG.siap;
const TANDA = { '!': '!', '?': '?', 'idea': 'idea', '*': 'sparkle', '~': 'notes', ';': 'sweat', '<3': 'heart', 'z': 'zzz' };
function tokoh(sp, t, bawaan = 'bawah', o = {}) {
  if (sp.adriy === false || sp.pip) return; const [v, a] = pilih(sp.adriy ?? 'curious', t);
  let muka = typeof v === 'string' ? v : (v.muka || 'curious'), tanda = typeof v === 'object' ? v.tanda : null;
  for (const [suf, m] of Object.entries(TANDA)) if (muka.endsWith(suf) && muka.length > suf.length) { muka = muka.slice(0, -suf.length); tanda = m; break; }
  let pose; if (ORANG()) { const P = TOKOH_ORANG.peta().penuh; if (P[muka]) pose = muka; else if (o.poseBawaan && ['neutral', 'curious', 'happy'].includes(muka) && !tanda) pose = o.poseBawaan; }
  const [x, y, u] = Array.isArray(sp.posisi) ? sp.posisi : (ORANG() ? POSISI_ORANG : POSISI)[sp.posisi || bawaan];
  const sq = a > 0 && a < .45 ? .16 * Math.sin(a / .45 * Math.PI) * (a < .15 ? 1 : -.6) : 0;
  clawd(x, y, u, { face: muka, mark: tanda, markAge: a, sq, flip: x > 700, pose, ...(typeof v === 'object' ? v : {}) });
}
function kataBesar(s, x, y, size, col, a) { if (a <= 0 || a > 2.2) return; const k = backOut(seg(a, 0, .25)), sh = Math.sin(T * 60) * 8 * Math.exp(-a * 2), out = 1 - seg(a, 1.8, 2.2);
  ctx.save(); ctx.globalAlpha *= out; ctx.translate(x + sh, y); ctx.rotate(-.05); ctx.scale(k, k); ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * .14; ctx.strokeStyle = GAYA.ink || '#222'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.textAlign = 'left'; ctx.restore(); }
function gelombang(x, y, a, n = 3, col = PAL.aksen) { if (a < 0 || a > 2) return; for (let i = 0; i < n; i++) { const p = (a * 1.4 + i / n) % 1; ctx.strokeStyle = rgba(col, .7 * (1 - p) * (1 - seg(a, 1.5, 2))); ctx.lineWidth = 6;
  for (const s of [0, Math.PI]) { ctx.beginPath(); ctx.arc(x, y, 30 + p * 220, s - .9, s + .9); ctx.stroke(); } } }
function teks(s, x, y, size = 44, col = PAL.teks, o = {}) { ctx.save(); ctx.font = `700 ${size}px ${FONT}`; ctx.fillStyle = col; ctx.textAlign = o.ax || 'center'; ctx.textBaseline = 'middle';
  if (o.garis) { ctx.lineJoin = 'round'; ctx.lineWidth = size * .16; ctx.strokeStyle = o.garis; ctx.strokeText(s, x, y); } ctx.fillText(s, x, y); ctx.restore(); }
function kartu(x, y, w, h, warna, a, isi) { if (a <= 0) return; const k = backOut(seg(a, 0, .3)); ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  GAYA.shape(rr(-w / 2, -h / 2, w, h, 26), warna || GAYA.card || '#FFF', 700 + Math.round(x + y), { fill: .97 }); if (isi) isi(w, h); ctx.restore(); }
const _warna = i => [PAL.aksen2, PAL.aksen3, PAL.baik, PAL.aksen][i % 4];
const _item = it => typeof it === 'string' ? { teks: it } : it;
// ---- TEMPLAT: setiap templat menggambar isi tengah (y ±500..1250). judul, Adriy, kata besar digambar otomatis ----
// tanya: pembuka/pertanyaan. Adriy besar di tengah. kolom: ikon?
TEMPLAT.tanya = { posisi: 'tengah', gambar(sp, t) { if (sp.ikon) ikon(sp.ikon, 540, ORANG() ? 600 : 760, ORANG() ? 240 : 300, { age: umur(sp.pada, t) }); } };
// daftar: item muncul satu per satu. item: ['a', {teks, ikon, pada, warna}]  · susun: 'baris' (≤3 ikon berjajar) | 'daftar' (bawaan)
TEMPLAT.daftar = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) {
  const L = sp.item.map(_item), baris = sp.susun === 'baris' || (sp.susun == null && L.length <= 3 && L.every(i => i.ikon));
  L.forEach((it, i) => { const a = umur(it.pada ?? (sp.pada ? wkt(sp.pada) - sp._a + i * .7 : .4 + i * .7), t); if (a <= 0) return;
    if (baris) { const x = 540 + (i - (L.length - 1) / 2) * 330; ikon(it.ikon, x, 760, 230, { age: a, warna: it.warna }); tag(it.teks, x, 960, 46, { age: a - .1 }); }
    else { const y = 560 + i * (L.length > 4 ? 130 : 160), x0 = 150; if (it.ikon) ikon(it.ikon, x0 + 40, y, 100, { age: a, warna: it.warna, goyang: 0 });
      else { ctx.save(); ctx.globalAlpha *= clamp(a / .2); GAYA.shape(ell(x0 + 40, y, 34, 34, 24), it.warna || _warna(i), 760 + i, {}); teks(String(i + 1), x0 + 40, y + 2, 40, GAYA.ink); ctx.restore(); }
      const k = easeOut(seg(a, 0, .35)); ctx.save(); ctx.globalAlpha *= k; ctx.translate((1 - k) * 60, 0); tag(it.teks, x0 + 110 + 330, y, 50, { bg: it.bg, maxW: 640 }); ctx.restore();
      if (it.coret && t > wkt(it.coret)) { const c = seg(umur(it.coret, t), 0, .3); GAYA.line([[x0 + 110, y], [x0 + 110 + 660 * c, y]], 9, PAL.aksen, 770 + i); } } }); } };
// angka: angka besar menghitung naik. angka, dari=0, satuan, label, lama=1.4, desimal=0, depan ('±', 'Rp')
TEMPLAT.angka = { pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada, t); if (a <= 0) return; const k = easeOut(seg(a, 0, sp.lama ?? 1.4)), v = lerp(sp.dari ?? 0, sp.angka, k);
  const s = (sp.depan || '') + v.toLocaleString('id-ID', { minimumFractionDigits: sp.desimal ?? 0, maximumFractionDigits: sp.desimal ?? 0 });
  const p = backOut(seg(a, 0, .3)) * (1 + .06 * Math.exp(-Math.max(0, a - (sp.lama ?? 1.4)) * 6) * (k >= 1 ? 1 : 0));
  ctx.save(); ctx.translate(540, 780); ctx.scale(p, p); const uk = s.length > 7 ? 180 : 250; teks(s, 0, 0, uk, PAL.aksen, { garis: GAYA.ink }); if (sp.satuan) teks(sp.satuan, 0, uk * .72, 72, PAL.teks); ctx.restore();
  if (k >= 1) gelombang(540, 780, a - (sp.lama ?? 1.4), 3, PAL.aksen3); if (sp.label) tag(sp.label, 540, 1080, 52, { age: a - .4 }); } };
// banding: dua sisi. kiri/kanan: {judul, ikon, warna, teks}; pemenang: 'kiri'|'kanan'; pilihPada: waktu pemenang diumumkan
TEMPLAT.banding = { posisi: 'bawah', pose: 'banding', gambar(sp, t) { const a = umur(sp.pada, t), aw = sp.pemenang ? umur(sp.pilihPada ?? 99, t) : -1;
  [['kiri', 290], ['kanan', 790]].forEach(([s, x], i) => { const d = sp[s]; if (!d) return; const ai = a - i * .5; if (ai <= 0) return; const win = aw > 0 && sp.pemenang === s, lose = aw > 0 && !win;
    ctx.save(); ctx.globalAlpha *= lose ? lerp(1, .45, seg(aw, 0, .4)) : 1; const z = win ? 1 + .07 * backOut(seg(aw, 0, .35)) : 1; ctx.translate(x, 820); ctx.scale(z, z); ctx.translate(-x, -820);
    kartu(x, 820, 440, 560, mixh(d.warna || (i ? PAL.aksen2 : PAL.aksen3), GAYA.card || '#FFFFFF', .55), ai, () => { if (d.ikon) ikon(d.ikon, 0, -60, 190); teks(d.judul || '', 0, -230, 52, GAYA.ink); if (d.teks) tag(d.teks, 0, 170, 38, { maxW: 380 }); });
    if (aw > 0) ikon(win ? 'centang' : 'silang', x + 170, 560, 110, { age: aw }); ctx.restore(); });
  if (a > .3) { const k = backOut(seg(a, .3, .6)); ctx.save(); ctx.translate(540, 820); ctx.scale(k, k); GAYA.shape(ell(0, 0, 62, 62, 30), PAL.aksen, 790, {}); teks('VS', 0, 4, 50, '#FFFFFF'); ctx.restore(); } } };
// langkah: kartu tips bernomor. no, teks, ikon, sub
TEMPLAT.langkah = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a = umur(sp.pada, t);
  kartu(540, 800, 760, 640, GAYA.card, a, () => { if (sp.ikon) ikon(sp.ikon, 0, 30, 260, { age: a - .2 }); tag(sp.teks, 0, -230, 58, { bare: true, maxW: 640 }); if (sp.sub) tag(sp.sub, 0, 250, 40, { age: a - .5, maxW: 640 }); });
  if (sp.no != null && a > .15) { const k = backOut(seg(a, .15, .45)); ctx.save(); ctx.translate(200, 500); ctx.scale(k, k); GAYA.shape(ell(0, 0, 70, 70, 30), PAL.aksen, 795, {}); teks(String(sp.no), 0, 6, 80, '#FFFFFF'); ctx.restore(); } } };
// cap: stempel besar. jenis: 'benar' | 'salah' | 'mitos' | 'fakta' | teks bebas; warna?
TEMPLAT.cap = { gambar(sp, t) { const a = umur(sp.pada, t); if (a <= 0) return; const baik = ['benar', 'fakta'].includes(sp.jenis), warna = sp.warna || (baik ? PAL.baik : PAL.aksen);
  const k = a < .18 ? lerp(1.8, .95, easeIn(a / .18)) : 1 + .05 * Math.exp(-(a - .18) * 7) * Math.cos((a - .18) * 22);
  ctx.save(); ctx.translate(540, 760); ctx.rotate(-.12); ctx.scale(k, k); ctx.globalAlpha *= clamp(a / .08);
  GAYA.line(ell(0, 0, 250, 250, 60).concat([[250, 0]]), 20, warna, 798); GAYA.line(ell(0, 0, 218, 218, 60).concat([[218, 0]]), 7, warna, 799);
  ikon(baik ? 'centang' : sp.jenis === 'salah' || sp.jenis === 'mitos' ? 'silang' : 'seru', 0, -60, 160); teks(String(sp.jenis).toUpperCase(), 0, 115, 96, warna, { garis: GAYA.card || '#FFF' }); ctx.restore(); } };
// waktu: garis waktu. titik: ['0j','1j',...]; penanda: [{label, pada, di (0..1)}]; jalan: true = titik berjalan sepanjang adegan
TEMPLAT.waktu = { pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada, t), x0 = 120, x1 = 960, y = 880, k = seg(a, 0, .6); if (a <= 0) return;
  GAYA.line([[x0, y], [lerp(x0, x1, easeOut(k)), y]], 7, GAYA.ink, 800);
  (sp.titik || []).forEach((s, i, A) => { const x = lerp(x0, x1, i / Math.max(1, A.length - 1)); if (k < i / A.length) return; GAYA.line([[x, y - 14], [x, y + 14]], 5, GAYA.ink, 801 + i); teks(s, x, y + 56, 34, PAL.teks); });
  (sp.penanda || []).map(_item).forEach((p, i) => { const ap = umur(p.pada ?? .8 + i * .8, t); if (ap <= 0) return; const x = lerp(x0, x1, p.di ?? (i + .5) / sp.penanda.length);
    ctx.save(); ctx.translate(x, y); const s = backOut(seg(ap, 0, .3)); ctx.scale(s, s); GAYA.shape(ell(0, 0, 24, 24, 20), p.warna || _warna(i), 820 + i, {}); ctx.restore();
    tag(p.teks || p.label, x, y - 120 - (i % 2) * 110, 42, { age: ap - .1, maxW: 380 }); if (p.ikon) ikon(p.ikon, x, y + 160, 110, { age: ap }); });
  if (sp.jalan) { const p = seg(t, sp._a + .6, sp._b); GAYA.shape(ell(lerp(x0, x1, p), y, 18, 18, 20), PAL.aksen, 840, {}); } } };
// persen: cincin/progres. nilai (0..100), label, warna
TEMPLAT.persen = { pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada, t); if (a <= 0) return; const k = easeOut(seg(a, .2, 1.6)), v = sp.nilai * k;
  ctx.save(); ctx.globalAlpha *= clamp(a / .2); ctx.lineCap = 'round'; ctx.lineWidth = 56; ctx.strokeStyle = rgba(PAL.teks, .15); ctx.beginPath(); ctx.arc(540, 760, 210, 0, TAU); ctx.stroke();
  ctx.strokeStyle = sp.warna || PAL.aksen; ctx.beginPath(); ctx.arc(540, 760, 210, -Math.PI / 2, -Math.PI / 2 + TAU * v / 100); ctx.stroke(); ctx.restore();
  teks(Math.round(v) + '%', 540, 766, 130, PAL.teks); if (sp.label) tag(sp.label, 540, 1050, 50, { age: a - .5 }); } };
// ikon: 1–3 ikon besar. ikon: 'otak' | ['air','api']; label: 'teks' | ['a','b']
TEMPLAT.ikon = { pose: 'jelaskan', gambar(sp, t) { const I = [].concat(sp.ikon), Lb = [].concat(sp.label || []);
  I.forEach((n, i) => { const x = 540 + (i - (I.length - 1) / 2) * 330, a = umur(sp.pada, t) - i * .45, uk = I.length === 1 ? 380 : 240; ikon(n, x, 740, uk, { age: a }); if (Lb[i]) tag(Lb[i], x, Math.min(1060, 740 + uk * .7), 48, { age: a - .2 }); }); } };
// gambar: gambar PNG (mis. aset hewan/benda: projects/karakter/aset/objek/...). src (dari akar repo), lebar=560, label, y=800
TEMPLAT.gambar = { pose: 'jelaskan', gambar(sp, t) { const im = _GBR[sp.src], a = umur(sp.pada, t); if (!im || !im.width || a <= 0) return; const w = sp.lebar ?? 560, h = w * im.height / im.width, k = backOut(seg(a, 0, .4));
  ctx.save(); ctx.translate(540, (sp.y ?? 800) + Math.sin(T * 1.6) * 8); ctx.rotate(Math.sin(T * 1.1) * .02); ctx.scale(k, k); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
  if (sp.label) tag(sp.label, 540, (sp.y ?? 800) + h / 2 + 60, 50, { age: a - .3 }); } };
// pilihan: CTA komentar. pilihan: ['UJIAN','RAPAT','HENING'], ajakan: 'Tulis di *komentar!*', ajakanPada
TEMPLAT.pilihan = { posisi: 'kiri', pose: 'ajak', gambar(sp, t) { const P = sp.pilihan || [];
  P.forEach((s, i) => { const x = 540 + (i - (P.length - 1) / 2) * 310, a = umur(sp.pada, t) - i * .5; kartu(x, 760, 270, 300, _warna(i), a, () => teks(s, 0, 0, s.length > 7 ? 44 : 56, GAYA.ink)); });
  const aj = umur(sp.ajakanPada ?? (sp.pada ? wkt(sp.pada) - sp._a + P.length * .5 + .4 : P.length * .5 + .7), t);
  if (sp.ajakan && aj > 0) { tag(sp.ajakan, 540, 1060, 66, { age: aj }); const k = .5 + .5 * Math.sin(T * 6); ikon('bicara', 860 + k * 14, 1200, 120, { age: aj - .2 }); } } };
// nama-akun: stempel "Arfiy World" + Adriy gembira (aturan §10). pada = saat stempel (bawaan: akhir kalimat pertama adegan - 0,15)
const _stempel = sp => sp.pada ? wkt(sp.pada, sp) : sp._ids.length > 1 ? LN[sp._ids[0]].t1 - .15 : LN[sp._ids[0]].t0 + .6;   // 1 kalimat: stempel cepat supaya tampil ≥ 2 s
TEMPLAT['nama-akun'] = { posisi: 'tengah', gambar(sp, t) { brandStamp(540, 620, t - _stempel(sp), TL.duration); },
  adriy: (sp, t) => { const st = _stempel(sp); return t < st ? 'curious' : { muka: 'happy', arms: [.6, 1.45 + .1 * Math.sin(T * 8)] }; } };
// kustom: gambar sendiri. gambar(t, a, sp) dengan a = umur sejak adegan mulai. Semua fungsi dasar.js/ikon() bisa dipakai
TEMPLAT.kustom = { gambar(sp, t) { sp.gambar(t, t - sp._a, sp); } };
// akhir: kartu penutup "Stay Curious, World!" (digambar dasar.js pada kalimat 'z')
TEMPLAT.akhir = { gambar() {}, tanpaTokoh: true };
// ======== TEMPLAT TAMBAHAN ========
const _muncul = (sp, it, i, jeda = .7, awal = .4) => it && it.pada != null ? wkt(it.pada, sp) : (sp.pada != null ? wkt(sp.pada, sp) : sp._a + awal) + i * jeda;
const _bungkus = (s, maks) => { const out = []; let b = ''; for (const w of String(s).split(' ')) { if ((b + ' ' + w).trim().length > maks && b) { out.push(b); b = w; } else b = (b + ' ' + w).trim(); } if (b) out.push(b); return out; };
function _hp(x, y, w, h, fn, a = 1) { const k = backOut(seg(a, 0, .35)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  GAYA.shape(rr(-w / 2, -h / 2, w, h, 46), '#22232B', 840, { lw: 5 }); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 32); ctx.fillStyle = '#F4F6FA'; ctx.fill(); ctx.clip(); fn(w - 32, h - 32); ctx.restore();
  ctx.fillStyle = '#22232B'; ctx.beginPath(); ctx.roundRect(-60, -h / 2 + 22, 120, 26, 13); ctx.fill(); ctx.restore(); }
// chat: percakapan di HP. pesan: [{dari: 'kiri'|'kanan', teks, pada}], nama (judul obrolan)
TEMPLAT.chat = { posisi: 'kiri', pose: 'pegang', gambar(sp, t) { const a = umur(sp.pada ?? 0, t);
  _hp(620, 900, 620, 880, (w, h) => { ctx.fillStyle = PAL.aksen2; ctx.fillRect(-w / 2, -h / 2, w, 120); teks(sp.nama || 'Chat', 0, -h / 2 + 78, 40, '#FFFFFF');
    let y = -h / 2 + 170; (sp.pesan || []).forEach((m, i) => { const am = t - _muncul(sp, m, i, 1.1, .5); if (am <= 0) return; const kanan = m.dari === 'kanan', baris = _bungkus(m.teks, 22), bh = 30 + baris.length * 44, bw = 380;
      const k = backOut(seg(am, 0, .3)); ctx.save(); ctx.translate(kanan ? w / 2 - 20 - bw / 2 : -w / 2 + 20 + bw / 2, y + bh / 2); ctx.scale(k, k);
      ctx.fillStyle = kanan ? mixh(PAL.baik, '#FFFFFF', .55) : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 22); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 2; ctx.stroke();
      baris.forEach((b, j) => teks(b, -bw / 2 + 22, -bh / 2 + 36 + j * 44, 34, '#22232B', { ax: 'left' })); ctx.restore(); y += bh + 22; }); }, a); } };
// notif: notifikasi menumpuk di layar kunci. notif: [{app, teks, ikon, pada}], jam: '23.47'
TEMPLAT.notif = { posisi: 'kiri', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? 0, t);
  _hp(620, 900, 620, 880, (w, h) => { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, mixh(PAL.aksen2, '#000000', .3)); g.addColorStop(1, mixh(PAL.aksen, '#000000', .45)); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
    teks(sp.jam || '07.00', 0, -h / 2 + 170, 110, '#FFFFFF');
    (sp.notif || []).forEach((n, i) => { const an = t - _muncul(sp, n, i, .6, .5); if (an <= 0) return; const y = -h / 2 + 300 + i * 124 + (1 - easeOut(seg(an, 0, .3))) * -60; ctx.save(); ctx.globalAlpha *= clamp(an / .2);
      ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 20, y, w - 40, 108, 24); ctx.fill(); if (n.ikon) ikon(n.ikon, -w / 2 + 76, y + 54, 64, { goyang: 0 });
      teks(n.app || '', -w / 2 + 126, y + 34, 26, '#6B7280', { ax: 'left' }); teks(_bungkus(n.teks, 24)[0], -w / 2 + 126, y + 72, 32, '#22232B', { ax: 'left' }); ctx.restore(); }); }, a); } };
// sebab: rantai sebab-akibat ke bawah. rantai: ['a', {teks, ikon, pada}, ...] (≤4)
TEMPLAT.sebab = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const R = sp.rantai.map(_item), n = R.length, gap = n > 3 ? 190 : 230, y0 = 760 - (n - 1) * gap / 2 + 40;
  R.forEach((it, i) => { const ai = t - _muncul(sp, it, i, 1), y = y0 + i * gap; if (ai <= 0) return;
    if (i > 0) { const k = seg(ai, 0, .3); GAYA.line([[480, y - gap + 70], [480, lerp(y - gap + 70, y - 62, k)]], 8, PAL.aksen, 850 + i); if (k >= 1) GAYA.shape([[462, y - 72], [498, y - 72], [480, y - 50]], PAL.aksen, 856 + i, {}); }
    if (it.ikon) ikon(it.ikon, 210, y, 100, { age: ai, goyang: 0 }); tag(it.teks, 500, y, 50, { age: ai, bg: i === n - 1 ? mixh(PAL.aksen3, '#FFFFFF', .4) : null, maxW: 620 }); }); } };
// proses: siklus melingkar. langkah: ['a','b','c','d'] (3–6), panah berputar
TEMPLAT.proses = { posisi: 'bawah', pose: 'jelaskan', gambar(sp, t) { const L = sp.langkah.map(_item), n = L.length, cx = 540, cy = 790, r = 300;
  L.forEach((it, i) => { const ai = t - _muncul(sp, it, i, .8), an = -Math.PI / 2 + i / n * TAU, x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r * .9; if (ai <= 0) return;
    const nx = -Math.PI / 2 + (i + 1) / n * TAU, k = seg(ai, .3, .8); if (k > 0) { const P = []; for (let j = 0; j <= 16; j++) { const u = lerp(an + .32, nx - .32, j / 16 * k); P.push([cx + Math.cos(u) * r, cy + Math.sin(u) * r * .9]); } GAYA.line(P, 7, PAL.aksen, 860 + i, .9);
      if (k >= 1) { const [ex, ey] = P.at(-1), [px, py] = P.at(-3), d = Math.atan2(ey - py, ex - px); GAYA.shape([[ex + Math.cos(d) * 18, ey + Math.sin(d) * 18], [ex + Math.cos(d + 2.3) * 18, ey + Math.sin(d + 2.3) * 18], [ex + Math.cos(d - 2.3) * 18, ey + Math.sin(d - 2.3) * 18]], PAL.aksen, 870 + i, {}); } }
    if (it.ikon) ikon(it.ikon, x, y - 50, 90, { age: ai, goyang: 0 }); tag(it.teks, x, it.ikon ? y + 30 : y, 42, { age: ai, bg: _warna(i) && mixh(_warna(i), '#FFFFFF', .5), maxW: 300 }); });
  if (sp.tengah) tag(sp.tengah, cx, cy, 52, { age: umur(sp.pada ?? 0, t) - .2, bare: true }); } };
// peringkat: top-N, dibuka dari bawah (juara terakhir). item: ['juara 1', 'juara 2', ...] urut dari #1
TEMPLAT.peringkat = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const L = sp.item.map(_item), n = L.length;
  L.forEach((it, i) => { const urut = n - 1 - i, ai = t - _muncul(sp, it, urut, 1.1), y = 520 + i * (n > 4 ? 140 : 170); if (ai <= 0) return;
    const k = easeOut(seg(ai, 0, .4)); ctx.save(); ctx.globalAlpha *= k; ctx.translate((1 - k) * -80, 0);
    const warna = ['#F2C14E', '#C9CED6', '#D08A4E'][i] || PAL.aksen2; GAYA.shape(ell(170, y, 52, 52, 30), warna, 880 + i, {}); teks('#' + (i + 1), 170, y + 4, 46, '#22232B');
    tag(it.teks, 560, y, i === 0 ? 58 : 50, { bg: i === 0 ? mixh('#F2C14E', '#FFFFFF', .5) : null, maxW: 640 }); if (it.ikon) ikon(it.ikon, 930, y, 90, { goyang: 0 }); ctx.restore();
    if (i === 0 && ai > .3) mark('sparkle', 170, y - 60, 22, ai - .3); }); } };
// sebelum-sesudah: atas = sebelum, bawah = sesudah. sebelum/sesudah: {judul, teks, ikon, warna}; pada = sesudah muncul
TEMPLAT['sebelum-sesudah'] = { posisi: 'kanan', pose: 'banding', gambar(sp, t) { const a1 = umur(0.3, t), a2 = umur(sp.pada ?? 1.5, t);
  [[sp.sebelum, 580, a1, sp.sebelum?.judul || 'SEBELUM', PAL.aksen], [sp.sesudah, 930, a2, sp.sesudah?.judul || 'SESUDAH', PAL.baik]].forEach(([d, y, a, jd, wc], i) => { if (!d || a <= 0) return;
    kartu(470, y, 720, 290, mixh(d.warna || wc, GAYA.card || '#FFFFFF', .6), a, () => { teks(jd, -320, -105, 38, mixh(wc, '#000000', .3), { ax: 'left' }); if (d.ikon) ikon(d.ikon, -250, 30, 150); tag(d.teks || '', 90, 30, 46, { bare: true, maxW: 420 }); }); });
  if (a2 > 0) { const k = backOut(seg(a2, .1, .4)); ctx.save(); ctx.translate(470, 755); ctx.scale(k, k); ctx.rotate(Math.PI / 2); ikon('panah', 0, 0, 80, { goyang: 0 }); ctx.restore(); } } };
// grafik: grafik batang sendiri (tanpa pustaka). data: [{label, nilai, warna}], satuan, sorot (indeks)
TEMPLAT.grafik = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const D = sp.data, n = D.length, maks = Math.max(...D.map(d => d.nilai)), a = umur(sp.pada ?? .3, t), x0 = 120, w = 840, y1 = 1100, hm = 520, bw = w / n * .62;
  if (a <= 0) return; GAYA.line([[x0 - 10, y1], [x0 + w, y1]], 6, PAL.teks, 890);
  D.forEach((d, i) => { const k = easeOut(seg(a, .1 + i * .15, .9 + i * .15)), h = hm * d.nilai / maks * k, x = x0 + (i + .5) * w / n, so = sp.sorot == null || sp.sorot === i;
    if (h > 2) GAYA.shape(rr(x - bw / 2, y1 - h, bw, h, Math.min(14, h / 2)), d.warna || (so ? PAL.aksen : mixh(PAL.aksen2, GAYA.card || '#FFFFFF', .4)), 891 + i, {});
    teks((d.nilai * k).toLocaleString('id-ID', { maximumFractionDigits: sp.desimal ?? 0 }) + (sp.satuan || ''), x, y1 - h - 34, 40, PAL.teks); teks(d.label, x, y1 + 40, 34, PAL.teks); }); } };
// kutipan: kartu kutipan. teks, sumber (wajib bila kutipan nyata)
TEMPLAT.kutipan = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .3, t);
  kartu(540, 780, 860, 600, GAYA.card, a, () => { teks('“', -340, -200, 220, PAL.aksen); tag(sp.teks, 0, -10, 56, { bare: true, maxW: 700 }); if (sp.sumber) teks('— ' + sp.sumber, 330, 230, 36, mixh(PAL.teks, '#888888', .3), { ax: 'right' }); }); } };
// checklist: kotak centang terisi satu per satu. item: ['a', {teks, silang: true, pada}]
TEMPLAT.checklist = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const L = sp.item.map(_item);
  L.forEach((it, i) => { const ai = t - _muncul(sp, it, i, .8), y = 560 + i * (L.length > 4 ? 130 : 160); if (ai <= -.4) return;
    ctx.save(); ctx.globalAlpha *= clamp((ai + .4) / .3); GAYA.shape(rr(130, y - 38, 76, 76, 14), '#FFFFFF', 900 + i, { lw: 5 });
    if (ai > 0) { const k = seg(ai, 0, .3); if (it.silang) { GAYA.line([[146, y - 22], [lerp(146, 190, k), lerp(y - 22, y + 22, k)]], 10, PAL.aksen, 910 + i); if (k >= 1) GAYA.line([[190, y - 22], [146, y + 22]], 10, PAL.aksen, 920 + i); }
      else GAYA.line([[144, y], [160, y + 18], [lerp(160, 196, k), lerp(y + 18, y - 26, k)]], 10, PAL.baik, 930 + i); }
    tag(it.teks, 560, y, 50, { maxW: 640, bg: ai > 0 && it.silang ? mixh(PAL.aksen, '#FFFFFF', .7) : null }); ctx.restore(); }); } };
// skala: perbandingan ukuran (lingkaran sebanding luas). item: [{label, nilai, ikon, warna}]
TEMPLAT.skala = { posisi: 'kanan', pose: 'banding', gambar(sp, t) { const L = sp.item.map(_item), maks = Math.max(...L.map(d => d.nilai)), n = L.length, a = umur(sp.pada ?? .3, t); let x = 120;
  const rr_ = L.map(d => 210 * Math.sqrt(d.nilai / maks)), tot = rr_.reduce((s, r) => s + r * 2, 0) + (n - 1) * 30, sk = Math.min(1, 860 / tot); x = 540 - tot * sk / 2;
  L.forEach((d, i) => { const r = rr_[i] * sk, ai = a - i * .5, k = backOut(seg(ai, 0, .5)), cx = x + r, cy = 980 - r; x += r * 2 + 30 * sk; if (ai <= 0) return;
    GAYA.shape(ell(cx, cy, r * k, r * k, 40), d.warna || _warna(i), 940 + i, {}); if (d.ikon && r > 40) ikon(d.ikon, cx, cy, r * 1.1 * k, { goyang: 0 }); tag(d.label, cx, 1050 + (i % 2) * 70, 40, { age: ai - .2, maxW: 300 }); }); } };
// hitung-mundur: 3, 2, 1 besar. dari = 3, lalu teks akhir (mis. 'MULAI!')
TEMPLAT['hitung-mundur'] = { posisi: 'kanan', pose: 'angkat', gambar(sp, t) { const a = umur(sp.pada ?? .3, t), n = sp.dari ?? 3, per = sp.jeda ?? .8; if (a <= 0) return;
  const i = Math.floor(a / per), f = (a % per) / per, s = i < n ? String(n - i) : (sp.akhir || 'GO!'), k = i < n ? backOut(seg(f, 0, .4)) * (1 - .15 * f) : backOut(seg(a - n * per, 0, .3));
  ctx.save(); ctx.translate(540, 780); ctx.scale(k, k); GAYA.shape(ell(0, 0, 230, 230, 50), i < n ? _warna(i) : PAL.aksen, 950, {}); teks(s, 0, 10, s.length > 2 ? 110 : 240, '#FFFFFF', { garis: GAYA.ink }); ctx.restore(); } };
// kata-kunci: satu kata/frasa sangat besar (momen penekanan). teks, sub, warna
TEMPLAT['kata-kunci'] = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const k = backOut(seg(a, 0, .35)), s = sp.teks; ctx.font = `700 100px ${FONT}`; const uk = Math.min(230, 100 * 880 / ctx.measureText(s).width);
  ctx.save(); ctx.translate(540, 760); ctx.rotate(-.04); ctx.scale(k, k); ctx.fillStyle = rgba(sp.warna || PAL.aksen3, .7); ctx.font = `700 ${uk}px ${FONT}`; const w = ctx.measureText(s).width; ctx.fillRect(-w / 2 - 20, uk * .05, (w + 40) * seg(a, .3, .8), uk * .4);
  teks(s, 0, 0, uk, sp.warna || PAL.aksen, { garis: GAYA.ink }); ctx.restore(); if (sp.sub) tag(sp.sub, 540, 760 + uk * .9, 52, { age: a - .4 }); } };
// mitos-fakta: mitos dicoret, lalu fakta muncul. mitos, fakta, pada = fakta muncul
TEMPLAT['mitos-fakta'] = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a1 = umur(.3, t), a2 = umur(sp.pada ?? 1.6, t);
  kartu(470, 570, 720, 270, mixh(PAL.aksen, GAYA.card || '#FFFFFF', .7), a1, () => { teks('MITOS', -320, -95, 40, PAL.aksen, { ax: 'left' }); tag(sp.mitos, 0, 25, 48, { bare: true, maxW: 640 });
    if (a2 > 0) { const k = seg(a2, 0, .35); GAYA.line([[-310, 30], [lerp(-310, 310, k), 30 - 20 * k]], 12, PAL.aksen, 961); } });
  kartu(470, 910, 720, 300, mixh(PAL.baik, GAYA.card || '#FFFFFF', .6), a2, () => { teks('FAKTA', -320, -110, 40, mixh(PAL.baik, '#000000', .3), { ax: 'left' }); tag(sp.fakta, 0, 20, 50, { bare: true, maxW: 640 }); ikon('centang', 310, -110, 70, { goyang: 0 }); }); } };
// pro-kontra: dua kolom ✓ dan ✗. pro: [...], kontra: [...]
TEMPLAT['pro-kontra'] = { posisi: 'bawah', pose: 'banding', gambar(sp, t) { const kol = [[sp.pro || [], 290, 'centang', PAL.baik, sp.judulPro || 'Plus'], [sp.kontra || [], 790, 'silang', PAL.aksen, sp.judulKontra || 'Minus']];
  kol.forEach(([L, x, ik, wc, jd], c) => { const a0 = umur(.3, t) - c * .3; if (a0 <= 0) return; ikon(ik, x, 520, 100, { age: a0, goyang: 0 }); teks(jd, x, 610, 44, PAL.teks);
    L.map(_item).forEach((it, i) => { const ai = t - _muncul(sp, it, i + c * L.length, .6, .8); tag(it.teks, x, 720 + i * 120, 42, { age: ai, maxW: 430, bg: mixh(wc, '#FFFFFF', .75) }); }); }); } };
// zoom: kaca pembesar memperbesar ikon/gambar kecil. ikon | src, label
TEMPLAT.zoom = { posisi: 'kanan', pose: 'lihat', gambar(sp, t) { const a = umur(sp.pada ?? .3, t), k = ease(seg(a, .3, 1.3)), r = 230 * k, cx = 540, cy = 760;
  const isi = (s) => { if (sp.src && _GBR[sp.src]?.width) { const im = _GBR[sp.src], w = 160 * s; ctx.drawImage(im, cx - w / 2, cy - w * im.height / im.width / 2, w, w * im.height / im.width); } else ikon(sp.ikon || 'virus', cx, cy, 120 * s, { goyang: 0 }); };
  isi(1); if (r > 2) { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = GAYA.card || '#FFF'; ctx.fill(); ctx.clip(); isi(3.2); ctx.restore();
    GAYA.line(ell(cx, cy, r, r, 60).concat([[cx + r, cy]]), 14, GAYA.ink, 970); GAYA.line([[cx + r * .72, cy + r * .72], [cx + r * 1.25, cy + r * 1.25]], 30, GAYA.ink, 971); }
  if (sp.label) tag(sp.label, 540, 1080, 50, { age: a - 1.2 }); } };

// ======== ADEGAN KHAS GAYA SKILL (pustakanya dimuat otomatis, bisa dipakai dengan gaya apa pun) ========
const _BUTUH = { diorama: 'papercut', papan: 'papantulis', arsip: 'dokumenter', donat: 'infografis', piktogram: 'infografis', kinetik: 'kinetik', kolase: 'campuran' };
const _GLOBAL = { papercut: 'PC', papantulis: 'WB', dokumenter: 'DOK', infografis: 'IG', kinetik: 'KT', campuran: 'MM' };
// diorama (papercut): pemandangan kertas berlapis naik satu per satu. palet: senja|laut|hutan|malam|permen, isi: 'bukit'|'kota'|'ombak'|'gunung', teks (judul kertas besar)
TEMPLAT.diorama = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const pal0 = PC.palet(); PC.pakai(sp.palet || 'senja'); PC.langit(); const L = PC.palet().lapis, a = t - sp._a, kam = { x: -20 + 12 * a, y: 0, zoom: 1 + .015 * a };
  PC.lapisan(.05, kam, () => { PC.potong(PC.lingkaran(sp.isi === 'kota' ? 780 : 540, 760 - 200 * ease(seg(a, 0, 2)), 120), sp.palet === 'malam' ? '#FFF3CC' : '#FFF1C1', { dalam: .15 }); });
  PC.lapisan(.12, kam, () => PC.potong(PC.awan(260 + 10 * a, 560, 200, 1), '#FFFFFF', { dalam: .2 }));
  L.forEach((c, i) => { const d = (i + 1) / L.length, dy = PC.naik(seg(a, .1 + i * .15, .8 + i * .15), 700);
    PC.lapisan(d, kam, () => { const y = 930 + i * 120 + dy;
      if (sp.isi === 'kota' && i >= 2) PC.potong(PC.kota(y + 150, i * 9 + 2, { min: 160 - i * 25, maks: 420 - i * 70 }), c, { dalam: d, y0: 700 });
      else if (sp.isi === 'ombak') PC.potong(PC.ombak(y, 26 + i * 4, 260 + i * 60, t, 40 + i * 25, i + 1), c, { dalam: d, y0: y });
      else if (sp.isi === 'gunung' && i < 2) PC.potong(PC.gunung(300 + i * 480, y + 80, 700, 520 - i * 80, i + 1, true), c, { dalam: d, y0: y });
      else PC.potong(PC.bukit(y, 90 - i * 6, .8 + i * .25, i + 3, a * 8 * (i % 2 ? 1 : -1)), c, { dalam: d, y0: y }); }); });
  if (sp.teks) PC.teks(sp.teks, 540, 340, 130, { k: seg(a, .3, 1.5) }); PC.pakai(pal0); } };
// papan (whiteboard): ditulis & digambar tangan berurutan. isi: ['teks', {gambar: 'lampu'|'orang'|'grafik'|'centang'|'bintang'|'panah', warna}, ...]
TEMPLAT.papan = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) {
  sp._wb ??= WB.rencana(sp.isi.map((it, i) => { const y = 560 + i * 170; if (typeof it === 'string' || it.teks) return { teks: it.teks || it, x: 480, y, ukuran: i === 0 ? 70 : 56, warna: it.warna && WB.SPIDOL[it.warna] };
    const g = { lampu: () => WB.lampu(480, y, 1), orang: () => WB.orangLidi(480, y + 80, 1), grafik: () => WB.grafikNaik(230, y + 120, 500, 220), centang: () => WB.centang(480, y, 60), bintang: () => WB.bintang(480, y, 60), panah: () => WB.panah(260, y, 700, y, -.2) }[it.gambar];
    return { goresan: g ? g() : WB.lingkaran(480, y, 60), warna: WB.SPIDOL[it.warna || 'biru'], lebar: 9 }; }), { mulai: wkt(sp.pada ?? .2, sp), laju: sp.laju ?? 1500 });
  sp._wb(t); WB.tanganAktif(); } };
// arsip (dokumenter): film lama + Ken Burns pada gambar (src) + kartu tanggal + lower third. tahun, tempat, nama, peran, src, label ('ILUSTRASI')
TEMPLAT.arsip = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = t - sp._a, im = sp.src && _GBR[sp.src];
  ctx.save(); DOK.goyangGerbang(t); ctx.fillStyle = '#1C1712'; ctx.fillRect(0, 0, W, H);
  if (im && im.width) { const w = im.width, h = im.height, k = seg(t, sp._a, sp._b); DOK.kenBurns(im, [0, 0, w, h], [w * .2, h * .15, w * .6, h * .6], k, [0, 280, W, 1100]); }
  else if (sp.ikon) { ctx.save(); ctx.translate(540, 900); ctx.scale(1 + .05 * a, 1 + .05 * a); ikon(sp.ikon, 0, 0, 340, { goyang: 0 }); ctx.restore(); }
  DOK.filmLama(t, { kuat: .9 }); ctx.restore(); if (sp.label !== false) DOK.label(sp.label || 'ILUSTRASI');
  if (sp.tahun) DOK.kartuTanggal(sp.tahun, sp.tempat || '', { k: seg(a, .2, 2.4), y: 430 });
  if (sp.nama) DOK.lowerThird(sp.nama, sp.peran || '', { k: seg(a, 1, 1.8), keluar: seg(t, sp._b - .8, sp._b - .3) }); } };
// donat & piktogram (infografis)
const _igTema = () => IG.pakai(PAL.gelap ? 'gelap' : 'terang');
TEMPLAT.donat = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { _igTema(); IG.donat(sp.data, { cy: 800, k: seg(t, wkt(sp.pada ?? .2, sp), wkt(sp.pada ?? .2, sp) + 2), tengah: sp.tengah, sub: sp.sub }); if (sp.sumber) IG.sumber(sp.sumber, { k: 1 }); } };
TEMPLAT.piktogram = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { _igTema(); IG.piktogram(sp.total ?? 10, sp.isi, { y: 680, ukuran: sp.ukuran ?? 130, k: seg(t, wkt(sp.pada ?? .2, sp), wkt(sp.pada ?? .2, sp) + 2), warna: sp.warna || PAL.aksen, label: sp.label, ikon: sp.ikon }); if (sp.sumber) IG.sumber(sp.sumber, { k: 1 }); } };
// kinetik: kata-kata narasi muncul ikut suara (caption disembunyikan di adegan ini). mode: 'ganti'|'tumpuk'
TEMPLAT.kinetik = { posisi: 'kanan', pose: 'jelaskan', tanpaCaption: true, gambar(sp, t) { KT.tema({ teks: PAL.teks, aksen: PAL.aksen, aksen2: PAL.aksen2, sorot: PAL.aksen3, redup: mixh(PAL.teks, '#888888', .5) });
  KT.jalankan(sp._ids, t, { mode: sp.mode || 'ganti', gaya: sp.gaya, ukuran: sp.ukuran }); } };
// kolase (mixed media): judul huruf guntingan + kliping + cap. guntingan: ['BARIS 1', 'BARIS 2'], kliping, cap, capPada
TEMPLAT.kolase = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = t - sp._a, go = (id, s = 1) => MM.goyang(id, T, s);
  [].concat(sp.guntingan || []).forEach((s, i) => MM.guntingan(s, 540, 330 + i * 140, 88, { k: seg(a, .1 + i * .5, 1.3 + i * .5), id: 3 + i * 6 }));
  if (sp.kliping) { MM.kliping(520, 800 + go(11, 2), 760, 440, sp.kliping, 12, { rot: -.04 + go(12, .006), k: seg(a, .4, 1.1) }); MM.selotip(220, 600, 160, -.6, 13); MM.selotip(830, 600, 160, .55, 14); }
  if (sp.cap) MM.cap(sp.cap, 620, 900, { k: seg(t, wkt(sp.capPada ?? 1.5, sp), wkt(sp.capPada ?? 1.5, sp) + .6), ukuran: 86, rot: -.16 }); } };

// ======== OBJEK (aset hewan/benda), KUIS, DIALOG, GALERI ========
// objek: nama dari katalog (cari: python3 projects/_bersama/cari_objek.py <kata>), atau kata seperti 'kucing'. Butuh objek_peta.js.
function objekSrc(x) { if (!x || typeof OBJEK_PETA === 'undefined') return null; const q = String(x).toLowerCase().replace(/ /g, '_'), k = String(x).toLowerCase();
  const r = OBJEK_PETA.find(o => o[0] === q) || OBJEK_PETA.find(o => o[4].includes(k)) || OBJEK_PETA.find(o => o[0].includes(q));
  if (!r) { console.log('objek tidak ada di katalog: ' + x); return null; } return 'projects/karakter/aset/objek/' + r[1]; }
function gambarObjek(src, x, y, lebar, a = 1, o = {}) { const im = _GBR[src]; if (!im || !im.width || a <= 0) return; const w = lebar, h = w * im.height / im.width, k = backOut(seg(a, 0, .4));
  ctx.save(); ctx.translate(x, y + (o.ayun ?? 1) * Math.sin(T * 1.6 + x * .01) * 6); ctx.rotate((o.ayun ?? 1) * Math.sin(T * 1.1 + x) * .02); ctx.scale(k, k); ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore(); }
// kuis: pertanyaan pilihan ganda. tanya, pilihan: ['A','B','C'], jawab: indeks benar, pada = pilihan muncul, jawabPada = jawaban dibuka (ada hitung mundur sebelumnya)
TEMPLAT.kuis = { posisi: 'kanan', pose: 'tanya', gambar(sp, t) { const a = umur(sp.pada ?? .3, t), aj = umur(sp.jawabPada ?? 3.5, t), P = sp.pilihan || [];
  if (sp.tanya) tag(sp.tanya, 540, 520, 56, { age: umur(.1, t), maxW: 880, bg: mixh(PAL.aksen3, '#FFFFFF', .55) });
  P.forEach((s, i) => { const ai = a - i * .35; if (ai <= 0) return; const y = 700 + i * 150, benar = i === sp.jawab, buka = aj > 0;
    ctx.save(); ctx.globalAlpha *= buka && !benar ? lerp(1, .4, seg(aj, 0, .3)) : 1; const z = buka && benar ? 1 + .06 * backOut(seg(aj, 0, .3)) : 1; ctx.translate(470, y); ctx.scale(z, z); ctx.translate(-470, -y);
    kartu(470, y, 700, 120, buka && benar ? mixh(PAL.baik, '#FFFFFF', .45) : GAYA.card, ai, () => { GAYA.shape(ell(-290, 0, 38, 38, 24), _warna(i), 1000 + i, {}); teks('ABCD'[i], -290, 3, 44, '#FFFFFF'); tag(s, 40, 0, 46, { bare: true, maxW: 500 }); });
    if (buka) ikon(benar ? 'centang' : 'silang', 860, y, 80, { age: aj, goyang: 0 }); ctx.restore(); });
  const sisa = wkt(sp.jawabPada ?? 3.5, sp) - t; if (a > P.length * .35 && sisa > 0 && sisa < 3) { const k = sisa % 1; ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = PAL.aksen; ctx.beginPath(); ctx.arc(900, 400, 60, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.stroke(); ctx.restore(); teks(String(Math.ceil(sisa)), 900, 404, 60, PAL.teks); } } };
// dialog: ADRIY (kiri) mengobrol dengan lawan (kanan: objek/hewan, atau ikon). lawan: 'kucing' | {objek, ikon, nama}; bicara: [{siapa: 'adriy'|'lawan', teks, pada}]
TEMPLAT.dialog = { posisi: 'kiri', pose: 'jelaskan', gambar(sp, t) { const lw = typeof sp.lawan === 'string' ? { objek: sp.lawan } : (sp.lawan || {}), a0 = umur(.1, t);
  if (lw._src) gambarObjek(lw._src, 820, 1290, lw.lebar ?? 380, a0); else if (lw.ikon) ikon(lw.ikon, 820, 1300, 300, { age: a0 }); if (lw.nama) tag(lw.nama, 820, 1520, 40, { age: a0 - .2 });
  const B = sp.bicara || [], aktif = B.map((b, i) => t - _muncul(sp, b, i, 1.6, .4)).reduce((j, ab, i) => ab > 0 ? i : j, -1);
  B.forEach((b, i) => { const ab = t - _muncul(sp, b, i, 1.6, .4); if (ab <= 0 || i < aktif - 2) return; const kiri = b.siapa !== 'lawan', y = 520 + (i - Math.max(0, aktif - 2)) * 210;
    const k = backOut(seg(ab, 0, .3)); ctx.save(); ctx.globalAlpha *= i === aktif ? 1 : .55; ctx.translate(kiri ? 400 : 680, y); ctx.scale(k, k);
    const P = rr(-300, -80, 600, 160, 40), tx = kiri ? -150 : 150; P.splice(10, 0, [tx + 34, 80], [tx + (kiri ? -30 : 30), 132], [tx - 34, 80]); GAYA.shape(P, kiri ? GAYA.card : mixh(PAL.aksen2, '#FFFFFF', .6), 1010 + i, {});
    tag(b.teks, 0, 0, 44, { bare: true, maxW: 540 }); ctx.restore(); }); } };
// galeri: kisi gambar objek/ikon dengan label, muncul berurutan. item: [{objek|ikon|src, label, pada}] (≤6)
TEMPLAT.galeri = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const I = sp.item.map(_item), n = I.length, kol = n <= 2 ? n : n <= 4 ? 2 : 3, bar = Math.ceil(n / kol), cw = 900 / kol, ch = Math.min(320, 640 / bar);
  I.forEach((it, i) => { const ai = t - _muncul(sp, it, i, .6), x = 90 + cw * (i % kol + .5), y = 560 + ch * (Math.floor(i / kol) + .5); if (ai <= 0) return;
    kartu(x, y, cw - 30, ch - 30, GAYA.card, ai, () => { const ukur = Math.min(cw, ch) - 110; if (it._src) gambarObjek(it._src, 0, -20, ukur, 1, { ayun: 0 }); else if (it.ikon) ikon(it.ikon, 0, -20, ukur * .8, { goyang: 0 }); if (it.label) teks(it.label, 0, ch / 2 - 50, 34, GAYA.ink); }); }); } };

// ======== EFEK (tempel di adegan mana pun) ========
// efek: { 'h3': 'konfeti', 'h4+0.3': ['kilat', 'getar'] }   ·   cuaca: 'hujan' | 'salju' (sepanjang adegan)
// konfeti · kilat · getar · garis-cepat · ledakan · bintang · sorot (lampu sorot sampai akhir adegan) · freeze ("tunggu dulu!")
const EFEK = {
  konfeti(a) { if (a > 3) return; for (let i = 0; i < 70; i++) { const x = hash(i) * W + Math.sin(a * 3 + i) * 40, y = -40 + a * (380 + hash(i + 1) * 420) - hash(i + 2) * 300, r = a * 6 + i; if (y < -30 || y > H) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = [PAL.aksen, PAL.aksen2, PAL.aksen3, PAL.baik][i % 4]; ctx.globalAlpha = 1 - seg(a, 2.4, 3); ctx.fillRect(-9, -5, 18, 10); ctx.restore(); } },
  kilat(a) { if (a > .45) return; ctx.fillStyle = `rgba(255,255,255,${.85 * (1 - a / .45)})`; ctx.fillRect(0, 0, W, H); },
  'garis-cepat'(a) { if (a > .9) return; ctx.save(); ctx.globalAlpha = .55 * (1 - seg(a, .5, .9)); ctx.strokeStyle = GAYA.ink || '#222'; for (let i = 0; i < 60; i++) { const an = hash(i) * TAU, r0 = 330 + hash(i + 7) * 120 + (Math.floor(a * 12) % 2) * 20;
    ctx.lineWidth = 2 + hash(i + 3) * 6; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * r0, 860 + Math.sin(an) * r0); ctx.lineTo(540 + Math.cos(an) * 1300, 860 + Math.sin(an) * 1300); ctx.stroke(); } ctx.restore(); },
  ledakan(a) { if (a > 1) return; const k = backOut(seg(a, 0, .2)) * (1 - seg(a, .7, 1)); if (k <= 0) return; ctx.save(); ctx.translate(540, 800); ctx.scale(k, k); ctx.rotate(.1);
    GAYA.shape(star(0, 0, 460, 300, 14), PAL.aksen3, 1100, {}); GAYA.shape(star(0, 0, 320, 210, 12), PAL.aksen, 1101, {}); ctx.restore(); },
  bintang(a) { if (a > 1.4) return; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + hash(i), r = 120 + a * 320 * (.6 + .4 * hash(i + 2)), k = Math.sin(seg(a, 0, 1.4) * Math.PI);
    GAYA.shape(star(540 + Math.cos(an) * r, 800 + Math.sin(an) * r, 30 * k + 4, 10 * k + 2, 4, a * 3), PAL.aksen3, 1110 + i, { lw: 2 }); } },
  sorot(a) { const k = ease(seg(a, 0, .6)); if (k <= 0) return; const g = ctx.createRadialGradient(540, 820, 260, 540, 820, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${.7 * k})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  freeze(a) { if (a > 1.6) return; const k = 1 - seg(a, 1.2, 1.6); ctx.fillStyle = `rgba(40,30,20,${.35 * k})`; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 640); ctx.rotate(-.08); ctx.scale(backOut(seg(a, 0, .25)), backOut(seg(a, 0, .25)));
    GAYA.shape(rr(-300, -80, 600, 160, 20), PAL.aksen, 1120, {}); teks('TUNGGU DULU!', 0, 6, 76, '#FFFFFF', { garis: GAYA.ink }); ctx.restore(); },
  getar() {},   // ditangani lewat goyang kamera
};
const CUACA = {
  hujan(t) { ctx.save(); ctx.strokeStyle = 'rgba(120,160,210,0.55)'; ctx.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = (hash(i) * W + t * 120) % W, y = (hash(i + 5) * H + t * 1400) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 34); ctx.stroke(); } ctx.restore(); },
  salju(t) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 80; i++) { const x = (hash(i) * W + Math.sin(t + i) * 30) % W, y = (hash(i + 5) * H + t * (80 + hash(i) * 80)) % H; ctx.beginPath(); ctx.arc(x, y, 3 + hash(i + 2) * 5, 0, TAU); ctx.fill(); } ctx.restore(); },
};
const _efekDaftar = sp => sp.efek ? Object.entries(sp.efek).flatMap(([w, n]) => [].concat(n).map(nm => [wkt(w, sp), nm])) : [];
function _getar(sp, t) { let dx = 0, dy = 0; for (const [w, n] of _efekDaftar(sp)) if (n === 'getar') { const a = t - w; if (a > 0 && a < .6) { const k = (1 - a / .6) * 22; dx += Math.sin(a * 90) * k; dy += Math.cos(a * 77) * k; } } return [dx, dy]; }
function _efekAtas(sp, t) { if (sp.cuaca) CUACA[sp.cuaca](t); for (const [w, n] of _efekDaftar(sp)) { const a = t - w; if (a > 0 && EFEK[n] && n !== 'ledakan') EFEK[n](n === 'sorot' ? a : a); } }
function _efekBawah(sp, t) { for (const [w, n] of _efekDaftar(sp)) if (n === 'ledakan') { const a = t - w; if (a > 0) EFEK.ledakan(a); } }
const SFX_EFEK = { konfeti: ['kit:celebration/celebration-confetti.wav', .5], kilat: ['kit:cinematic-hits/cinematic-thunder-big.wav', .45], getar: ['kit:booms-and-bass/boom-hit-medium.wav', .5],
  'garis-cepat': ['kit:whooshes/whoosh-fast-hard.wav', .4], ledakan: ['kit:booms-and-bass/boom-drop-medium.wav', .6], bintang: ['kit:shimmers/shimmer-short-sparkle.wav', .4],
  sorot: ['kit:risers-and-fallers/riser-1s-soft.wav', .3], freeze: ['saya:musik_piringan_tergores.wav', .6] };

// ======== TEMPLAT DIAGRAM TAMBAHAN ========
// timbangan: membandingkan berat. kiri/kanan: {label, ikon | objek, berat}; pada = timbangan miring
TEMPLAT.timbangan = { posisi: 'kanan', pose: 'banding', gambar(sp, t) { const a = umur(sp.pada ?? 1, t), L = sp.kiri || {}, R = sp.kanan || {}, d = (R.berat ?? 1) - (L.berat ?? 1), sud = clamp(d / Math.max(L.berat ?? 1, R.berat ?? 1, 1), -1, 1) * .28 * backOut(seg(a, 0, .8));
  GAYA.shape([[540, 700], [480, 1150], [600, 1150]], mixh(PAL.teks, '#999999', .4), 1200, {}); GAYA.shape(rr(400, 1140, 280, 40, 10), mixh(PAL.teks, '#999999', .3), 1201, {});
  ctx.save(); ctx.translate(540, 700); ctx.rotate(sud); GAYA.line([[-340, 0], [340, 0]], 14, GAYA.ink, 1202);
  for (const [s, d2] of [[L, -1], [R, 1]]) { ctx.save(); ctx.translate(d2 * 320, 0); ctx.rotate(-sud); GAYA.line([[-90, 160], [0, 0], [90, 160]], 4, GAYA.ink, 1203 + d2); GAYA.shape(ell(0, 165, 120, 24, 30), PAL.aksen3, 1205 + d2, {});
    if (s._src) gambarObjek(s._src, 0, 90, 170, umur(.2, t), { ayun: 0 }); else if (s.ikon) ikon(s.ikon, 0, 100, 130, { age: umur(.2, t), goyang: 0 }); if (s.label) tag(s.label, 0, 250, 42, { age: umur(.4, t) }); ctx.restore(); } ctx.restore(); } };
// venn: dua lingkaran beririsan. kiri/kanan: {label, item: [...]}, tengah: [...] (irisan)
TEMPLAT.venn = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const k = backOut(seg(a, 0, .5));
  ctx.save(); ctx.globalAlpha *= .75; GAYA.shape(ell(390, 820, 280 * k, 280 * k, 50), PAL.aksen2, 1210, {}); GAYA.shape(ell(690, 820, 280 * k, 280 * k, 50), PAL.aksen, 1211, {}); ctx.restore();
  [[sp.kiri, 300], [sp.kanan, 780]].forEach(([d, x], i) => { if (!d) return; teks(d.label || '', x, 520, 46, PAL.teks); (d.item || []).forEach((s, j) => tag(s, x, 760 + j * 80, 36, { age: a - .5 - j * .3 - i * .2, bare: true })); });
  (sp.tengah || []).forEach((s, j) => tag(s, 540, 780 + j * 80, 36, { age: a - 1.4 - j * .3 })); } };
// piramida: tingkatan dari puncak ke dasar. tingkat: ['puncak', ..., 'dasar'] (muncul dari dasar)
TEMPLAT.piramida = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const L = sp.tingkat.map(_item), n = L.length, hT = 620 / n, top = 480;
  L.forEach((it, i) => { const ai = t - _muncul(sp, it, n - 1 - i, .6), y0 = top + i * hT, y1 = y0 + hT - 10, w0 = 80 + i * (760 / n), w1 = 80 + (i + 1) * (760 / n); if (ai <= 0) return;
    const k = easeOut(seg(ai, 0, .35)); ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 40); GAYA.shape([[500 - w0 / 2, y0], [500 + w0 / 2, y0], [500 + w1 / 2, y1], [500 - w1 / 2, y1]], it.warna || _warna(i), 1220 + i, {});
    tag(it.teks, 500, (y0 + y1) / 2, i === 0 ? 34 : 40, { bare: true, maxW: w1 - 40 }); ctx.restore(); }); } };
// tabel: perbandingan berbaris. kolom: ['', 'A', 'B'], isi: [['Harga', 'murah', 'mahal'], ...] ('✓'/'✗' jadi ikon), sorot: indeks kolom
TEMPLAT.tabel = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const K = sp.kolom || [], B = sp.isi || [], nk = K.length, cw = 900 / nk, rh = Math.min(130, 640 / (B.length + 1)), x0 = 90, y0 = 500;
  const a = umur(sp.pada ?? .3, t); if (a <= 0) return; if (sp.sorot != null) { ctx.fillStyle = rgba(PAL.aksen3, .35); ctx.fillRect(x0 + sp.sorot * cw, y0, cw, rh * (B.length + 1)); }
  K.forEach((s, j) => teks(s, x0 + (j + .5) * cw, y0 + rh / 2, 40, PAL.teks)); GAYA.line([[x0, y0 + rh], [x0 + 900, y0 + rh]], 5, PAL.teks, 1230);
  B.forEach((r, i) => { const ai = a - .4 - i * .5; if (ai <= 0) return; const y = y0 + (i + 1.5) * rh; ctx.save(); ctx.globalAlpha *= clamp(ai / .25);
    r.forEach((s, j) => { const v = String(s); if (v === '✓' || v === 'v') ikon('centang', x0 + (j + .5) * cw, y, 64, { goyang: 0 }); else if (v === '✗' || v === 'x') ikon('silang', x0 + (j + .5) * cw, y, 64, { goyang: 0 }); else teks(v, x0 + (j + .5) * cw, y, j === 0 ? 36 : 38, PAL.teks); });
    GAYA.line([[x0, y + rh / 2], [x0 + 900, y + rh / 2]], 2, PAL.teks, 1231 + i, .3); ctx.restore(); }); } };
// jam-24: lingkaran satu hari. segmen: [{dari: 22, sampai: 6, label: 'tidur', warna}], jarum: jam saat ini (opsional, berjalan)
TEMPLAT['jam-24'] = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .3, t), cx = 520, cy = 800, r = 290; if (a <= 0) return; const ang = h => -Math.PI / 2 + h / 24 * TAU;
  GAYA.shape(ell(cx, cy, r, r, 60), GAYA.card || '#FFF', 1240, {}); for (let h = 0; h < 24; h++) { const an = ang(h); GAYA.line([[cx + Math.cos(an) * (r - (h % 6 ? 16 : 34)), cy + Math.sin(an) * (r - (h % 6 ? 16 : 34))], [cx + Math.cos(an) * (r - 4), cy + Math.sin(an) * (r - 4)]], h % 6 ? 3 : 6, GAYA.ink, 1241 + h); if (h % 6 === 0) teks(String(h), cx + Math.cos(an) * (r - 70), cy + Math.sin(an) * (r - 70), 38, GAYA.ink); }
  (sp.segmen || []).forEach((s, i) => { const k = easeOut(seg(a, .3 + i * .5, 1.2 + i * .5)); if (k <= 0) return; const len = ((s.sampai - s.dari + 24) % 24) || 24, a0 = ang(s.dari), a1 = ang(s.dari + len * k);
    ctx.save(); ctx.lineWidth = 46; ctx.lineCap = 'butt'; ctx.strokeStyle = rgba(s.warna || _warna(i), .85); ctx.beginPath(); ctx.arc(cx, cy, r + 40, a0, a1); ctx.stroke(); ctx.restore();
    const am = ang(s.dari + len / 2); if (k >= 1 && s.label) tag(s.label, cx + Math.cos(am) * (r + 130), cy + Math.sin(am) * (r + 110), 38, { age: a - 1.2 - i * .5, maxW: 280 }); });
  if (sp.jarum != null) { const an = ang(sp.jarum + (sp.jalan ? (t - sp._a) * 2 : 0)); GAYA.line([[cx, cy], [cx + Math.cos(an) * (r - 60), cy + Math.sin(an) * (r - 60)]], 10, PAL.aksen, 1270); GAYA.shape(ell(cx, cy, 16, 16, 16), PAL.aksen, 1271, {}); } } };
// tubuh: siluet tubuh dengan bagian yang disorot. sorot: 'otak'|'mata'|'jantung'|'paru'|'perut'|'usus'|'tangan'|'kaki'|'tulang' (atau daftar), label
const _TITIK = { otak: [540, 430], mata: [540, 470], telinga: [600, 470], mulut: [540, 520], leher: [540, 590], jantung: [565, 730], paru: [540, 720], perut: [540, 860], usus: [540, 940], hati: [500, 830], ginjal: [540, 900],
  tangan: [330, 1000], kaki: [490, 1380], lutut: [490, 1220], tulang: [540, 1000], kulit: [700, 850] };
TEMPLAT.tubuh = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a = umur(.1, t), C = mixh(PAL.aksen2, GAYA.card || '#FFFFFF', .55);
  ctx.save(); ctx.translate(0, 60); ctx.globalAlpha *= clamp(a / .3); GAYA.shape(ell(540, 460, 90, 105, 30), C, 1280, {}); GAYA.shape(rr(510, 555, 60, 60, 10), C, 1281, {}); GAYA.shape([[420, 610], [660, 610], [640, 1080], [440, 1080]], C, 1282, {});
  GAYA.shape([[420, 620], [360, 640], [300, 1030], [350, 1040], [420, 720]], C, 1283, {}); GAYA.shape([[660, 620], [720, 640], [780, 1030], [730, 1040], [660, 720]], C, 1284, {});
  GAYA.shape([[445, 1070], [535, 1070], [520, 1460], [450, 1460]], C, 1285, {}); GAYA.shape([[545, 1070], [635, 1070], [630, 1460], [560, 1460]], C, 1286, {}); ctx.restore();
  [].concat(sp.sorot || []).forEach((nm, i) => { const p0 = _TITIK[nm]; if (!p0) return; const p = [p0[0], p0[1] + 60]; const ai = umur(sp.pada ?? .6, t) - i * .6; if (ai <= 0) return; const pul = 1 + .12 * Math.sin(T * 6);
    ctx.save(); ctx.globalAlpha *= clamp(ai / .3); const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 110 * pul); g.addColorStop(0, rgba(PAL.aksen, .85)); g.addColorStop(1, rgba(PAL.aksen, 0)); ctx.fillStyle = g; ctx.fillRect(p[0] - 120, p[1] - 120, 240, 240); ctx.restore();
    const lx = i % 2 ? 900 : 180, ly = Math.max(540, p[1] - 40); GAYA.line([[p[0], p[1]], [lx, ly]], 4, GAYA.ink, 1290 + i, clamp(ai / .3)); tag([].concat(sp.label || [])[i] || nm, lx, ly - 40, 40, { age: ai - .2, maxW: 300 }); }); } };
// meteran: jarum di busur 0–100 (hijau → kuning → merah). nilai, label, kiri/kanan (teks ujung)
TEMPLAT.meteran = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .3, t), cx = 540, cy = 980, r = 360; if (a <= 0) return;
  [[PAL.baik, 0, .4], [PAL.aksen3, .4, .7], [PAL.aksen, .7, 1]].forEach(([c, p0, p1], i) => { ctx.save(); ctx.lineWidth = 70; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI + p0 * Math.PI, Math.PI + p1 * Math.PI); ctx.stroke(); ctx.restore(); });
  const v = (sp.nilai ?? 50) / 100 * easeOut(seg(a, .3, 1.8)) + Math.sin(T * 9) * .004, an = Math.PI + v * Math.PI;
  GAYA.line([[cx, cy], [cx + Math.cos(an) * (r - 60), cy + Math.sin(an) * (r - 60)]], 14, GAYA.ink, 1300); GAYA.shape(ell(cx, cy, 30, 30, 20), GAYA.ink, 1301, {});
  if (sp.kiri) teks(sp.kiri, cx - r, cy + 70, 36, PAL.teks); if (sp.kanan) teks(sp.kanan, cx + r, cy + 70, 36, PAL.teks); if (sp.label) tag(sp.label, cx, cy + 140, 50, { age: a - 1.5 }); } };
// tangga: langkah naik menuju tujuan. langkah: ['a','b','c', ...] (≤5), tujuan (teks di puncak)
TEMPLAT.tangga = { posisi: 'kiri', pose: 'tunjukkan', gambar(sp, t) { const L = sp.langkah.map(_item), n = L.length, sw = 640 / n, sh = 540 / n;
  L.forEach((it, i) => { const ai = t - _muncul(sp, it, i, .7), x = 380 + i * sw, y = 1240 - (i + 1) * sh; if (ai <= 0) return; const k = easeOut(seg(ai, 0, .35));
    GAYA.shape(rr(x, y + (1 - k) * 60, sw, 1240 - y, 6), mixh(_warna(i), GAYA.card || '#FFFFFF', .3), 1310 + i, {}); tag(it.teks, x + sw / 2, y - 50, 34, { age: ai - .1, maxW: sw + 60 }); });
  if (sp.tujuan) { const at = t - _muncul(sp, null, n, .7); if (at > 0) { ikon('bendera', 380 + n * sw - 30, 1240 - n * sh - 150, 120, { age: at }); tag(sp.tujuan, 760, 1240 - n * sh - 270, 46, { age: at - .2 }); } } } };


// aplikasi: layar HP siap pakai. app: 'video-call'|'peta'|'keranjang'|'kalkulator'|'kalender'|'game'|'cuaca'|'galeri'|'timer'|'medsos'
//   kolom per app: video-call {nama} · peta {dari, ke} · keranjang {item: [{teks, harga}]} · kalkulator {angka, rumus} · kalender {tanggal: [5, 12], judulBulan}
//   game {nyawa: 0..1 di akhir, skor} · cuaca {suhu, kondisi: 'hujan'|'matahari'|'awan'} · galeri {jumlah} · timer {detik} · medsos {suka, teks}
TEMPLAT.aplikasi = { posisi: 'kiri', pose: 'pegang', gambar(sp, t) { const a = umur(sp.pada ?? 0, t), k = seg(t, sp._a + .4, sp._b - .3), H2 = 880, W2 = 620;
  _hp(640, 900, W2, H2, (w, h) => { const app = sp.app || 'medsos', T0 = (s, x, y, uk, c = '#22232B', ax = 'center') => teks(s, x, y, uk, c, { ax }), kepala = (judul, c) => { ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2, w, 120); T0(judul, 0, -h / 2 + 78, 38, '#FFFFFF'); };
    if (app === 'video-call') { ctx.fillStyle = '#1F2430'; ctx.fillRect(-w / 2, -h / 2, w, h); ikon('bicara', 0, -80, 220, { goyang: 0 }); T0(sp.nama || 'Ibu', 0, 120, 44, '#FFFFFF'); T0(Math.floor(a / 60) + ':' + String(Math.floor(a % 60)).padStart(2, '0'), 0, 175, 32, '#9AA3AD');
      ctx.fillStyle = '#E5484D'; ctx.beginPath(); ctx.arc(0, h / 2 - 110, 48, 0, TAU); ctx.fill(); ctx.fillStyle = '#3A4252'; ctx.beginPath(); ctx.roundRect(w / 2 - 170, -h / 2 + 140, 140, 200, 18); ctx.fill(); }
    else if (app === 'peta') { ctx.fillStyle = '#E8EEF2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 26; for (const [x1, y1, x2, y2] of [[-300, -200, 300, -150], [-120, -400, -60, 400], [-300, 150, 300, 220], [140, -400, 200, 400]]) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
      const R = [[-90, 300], [-80, 180], [170, 205], [160, -160], [180, -300]], n = Math.max(1, Math.floor(k * (R.length - 1) * 10) / 10); ctx.strokeStyle = PAL.aksen2; ctx.lineWidth = 12; ctx.beginPath(); R.forEach(([x, y], i) => { if (i <= n) i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
      ikon('lokasi', 180, -330, 90, { goyang: 0 }); kepala((sp.dari || 'Rumah') + ' → ' + (sp.ke || 'Sekolah'), PAL.aksen2); }
    else if (app === 'keranjang') { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-w / 2, -h / 2, w, h); kepala('Keranjang', '#F2763B'); let tot = 0; (sp.item || [{ teks: 'Kaos', harga: 79000 }, { teks: 'Sepatu', harga: 249000 }, { teks: 'Ongkir', harga: 10000 }]).forEach((it, i) => { if (k * 4 < i) return; tot += it.harga;
      T0(it.teks, -w / 2 + 40, -h / 2 + 200 + i * 110, 34, '#22232B', 'left'); T0('Rp' + it.harga.toLocaleString('id-ID'), w / 2 - 40, -h / 2 + 200 + i * 110, 34, '#F2763B', 'right'); });
      ctx.fillStyle = '#F2763B'; ctx.beginPath(); ctx.roundRect(-w / 2 + 30, h / 2 - 150, w - 60, 100, 20); ctx.fill(); T0('Bayar Rp' + tot.toLocaleString('id-ID'), 0, h / 2 - 96, 36, '#FFFFFF'); }
    else if (app === 'kalkulator') { ctx.fillStyle = '#1C1C1E'; ctx.fillRect(-w / 2, -h / 2, w, h); T0(sp.rumus || '', w / 2 - 40, -h / 2 + 120, 34, '#9AA3AD', 'right'); T0(Math.round((sp.angka ?? 1234) * easeOut(k)).toLocaleString('id-ID'), w / 2 - 40, -h / 2 + 220, 80, '#FFFFFF', 'right');
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = c === 3 ? '#FF9F0A' : '#3A3A3C'; ctx.beginPath(); ctx.arc(-w / 2 + 85 + c * 130, -h / 2 + 400 + r * 115, 50, 0, TAU); ctx.fill(); } }
    else if (app === 'kalender') { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-w / 2, -h / 2, w, h); kepala(sp.judulBulan || 'Desember', PAL.aksen); const tg = sp.tanggal || [5, 12, 25];
      for (let d = 1; d <= 31; d++) { const c = (d - 1) % 7, r = Math.floor((d - 1) / 7), x = -w / 2 + 60 + c * 80, y = -h / 2 + 200 + r * 95, on = tg.includes(d) && k * 31 > d / 2; if (on) { ctx.fillStyle = rgba(PAL.aksen, .85); ctx.beginPath(); ctx.arc(x, y, 34, 0, TAU); ctx.fill(); } T0(String(d), x, y + 2, 30, on ? '#FFFFFF' : '#22232B'); } }
    else if (app === 'game') { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#2A1F4A'); g.addColorStop(1, '#3B2C6B'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); const ny = lerp(1, sp.nyawa ?? .15, k);
      ctx.fillStyle = '#16121F'; ctx.fillRect(-w / 2 + 30, -h / 2 + 80, w - 60, 40); ctx.fillStyle = ny < .3 ? '#FF4B4B' : '#6EE06A'; ctx.fillRect(-w / 2 + 34, -h / 2 + 84, (w - 68) * ny, 32); T0('SKOR ' + Math.round((sp.skor ?? 9999) * k), 0, -h / 2 + 180, 40, '#FFD23F');
      ikon('roket', Math.sin(T * 2) * 120, 60, 200, { goyang: 0 }); if (ny < .3) T0('GAME OVER?', 0, 280, 54, '#FF4B4B'); }
    else if (app === 'cuaca') { const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#4FA3E0'); g.addColorStop(1, '#9ED8F0'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h);
      ikon(sp.kondisi === 'hujan' ? 'hujan' : sp.kondisi === 'awan' ? 'awan' : 'matahari', 0, -160, 260, { goyang: 0 }); T0(Math.round((sp.suhu ?? 34) * easeOut(k)) + '°', 0, 120, 140, '#FFFFFF'); T0(sp.kota || 'Jakarta', 0, 230, 40, '#FFFFFF'); }
    else if (app === 'galeri') { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-w / 2, -h / 2, w, h); kepala('Galeri · ' + (sp.jumlah ?? 2391) + ' foto', '#3C4350'); for (let i = 0; i < 18; i++) { if (k * 18 < i) break; ctx.fillStyle = _warna(i); ctx.fillRect(-w / 2 + 10 + (i % 3) * (w / 3), -h / 2 + 130 + Math.floor(i / 3) * 120, w / 3 - 10, 110); } }
    else if (app === 'timer') { ctx.fillStyle = '#111318'; ctx.fillRect(-w / 2, -h / 2, w, h); const tot = sp.detik ?? 60, sisa = Math.max(0, tot * (1 - k)); ctx.lineWidth = 26; ctx.strokeStyle = '#2B2F3A'; ctx.beginPath(); ctx.arc(0, -40, 210, 0, TAU); ctx.stroke();
      ctx.strokeStyle = PAL.aksen; ctx.beginPath(); ctx.arc(0, -40, 210, -Math.PI / 2, -Math.PI / 2 + TAU * sisa / tot); ctx.stroke(); T0(Math.floor(sisa / 60) + ':' + String(Math.floor(sisa % 60)).padStart(2, '0'), 0, -30, 100, '#FFFFFF'); }
    else { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = mixh(PAL.aksen2, '#FFFFFF', .4); ctx.fillRect(-w / 2, -h / 2 + 140, w, 440); ikon('kamera', 0, -h / 2 + 360, 180, { goyang: 0 });
      ikon('hati', -w / 2 + 70, h / 2 - 220, 70, { goyang: 0, warna: '#E5484D' }); T0(Math.round((sp.suka ?? 12500) * easeOut(k)).toLocaleString('id-ID') + ' suka', -w / 2 + 120, h / 2 - 218, 34, '#22232B', 'left'); T0(sp.teks || 'Liburan kemarin!', -w / 2 + 40, h / 2 - 140, 30, '#4B5563', 'left'); }
  }, a); } };

// ======== TEMPLAT GERAK CERITA (benda/ikon bisa 'objek' dari katalog atau 'ikon') ========
const _benda = it => typeof it === 'string' ? { ikon: IKON[it] ? it : undefined, objek: IKON[it] ? undefined : it, teks: it } : it;
function gambarBenda(it, x, y, uk, a = 1, o = {}) { if (!it) return; if (it._src) gambarObjek(it._src, x, y, uk, a, { ayun: 0 }); else if (it.ikon) ikon(it.ikon, x, y, uk * .9, { age: a, goyang: 0, warna: it.warna }); else if (it.teks) tag(it.teks, x, y, Math.min(60, uk / 3), { age: a }); }
// transformasi: A berubah jadi B (kilau di tengah). dari/ke: {objek|ikon, label}; pada = saat berubah
TEMPLAT.transformasi = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const a = umur(sp.pada ?? 1.2, t), A = sp.dari, B = sp.ke, k = seg(a, -.25, .25);
  if (k < 1) { ctx.save(); ctx.translate(540, 780); const s = 1 - easeIn(clamp(k * 2 - .0)); ctx.scale(Math.max(.01, 1 - k), Math.max(.01, 1 - k)); ctx.rotate(k * 2); ctx.translate(-540, -780); gambarBenda(A, 540, 780, 380, umur(.1, t)); ctx.restore(); if (A?.label && k <= 0) tag(A.label, 540, 1060, 48, { age: umur(.3, t) }); }
  if (a > -.05) { EFEK.bintang(a + .1); const kb = backOut(seg(a, 0, .4)); ctx.save(); ctx.translate(540, 780); ctx.scale(kb, kb); ctx.translate(-540, -780); gambarBenda(B, 540, 780, 380); ctx.restore(); if (B?.label) tag(B.label, 540, 1060, 48, { age: a - .3 }); } } };
// perjalanan: benda bergerak menempuh rute bertitik (makanan lewat tubuh, paket dari gudang ke rumah). benda, titik: [[x,y],...], label: ['awal', ..., 'akhir']
TEMPLAT.perjalanan = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const P = sp.titik || [[160, 560], [540, 640], [300, 900], [700, 1000], [880, 760]], k = ease(seg(t, wkt(sp.pada ?? .4, sp), sp._b - .4)), n = P.length - 1, L = sp.label || [];
  ctx.save(); ctx.setLineDash([16, 14]); GAYA.line(P, 6, PAL.teks, 1600, .5); ctx.restore(); P.forEach(([x, y], i) => { GAYA.shape(ell(x, y, 18, 18, 16), i / n <= k + .001 ? PAL.aksen : GAYA.card || '#FFF', 1601 + i, {}); if (L[i]) tag(L[i], x, y - 60, 36, { age: (k * n - i) + .5, maxW: 260 }); });
  const j = Math.min(n - 1, Math.floor(k * n)), f = k * n - j, x = lerp(P[j][0], P[j + 1][0], f), y = lerp(P[j][1], P[j + 1][1], f); gambarBenda(sp._bendaS || { ikon: 'hadiah' }, x, y - 10 + Math.sin(T * 8) * 4, 140); } };
// hitung-objek: benda muncul satu per satu sampai jumlah (≤ 20), angka ikut menghitung. benda, jumlah, label
TEMPLAT['hitung-objek'] = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const N = Math.min(20, sp.jumlah ?? 10), kol = N <= 6 ? 3 : N <= 12 ? 4 : 5, uk = kol === 3 ? 200 : kol === 4 ? 160 : 130, a = umur(sp.pada ?? .3, t), jeda = Math.min(.35, (sp._b - sp._a - 1.5) / N);
  let ada = 0; for (let i = 0; i < N; i++) { const ai = a - i * jeda; if (ai <= 0) continue; ada++; const x = 540 + ((i % kol) - (kol - 1) / 2) * (uk + 20), y = 560 + Math.floor(i / kol) * (uk + 20); gambarBenda(sp._bendaS || { ikon: 'koin' }, x, y, uk, ai); }
  teks(String(ada), 900, 400, 110, PAL.aksen, { garis: GAYA.ink }); if (sp.label) tag(sp.label, 540, 1120, 48, { age: a - N * jeda }); } };
// tumpukan: benda bertumpuk makin tinggi (gula dalam soda, uang tabungan). benda, jumlah, label, labelAtas
TEMPLAT.tumpukan = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const N = Math.min(14, sp.jumlah ?? 8), a = umur(sp.pada ?? .3, t), jeda = Math.min(.4, (sp._b - sp._a - 1.5) / N), uk = 150;
  let top = 1250; for (let i = 0; i < N; i++) { const ai = a - i * jeda; if (ai <= 0) break; const yy = 1250 - i * uk * .62, jat = 1 - easeOut(seg(ai, 0, .35)); top = yy; ctx.save(); ctx.translate((hash(i) - .5) * 30, -jat * 600); gambarBenda(sp._bendaS || { ikon: 'koin' }, 440, yy, uk, 1); ctx.restore(); }
  if (sp.labelAtas && a > N * jeda) tag(sp.labelAtas, 440, top - 140, 50, { age: a - N * jeda }); if (sp.label) tag(sp.label, 440, 1320, 44, { age: a - .3 }); } };
// peta-pikiran: pusat + cabang yang tumbuh. pusat, cabang: ['a', {teks, ikon}] (≤ 6)
TEMPLAT['peta-pikiran'] = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const C = (sp.cabang || []).map(_item), n = C.length, cx = 450, cy = 780, a = umur(sp.pada ?? .3, t);
  C.forEach((c, i) => { const an = -Math.PI / 2 + i / n * TAU, ai = a - .4 - i * .45, k = easeOut(seg(ai, 0, .4)), x = cx + Math.cos(an) * 300, y = cy + Math.sin(an) * 290; if (ai <= 0) return;
    const P = []; for (let j = 0; j <= 12; j++) { const u = j / 12 * k; P.push([lerp(cx, x, u) + Math.sin(u * Math.PI) * 30 * (i % 2 ? 1 : -1), lerp(cy, y, u)]); } GAYA.line(P, 7, _warna(i), 1620 + i);
    if (k >= 1) { if (c.ikon) ikon(c.ikon, x, y - 60, 90, { age: ai - .4, goyang: 0 }); tag(c.teks, x, c.ikon ? y + 20 : y, 40, { age: ai - .4, bg: mixh(_warna(i), '#FFFFFF', .6), maxW: 280 }); } });
  if (a > 0) { const k = backOut(seg(a, 0, .4)); ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); GAYA.shape(ell(0, 0, 130, 100, 40), PAL.aksen3, 1640, {}); tag(sp.pusat || '?', 0, 0, 46, { bare: true, maxW: 220 }); ctx.restore(); } } };
// kartu-balik: kartu dibalik membuka jawaban. depan, belakang (teks), ikonDepan/ikonBelakang, pada = saat dibalik
TEMPLAT['kartu-balik'] = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a = umur(sp.pada ?? 1.5, t), k = seg(a, 0, .5), sx = Math.abs(Math.cos(k * Math.PI)), depan = k < .5;
  ctx.save(); ctx.translate(460, 790); ctx.scale(Math.max(.02, sx), 1); GAYA.shape(rr(-280, -360, 560, 720, 40), depan ? PAL.aksen2 : GAYA.card || '#FFFFFF', 1650, {});
  if (depan) { ikon(sp.ikonDepan || 'tanya', 0, -80, 260, { goyang: 0 }); tag(sp.depan || 'Tebak dulu!', 0, 220, 48, { bare: true, maxW: 520, col: '#FFFFFF' }); } else { if (sp.ikonBelakang) ikon(sp.ikonBelakang, 0, -140, 220, { goyang: 0 }); tag(sp.belakang || '', 0, sp.ikonBelakang ? 160 : 0, 56, { bare: true, maxW: 520 }); }
  ctx.restore(); if (!depan && k >= 1) EFEK.bintang(a - .5); } };
// roda-putar: roda keberuntungan berputar lalu berhenti di pilihan. pilihan: ['a','b',...] (3–8), hasil: indeks, pada
TEMPLAT['roda-putar'] = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const P = sp.pilihan || ['A', 'B', 'C', 'D'], n = P.length, a = umur(sp.pada ?? .3, t), dur = sp.lama ?? 2.6, h = sp.hasil ?? 0, cx = 500, cy = 820, r = 330;
  const akhir = -Math.PI / 2 - (h + .5) / n * TAU + 6 * TAU, rot = akhir * easeOut(seg(a, 0, dur));
  P.forEach((s, i) => { const a0 = rot + i / n * TAU, a1 = a0 + TAU / n; ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a1); ctx.closePath(); ctx.fillStyle = _warna(i); ctx.fill(); ctx.strokeStyle = GAYA.ink; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    const am = (a0 + a1) / 2; ctx.save(); ctx.translate(cx + Math.cos(am) * r * .62, cy + Math.sin(am) * r * .62); ctx.rotate(am); teks(s, 0, 0, n > 6 ? 30 : 38, '#FFFFFF', { garis: GAYA.ink }); ctx.restore(); });
  GAYA.shape(ell(cx, cy, 40, 40, 20), GAYA.card || '#FFF', 1660, {}); GAYA.shape([[cx - 30, cy - r - 60], [cx + 30, cy - r - 60], [cx, cy - r + 10]], PAL.aksen, 1661, {});
  if (a > dur) { tag(P[h], cx, cy + r + 90, 60, { age: a - dur, bg: mixh(PAL.aksen3, '#FFFFFF', .4) }); EFEK.bintang(a - dur); } } };
// balapan: batang berlomba, pemenang di depan. peserta: [{teks, nilai, ikon|objek}] (≤ 5), satuan
TEMPLAT.balapan = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const R = (sp.peserta || []).map(_item), maks = Math.max(...R.map(r => r.nilai || 1)), a = umur(sp.pada ?? .3, t), k = easeOut(seg(a, 0, sp.lama ?? 2.4)), y0 = 560;
  R.forEach((r, i) => { const y = y0 + i * 150, w = 640 * (r.nilai || 1) / maks * k; GAYA.line([[120, y + 40], [860, y + 40]], 3, PAL.teks, 1670 + i, .3); GAYA.shape(rr(120, y - 30, Math.max(12, w), 60, 30), _warna(i), 1680 + i, {});
    gambarBenda(r._src ? r : { ikon: r.ikon || 'roket' }, 120 + w + 60, y, 110); tag(r.teks, 210, y - 70, 34, { bare: true, maxW: 400 }); if (k > .98) teks((r.nilai).toLocaleString('id-ID') + (sp.satuan || ''), 120 + w + 150, y, 34, PAL.teks, { ax: 'left' }); });
  if (k > .98) { const iw = R.reduce((b, r, i) => r.nilai > R[b].nilai ? i : b, 0); ikon('piala', 940, y0 + iw * 150, 100, { age: a - (sp.lama ?? 2.4), goyang: 0 }); } } };
// grafik-garis: garis tergambar dari kiri ke kanan. data: [nilai...], label: ['2010', ...] (opsional), satuan, sorot: indeks titik
TEMPLAT['grafik-garis'] = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const D = sp.data || [1, 3, 2, 5, 4, 8], n = D.length, mn = Math.min(0, ...D), mx = Math.max(...D), x0 = 130, x1 = 900, y0 = 1100, y1 = 560, a = umur(sp.pada ?? .3, t), k = ease(seg(a, 0, sp.lama ?? 2));
  GAYA.line([[x0, y1 - 20], [x0, y0], [x1 + 20, y0]], 5, PAL.teks, 1690); const Pt = D.map((v, i) => [lerp(x0, x1, i / (n - 1)), lerp(y0, y1, (v - mn) / (mx - mn || 1))]);
  const m = k * (n - 1), j = Math.floor(m), P = Pt.slice(0, j + 1); if (j < n - 1) P.push([lerp(Pt[j][0], Pt[j + 1][0], m - j), lerp(Pt[j][1], Pt[j + 1][1], m - j)]); if (P.length > 1) GAYA.line(P, 10, PAL.aksen, 1691);
  Pt.forEach(([x, y], i) => { if (i > m + .01) return; GAYA.shape(ell(x, y, 14, 14, 12), sp.sorot === i ? PAL.aksen3 : PAL.aksen, 1692 + i, {}); if (sp.label?.[i]) teks(sp.label[i], x, y0 + 45, 30, PAL.teks); });
  if (k >= 1) { const [x, y] = Pt[sp.sorot ?? n - 1]; tag(D[sp.sorot ?? n - 1].toLocaleString('id-ID') + (sp.satuan || ''), x, y - 70, 44, { age: a - (sp.lama ?? 2) }); } } };
// rantai-makanan: siklus/rantai gambar objek dengan panah (rumput → belalang → katak → ular). urutan: ['objek'/{objek, label}], melingkar: true|false
TEMPLAT['rantai-makanan'] = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const U = sp._urutan || [], n = U.length, ling = sp.melingkar, a = umur(sp.pada ?? .3, t);
  const pos = U.map((_, i) => ling ? [500 + Math.cos(-Math.PI / 2 + i / n * TAU) * 300, 800 + Math.sin(-Math.PI / 2 + i / n * TAU) * 300] : [500, 520 + i * (680 / Math.max(1, n - 1))]);
  U.forEach((u, i) => { const ai = a - i * .7; if (ai <= 0) return; const [x, y] = pos[i]; gambarBenda(u, x, y, ling ? 190 : Math.min(200, 600 / n), ai); if (u.label) tag(u.label, x + (ling ? 0 : 230), y + (ling ? 110 : 0), 36, { age: ai - .2 });
    if (i < n - 1 || ling) { const [x2, y2] = pos[(i + 1) % n], k = seg(ai, .3, .7); if (k > 0) { const sx = lerp(x, x2, .3), sy = lerp(y, y2, .3), ex = lerp(x, x2, .3 + .4 * k), ey = lerp(y, y2, .3 + .4 * k); GAYA.line([[sx, sy], [ex, ey]], 7, PAL.aksen, 1700 + i); if (k >= 1) { const d = Math.atan2(y2 - y, x2 - x); GAYA.shape([[ex + Math.cos(d) * 22, ey + Math.sin(d) * 22], [ex + Math.cos(d + 2.4) * 22, ey + Math.sin(d + 2.4) * 22], [ex + Math.cos(d - 2.4) * 22, ey + Math.sin(d - 2.4) * 22]], PAL.aksen, 1710 + i, {}); } } } }); } };

// ======== GAYA CAPTION (narasi di bawah). ADEGAN([...], { caption: 'karaoke' }) atau per adegan: caption: 'besar' ========
// kotak (bawaan) · karaoke (kata menyala ikut suara) · besar (teks tebal bergaris, tanpa kotak) · gelembung (balon bicara ke ADRIY) · minimal (teks + bayangan)
let _CAPTION_UMUM = 'kotak';
const _capAsli = caption;
caption = function (t) {
  if (!TL || window.TANPA_CAPTION) return; const sp = _SPEK_AKTIF.find(x => t >= x._a && t < x._b), g = (sp && sp.caption) || _CAPTION_UMUM;
  if (g === 'kotak' || g === false) return g === false ? undefined : _capAsli(t);
  const l = TL.lines.find(l => t >= l.t0 - .05 && t < l.t1 + .25 && l.cap); if (!l) return; const a = t - l.t0 + .05, out = 1 - seg(t, l.t1 + .05, l.t1 + .25);
  if (g === 'besar' || g === 'minimal') { ctx.save(); ctx.globalAlpha *= out * clamp(a / .15); const uk = g === 'besar' ? 64 : 50, { lines, widths, sp: spasi } = layout(l.cap, uk, 900); ctx.font = `700 ${uk}px ${FONT}`; ctx.textBaseline = 'middle';
    lines.forEach((ln, i) => { let x = 540 - widths[i] / 2; const y = 1440 - (lines.length - 1) * uk * .6 + i * uk * 1.2 + (g === 'besar' ? (1 - backOut(seg(a, 0, .25))) * 30 : 0);
      for (const w of ln) { if (g === 'besar') { ctx.lineJoin = 'round'; ctx.lineWidth = uk * .2; ctx.strokeStyle = '#111111'; ctx.strokeText(w.t, x, y); ctx.fillStyle = w.hi ? (PAL.aksen3 === '#FFFFFF' ? '#FFD23F' : PAL.aksen3) : '#FFFFFF'; }
        else { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillText(w.t, x + 3, y + 3); ctx.fillStyle = w.hi ? PAL.aksen : '#FFFFFF'; } ctx.fillText(w.t, x, y); x += w.w + spasi; } }); ctx.restore(); return; }
  if (g === 'karaoke') { const uk = 52, { lines, widths, sp: spasi } = layout(l.cap, uk, 820), semua = lines.flat(), tot = semua.reduce((s2, w) => s2 + w.t.length + 1, 0), dur = Math.max(.4, l.t1 - l.t0);
    const lh = uk * 1.2, bw = Math.max(...widths) + uk * .9, bh = lines.length * lh + uk * .55; ctx.save(); ctx.globalAlpha *= out; ctx.translate(540, 1440); ctx.scale(backOut(seg(a, 0, .2)), backOut(seg(a, 0, .2)));
    GAYA.shape(rr(-bw / 2, -bh / 2, bw, bh, 18), GAYA.card || '#FFF', 1950, { fill: .97, text: true }); ctx.font = `700 ${uk}px ${FONT}`; ctx.textBaseline = 'middle'; let cum = 0;
    lines.forEach((ln, i) => { let x = -widths[i] / 2; const y = (i - (lines.length - 1) / 2) * lh; for (const w of ln) { const t0w = l.t0 + dur * cum / tot, t1w = l.t0 + dur * (cum + w.t.length + 1) / tot; cum += w.t.length + 1;
      const now = t >= t0w && t < t1w, lewat = t >= t1w; if (now) { ctx.fillStyle = rgba(PAL.aksen3 === '#FFFFFF' ? PAL.aksen : PAL.aksen3, .75); ctx.fillRect(x - 6, y - uk * .45, w.w + 12, uk * .9); }
      ctx.fillStyle = GAYA.ink || '#222'; ctx.globalAlpha = (lewat || now ? 1 : .4) * out; ctx.fillText(w.t, x, y + (now ? -3 : 0)); x += w.w + spasi; } }); ctx.restore(); return; }
  if (g === 'gelembung') { const pos = sp ? (Array.isArray(sp.posisi) ? sp.posisi : (typeof POSISI_ORANG !== 'undefined' && ORANG() ? POSISI_ORANG : POSISI)[sp.posisi || (TEMPLAT[sp.pakai] || {}).posisi || 'bawah']) : [540, 1600];
    const tx = clamp(pos[0], 200, 880), { lines, widths } = layout(l.cap, 46, 760), bw = Math.max(...widths) + 60, bh = lines.length * 55 + 40, cx = 540, cy = 1430;
    ctx.save(); ctx.globalAlpha *= out; const k = backOut(seg(a, 0, .25)); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy);
    const P = rr(cx - bw / 2, cy - bh / 2, bw, bh, 30); P.splice(5, 0, [Math.min(cx + bw / 2 - 40, tx + 30), cy - bh / 2], [tx, cy - bh / 2 - 46], [Math.max(cx - bw / 2 + 40, tx - 30), cy - bh / 2]);
    GAYA.shape(P, GAYA.card || '#FFF', 1960, { fill: .97, text: true }); ctx.restore(); tag(l.cap, cx, cy, 46, { bare: true, age: a, maxW: 760, life: l.t1 + .3 - l.t0 }); return; }
  _capAsli(t);
};
// catatan sumber fakta (kecil, kiri bawah, di atas caption): sumber: 'NASA, 2023'
function _sumber(sp, t) { if (!sp.sumber) return; const a = t - sp._a; ctx.save(); ctx.globalAlpha = clamp(a / .4) * .9; ctx.font = `600 28px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const s = 'Sumber: ' + sp.sumber, w = ctx.measureText(s).width; ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(60, 1312, w + 28, 40, 12); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.fillText(s, 74, 1333); ctx.restore(); }
// ======== KARTU & PEMBUKA ========
// bab: kartu pergantian bagian ("BAGIAN 2 · Kenapa bisa begitu?"). no, teks, ikon
TEMPLAT.bab = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const a = t - sp._a, k = easeOut(seg(a, 0, .45));
  ctx.save(); ctx.translate((1 - k) * -W, 0); GAYA.shape([[0, 560], [W, 520], [W, 1000], [0, 1040]], PAL.aksen, 1970, {});
  if (sp.no != null) teks('BAGIAN ' + sp.no, 120, 640, 46, '#FFFFFF', { ax: 'left' }); tag(sp.teks || '', 500, 800, 70, { bare: true, maxW: 780, col: '#FFFFFF' }); if (sp.ikon) ikon(sp.ikon, 900, 650, 150, { age: a - .3, goyang: 0 }); ctx.restore(); } };
// stop: pembuka "STOP!" / peringatan besar bergetar (hook). teks (bawaan 'STOP!'), sub
TEMPLAT.stop = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? 0, t), k = a < .15 ? lerp(2.2, 1, a / .15) : 1 + .04 * Math.sin(a * 30) * Math.exp(-a * 3), sh = Math.sin(T * 60) * 6 * Math.exp(-a * 2);
  ctx.save(); ctx.translate(500 + sh, 760); ctx.scale(k, k); const P = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; P.push([Math.cos(an) * 280, Math.sin(an) * 280]); } GAYA.shape(P, '#D93A3A', 1980, { lw: 10 });
  L8: { ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; const Q = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; Q.push([Math.cos(an) * 250, Math.sin(an) * 250]); } ctx.stroke(pathOf(Q)); }
  teks(sp.teks || 'STOP!', 0, 8, (sp.teks || 'STOP!').length > 6 ? 90 : 140, '#FFFFFF'); ctx.restore(); if (sp.sub) tag(sp.sub, 500, 1120, 56, { age: a - .3 }); } };
// kejutan: angka/kata raksasa menghantam layar + ledakan di belakang (fakta paling mengejutkan). teks, sub
TEMPLAT.kejutan = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; EFEK.ledakan(Math.min(a, .6)); const k = a < .12 ? lerp(3, 1, easeIn(a / .12)) : 1 + .05 * Math.exp(-(a - .12) * 6) * Math.cos((a - .12) * 25);
  ctx.save(); ctx.translate(520, 780); ctx.rotate(-.06); ctx.scale(k, k); const s = String(sp.teks ?? '!'); ctx.font = `700 100px ${FONT}`; const uk = Math.min(260, 100 * 820 / ctx.measureText(s).width); teks(s, 0, 0, uk, '#FFFFFF', { garis: GAYA.ink }); ctx.restore();
  if (sp.sub) tag(sp.sub, 520, 1080, 54, { age: a - .3 }); } };
// belah: layar dibagi atas/bawah (dua tempat/keadaan). atas/bawah: { latar, objek|ikon, label, warna }, garis: 'vs' | 'panah' | null
TEMPLAT.belah = { posisi: 'kanan', pose: 'banding', gambar(sp, t) { const PN = [[sp.atas, 230, 860], [sp.bawah, 880, 1510]];
  PN.forEach(([d, y0, y1], i) => { if (!d) return; const a = t - sp._a - i * .4; if (a <= 0) return; const k = easeOut(seg(a, 0, .4)); ctx.save(); ctx.beginPath(); ctx.rect(i ? W * (1 - k) : -W * (1 - k), y0, W, y1 - y0); ctx.clip();
    if (d.latar) { ctx.save(); ctx.translate(0, y0 - 520); gambarLatar(d.latar, t, { redup: .1 }); ctx.restore(); } else { ctx.fillStyle = rgba(d.warna || _warna(i), .35); ctx.fillRect(0, y0, W, y1 - y0); }
    const cy = (y0 + y1) / 2; gambarBenda(d._b, 420, cy + 20, 300, a); if (d.label) tag(d.label, 420, y0 + 70, 50, { age: a - .2 }); ctx.restore(); });
  GAYA.line([[0, 870], [W, 870]], 10, GAYA.ink, 1990); if (sp.garis === 'vs') { GAYA.shape(ell(540, 870, 60, 60, 30), PAL.aksen, 1991, {}); teks('VS', 540, 874, 46, '#FFFFFF'); } else if (sp.garis === 'panah') ikon('panah', 540, 870, 120, { goyang: 0 }); } };

// ======== TOKOH PENDAMPING (aturan §15: boleh ada, TIDAK memakai baju bertulisan ADRIY) ========
// orangLain(x, y, tinggi, { jenis, muka, lengan, hadap }) · (x, y) = kaki. Digambar dengan GAYA aktif.
// jenis: anak remaja guru ibu bapak nenek dokter polisi koki pelajar teman-a teman-b · muka: senang kaget sedih marah bingung ngakak netral ngantuk · lengan: turun lambai angkat tunjuk
const ORANG_LAIN = {
  anak:    { kulit: '#F2C9A5', rambut: '#3B2A24', baju: '#5BA8E0', celana: '#3E5C76', skala: .72, rambutBentuk: 'pendek' },
  remaja:  { kulit: '#E8B48A', rambut: '#2A1E1A', baju: '#E0605A', celana: '#2B2F3A', skala: .92, rambutBentuk: 'jabrik' },
  guru:    { kulit: '#E0A97E', rambut: '#2A1E1A', baju: '#F2F2F2', celana: '#3B3F4A', skala: 1, rambutBentuk: 'rapi', kacamata: true, dasi: '#B33A3A' },
  ibu:     { kulit: '#E8B48A', rambut: '#6E8B5E', baju: '#C97B9B', celana: '#C97B9B', skala: .95, rambutBentuk: 'hijab', rok: true },
  bapak:   { kulit: '#C98F64', rambut: '#1E1A18', baju: '#3E7CB1', celana: '#3B3F4A', skala: 1.02, rambutBentuk: 'rapi', kumis: true },
  nenek:   { kulit: '#E3B08C', rambut: '#D9D9D9', baju: '#8E6BB0', celana: '#8E6BB0', skala: .86, rambutBentuk: 'sanggul', rok: true, kacamata: true },
  dokter:  { kulit: '#F2C9A5', rambut: '#2A1E1A', baju: '#FFFFFF', celana: '#5B8FC7', skala: 1, rambutBentuk: 'rapi', stetoskop: true },
  polisi:  { kulit: '#C98F64', rambut: '#1E1A18', baju: '#6B5A3E', celana: '#3B3226', skala: 1.02, rambutBentuk: 'topi', topi: '#3B3226' },
  koki:    { kulit: '#F2C9A5', rambut: '#2A1E1A', baju: '#FFFFFF', celana: '#2B2F3A', skala: 1, rambutBentuk: 'topi-koki' },
  pelajar: { kulit: '#E8B48A', rambut: '#2A1E1A', baju: '#FFFFFF', celana: '#C0392B', skala: .9, rambutBentuk: 'pendek', dasi: '#C0392B' },
  'teman-a': { kulit: '#F2C9A5', rambut: '#4A2E1E', baju: '#6DBE8A', celana: '#2B2F3A', skala: .98, rambutBentuk: 'panjang' },
  'teman-b': { kulit: '#C98F64', rambut: '#1E1A18', baju: '#F2C94C', celana: '#3E5C76', skala: 1, rambutBentuk: 'keriting' },
};
function orangLain(x, y, tinggi = 560, o = {}) {
  const J = ORANG_LAIN[o.jenis || 'teman-a'] || ORANG_LAIN['teman-a'], h = tinggi * J.skala, u = h / 100, S = GAYA.shape, Ln = GAYA.line, ink = GAYA.ink || '#222', id = 3000 + Math.round(x);
  const napas = Math.sin(T * 2.4 + x) * .6 * u, F = o.muka || 'senang', L = o.lengan || 'turun', hd = o.hadap === 'kiri' ? -1 : 1;
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.ellipse(0, 0, 18 * u, 3 * u, 0, 0, TAU); ctx.fill();
  // kaki & badan
  if (J.rok) S([[-13 * u, -46 * u], [13 * u, -46 * u], [17 * u, -2 * u], [-17 * u, -2 * u]], J.celana, id, {}); else for (const d of [-1, 1]) S(rr(d * 7 * u - 5 * u, -46 * u, 10 * u, 45 * u, 4 * u), J.celana, id + 1 + d, {});
  S(rr(-15 * u, -78 * u + napas, 30 * u, 36 * u, 9 * u), J.baju, id + 4, {});
  if (J.dasi) S([[-2.5 * u, -76 * u + napas], [2.5 * u, -76 * u + napas], [3.5 * u, -56 * u + napas], [0, -52 * u + napas], [-3.5 * u, -56 * u + napas]], J.dasi, id + 5, {});
  if (J.stetoskop) Ln(ell(0, -66 * u + napas, 9 * u, 10 * u, 20).slice(10, 21), 1.6 * u, '#3B3F4A', id + 6);
  // lengan: sudut dari arah bawah, ke luar badan (rad). turun · lambai (kanan melambai) · angkat (dua tangan ke atas) · tunjuk (kanan ke depan)
  const ay = Math.sin(T * 8) * .35, SUD = { turun: [.32, .32], lambai: [.32, 2.7 + ay], angkat: [2.6 + ay * .3, 2.6 - ay * .3], tunjuk: [.32, 1.6] }[L] || [.32, .32];
  [-1, 1].forEach((d, i) => { const th = SUD[d === hd ? 1 : 0], bx = d * 13 * u, by = -74 * u + napas, len = 30 * u, ex = bx + d * Math.sin(th) * len, ey2 = by + Math.cos(th) * len;
    Ln([[bx, by], [ex, ey2]], 7.5 * u, mixh(J.baju, '#000000', .12), id + 7 + i); S(ell(ex, ey2, 4.2 * u, 4.2 * u, 12), J.kulit, id + 9 + i, {}); });
  // kepala
  const ky = -92 * u + napas; S(rr(-4 * u, -80 * u + napas, 8 * u, 6 * u, 2 * u), J.kulit, id + 11, { line: false });
  if (J.rambutBentuk === 'hijab') S(ell(0, ky + u, 16 * u, 17 * u, 28), J.rambut, id + 12, {}); if (J.rambutBentuk === 'panjang') S(rr(-14 * u, ky - 10 * u, 28 * u, 30 * u, 10 * u), J.rambut, id + 13, {});
  S(ell(0, ky, 12 * u, 13 * u, 26), J.kulit, id + 14, {});
  const R = J.rambutBentuk; if (R === 'hijab') S([[-12 * u, ky - 4 * u], [0, ky - 14 * u], [12 * u, ky - 4 * u], [12 * u, ky - 9 * u], [0, ky - 17 * u], [-12 * u, ky - 9 * u]], J.rambut, id + 15, {});
  else if (R === 'sanggul') { S(ell(0, ky - 9 * u, 12 * u, 6 * u, 20), J.rambut, id + 15, {}); S(ell(0, ky - 17 * u, 6 * u, 5 * u, 14), J.rambut, id + 16, {}); }
  else if (R === 'topi') { S(rr(-13 * u, ky - 17 * u, 26 * u, 9 * u, 3 * u), J.topi, id + 15, {}); S(rr(-15 * u, ky - 9 * u, 30 * u, 3 * u, 1 * u), J.topi, id + 16, {}); }
  else if (R === 'topi-koki') { S(rr(-10 * u, ky - 26 * u, 20 * u, 16 * u, 6 * u), '#FFFFFF', id + 15, {}); S(ell(0, ky - 26 * u, 13 * u, 7 * u, 18), '#FFFFFF', id + 16, {}); }
  else if (R === 'jabrik') S([[-12 * u, ky - 4 * u], [-10 * u, ky - 16 * u], [-5 * u, ky - 11 * u], [0, ky - 19 * u], [5 * u, ky - 11 * u], [10 * u, ky - 16 * u], [12 * u, ky - 4 * u]], J.rambut, id + 15, {});
  else if (R === 'keriting') for (let k = 0; k < 7; k++) S(ell(-12 * u + k * 4 * u, ky - 10 * u - (k % 2) * 2 * u, 4.5 * u, 4.5 * u, 10), J.rambut, id + 15 + k, {});
  else S([[-12 * u, ky - 2 * u], [-11 * u, ky - 11 * u], [0, ky - 14 * u], [11 * u, ky - 11 * u], [12 * u, ky - 2 * u], [6 * u, ky - 8 * u], [-6 * u, ky - 8 * u]], J.rambut, id + 15, {});
  // wajah
  const kedip = ((T + x * .01) % 3.6) < .12, ey = ky + 1 * u;
  for (const d of [-1, 1]) { const ex = d * 4.5 * u + hd * u;
    if (F === 'ngakak' || F === 'senang' && false) Ln([[ex - 2 * u, ey], [ex, ey - 2 * u], [ex + 2 * u, ey]], 1.4 * u, ink, id + 30 + d);
    else if (F === 'ngantuk' || kedip) Ln([[ex - 2 * u, ey], [ex + 2 * u, ey]], 1.4 * u, ink, id + 30 + d);
    else { ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(ex, ey, (F === 'kaget' ? 2.2 : 1.6) * u, 0, TAU); ctx.fill(); }
    if (F === 'marah') Ln([[ex - 2.5 * u, ey - (d < 0 ? 4 : 2.5) * u], [ex + 2.5 * u, ey - (d < 0 ? 2.5 : 4) * u]], 1.3 * u, ink, id + 33 + d);
    if (F === 'sedih' || F === 'bingung') Ln([[ex - 2.5 * u, ey - (d < 0 ? 2.5 : 4) * u], [ex + 2.5 * u, ey - (d < 0 ? 4 : 2.5) * u]], 1.3 * u, ink, id + 33 + d); }
  if (J.kacamata) for (const d of [-1, 1]) Ln(ell(d * 4.5 * u + hd * u, ey, 3.2 * u, 3 * u, 16).concat([[d * 4.5 * u + hd * u + 3.2 * u, ey]]), 1 * u, '#3B3F4A', id + 36 + d);
  if (J.kumis) Ln([[-4 * u, ky + 6 * u], [0, ky + 5 * u], [4 * u, ky + 6 * u]], 1.8 * u, J.rambut, id + 38);
  const my = ky + 8 * u, mx = hd * u; ctx.save(); ctx.fillStyle = '#7A2E2E';
  if (F === 'ngakak') { ctx.beginPath(); ctx.ellipse(mx, my, 4.5 * u, 3.2 * u, 0, 0, Math.PI); ctx.fill(); } else if (F === 'kaget') { ctx.beginPath(); ctx.ellipse(mx, my, 2.2 * u, 3 * u, 0, 0, TAU); ctx.fill(); }
  else if (F === 'sedih' || F === 'marah') Ln([[mx - 3.5 * u, my + 1.5 * u], [mx, my - .5 * u], [mx + 3.5 * u, my + 1.5 * u]], 1.4 * u, ink, id + 40); else if (F === 'bingung') Ln([[mx - 3 * u, my], [mx + 3 * u, my - 1.2 * u]], 1.4 * u, ink, id + 40);
  else if (F !== 'netral' && F !== 'ngantuk') Ln([[mx - 3.5 * u, my - .5 * u], [mx, my + 1.8 * u], [mx + 3.5 * u, my - .5 * u]], 1.4 * u, ink, id + 40); else Ln([[mx - 2.5 * u, my], [mx + 2.5 * u, my]], 1.3 * u, ink, id + 40);
  ctx.restore(); if (o.tanda) mark(o.tanda, hd * 16 * u, ky - 8 * u, u * 2, o.tandaUmur ?? 1); ctx.restore();
}
// ======== STIKER REAKSI (wajah bulat): reaksi(nama, x, y, ukuran, umur) · kolom adegan: reaksi: { h3: 'ngakak', 'h4+0.5': 'kaget' } ========
// ngakak kaget nangis marah cinta mikir malu keren mual ngantuk takut bingung
const REAKSI = ['ngakak', 'kaget', 'nangis', 'marah', 'cinta', 'mikir', 'malu', 'keren', 'mual', 'ngantuk', 'takut', 'bingung'];
function reaksi(n, x, y, uk = 180, a = 1) { const k = backOut(seg(a, 0, .3)) * (1 - seg(a, 1.8, 2.1)); if (k <= 0) return; const u = uk / 100, ink = '#3A2A1A', kul = n === 'marah' ? '#F26B4F' : n === 'mual' ? '#A9D18E' : n === 'takut' ? '#BFD6F2' : '#FFD23F';
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(T * 6) * .06); ctx.scale(k, k); ctx.fillStyle = kul; ctx.strokeStyle = ink; ctx.lineWidth = 4 * u; ctx.beginPath(); ctx.arc(0, 0, 46 * u, 0, TAU); ctx.fill(); ctx.stroke();
  const line = (P, w = 4) => { ctx.lineWidth = w * u; ctx.lineCap = 'round'; ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px * u, py * u) : ctx.moveTo(px * u, py * u)); ctx.stroke(); }, dot = (px, py, r) => { ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(px * u, py * u, r * u, 0, TAU); ctx.fill(); };
  if (n === 'ngakak') { line([[-24, -8], [-14, -16], [-6, -8]]); line([[6, -8], [14, -16], [24, -8]]); ctx.fillStyle = '#7A2E2E'; ctx.beginPath(); ctx.arc(0, 8, 22 * u, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#7CC6FE'; ctx.beginPath(); ctx.ellipse(-30 * u, 4 * u, 5 * u, 9 * u, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(30 * u, 4 * u, 5 * u, 9 * u, 0, 0, TAU); ctx.fill(); }
  else if (n === 'kaget') { dot(-14, -10, 6); dot(14, -10, 6); ctx.fillStyle = '#7A2E2E'; ctx.beginPath(); ctx.ellipse(0, 18 * u, 9 * u, 13 * u, 0, 0, TAU); ctx.fill(); }
  else if (n === 'nangis') { line([[-22, -10], [-8, -10]]); line([[8, -10], [22, -10]]); line([[-14, 20], [0, 12], [14, 20]]); ctx.fillStyle = '#7CC6FE'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 16 * u, (6 + (T * 40 % 30)) * u, 4 * u, 7 * u, 0, 0, TAU); ctx.fill(); } }
  else if (n === 'marah') { line([[-24, -18], [-8, -10]]); line([[24, -18], [8, -10]]); dot(-14, -4, 4); dot(14, -4, 4); line([[-14, 22], [0, 14], [14, 22]]); }
  else if (n === 'cinta') { for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 15 * u, -8 * u); ctx.scale(.5 * u, .5 * u); ctx.fillStyle = '#E5484D'; ctx.beginPath(); for (let i = 0; i <= 30; i++) { const t2 = i / 30 * TAU; ctx.lineTo(16 * Math.pow(Math.sin(t2), 3), -(13 * Math.cos(t2) - 5 * Math.cos(2 * t2) - 2 * Math.cos(3 * t2) - Math.cos(4 * t2))); } ctx.fill(); ctx.restore(); } line([[-16, 14], [0, 24], [16, 14]]); }
  else if (n === 'mikir') { dot(-14, -8, 4.5); dot(14, -12, 4.5); line([[-10, 18], [12, 14]]); line([[18, -24], [26, -28]], 3); ctx.fillStyle = kul; ctx.beginPath(); ctx.arc(20 * u, 34 * u, 12 * u, 0, TAU); ctx.fill(); ctx.stroke(); }
  else if (n === 'malu') { dot(-14, -8, 4); dot(14, -8, 4); line([[-8, 16], [0, 20], [8, 16]], 3); ctx.fillStyle = 'rgba(240,90,90,0.55)'; ctx.beginPath(); ctx.ellipse(-26 * u, 8 * u, 9 * u, 5 * u, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(26 * u, 8 * u, 9 * u, 5 * u, 0, 0, TAU); ctx.fill(); }
  else if (n === 'keren') { ctx.fillStyle = ink; ctx.beginPath(); ctx.roundRect(-34 * u, -18 * u, 30 * u, 16 * u, 6 * u); ctx.roundRect(4 * u, -18 * u, 30 * u, 16 * u, 6 * u); ctx.fill(); line([[-4, -12], [4, -12]]); line([[-14, 16], [4, 20], [16, 12]]); }
  else if (n === 'mual') { line([[-22, -10], [-8, -6]]); line([[8, -6], [22, -10]]); line([[-16, 18], [-8, 14], [0, 18], [8, 14], [16, 18]]); }
  else if (n === 'ngantuk') { line([[-22, -6], [-8, -6]]); line([[8, -6], [22, -6]]); ctx.fillStyle = '#7A2E2E'; ctx.beginPath(); ctx.ellipse(0, 18 * u, 7 * u, 9 * u, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5B8FC7'; ctx.font = `700 ${24 * u}px ${FONT}`; ctx.fillText('z', 38 * u, -34 * u - (T * 10 % 6) * u); }
  else if (n === 'takut') { dot(-14, -8, 6); dot(14, -8, 6); line([[-18, 18], [-10, 14], [-2, 18], [6, 14], [14, 18]], 3); ctx.fillStyle = '#7CC6FE'; ctx.beginPath(); ctx.ellipse(34 * u, -24 * u, 6 * u, 10 * u, 0, 0, TAU); ctx.fill(); }
  else { dot(-14, -8, 5); dot(14, -12, 5); line([[-12, 18], [0, 14], [12, 20]]); ctx.fillStyle = PAL.aksen2; ctx.font = `700 ${40 * u}px ${FONT}`; ctx.fillText('?', 34 * u, -26 * u); }
  ctx.restore(); }
function _reaksi(sp, t) { if (!sp.reaksi) return; Object.entries(sp.reaksi).forEach(([w, n], i) => { const a = t - wkt(w, sp); if (a > 0) reaksi(n, i % 2 ? 260 : 830, 520 + (i % 3) * 60, 170, a); }); }
// ======== PETA ========
const PETA = {
  indonesia: { kotak: [1000, 420], pulau: [
    [[20, 40], [60, 30], [120, 90], [200, 170], [250, 240], [265, 270], [230, 280], [170, 220], [100, 150], [40, 90]],
    [[270, 300], [330, 300], [420, 315], [500, 330], [520, 345], [440, 352], [350, 337], [280, 326]],
    [[330, 120], [380, 90], [440, 80], [480, 110], [480, 170], [460, 230], [400, 250], [350, 220], [320, 170]],
    [[540, 130], [600, 110], [640, 120], [600, 136], [575, 160], [610, 180], [640, 175], [600, 202], [582, 232], [602, 280], [575, 286], [555, 240], [545, 200], [555, 160]],
    [[760, 190], [820, 170], [880, 180], [960, 200], [990, 240], [990, 330], [930, 322], [880, 290], [820, 260], [780, 230]],
    ...[[535, 352], [572, 356], [612, 358], [660, 362], [705, 366], [702, 185], [722, 245], [690, 262]].map(([x, y]) => ell(x, y, 15, 7, 12)) ],
    kota: { 'banda aceh': [35, 48], medan: [100, 110], padang: [140, 210], palembang: [240, 255], jakarta: [300, 305], bandung: [320, 318], yogyakarta: [380, 330], surabaya: [450, 325], denpasar: [535, 352],
      pontianak: [360, 165], balikpapan: [470, 180], makassar: [575, 270], manado: [640, 122], kupang: [690, 368], ambon: [720, 245], jayapura: [975, 225] } },
  dunia: { kotak: [1000, 500], pulau: [
    [[60, 80], [200, 50], [300, 70], [330, 140], [260, 200], [220, 250], [180, 230], [120, 170], [70, 140]], [[230, 270], [290, 260], [330, 300], [310, 380], [270, 460], [250, 430], [240, 350]],
    [[440, 80], [520, 70], [560, 100], [520, 140], [470, 150], [440, 120]], [[440, 170], [540, 160], [590, 220], [580, 300], [540, 380], [500, 390], [480, 320], [440, 250]],
    [[560, 60], [760, 50], [900, 90], [880, 170], [800, 220], [720, 240], [640, 210], [580, 170], [560, 110]], [[800, 330], [880, 310], [930, 350], [900, 400], [820, 400]],
    ...[[750, 272], [790, 280], [830, 288]].map(([x, y]) => ell(x, y, 18, 8, 12)) ],
    kota: { indonesia: [790, 280], jepang: [880, 120], cina: [770, 140], india: [680, 200], arab: [600, 190], rusia: [700, 75], inggris: [455, 95], mesir: [545, 185], 'afrika selatan': [535, 370], amerika: [210, 150], brasil: [290, 330], australia: [870, 360] } },
};
// peta: wilayah: 'indonesia'|'dunia', pin: ['jakarta', {kota|xy:[x,y], teks, pada}], rute: true (garis antar pin berurutan)
TEMPLAT.peta = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const M = PETA[sp.wilayah || 'indonesia'], [bw, bh] = M.kotak, sk = 940 / bw, ox = 70, oy = 840 - bh * sk / 2, a = umur(sp.pada ?? .1, t), P = ([x, y]) => [ox + x * sk, oy + y * sk];
  ctx.save(); ctx.globalAlpha *= clamp(a / .4); GAYA.shape(rr(40, oy - 40, 1000, bh * sk + 80, 30), mixh(PAL.aksen2, GAYA.card || '#FFFFFF', .7), 2100, { lw: 3 });
  M.pulau.forEach((pl, i) => GAYA.shape(pl.map(P), mixh(PAL.baik, '#FFFFFF', .2), 2101 + i, { lw: 3 })); ctx.restore();
  const pins = (sp.pin || []).map(_item).map((p, i) => ({ ...p, xy: P(p.xy || M.kota[(p.kota || p.teks || '').toLowerCase()] || [bw / 2, bh / 2]), a: umur(p.pada ?? .6 + i * .6, t) }));
  if (sp.rute) for (let i = 1; i < pins.length; i++) { const k = seg(pins[i].a, -.6, 0); if (k <= 0) continue; const [x0, y0] = pins[i - 1].xy, [x1, y1] = pins[i].xy, mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 80; const Q = []; for (let j = 0; j <= 20 * k; j++) { const u = j / 20; Q.push([(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1]); } ctx.save(); ctx.setLineDash([14, 10]); if (Q.length > 1) GAYA.line(Q, 6, PAL.aksen, 2120 + i); ctx.restore(); }
  pins.forEach((p, i) => { if (p.a <= 0) return; const [x, y] = p.xy, k = backOut(seg(p.a, 0, .3)); ctx.save(); ctx.translate(x, y - 30 * k); ctx.scale(k, k); ikon('lokasi', 0, 0, 70, { goyang: 0, warna: _warna(i) }); ctx.restore(); tag(p.teks || p.kota, x, y - 100, 34, { age: p.a - .1, maxW: 260 }); }); } };
// ngobrol: ADRIY (kiri) dan tokoh pendamping (kanan) bergantian bicara. teman: {jenis, muka: {id: muka}}, bicara: [{siapa: 'adriy'|'teman', teks, pada}]
TEMPLAT.ngobrol = { posisi: 'kiri', pose: 'jelaskan', gambar(sp, t) { const tm = sp.teman || {}, [mk] = pilih(tm.muka || 'senang', t); orangLain(820, 1610, 600, { jenis: tm.jenis || 'teman-a', muka: mk, lengan: tm.lengan || 'turun', hadap: 'kiri' });
  const B = sp.bicara || [], aktif = B.map((b, i) => t - _muncul(sp, b, i, 1.6, .4)).reduce((j, ab, i) => ab > 0 ? i : j, -1);
  B.forEach((b, i) => { const ab = t - _muncul(sp, b, i, 1.6, .4); if (ab <= 0 || i < aktif - 2) return; const kiri = b.siapa !== 'teman', y = 520 + (i - Math.max(0, aktif - 2)) * 200, k = backOut(seg(ab, 0, .3));
    ctx.save(); ctx.globalAlpha *= i === aktif ? 1 : .55; ctx.translate(kiri ? 420 : 660, y); ctx.scale(k, k); const P = rr(-290, -75, 580, 150, 40), tx = kiri ? -150 : 150; P.splice(10, 0, [tx + 34, 75], [tx + (kiri ? -30 : 30), 125], [tx - 34, 75]);
    GAYA.shape(P, kiri ? GAYA.card || '#FFF' : mixh(PAL.aksen3, '#FFFFFF', .5), 2150 + i, {}); tag(b.teks, 0, 0, 42, { bare: true, maxW: 520 }); ctx.restore(); }); } };
// kerumunan: banyak orang bereaksi bersama. jumlah (≤ 7), muka, lengan, jenis: [...] (diulang), sorot: indeks orang
TEMPLAT.kerumunan = { posisi: 'kiri', pose: 'tunjuk', gambar(sp, t) { const n = Math.min(7, sp.jumlah ?? 5), J = sp.jenis || ['teman-a', 'remaja', 'ibu', 'bapak', 'anak', 'teman-b', 'nenek'], [mk, am] = pilih(sp.muka || 'senang', t);
  for (let i = 0; i < n; i++) { const x = 420 + (i % 4) * 185 + (i >= 4 ? 92 : 0), y = i >= 4 ? 1500 : 1180, a = t - sp._a - i * .15; if (a <= 0) continue; ctx.save(); ctx.translate(0, (1 - easeOut(seg(a, 0, .3))) * 80);
    orangLain(x, y, i >= 4 ? 470 : 420, { jenis: J[i % J.length], muka: mk, lengan: sp.lengan || (mk === 'senang' || mk === 'ngakak' ? 'angkat' : 'turun'), tanda: sp.sorot === i ? '!' : null, tandaUmur: am }); ctx.restore(); } } };

// ======== ADRIY CLOSE-UP BERBICARA (butuh tokoh.js) ========
const _bicaraSekarang = t => !!(TL && TL.lines.some(l => t >= l.t0 && t <= l.t1 && l.id !== 'z'));
const _poseDekat = (v) => { const P = ORANG() ? TOKOH_ORANG.peta().dekat : {}; if (P[v]) return v; return { neutral: 'netral', curious: 'pikir', happy: 'senang', laugh: 'rayakan', worried: 'tanya', sad: 'tanya', surprised: 'kaget', shock: 'kaget' }[String(v).replace(/[!?*~;]+$/, '')] || 'jelaskan'; };
// dekat: ADRIY setengah badan besar, mulut bergerak saat narasi. adriy: pose/muka per kalimat (bawaan 'jelaskan'), ikon/objek: benda melayang di samping
TEMPLAT.dekat = { tanpaTokoh: true, gambar(sp, t) { if (!ORANG()) return; const [v, a] = pilih(sp.adriy ?? 'jelaskan', t), k = backOut(seg(t - sp._a, 0, .4)), sq = a > 0 && a < .4 ? .05 * Math.sin(a / .4 * Math.PI) : 0;
  if (sp._bendaS || sp.ikon) gerakkan('melayang', 830, 640, t, t - sp._a, () => gambarBenda(sp._bendaS || { ikon: sp.ikon }, 830, 640, 260, t - sp._a - .3));
  ctx.save(); ctx.translate(540, 1560); ctx.scale(k * (1 + sq), k * (1 - sq)); ctx.translate(-540, -1560); TOKOH_ORANG.dekat(sp.dekatX ?? 500, 1560, sp.dekatLebar ?? 820, _poseDekat(typeof v === 'object' ? v.muka : v), { bicara: _bicaraSekarang(t) }); ctx.restore(); } };
// pip: wajah ADRIY berbicara dalam lingkaran di pojok, di adegan mana pun (ADRIY badan penuh disembunyikan)
function _pip(sp, t) { if (!sp.pip || !ORANG()) return; const [x, y, r] = Array.isArray(sp.pip) ? sp.pip : [850, 1200, 140], k = backOut(seg(t - sp._a, .1, .4)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, TAU); ctx.fill(); ctx.fillStyle = mixh(PAL.aksen2, '#FFFFFF', .5); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.clip();
  const [v] = pilih(sp.adriy ?? 'jelaskan', t); TOKOH_ORANG.dekat(0, r * 1.15, r * 2.6, _poseDekat(typeof v === 'object' ? v.muka : v), { bicara: _bicaraSekarang(t) }); ctx.restore();
  ctx.save(); ctx.strokeStyle = PAL.aksen; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, (r + 6) * k, 0, TAU); ctx.stroke(); ctx.restore(); }
// ======== DIAGRAM SAINS SIAP PAKAI: { pakai: 'sains', jenis: '…', label: true } ========
// siklus-air tata-surya fotosintesis fase-bulan gerhana peredaran-darah pencernaan gelombang-suara listrik gravitasi muson lapisan-bumi
// + siang-malam musim gunung-api lempeng pelangi sel atom pernapasan saraf rumah-kaca magnet wujud-zat
const _lbl = (sp, s, x, y, a, uk = 38) => { if (sp.label !== false) tag(s, x, y, uk, { age: a, maxW: 300 }); };
const _panah = (x0, y0, x1, y1, c, id, k = 1) => { const ex = lerp(x0, x1, k), ey = lerp(y0, y1, k); GAYA.line([[x0, y0], [ex, ey]], 8, c, id); if (k >= .98) { const d = Math.atan2(y1 - y0, x1 - x0); GAYA.shape([[ex + Math.cos(d) * 24, ey + Math.sin(d) * 24], [ex + Math.cos(d + 2.4) * 22, ey + Math.sin(d + 2.4) * 22], [ex + Math.cos(d - 2.4) * 22, ey + Math.sin(d - 2.4) * 22]], c, id + 1, {}); } };
const SAINS = {
  'siklus-air'(sp, t, a) { ikon('matahari', 820, 520, 180); const P = []; for (let x = 0; x <= W; x += 30) P.push([x, 1080 + Math.sin(x * .02 + t * 2) * 10]); P.push([W, 1250], [0, 1250]); GAYA.shape(P, '#4FA9D8', 2200, {}); GAYA.shape([[60, 1080], [300, 700], [520, 1080]], '#7A8F7E', 2201, {});
    ikon('awan', 470, 540, 220); ikon('awan', 300, 580, 160); const k = s2 => seg(a, s2, s2 + .6);
    for (let i = 0; i < 4; i++) { const p = (t * .6 + i / 4) % 1; ctx.fillStyle = `rgba(150,200,255,${1 - p})`; ctx.beginPath(); ctx.arc(700 + i * 40, 1050 - p * 380, 8, 0, TAU); ctx.fill(); }
    _panah(780, 1020, 600, 640, PAL.aksen2, 2202, k(.3)); _lbl(sp, 'penguapan', 820, 860, a - .6); _lbl(sp, 'pengembunan', 420, 420, a - 1.3);
    if (a > 1.8) for (let i = 0; i < 12; i++) { const y = 640 + ((t * 500 + i * 37) % 300); GAYA.line([[260 + (i % 6) * 40, y], [254 + (i % 6) * 40, y + 24]], 4, '#4FA9D8', 2210 + i); } _lbl(sp, 'hujan', 200, 760, a - 2); _panah(320, 980, 540, 1100, PAL.aksen2, 2230, k(2.6)); _lbl(sp, 'mengalir ke laut', 420, 1180, a - 3) },
  'tata-surya'(sp, t, a) { ikon('matahari', 500, 820, 170); const PL = [['Merkurius', '#B0A090', 110, 10], ['Venus', '#E8C27A', 155, 14], ['Bumi', '#4FA3E0', 205, 15], ['Mars', '#D9663B', 255, 12], ['Jupiter', '#D9A066', 320, 28], ['Saturnus', '#E8D08A', 385, 24], ['Uranus', '#8FD3E0', 440, 18], ['Neptunus', '#4A6FD8', 490, 18]];
    PL.forEach(([n, c, r, s2], i) => { const k = seg(a, i * .2, i * .2 + .4); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= .35 * k; GAYA.line(ell(500, 820, r, r * .45, 60).concat([[500 + r, 820]]), 2, PAL.teks, 2240 + i); ctx.restore();
      const an = t * (2.2 / Math.sqrt(r / 100)) + i, x = 500 + Math.cos(an) * r, y = 820 + Math.sin(an) * r * .45; GAYA.shape(ell(x, y, s2, s2, 18), c, 2250 + i, {}); if (n === 'Saturnus') GAYA.line(ell(x, y, s2 * 1.8, s2 * .5, 20).concat([[x + s2 * 1.8, y]]), 3, '#C9A35B', 2260); if (sp.label !== false && (n === 'Bumi' || n === 'Jupiter')) tag(n, x, y - s2 - 30, 30, { age: k }); }) },
  fotosintesis(sp, t, a) { ikon('matahari', 220, 520, 200); ikon('pohon', 560, 920, 460); GAYA.shape(rr(200, 1130, 700, 40, 10), '#8C6A48', 2270, {}); const k = s2 => seg(a, s2, s2 + .7);
    _panah(300, 600, 470, 760, '#F2C94C', 2271, k(.2)); _lbl(sp, 'cahaya matahari', 260, 720, a - .6); _panah(900, 760, 700, 800, '#9AA3AD', 2273, k(1)); _lbl(sp, 'CO₂ masuk', 900, 700, a - 1.4);
    _panah(560, 1150, 560, 1020, '#4FA9D8', 2275, k(1.8)); _lbl(sp, 'air dari akar', 760, 1100, a - 2.2); _panah(640, 700, 850, 560, PAL.baik, 2277, k(2.6)); _lbl(sp, 'O₂ keluar', 880, 500, a - 3); if (a > 3.3) _lbl(sp, '+ gula (makanan)', 540, 1240, a - 3.3, 44); },
  'fase-bulan'(sp, t, a) { const N = ['baru', 'sabit', 'kuartal 1', 'cembung', 'purnama', 'cembung', 'kuartal 3', 'sabit']; const cur = Math.floor(t * .9) % 8;
    N.forEach((n, i) => { const x = 170 + (i % 4) * 240, y = i < 4 ? 650 : 980, r = 70, k = seg(a, i * .15, i * .15 + .3); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
      GAYA.shape(ell(x, y, r, r, 30), '#2B2F3A', 2280 + i, {}); const f = i / 8, lit = Math.cos(f * TAU); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 2, 0, TAU); ctx.clip(); ctx.fillStyle = '#F3E3A0';
      if (i > 0) { ctx.beginPath(); ctx.arc(x, y, r, i < 4 ? -Math.PI / 2 : Math.PI / 2, i < 4 ? Math.PI / 2 : -Math.PI / 2, false); ctx.ellipse(x, y, Math.abs(lit) * r, r, 0, Math.PI / 2, -Math.PI / 2, i < 4 ? lit > 0 : lit < 0); ctx.fill(); if (i === 4) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } }
      ctx.restore(); if (i === cur) GAYA.line(ell(x, y, r + 14, r + 14, 30).concat([[x + r + 14, y]]), 6, PAL.aksen, 2290); teks(n, x, y + r + 40, 28, PAL.teks); ctx.restore(); }) },
  gerhana(sp, t, a) { const k = ease(seg(a, .3, 3.2)), mx = lerp(200, 780, k); ikon('matahari', 500, 760, 380); GAYA.shape(ell(mx, 760, 150, 150, 40), '#2B2F3A', 2300, {}); const tot = 1 - Math.min(1, Math.abs(mx - 500) / 300);
    ctx.fillStyle = `rgba(0,0,10,${.5 * tot})`; ctx.fillRect(0, 0, W, H); _lbl(sp, tot > .8 ? 'gerhana matahari *total!*' : 'bulan menutupi matahari', 500, 1080, a - .5, 46); },
  'peredaran-darah'(sp, t, a) { ikon('hati', 500, 820, 200, { warna: '#E0605A' }); ikon('paru', 500, 520, 200); ikon('otot', 500, 1130, 180);
    const loop = (y0, y1, c, id, off) => { const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30 * TAU; P.push([500 + Math.sin(u) * 200, (y0 + y1) / 2 - Math.cos(u) * (y1 - y0) / 2]); } GAYA.line(P, 6, c, id, .6);
      for (let j = 0; j < 6; j++) { const u = ((t * .25 + j / 6 + off) % 1) * TAU; ctx.fillStyle = j % 2 ? '#E0605A' : '#5B8FC7'; ctx.beginPath(); ctx.arc(500 + Math.sin(u) * 200, (y0 + y1) / 2 - Math.cos(u) * (y1 - y0) / 2, 10, 0, TAU); ctx.fill(); } };
    if (a > .3) loop(520, 820, '#9AA3AD', 2310, 0); if (a > 1) loop(820, 1130, '#9AA3AD', 2311, .5); _lbl(sp, 'paru-paru: ambil O₂', 820, 520, a - .6); _lbl(sp, 'jantung memompa', 820, 820, a - .3); _lbl(sp, 'ke seluruh tubuh', 820, 1130, a - 1.3); },
  pencernaan(sp, t, a) { const S2 = [['mulut', 500, 480], ['kerongkongan', 500, 640], ['lambung', 560, 800], ['usus halus', 480, 960], ['usus besar', 560, 1120]]; GAYA.line(S2.map(s => [s[1], s[2]]), 30, '#F4B7C5', 2320);
    S2.forEach(([n, x, y], i) => { GAYA.shape(ell(x, y, 34, 34, 20), i === 2 ? '#E0605A' : '#F4B7C5', 2321 + i, {}); _lbl(sp, n, x < 520 ? 220 : 820, y, a - i * .5); });
    const k = (((Math.max(0, a) * .22) % 1)) * (S2.length - 1), j = Math.min(S2.length - 2, Math.floor(k)), f = k - j, x = lerp(S2[j][1], S2[j + 1][1], f), y = lerp(S2[j][2], S2[j + 1][2], f); ikon('apel', x, y, 60 * (1 - k / 6)); },
  'gelombang-suara'(sp, t, a) { ikon('megafon', 200, 800, 200); ikon('telinga', 900, 800, 180); for (let k = 0; k < 3; k++) { const P = []; for (let x = 300; x <= 800; x += 10) P.push([x, 800 + Math.sin((x - t * 300) * .03 + k) * (60 - k * 15) * seg(a, .2, .8)]); GAYA.line(P, 6 - k, [PAL.aksen, PAL.aksen2, PAL.aksen3][k], 2330 + k, .9 - k * .2); }
    _lbl(sp, 'getaran merambat lewat udara', 540, 1050, a - .8, 42) },
  listrik(sp, t, a) { const on = a > (sp.nyalaPada ?? 1.5); GAYA.line([[220, 620], [860, 620], [860, 1040], [220, 1040], [220, 620]], 10, GAYA.ink, 2340); ikon('baterai', 220, 830, 160); ikon('lampu', 540, 560, 180, { warna: on ? '#FFE066' : '#C9CED6' });
    GAYA.line([[760, 1040], on ? [860, 1040] : [840, 990]], 10, PAL.aksen, 2341); if (on) { for (let i = 0; i < 14; i++) { const p = (t * .3 + i / 14) % 1, per = 2 * (640 + 420), d = p * per; let x, y; if (d < 640) { x = 220 + d; y = 620; } else if (d < 1060) { x = 860; y = 620 + (d - 640); } else if (d < 1700) { x = 860 - (d - 1060); y = 1040; } else { x = 220; y = 1040 - (d - 1700); } ctx.fillStyle = '#FFE066'; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
      const g = ctx.createRadialGradient(540, 540, 20, 540, 540, 260); g.addColorStop(0, 'rgba(255,240,150,0.5)'); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.fillRect(280, 280, 520, 520); }
    _lbl(sp, on ? 'rangkaian *tertutup*: lampu menyala' : 'saklar terbuka: tidak ada arus', 540, 1150, on ? a - (sp.nyalaPada ?? 1.5) : a, 40) },
  gravitasi(sp, t, a) { ikon('bumi', 540, 1250, 520); ikon('pohon', 300, 800, 380); const k = easeIn(seg(a, .5, 1.5)); ikon('apel', 360 + 60 * k, 700 + 260 * k + (k >= 1 ? -Math.abs(Math.sin(a * 6)) * 20 * Math.exp(-(a - 1.5) * 3) : 0), 90);
    if (a > .5) _panah(700, 600, 700, 900, PAL.aksen, 2350, seg(a, .5, 1)); _lbl(sp, 'gravitasi menarik ke *pusat bumi*', 760, 520, a - .8, 40) },
  muson(sp, t, a) { const M = PETA.indonesia, sk = .9, P = ([x, y]) => [80 + x * sk, 560 + y * sk]; M.pulau.forEach((pl, i) => GAYA.shape(pl.map(P), mixh(PAL.baik, '#FFFFFF', .2), 2360 + i, { lw: 2 }));
    const basah = (sp.musim ?? 'hujan') === 'hujan', c = basah ? '#4FA9D8' : '#E0A84B'; for (let i = 0; i < 6; i++) { const p = (t * .35 + i / 6) % 1, x0 = basah ? 900 : 300, y0 = basah ? 420 : 1080, x1 = basah ? 300 : 900, y1 = basah ? 1000 : 480;
      const x = lerp(x0, x1, p), y = lerp(y0, y1, p); _panah(x - (x1 - x0) * .06, y - (y1 - y0) * .06, x, y, c, 2380 + i * 2); } teks(basah ? 'Asia' : 'Australia', basah ? 900 : 300, basah ? 380 : 1130, 40, PAL.teks);
    _lbl(sp, basah ? 'angin muson barat: *musim hujan*' : 'angin muson timur: *musim kemarau*', 540, 1200, a - .5, 42) },
  'lapisan-bumi'(sp, t, a) { const L2 = [['kerak', '#8C6A48', 380], ['mantel', '#E0753B', 330], ['inti luar', '#F2A93B', 200], ['inti dalam', '#FFE066', 100]];
    L2.forEach(([n, c, r], i) => { const k = seg(a, i * .5, i * .5 + .4); if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.moveTo(540, 1100); ctx.arc(540, 1100, r * easeOut(k), Math.PI, TAU); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = GAYA.ink; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); _lbl(sp, n, 540 + (i % 2 ? 1 : -1) * 300, 640 + i * 130, a - i * .5 - .3); }) },
};
TEMPLAT.sains = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const f = SAINS[sp.jenis]; if (!f) throw new Error(`sains "${sp.jenis}" tidak ada. Pilihan: ${Object.keys(SAINS).join(', ')}`); f(sp, t, umur(sp.pada ?? .2, t)); } };

// ---- 12 diagram sains tambahan: siang-malam musim gunung-api lempeng pelangi sel atom pernapasan saraf rumah-kaca magnet wujud-zat ----
const _lblL = (sp, s, x, y, a, uk = 36) => { if (sp.label !== false) tag(s, x, y, uk, { age: a, maxW: 640 }); };
Object.assign(SAINS, {
  'siang-malam'(sp, t, a) { ikon('matahari', 150, 820, 220); const cx = 650, cy = 820, r = 250, k = seg(a, 0, .5); if (k <= 0) return;
    for (let i = 0; i < 3; i++) _panah(270, 700 + i * 120, 370, 700 + i * 120, '#F2C94C', 3000 + i * 2, seg(a, .2 + i * .1, .6 + i * .1));
    ctx.save(); ctx.globalAlpha *= k; GAYA.shape(ell(cx, cy, r, r, 40), '#4FA3E0', 3010, {});
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 3, 0, TAU); ctx.clip(); const rot = t * .7;
    for (let i = 0; i < 5; i++) { const u = rot + i * 1.26, c = Math.cos(u); if (c < -.1) continue; ctx.fillStyle = '#6FBF73'; ctx.beginPath(); ctx.ellipse(cx + Math.sin(u) * r * .8, cy + (i - 2) * 85, 70 * Math.max(.2, c), 42, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(10,15,40,0.62)'; ctx.fillRect(cx, cy - r, r, 2 * r); ctx.restore();
    GAYA.line(ell(cx, cy, r, r, 40).concat([[cx + r, cy]]), 5, GAYA.ink, 3011); const u = rot * .6 + 1; if (Math.cos(u) > 0) ikon('lokasi', cx + Math.sin(u) * r * .7, cy - 30, 70); ctx.restore();
    _lbl(sp, 'siang', cx - 130, cy - r - 50, a - .5); _lbl(sp, 'malam', cx + 130, cy - r - 50, a - .8); _lblL(sp, 'bumi berputar: sisi yang menghadap matahari *siang*', 430, 1180, a - 1.3, 34) },
  musim(sp, t, a) { const k = seg(a, 0, .5); if (k <= 0) { ikon('matahari', 540, 820, 200); return; } const u = t * .45, x = 540 + Math.cos(u) * 380, y = 820 + Math.sin(u) * 170, tl = .41;
    ctx.save(); ctx.globalAlpha *= .4 * k; GAYA.line(ell(540, 820, 380, 170, 60).concat([[920, 820]]), 3, PAL.teks, 3020); ctx.restore();
    const bumi = () => { GAYA.shape(ell(x, y, 48, 48, 24), '#4FA3E0', 3021, {}); GAYA.line([[x - Math.sin(tl) * 72, y + Math.cos(tl) * 72], [x + Math.sin(tl) * 72, y - Math.cos(tl) * 72]], 5, GAYA.ink, 3022); };
    if (Math.sin(u) < 0) { bumi(); ikon('matahari', 540, 820, 200); } else { ikon('matahari', 540, 820, 200); bumi(); }
    _lblL(sp, Math.cos(u) < 0 ? 'belahan utara condong ke matahari: *musim panas*' : 'belahan utara menjauh: *musim dingin*', 430, 1090, a - .6, 34);
    _lblL(sp, 'Indonesia dekat khatulistiwa: hanya *hujan & kemarau*', 430, 1210, a - 1.6, 32) },
  'gunung-api'(sp, t, a) { GAYA.shape([[100, 1160], [430, 700], [650, 700], [980, 1160]], '#8C6A48', 3030, {}); GAYA.shape(ell(540, 1215, 220, 60, 30), '#E0533B', 3031, {});
    const k = ease(seg(a, .3, 1.6)); GAYA.line([[540, 1185], [540, lerp(1180, 705, k)]], 34, '#F06A2B', 3032); const er = a - 1.6;
    if (er > 0) { for (let i = 0; i < 16; i++) { const tt = ((er * .7 + i / 16) % 1) * 1.6, vx = (i % 7 - 3) * 70, vy = -520 - (i % 5) * 60, x = 540 + vx * tt, y = 700 + vy * tt + 420 * tt * tt; if (y > 1160) continue; ctx.fillStyle = i % 3 ? '#F2A93B' : '#E0533B'; ctx.beginPath(); ctx.arc(x, y, 14 - tt * 5, 0, TAU); ctx.fill(); }
      for (let i = 0; i < 3; i++) { const p = (er * .25 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= 1 - p; ikon('awan', 540 + (i - 1) * 110 * p, 620 - p * 220, 150 + p * 130, { warna: '#9AA3AD' }); ctx.restore(); } }
    _lbl(sp, 'dapur magma', 230, 1215, a - .3, 34); _lbl(sp, 'magma naik', 300, 900, a - .9, 34); if (er > 0) _lbl(sp, '*meletus!*', 820, 560, er, 46) },
  lempeng(sp, t, a) { const q = a > 2.2 ? Math.exp(-(a - 2.2) * 1.5) : 0, sh = Math.sin(t * 60) * 14 * q;
    ctx.save(); ctx.translate(sh, 0); GAYA.shape([[60, 900], [540, 900], [520, 1000], [560, 1080], [540, 1200], [60, 1200]], '#B5835A', 3040, {}); ctx.restore();
    ctx.save(); ctx.translate(-sh, Math.cos(t * 55) * 8 * q); GAYA.shape([[540, 900], [1020, 900], [1020, 1200], [540, 1200], [560, 1080], [520, 1000]], '#9C6B48', 3041, {}); ctx.restore();
    GAYA.line([[60, 900], [1020, 900]], 6, PAL.baik, 3042); [[200, 'rumah'], [400, 'pohon'], [700, 'rumah'], [880, 'pohon']].forEach(([x, n], i) => ikon(n, x + sh * (i % 2 ? -1 : 1), 835, 120));
    if (a > .4 && a < 2.2) { const k = seg(a, .4, 1); _panah(160, 1050, 400, 1050, PAL.aksen, 3043, k); _panah(920, 1050, 680, 1050, PAL.aksen, 3045, k); }
    if (q > 0) gelombang(540, 1050, a - 2.2, 3, PAL.aksen); _lblL(sp, 'lempeng bumi saling *menekan*', 540, 600, a - .6, 40); if (a > 2.2) _lblL(sp, 'lepas tiba-tiba: *gempa!*', 540, 700, a - 2.2, 46) },
  pelangi(sp, t, a) { GAYA.shape([[480, 620], [660, 960], [300, 960]], mixh('#BFE3F2', '#FFFFFF', .3), 3050, { fill: .85 }); const k1 = seg(a, .2, .8), ex = lerp(60, 400, k1), ey = lerp(700, 800, k1);
    GAYA.line([[60, 700], [ex, ey]], 22, GAYA.ink, 3051); GAYA.line([[60, 700], [ex, ey]], 14, '#FFFFFF', 3052); if (k1 >= 1) GAYA.line([[400, 800], [560, 840]], 8, '#FFFFFF', 3053);
    if (k1 >= 1) ['#E0533B', '#F2913B', '#F2C94C', '#6FBF73', '#4FA3E0', '#4A5FD0', '#8A5CC7'].forEach((c, i) => { const k = seg(a, .9 + i * .1, 1.5 + i * .1); if (k > 0) GAYA.line([[560, 840], [lerp(560, 1000, k), lerp(840, 640 + i * 70, k)]], 12, c, 3054 + i); });
    _lbl(sp, 'cahaya putih', 200, 620, a - .4); _lbl(sp, 'prisma', 480, 1030, a - .2); _lblL(sp, 'terurai jadi *7 warna*', 430, 1150, a - 1.8, 40) },
  sel(sp, t, a) { const k = backOut(seg(a, 0, .5)); if (k <= 0) return; ctx.save(); ctx.translate(540, 820); ctx.scale(k, k); ctx.translate(-540, -820);
    const P = []; for (let i = 0; i < 48; i++) { const u = i / 48 * TAU, m = 1 + .04 * Math.sin(u * 5 + t * 2); P.push([540 + Math.cos(u) * 400 * m, 820 + Math.sin(u) * 290 * m]); } GAYA.shape(P, mixh(PAL.baik, '#FFFFFF', .55), 3060, {});
    GAYA.shape(ell(500, 800, 105, 95, 30), '#9B7BD0', 3061, {}); GAYA.shape(ell(520, 790, 32, 30, 18), '#6A4BA8', 3062, {});
    for (let i = 0; i < 3; i++) { const u = t * .4 + i * 2.1, x = 540 + Math.cos(u) * 265, y = 820 + Math.sin(u) * 175; GAYA.shape(ell(x, y, 52, 24, 20, u), '#E0753B', 3063 + i, {}); GAYA.line([[x - 30 * Math.cos(u), y - 30 * Math.sin(u)], [x + 30 * Math.cos(u), y + 30 * Math.sin(u)]], 3, '#FFE0C0', 3066 + i); }
    for (let i = 0; i < 14; i++) { ctx.fillStyle = PAL.aksen2; ctx.beginPath(); ctx.arc(540 + Math.cos(i * 2.4) * (150 + i * 14) + Math.sin(t + i) * 4, 820 + Math.sin(i * 2.4) * (100 + i * 9), 6, 0, TAU); ctx.fill(); }
    ctx.restore(); _lbl(sp, 'membran sel', 540, 500, a - .5, 36); _lblL(sp, 'inti sel: simpan *DNA*', 500, 945, a - 1, 30); _lblL(sp, 'mitokondria: *pembangkit energi*', 430, 1190, a - 1.6, 34) },
  atom(sp, t, a) { const k = seg(a, 0, .5); if (k <= 0) return;
    for (let j = 0; j < 3; j++) { const rot = j * Math.PI / 3, O = ell(540, 820, 340, 110, 60, rot); ctx.save(); ctx.globalAlpha *= .6 * k; GAYA.line(O.concat([O[0]]), 4, PAL.aksen2, 3070 + j); ctx.restore();
      const u = t * (1.6 + j * .3) + j * 2, ex = Math.cos(u) * 340, ey = Math.sin(u) * 110; GAYA.shape(ell(540 + ex * Math.cos(rot) - ey * Math.sin(rot), 820 + ex * Math.sin(rot) + ey * Math.cos(rot), 20, 20, 16), '#4FA3E0', 3073 + j, {}); }
    [[-22, -14, 1], [18, -18, 0], [0, 14, 1], [-26, 20, 0], [26, 16, 1], [2, -34, 0]].forEach(([dx, dy, p], i) => GAYA.shape(ell(540 + dx * k, 820 + dy * k, 26, 26, 16), p ? '#E0533B' : '#9AA3AD', 3076 + i, {}));
    _lblL(sp, 'inti: *proton* (merah) & *neutron*', 430, 1170, a - .6, 32); _lblL(sp, '*elektron* (biru) mengitari inti', 430, 1250, a - 1.4, 32) },
  pernapasan(sp, t, a) { const b = .5 + .5 * Math.sin(t * 1.7), sx = 1 + .12 * b, masuk = Math.cos(t * 1.7) > 0;
    GAYA.line([[540, 520], [540, 680]], 34, '#F4B7C5', 3080); GAYA.line([[540, 680], [450, 740]], 22, '#F4B7C5', 3081); GAYA.line([[540, 680], [630, 740]], 22, '#F4B7C5', 3082);
    for (const s of [-1, 1]) GAYA.shape(ell(540 + s * 150 * sx, 860, 120 * sx, 190 * sx, 30), '#F08A9A', 3083 + (s > 0), {});
    const dy = 40 * b; GAYA.line([[300, 1080 + dy * .4], [420, 1100 + dy], [540, 1110 + dy], [660, 1100 + dy], [780, 1080 + dy * .4]], 10, '#C0504D', 3085);
    if (a > .4) { if (masuk) _panah(720, 470, 590, 560, '#4FA9D8', 3086); else _panah(490, 560, 360, 470, '#9AA3AD', 3088); }
    _lblL(sp, masuk ? 'tarik napas: *O₂ masuk*' : 'buang napas: *CO₂ keluar*', 430, 1220, a - .5, 40); _lbl(sp, 'diafragma', 200, 1110, a - 1, 32) },
  saraf(sp, t, a) { ikon('otak', 300, 540, 200); GAYA.line([[300, 640], [300, 1150]], 18, '#F2D7A0', 3090); ikon('api', 900, 990, 120);
    const P = [[820, 1000], [620, 980], [420, 960], [300, 950], [300, 760], [300, 640]]; GAYA.line(P, 8, PAL.aksen2, 3091, .8);
    const p = ((Math.max(0, a) * .5) % 1) * (P.length - 1), j = Math.min(P.length - 2, Math.floor(p)), f = p - j, x = lerp(P[j][0], P[j + 1][0], f), y = lerp(P[j][1], P[j + 1][1], f);
    const g = ctx.createRadialGradient(x, y, 2, x, y, 44); g.addColorStop(0, 'rgba(255,240,120,1)'); g.addColorStop(1, 'rgba(255,240,120,0)'); ctx.fillStyle = g; ctx.fillRect(x - 44, y - 44, 88, 88);
    _lblL(sp, 'saraf membawa *sinyal listrik*', 620, 780, a - .5, 38); _lblL(sp, 'secepat ±120 meter per detik', 560, 1120, a - 1.5, 34) },
  'rumah-kaca'(sp, t, a) { ikon('matahari', 170, 500, 180); ctx.save(); ctx.globalAlpha *= .35; GAYA.shape(rr(0, 610, W, 110, 0), '#9AC7E8', 3100, {}); ctx.restore();
    for (let i = 0; i < 9; i++) teks('CO₂', (i * 130 + t * 20) % W, 640 + (i % 3) * 28, 24, PAL.teks);
    GAYA.shape(rr(0, 1150, W, 130, 0), '#6FBF73', 3101, {}); ikon('rumah', 300, 1090, 110); ikon('pohon', 900, 1080, 130);
    _panah(250, 580, 480, 1120, '#F2C94C', 3102, seg(a, .2, 1)); const k2 = seg(a, 1.2, 2), k3 = seg(a, 2, 2.8); if (k2 > 0) _panah(560, 1130, 720, 740, '#E0533B', 3104, k2); if (k3 > 0) _panah(720, 740, 860, 1120, '#E0533B', 3106, k3);
    if (a > 2.8) { ctx.fillStyle = `rgba(240,90,60,${.15 * seg(a, 2.8, 4)})`; ctx.fillRect(0, 720, W, 430); }
    _lbl(sp, 'cahaya masuk', 300, 860, a - .6, 34); _lblL(sp, 'gas rumah kaca *menahan panas*', 640, 560, a - 2, 34); _lblL(sp, 'bumi makin *hangat*', 430, 1225, a - 3, 40) },
  magnet(sp, t, a) { for (let j = 1; j <= 4; j++) { const rx = 170 + j * 45, ry = j * 80, kj = seg(a, j * .2, j * .2 + .4); for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 30; i++) { const u = Math.PI - i / 30 * Math.PI; P.push([540 + Math.cos(u) * rx, 820 + s * Math.sin(u) * ry]); }
      ctx.save(); ctx.globalAlpha *= .7 * kj; GAYA.line(P, 4, PAL.aksen2, 3110 + j * 2 + (s > 0)); ctx.restore(); if (kj >= 1) { const u = Math.PI - ((t * .3 + j * .17) % 1) * Math.PI; ctx.fillStyle = PAL.aksen; ctx.beginPath(); ctx.arc(540 + Math.cos(u) * rx, 820 + s * Math.sin(u) * ry, 8, 0, TAU); ctx.fill(); } } }
    GAYA.shape(rr(360, 765, 180, 110, 10), '#E0533B', 3120, {}); GAYA.shape(rr(540, 765, 180, 110, 10), '#4A6FD8', 3121, {}); teks('U', 450, 822, 64, '#FFFFFF'); teks('S', 630, 822, 64, '#FFFFFF');
    _lblL(sp, 'garis gaya magnet: dari kutub *U* ke *S*', 430, 1210, a - .8, 36) },
  'wujud-zat'(sp, t, a) { [['padat', 200, '#8C6A48'], ['cair', 540, '#4FA9D8'], ['gas', 880, '#9AA3AD']].forEach(([n, cx, c], i) => { const k = seg(a, i * .4, i * .4 + .4); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
      GAYA.line([[cx - 130, 690], [cx - 130, 960], [cx + 130, 960], [cx + 130, 690]], 6, GAYA.ink, 3130 + i);
      for (let j = 0; j < 16; j++) { let x, y; if (i === 0) { x = cx - 75 + (j % 4) * 50 + Math.sin(t * 25 + j) * 3; y = 770 + Math.floor(j / 4) * 50 + Math.cos(t * 23 + j) * 3; }
        else if (i === 1) { if (j > 11) continue; x = cx - 95 + (((j * 47 + t * 40 * (j % 2 ? 1 : -1)) % 190) + 190) % 190; y = 870 + (j % 3) * 28 + Math.sin(t * 3 + j) * 8; }
        else { if (j > 7) continue; x = cx - 110 + Math.abs(((t * (120 + j * 20) + j * 60) % 440) - 220); y = 705 + Math.abs(((t * (100 + j * 15) + j * 90) % 500) - 250); }
        GAYA.shape(ell(x, y, 18, 18, 14), c, 3140 + i * 20 + j, {}); }
      teks(n, cx, 1020, 46, PAL.teks); ctx.restore(); });
    if (a > 1.4) { _panah(340, 620, 400, 620, PAL.aksen, 3200); _panah(680, 620, 740, 620, PAL.aksen, 3202); } _lblL(sp, 'makin panas, partikel makin *bebas bergerak*', 430, 1150, a - 1.6, 34) },
});

// ---- 8 templat tambahan: cari berita tebak-gambar bagaimana-jika rekor zoom-skala polling termometer ----
// cari: kolom pencarian diketik + saran. ketik, saran: [...], sorot (indeks), laju (huruf/detik), hasil, hasilPada
TEMPLAT.cari = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const s = sp.ketik || 'kenapa langit biru', laju = sp.laju ?? 14, n = Math.min(s.length, Math.floor(a * laju)), k = backOut(seg(a, 0, .3)), ts = s.length / laju + .3;
  ctx.save(); ctx.translate(540, 560); ctx.scale(k, k); ctx.translate(-540, -560); GAYA.shape(rr(90, 500, 900, 120, 60), GAYA.card || '#FFF', 3300, { fill: .97 }); ikon('kaca-pembesar', 160, 560, 70, { goyang: 0 });
  ctx.save(); ctx.beginPath(); ctx.rect(210, 500, 760, 120); ctx.clip(); teks(s.slice(0, n) + (n < s.length || Math.floor(t * 2.5) % 2 ? '|' : ''), 220, 562, 46, PAL.teks, { ax: 'left' }); ctx.restore(); ctx.restore();
  const S = sp.saran || []; S.forEach((x, i) => { const ai = a - ts - i * .3; if (ai <= 0) return; kartu(540, 700 + i * 115, 900, 96, i === sp.sorot ? mixh(PAL.aksen3, '#FFFFFF', .5) : GAYA.card, ai, () => { ikon('kaca-pembesar', -400, 0, 42, { goyang: 0 }); teks(x, -350, 2, 38, PAL.teks, { ax: 'left' }); }); });
  if (sp.hasil) { const ah = umur(sp.hasilPada ?? ts + S.length * .3 + .8, t); if (ah > 0) tag(sp.hasil, 540, 720 + S.length * 115 + 40, 44, { age: ah, maxW: 860, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } } };
// berita: siaran berita "BREAKING" + LIVE + teks berjalan. headline, benda/ikon, label, ticker
TEMPLAT.berita = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const k = easeOut(seg(a, 0, .4)); ctx.save(); ctx.translate(lerp(-W, 0, k), 0);
  GAYA.shape(rr(70, 520, 940, 470, 20), mixh(PAL.gelap || '#1E2230', '#000000', .2), 3310, { fill: .97 }); gambarBenda(sp._bendaS || { ikon: sp.ikon || 'megafon' }, 540, 750, 300, a - .2);
  if (Math.floor(t * 2) % 2) { ctx.fillStyle = '#FF4040'; ctx.beginPath(); ctx.arc(905, 570, 12, 0, TAU); ctx.fill(); } teks('LIVE', 955, 572, 30, '#FFFFFF');
  GAYA.shape(rr(70, 930, 250, 60, 8), '#D93A3A', 3311, {}); teks(sp.label || 'BREAKING', 195, 962, 32, '#FFFFFF');
  GAYA.shape(rr(70, 990, 940, 120, 0), GAYA.card || '#FFF', 3312, { fill: .97 }); tag(sp.headline || 'Judul berita', 540, 1050, 44, { bare: true, maxW: 880, age: a - .3 });
  const tk = sp.ticker; if (tk) { GAYA.shape(rr(70, 1110, 940, 64, 0), PAL.aksen, 3313, {}); ctx.save(); ctx.beginPath(); ctx.rect(70, 1110, 940, 64); ctx.clip(); ctx.font = `700 34px ${FONT}`; const s = tk + '   •   ', w = ctx.measureText(s).width, x0 = 70 - (a * 160) % w; for (let x = x0; x < 1010; x += w) teks(s, x, 1143, 34, '#FFFFFF', { ax: 'left' }); ctx.restore(); }
  ctx.restore(); } };
// tebak-gambar: benda disembunyikan lalu dibuka. benda, mode: 'siluet'|'buram'|'kotak', bukaPada, jawab, ukuran
TEMPLAT['tebak-gambar'] = { posisi: 'kanan', pose: 'tanya', gambar(sp, t) { const a = umur(sp.pada ?? .2, t), ab = umur(sp.bukaPada ?? 3, t), b = sp._bendaS; if (a <= 0 || !b) return; const uk = sp.ukuran ?? 500, cx = 540, cy = 800, mode = sp.mode || 'siluet', kb = seg(ab, 0, .4), lama = Math.max(.5, wkt(sp.bukaPada ?? 3, sp) - wkt(sp.pada ?? .2, sp));
  kartu(cx, cy, uk + 90, uk + 90, GAYA.card, a, null); const im = b._src && _GBR[b._src], lb = im && im.width ? uk * Math.min(1, im.width / im.height) : uk; ctx.save();
  if (mode === 'siluet') ctx.filter = `brightness(${kb.toFixed(2)})`; else if (mode === 'buram') ctx.filter = `blur(${Math.round(lerp(lerp(40, 16, seg(a, 0, lama)), 0, kb))}px)`;
  gambarBenda(b, cx, cy, lb, a); ctx.restore();
  if (mode === 'kotak' && kb < 1) { const N = 4, s = (uk + 60) / N; for (let i = 0; i < N * N; i++) { if (a > .3 + ((i * 7) % (N * N)) / (N * N) * Math.max(.3, lama - .4)) continue; const x = cx - (uk + 60) / 2 + (i % N) * s, y = cy - (uk + 60) / 2 + Math.floor(i / N) * s; GAYA.shape(rr(x + 3, y + 3, s - 6, s - 6, 8), _warna(i), 3320 + i, {}); teks('?', x + s / 2, y + s / 2 + 4, 50, '#FFFFFF'); } }
  if (ab <= 0) teks('?', 900, 520, 110, PAL.aksen, { garis: GAYA.ink }); else if (sp.jawab) tag(sp.jawab, cx, cy + uk / 2 + 100, 56, { age: ab, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } };
// bagaimana-jika: "BAGAIMANA JIKA…" + cabang akibat (≤3). jika, benda, akibat: ['a', {teks, ikon, pada}]
TEMPLAT['bagaimana-jika'] = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return;
  tag('BAGAIMANA JIKA…', 540, 500, 40, { age: a, bg: PAL.aksen3 }); tag(sp.jika || '…', 540, 610, 52, { age: a - .2, maxW: 900 }); if (sp._bendaS) gambarBenda(sp._bendaS, 540, 770, 180, a - .3);
  const A = (sp.akibat || []).map(_item), n = A.length, y0 = sp._bendaS ? 880 : 700, cw = n > 2 ? 310 : 420;
  A.forEach((it, i) => { const ai = umur(it.pada ?? 1.2 + i * .9, t); if (ai <= 0) return; const x = n === 1 ? 540 : 190 + i * 700 / (n - 1), y = y0 + 200;
    _panah(540, y0 + 10, lerp(540, x, .85), y - 120, PAL.aksen, 3340 + i * 2, seg(ai, 0, .35));
    kartu(x, y, cw, 220, GAYA.card, ai - .3, () => { if (it.ikon) ikon(it.ikon, 0, -45, 90, { goyang: 0 }); tag(it.teks, 0, it.ikon ? 55 : 0, n > 2 ? 32 : 40, { bare: true, maxW: cw - 30 }); }); }); } };
// rekor: rekor dunia. benda, nilai, satuan, desimal, nama, label, ukuran
TEMPLAT.rekor = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const k = backOut(seg(a, 0, .4)), cx = 540, cy = 850;
  for (let i = 0; i < 12; i++) { const u = i / 12 * TAU + t * .3; ctx.save(); ctx.globalAlpha *= .25 * seg(a, .2, .6); ctx.fillStyle = PAL.aksen3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 450, u, u + .2); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(540, 540); ctx.rotate(-.05); ctx.scale(k, k); GAYA.shape(rr(-270, -50, 540, 100, 50), '#E0B43B', 3350, {}); teks(sp.label || 'REKOR DUNIA', 0, 4, 46, '#FFFFFF', { garis: '#8A6A10' }); ctx.restore();
  gambarBenda(sp._bendaS || { ikon: 'piala' }, cx, cy, sp.ukuran ?? 360, a - .2); ikon('medali', 860, 680, 120, { age: a - .8 });
  if (sp.nilai != null) { const v = sp.nilai * easeOut(seg(a, .5, 1.8)); tag((sp.desimal ? v.toFixed(sp.desimal).replace('.', ',') : Math.round(v).toLocaleString('id-ID')) + (sp.satuan ? ' ' + sp.satuan : ''), 430, 1110, 72, { age: a - .5, bg: mixh(PAL.aksen3, '#FFFFFF', .4) }); }
  if (sp.nama) tag(sp.nama, 430, 1220, 38, { age: a - 1.2, maxW: 600 }); } };
// zoom-skala: zoom keluar beruntun dari kecil ke besar. tahap: ['semut', {objek, label, ukuran}, …]
TEMPLAT['zoom-skala'] = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const L = sp._tahap || [], n = L.length, t0 = wkt(sp.pada ?? .2, sp); if (!n || t < t0) return; const dur = Math.max(.8, (sp._b - t0 - .3) / n), p = clamp((t - t0) / dur, 0, n - .001), i = Math.floor(p), tr = i < n - 1 ? ease(seg(p - i, .75, 1)) : 0, cx = 540, cy = 800, uk = 480, a0 = t - t0;
  const gb = (it, x, y, u, al, age = 1) => { if (!it || al <= 0) return; ctx.save(); ctx.globalAlpha *= al; gambarBenda(it, x, y, u, age); ctx.restore(); }, nm = it => it.label || it.teks || (it.objek || '').replace(/_/g, ' ');
  if (i > 0) { ctx.save(); ctx.globalAlpha *= 1 - tr; GAYA.shape(rr(130, 470, 200, 200, 20), GAYA.card || '#FFF', 3360, { fill: .9 }); ctx.restore(); gb(L[i - 1], 230, 570, 150, 1 - tr); }
  gb(L[i], lerp(cx, 230, tr), lerp(cy, 570, tr), uk * lerp(1, .31, tr), 1, i === 0 ? a0 : 1); if (tr > 0) gb(L[i + 1], cx, cy, uk * lerp(2.4, 1, tr), tr);
  const it = tr > .5 ? L[i + 1] : L[i]; tag(nm(it), 430, 1130, 50, { age: i === 0 ? a0 - .2 : 1 }); if (it.ukuran) tag(it.ukuran, 430, 1225, 36, { age: i === 0 ? a0 - .4 : 1, bg: mixh(PAL.aksen3, '#FFFFFF', .5) });
  if (tr > 0) teks('×', 330, 520, 60, PAL.aksen, { garis: GAYA.ink }); } };
// polling: hasil jajak pendapat berbentuk batang persen. tanya, pilihan: [{teks, nilai}], hasilPada, total
TEMPLAT.polling = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const P = (sp.pilihan || []).map(_item), n = P.length, tot = P.reduce((s, p) => s + (p.nilai || 0), 0) || 1, mx = Math.max(...P.map(p => p.nilai || 0)), a = umur(sp.pada ?? .3, t), k = easeOut(seg(a, .4, 2)), ab = umur(sp.hasilPada ?? 2.4, t);
  if (sp.tanya) tag(sp.tanya, 540, 520, 50, { age: umur(.1, t), maxW: 900 });
  P.forEach((p, i) => { const ai = a - i * .2; if (ai <= 0) return; const y = 680 + i * 140, pr = (p.nilai || 0) / tot, win = ab > 0 && p.nilai === mx;
    kartu(540, y, 880, 110, GAYA.card, ai, () => { ctx.save(); ctx.beginPath(); ctx.rect(-430, -45, 860 * pr * k, 90); ctx.clip(); GAYA.shape(rr(-430, -45, 860, 90, 18), win ? mixh(PAL.baik, '#FFFFFF', .2) : mixh(_warna(i), '#FFFFFF', .45), 3365 + i, {}); ctx.restore();
      teks(p.teks, -400, 2, 40, PAL.teks, { ax: 'left' }); teks(Math.round(pr * 100 * k) + '%', 405, 2, 42, PAL.teks, { ax: 'right' }); });
    if (win) ikon('bintang', 80, y, 70, { age: ab, goyang: 0 }); });
  if (sp.total) teks(sp.total, 540, 690 + n * 140, 32, mixh(PAL.teks, GAYA.card || '#FFFFFF', .35)); } };
// termometer: suhu naik ke nilai. nilai, min, maks, dari, satuan ('°C'), desimal, penanda: [{nilai, teks, pada}], label
TEMPLAT.termometer = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const mn = sp.min ?? 0, mxv = sp.maks ?? 100, v = lerp(sp.dari ?? mn, sp.nilai ?? 50, easeOut(seg(a, .3, 2))), f = clamp((v - mn) / (mxv - mn), 0, 1), x = 400, yt = 520, yb = 1060;
  GAYA.shape(rr(x - 45, yt - 45, 90, yb - yt + 45, 45), GAYA.card || '#FFF', 3370, {}); GAYA.shape(ell(x, yb + 40, 85, 85, 30), GAYA.card || '#FFF', 3371, {});
  const c = f > .66 ? '#E0533B' : f > .33 ? '#F2A93B' : '#4FA9D8', yv = lerp(yb, yt, f); GAYA.shape(ell(x, yb + 40, 62, 62, 30), c, 3372, {}); GAYA.shape(rr(x - 24, yv, 48, yb - yv + 40, 22), c, 3373, {});
  for (let i = 0; i <= 5; i++) { const y = lerp(yb, yt, i / 5); GAYA.line([[x + 50, y], [x + 80, y]], 4, GAYA.ink, 3374 + i); teks(Math.round(lerp(mn, mxv, i / 5)) + '°', x + 135, y, 32, PAL.teks); }
  tag((sp.desimal ? v.toFixed(sp.desimal).replace('.', ',') : Math.round(v)) + (sp.satuan ?? '°C'), 740, yv, 64, { age: a, bg: mixh(c, '#FFFFFF', .5) });
  (sp.penanda || []).forEach((m, i) => { const am = umur(m.pada ?? 1 + i * .6, t); if (am <= 0) return; const y = lerp(yb, yt, clamp((m.nilai - mn) / (mxv - mn), 0, 1)); GAYA.line([[x - 50, y], [x - 90, y]], 6, PAL.aksen, 3380 + i); tag(m.teks, 190, y, 32, { age: am, maxW: 250 }); });
  if (sp.label) tag(sp.label, 430, 1230, 38, { age: a - 1.5, maxW: 620 }); } };

// ---- 10 templat tambahan (pustaka 13): balas-komentar profil geser-kartu rumus alur kotak-misteri struk tinggi peringatan resep ----
const _rp = v => 'Rp' + Math.round(v).toLocaleString('id-ID'), _nm = it => it ? it.label || it.teks || String(it.objek || it.ikon || '').replace(/_/g, ' ') : '';
function _stempelKecil(s, x, y, a, warna = PAL.aksen) { if (a <= 0) return; const k = a < .15 ? lerp(2, 1, a / .15) : 1; ctx.save(); ctx.translate(x, y); ctx.rotate(-.22); ctx.scale(k, k); ctx.globalAlpha *= seg(a, 0, .1) * .92;
  ctx.font = `700 64px ${FONT}`; const w = ctx.measureText(s).width + 60; ctx.strokeStyle = warna; ctx.lineWidth = 9; ctx.strokeRect(-w / 2, -50, w, 100); teks(s, 0, 4, 64, warna); ctx.restore(); }
// balas-komentar: stiker "Membalas komentar @nama" + jawaban. nama, komentar, jawab, jawabPada
TEMPLAT['balas-komentar'] = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const k = backOut(seg(a, 0, .35)), nama = sp.nama || 'penonton';
  ctx.save(); ctx.translate(520, 620); ctx.rotate(-.03); ctx.scale(k, k); GAYA.shape(rr(-420, -120, 840, 240, 28), GAYA.card || '#FFF', 3400, { fill: .97 });
  GAYA.shape(ell(-345, -55, 42, 42, 24), PAL.aksen2, 3401, {}); teks(nama[0].toUpperCase(), -345, -52, 44, '#FFFFFF'); teks('Membalas komentar @' + nama, -285, -58, 32, mixh(PAL.teks, GAYA.card || '#FFFFFF', .35), { ax: 'left' });
  tag(sp.komentar || '…', 20, 40, 42, { bare: true, maxW: 760 }); ctx.restore();
  if (sp.jawab) { const aj = umur(sp.jawabPada ?? 1.4, t); if (aj > 0) tag(sp.jawab, 470, 900, 52, { age: aj, maxW: 760, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); } } };
// profil: kartu identitas hewan/benda/tokoh. nama, benda, data: [['Habitat', 'Hutan'], …] (≤5), label ('PROFIL'), cap, capPada
TEMPLAT.profil = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const D = (sp.data || []).slice(0, 5);
  kartu(540, 800, 920, 560, GAYA.card, a, () => { GAYA.shape(rr(-460, -280, 920, 96, 26), PAL.aksen2, 3405, {}); teks((sp.label || 'PROFIL') + (sp.nama ? ': ' + sp.nama : ''), 0, -230, 44, '#FFFFFF'); });
  if (a < .3) return; gambarBenda(sp._bendaS, 270, 830, 300, a - .3);
  D.forEach(([kunci, isi], i) => { const ai = a - .5 - i * .35; if (ai <= 0) return; const y = 650 + i * 82; ctx.save(); ctx.globalAlpha *= seg(ai, 0, .25); teks(kunci, 470, y - 14, 28, mixh(PAL.teks, GAYA.card || '#FFFFFF', .4), { ax: 'left' }); teks(isi, 470, y + 20, 36, PAL.teks, { ax: 'left' }); ctx.restore(); });
  if (sp.cap) _stempelKecil(sp.cap, 760, 1000, umur(sp.capPada ?? .8 + D.length * .35, t)); } };
// geser-kartu: kartu digeser kanan (benar) / kiri (salah). kartu: [{teks, benda, benar, pada}], kiri ('MITOS'), kanan ('FAKTA')
TEMPLAT['geser-kartu'] = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const K = sp._kartu || [], n = K.length; if (!n) return; const t0 = wkt(sp.pada ?? .3, sp), per = Math.max(.9, (sp._b - t0 - .6) / n), ts = K.map((k, i) => k.pada != null ? wkt(k.pada, sp) : t0 + (i + 1) * per - .3);
  teks('✗ ' + (sp.kiri || 'MITOS'), 200, 500, 40, PAL.aksen, { garis: GAYA.card || '#FFFFFF' }); teks((sp.kanan || 'FAKTA') + ' ✓', 880, 500, 40, PAL.baik, { garis: GAYA.card || '#FFFFFF' });
  const depan = ts.findIndex(x => t < x + .6); for (let i = n - 1; i >= 0; i--) { const it = K[i], as = t - ts[i]; if (as > .6) continue; const d = i - Math.max(0, depan); if (d > 2) continue; const dir = it.benar ? 1 : -1, ks = as > 0 ? easeIn(seg(as, .15, .6)) : 0;
    ctx.save(); ctx.translate(540 + dir * 900 * ks, 820 + d * 26); ctx.rotate(dir * .45 * ks + (as > 0 ? dir * .06 * seg(as, 0, .15) : 0)); ctx.scale(1 - d * .05, 1 - d * .05); if (t < t0) ctx.globalAlpha *= 0;
    GAYA.shape(rr(-320, -250, 640, 500, 30), GAYA.card || '#FFF', 3410 + i, { fill: .98 }); if (d === 0) { if (it._b) gambarBenda(it._b, 0, -70, 240, 1); tag(it.teks || '', 0, it._b ? 150 : 0, it._b ? 40 : 50, { bare: true, maxW: 580 }); }
    if (as > 0) _stempelKecil(it.benar ? (sp.kanan || 'FAKTA') : (sp.kiri || 'MITOS'), 0, -150, as, it.benar ? PAL.baik : PAL.aksen); ctx.restore(); } } };
// rumus: persamaan bergambar. rumus: ['air', '+', 'gula', '=', {objek, label}] (operator: + - × ÷ = →)
TEMPLAT.rumus = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const R = sp._rumus || [], n = R.length; if (!n) return; const a = umur(sp.pada ?? .3, t), jeda = sp.jeda ?? .55, lebar = R.map(r => r.op ? 90 : 230), tot = lebar.reduce((s, w) => s + w, 0), sk = Math.min(1, 960 / tot); let x = 540 - tot * sk / 2;
  R.forEach((r, i) => { const w = lebar[i] * sk, cx = x + w / 2, ai = a - i * jeda; x += w; if (ai <= 0) return; const akhir = i === n - 1;
    if (r.op) { const k = backOut(seg(ai, 0, .3)); ctx.save(); ctx.translate(cx, 780); ctx.scale(k, k); teks(r.op, 0, 0, 96, PAL.aksen, { garis: GAYA.card || '#FFFFFF' }); ctx.restore(); return; }
    if (akhir) { ctx.save(); ctx.globalAlpha *= .35 * seg(ai, 0, .4); ctx.fillStyle = PAL.aksen3; ctx.beginPath(); ctx.arc(cx, 780, 150 * sk + 10 * Math.sin(t * 5), 0, TAU); ctx.fill(); ctx.restore(); }
    gambarBenda(r, cx, 780, 200 * sk, ai); tag(_nm(r), cx, 960, 36 * Math.max(.8, sk), { age: ai - .2, maxW: w + 20 }); }); } };
// alur: pohon keputusan YA / TIDAK. tanya, ya, tidak ('teks' atau {teks, ikon}), pilih: 'ya'|'tidak', pilihPada
TEMPLAT.alur = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; tag(sp.tanya || '?', 540, 560, 48, { age: a, maxW: 820, bg: mixh(PAL.aksen3, '#FFFFFF', .5) });
  const ap = umur(sp.pilihPada ?? 99, t), pil = sp.pilih, B = [['ya', sp.ya || '…', 250, PAL.baik], ['tidak', sp.tidak || '…', 830, PAL.aksen]];
  B.forEach(([lab, isi, x, c], i) => { const ai = a - .6 - i * .5; if (ai <= 0) return; ctx.save(); if (ap > 0 && pil && pil !== lab) ctx.globalAlpha *= lerp(1, .3, seg(ap, 0, .3));
    _panah(540, 630, lerp(540, x, .95), 770, c, 3420 + i * 2, seg(ai, 0, .4)); tag(lab.toUpperCase(), lerp(540, x, .5) + (i ? 50 : -50), 690, 34, { age: ai - .2, bg: mixh(c, '#FFFFFF', .35) });
    const it = _item(isi); kartu(x, 890, 380, 210, GAYA.card, ai - .3, () => { if (it.ikon) ikon(it.ikon, 0, -45, 86, { goyang: 0 }); tag(it.teks, 0, it.ikon ? 52 : 0, 34, { bare: true, maxW: 340 }); }); ctx.restore(); });
  if (ap > 0 && pil) { const x = pil === 'ya' ? 250 : 830, k = seg(ap, 0, .4), O = ell(x, 890, 215, 130, 40); GAYA.line(O.slice(0, Math.max(2, Math.round(O.length * k))), 8, PAL.aksen3, 3430); } } };
// kotak-misteri: kotak hadiah bergetar lalu terbuka. benda, bukaPada, jawab
TEMPLAT['kotak-misteri'] = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t), ab = umur(sp.bukaPada ?? 2.5, t); if (a <= 0) return; const cx = 470, cy = 960, k0 = backOut(seg(a, 0, .4)), sh = ab < 0 ? Math.sin(t * 30) * 7 * seg(a, .5, 2.2) : 0;
  if (ab > 0) { const k = backOut(seg(ab, .1, .7)); ctx.save(); ctx.globalAlpha *= seg(ab, 0, .3); for (let i = 0; i < 10; i++) { const u = i / 10 * TAU + t * .6, r2 = 230 + 30 * Math.sin(t * 5 + i); GAYA.line([[cx + Math.cos(u) * 150, cy - 330 + Math.sin(u) * 150], [cx + Math.cos(u) * r2, cy - 330 + Math.sin(u) * r2]], 7, PAL.aksen3, 3440 + i); } ctx.restore();
    gambarBenda(sp._bendaS, cx, lerp(cy, cy - 330, k), 280, ab - .1); }
  ctx.save(); ctx.translate(cx + sh, cy); ctx.scale(k0, k0); GAYA.shape(rr(-200, -110, 400, 270, 16), PAL.aksen2, 3450, {}); GAYA.shape(rr(-30, -110, 60, 270, 0), PAL.aksen3, 3451, {}); if (ab <= 0) teks('?', 0, 30, 130, '#FFFFFF', { garis: GAYA.ink }); ctx.restore();
  const lk = ab > 0 ? easeOut(seg(ab, 0, .5)) : 0; ctx.save(); ctx.translate(cx + sh + lk * 380, cy - 135 - lk * 330); ctx.rotate(lk * 1.3 + (ab < 0 ? Math.sin(t * 30) * .04 : 0)); ctx.scale(k0, k0); GAYA.shape(rr(-220, -38, 440, 76, 14), PAL.aksen2, 3452, {}); GAYA.shape(rr(-30, -38, 60, 76, 0), PAL.aksen3, 3453, {});
  if (ab <= 0) for (const s of [-1, 1]) GAYA.shape(ell(s * 55, -70, 60, 30, 20, s * .5), PAL.aksen3, 3454 + (s > 0), {}); ctx.restore();
  if (ab > 0 && (sp.jawab || _nm(sp._bendaS))) tag(sp.jawab || _nm(sp._bendaS), cx, 1180, 52, { age: ab - .4, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } };
// struk: nota belanja tercetak, total menghitung. item: [{teks, harga}], judulStruk, cap ('LUNAS'), capPada
TEMPLAT.struk = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const I = (sp.item || []).slice(0, 7), n = I.length, H2 = 230 + n * 66 + 110, x0 = 170, w = 580, y0 = 490, k = easeOut(seg(a, 0, .5 + n * .2));
  GAYA.shape(rr(x0 - 30, y0 - 34, w + 60, 50, 14), GAYA.ink || '#333', 3460, {}); ctx.save(); ctx.beginPath(); ctx.rect(x0 - 10, y0, w + 20, H2 * k + 16); ctx.clip();
  const P = [[x0, y0], [x0 + w, y0]]; for (let i = 0; i <= 14; i++) P.push([x0 + w - i * w / 14, y0 + H2 + (i % 2 ? 0 : 14)]); GAYA.shape(P, '#FFFDF5', 3461, { fill: .98 });
  teks(sp.judulStruk || 'STRUK BELANJA', x0 + w / 2, y0 + 60, 36, '#333'); GAYA.line([[x0 + 20, y0 + 105], [x0 + w - 20, y0 + 105]], 3, '#BBB', 3462);
  I.forEach((it, i) => { const y = y0 + 150 + i * 66; teks(it.teks, x0 + 28, y, 32, '#333', { ax: 'left' }); teks(_rp(it.harga || 0), x0 + w - 28, y, 32, '#333', { ax: 'right' }); });
  const yT = y0 + 150 + n * 66 + 30, tot = I.reduce((s, i) => s + (i.harga || 0), 0); GAYA.line([[x0 + 20, yT - 32], [x0 + w - 20, yT - 32]], 3, '#BBB', 3463);
  teks('TOTAL', x0 + 28, yT + 14, 40, '#333', { ax: 'left' }); teks(_rp(tot * easeOut(seg(a, .5 + n * .2, 1.7 + n * .2))), x0 + w - 28, yT + 14, 40, PAL.aksen, { ax: 'right' }); ctx.restore();
  if (sp.cap) _stempelKecil(sp.cap, x0 + w / 2, y0 + H2 / 2 + 20, umur(sp.capPada ?? 2 + n * .2, t)); } };
// tinggi: benda berjajar dengan tinggi sebanding + garis ukur. item: [{objek/ikon, label, nilai, satuan}] (≤4)
TEMPLAT.tinggi = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const I = (sp.item || []).map(_item).slice(0, 4), n = I.length; if (!n) return; const mx = Math.max(...I.map(i => i.nilai || 1)), base = 1120, Hm = 560, a = umur(sp.pada ?? .3, t), x0 = 140, gap = n > 1 ? 520 / (n - 1) : 0;
  ctx.save(); ctx.globalAlpha *= .25; for (let i = 0; i <= 4; i++) GAYA.line([[60, base - Hm * i / 4], [780, base - Hm * i / 4]], 2, PAL.teks, 3470 + i); ctx.restore(); GAYA.line([[60, base], [780, base]], 6, GAYA.ink, 3475);
  I.forEach((it, i) => { const ai = a - i * .5; if (ai <= 0) return; const h = Hm * (it.nilai || 1) / mx * easeOut(seg(ai, 0, .6)), x = n > 1 ? x0 + i * gap : 400, im = it._src && _GBR[it._src];
    if (it._src && im && im.width) { const lb = h * im.width / im.height; gambarObjek(it._src, x, base - h / 2, Math.min(lb, 300), 1, { ayun: 0 }); } else if (it.ikon) ikon(it.ikon, x, base - h / 2, h, { goyang: 0 }); else GAYA.shape(rr(x - 50, base - h, 100, h, 12), _warna(i), 3476 + i, {});
    GAYA.line([[x + 95, base], [x + 95, base - h]], 4, PAL.aksen, 3480 + i); tag((it.nilai ?? '') + (it.satuan ? ' ' + it.satuan : ''), x, base - h - 40, 34, { age: ai - .5, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); tag(_nm(it), x, base + 50, 32, { age: ai - .2, maxW: 220 }); }); } };
// peringatan: pita bahaya + segitiga "!" berdenyut. teks, sub
TEMPLAT.peringatan = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const k = easeOut(seg(a, 0, .35));
  const pita = (y, rot, dir) => { ctx.save(); ctx.translate(540, y); ctx.rotate(rot); ctx.beginPath(); ctx.rect(-700, -42, 1400, 84); ctx.clip(); ctx.fillStyle = '#F2C230'; ctx.fillRect(-700, -42, 1400, 84); ctx.fillStyle = '#222';
    const o = ((t * 120 * dir) % 120 + 120) % 120; for (let x = -840 + o; x < 760; x += 120) { ctx.beginPath(); ctx.moveTo(x, -42); ctx.lineTo(x + 60, -42); ctx.lineTo(x + 20, 42); ctx.lineTo(x - 40, 42); ctx.fill(); } ctx.restore(); };
  pita(lerp(-120, 500, k), -.07, 1); pita(lerp(2100, 1240, k), .06, -1);
  const s = (1 + .06 * Math.sin(t * 8)) * backOut(seg(a, .15, .5)); ctx.save(); ctx.translate(540, 790); ctx.scale(s, s); GAYA.shape([[0, -200], [225, 175], [-225, 175]], '#F2C230', 3490, {}); teks('!', 0, 50, 230, '#222'); ctx.restore();
  if (sp.teks) tag(sp.teks, 460, 1050, 54, { age: a - .4, maxW: 780 }); if (sp.sub) tag(sp.sub, 460, 1140, 34, { age: a - .8, maxW: 760, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); } };
// resep: bahan masuk panci satu per satu, lalu hasil muncul. bahan: ['telur', …], hasil, jeda, hasilPada
TEMPLAT.resep = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const B = sp._bahan || [], n = B.length, a = umur(sp.pada ?? .3, t); if (a <= 0) return; const cx = 440, cy = 1010, per = sp.jeda ?? .9, ah = umur(sp.hasilPada ?? .3 + n * per + .5, t);
  for (let i = 0; i < 3; i++) { const p = (t * .4 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= .5 * (1 - p); ikon('awan', cx + (i - 1) * 70 + Math.sin(t + i) * 20, cy - 140 - p * 200, 80 + p * 60, { warna: '#E6E9EE', goyang: 0 }); ctx.restore(); }
  let lbl = null; B.forEach((b, i) => { const ai = a - i * per; if (ai <= 0) return; const k = seg(ai, 0, .8); if (ai < per) lbl = [b, ai];
    if (k < 1) { const sx = i % 2 ? 860 : 160; gambarBenda(b, lerp(sx, cx, k), lerp(600, cy - 70, k) - Math.sin(k * Math.PI) * 200, 170 * (1 - .4 * k), 1); }
    else if (ai < 1.15) for (let j = 0; j < 6; j++) { const u = -Math.PI / 2 + (j - 2.5) * .35, d = (ai - .8) * 400; ctx.fillStyle = '#9FD3F0'; ctx.beginPath(); ctx.arc(cx + Math.cos(u) * d, cy - 80 + Math.sin(u) * d + d * d * .004, 9, 0, TAU); ctx.fill(); } });
  GAYA.shape(rr(cx - 210, cy - 70, 420, 230, 50), '#5B6270', 3500, {}); GAYA.shape(ell(cx, cy - 70, 220, 34, 30), '#3E434E', 3501, {}); GAYA.line([[cx - 210, cy - 20], [cx - 270, cy - 30]], 18, '#3E434E', 3502); GAYA.line([[cx + 210, cy - 20], [cx + 270, cy - 30]], 18, '#3E434E', 3503);
  if (ah > 0 && sp._hasil) { gambarBenda(sp._hasil, cx, cy - 120 - 200 * easeOut(seg(ah, 0, .5)), 260, ah); tag(_nm(sp._hasil), 540, 520, 50, { age: ah, bg: mixh(PAL.baik, '#FFFFFF', .5) }); }
  else if (lbl) tag('+ ' + _nm(lbl[0]), 540, 520, 46, { age: lbl[1] }); } };

// ---- 10 templat tambahan (pustaka 14): baterai jam-maju kalender-sobek celengan gelas dadu senter langkah-kaki detak memuat ----
const _durA = (sp, v) => Math.max(.8, sp._b - wkt(v, sp) - .5);
// baterai: baterai terkuras / terisi. dari, nilai (0–100), mengisi (petir), label
TEMPLAT.baterai = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const v = lerp(sp.dari ?? 100, sp.nilai ?? 20, easeOut(seg(a, .3, 2.2))), f = clamp(v / 100, 0, 1), c = f > .5 ? PAL.baik : f > .2 ? '#F2A93B' : '#E0533B', x0 = 140, y0 = 650, w = 600, h = 280, k = backOut(seg(a, 0, .35));
  ctx.save(); ctx.translate(450, 790); ctx.scale(k, k); ctx.translate(-450, -790); GAYA.shape(rr(x0, y0, w, h, 36), GAYA.card || '#FFF', 3600, {}); GAYA.shape(rr(x0 + w, y0 + 90, 40, 100, 12), GAYA.ink || '#333', 3601, {});
  if (f > .01 && !(f < .2 && Math.floor(t * 3) % 2)) GAYA.shape(rr(x0 + 20, y0 + 20, (w - 40) * f, h - 40, 22), c, 3602, {});
  teks(Math.round(v) + '%', x0 + w / 2, y0 + h / 2 + 4, 96, PAL.teks, { garis: GAYA.card || '#FFFFFF' });
  if (sp.mengisi) { const bx = x0 + w - 90, by = y0 + h / 2, s = 1 + .08 * Math.sin(t * 6); GAYA.shape([[0, -75], [-42, 10], [-6, 10], [-22, 75], [42, -14], [6, -14], [22, -75]].map(([x, y]) => [bx + x * s, by + y * s]), '#FFE066', 3603, {}); } ctx.restore();
  if (sp.label) tag(sp.label, 450, 1060, 44, { age: a - 1, maxW: 760 }); } };
// jam-maju: jarum jam berputar cepat dari jam A ke jam B. dari: '22:00', ke: '06:00', label
const _menit = s => { const [h, m] = String(s).split(/[:.]/).map(Number); return h * 60 + (m || 0); }, _jamStr = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
TEMPLAT['jam-maju'] = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const m0 = _menit(sp.dari ?? '07:00'); let m1 = _menit(sp.ke ?? '12:00'); if (m1 <= m0) m1 += 1440; const m = lerp(m0, m1, ease(seg(a, .4, Math.min(3, _durA(sp, sp.pada ?? .2) - .6)))), cx = 440, cy = 820, r = 250, k = backOut(seg(a, 0, .35));
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); GAYA.shape(ell(0, 0, r, r, 48), GAYA.card || '#FFF', 3610, {}); GAYA.line(ell(0, 0, r, r, 48).concat([[r, 0]]), 10, GAYA.ink, 3611);
  for (let i = 0; i < 12; i++) { const u = i / 12 * TAU; GAYA.line([[Math.cos(u) * (r - 20), Math.sin(u) * (r - 20)], [Math.cos(u) * (r - (i % 3 ? 40 : 60)), Math.sin(u) * (r - (i % 3 ? 40 : 60))]], i % 3 ? 4 : 8, GAYA.ink, 3612 + i); }
  const uh = ((m / 60) % 12) / 12 * TAU - Math.PI / 2, um = (m % 60) / 60 * TAU - Math.PI / 2; GAYA.line([[0, 0], [Math.cos(uh) * 130, Math.sin(uh) * 130]], 16, GAYA.ink, 3625); GAYA.line([[0, 0], [Math.cos(um) * 200, Math.sin(um) * 200]], 9, PAL.aksen, 3626);
  GAYA.shape(ell(0, 0, 16, 16, 16), PAL.aksen, 3627, {}); ctx.restore(); const jam = Math.floor((m % 1440) / 60); ikon(jam >= 6 && jam < 18 ? 'matahari' : 'bulan', 800, 570, 140);
  tag(_jamStr(m), cx, 1125, 64, { age: a, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (sp.label) tag(sp.label, cx, 1220, 38, { age: a - 1, maxW: 700 }); } };
// kalender-sobek: lembar kalender disobek satu per satu. dari (1), jumlah (hari), bulan ('HARI KE-'), label
TEMPLAT['kalender-sobek'] = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const N = Math.max(1, sp.jumlah ?? 7), d0 = sp.dari ?? 1, p = seg(a, .4, Math.min(_durA(sp, sp.pada ?? .3) - .4, .4 + N * .5)) * (N - 1), i = Math.min(N - 1, Math.floor(p)), fp = p - Math.floor(p), cx = 440, cy = 820, w = 460, h = 500;
  const halaman = (n, warna) => { GAYA.shape(rr(-w / 2, -h / 2 + 60, w, h - 60, 16), warna, 3630 + (n % 3), { fill: .98 }); teks(String(n), 0, 50, 220, PAL.teks); };
  GAYA.shape(rr(cx - w / 2 + 6, cy - h / 2 + 70, w, h - 60, 16), mixh(GAYA.card || '#FFFFFF', '#000000', .1), 3634, {});
  ctx.save(); ctx.translate(cx, cy); halaman(d0 + i, GAYA.card || '#FFF'); GAYA.shape(rr(-w / 2, -h / 2, w, 100, 16), PAL.aksen, 3635, {}); teks(sp.bulan || 'HARI KE-', 0, -h / 2 + 50, 44, '#FFFFFF');
  for (const s of [-1, 1]) GAYA.shape(ell(s * 120, -h / 2, 16, 26, 14), GAYA.ink, 3636 + (s > 0), {}); ctx.restore();
  if (p >= 1 && fp > .001 && fp < .9) { ctx.save(); ctx.translate(cx + fp * 320, cy + fp * fp * 700); ctx.rotate(fp * 1.1); ctx.globalAlpha *= 1 - fp; halaman(d0 + i - 1, GAYA.card || '#FFF'); ctx.restore(); }
  if (sp.label) tag(sp.label, cx, 1180, 42, { age: a - .8, maxW: 700 }); } };
// celengan: koin jatuh ke celengan, jumlah uang menghitung. jumlah (koin, ≤12), nilai (per koin), label
TEMPLAT.celengan = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const N = Math.min(12, sp.jumlah ?? 6), per = Math.min(.6, (_durA(sp, sp.pada ?? .3) - 1) / N), cx = 440, cy = 960; let masuk = 0;
  for (let i = 0; i < N; i++) { const ai = a - .4 - i * per, k = seg(ai, 0, .45); if (ai <= 0) continue; if (k >= 1) { masuk++; continue; } ikon('koin', cx + 20, lerp(480, cy - 170, easeIn(k)), 90, { goyang: 0 }); }
  const sq = masuk > 0 ? 1 + .04 * Math.exp(-((a - .4 - (masuk - 1) * per - .45) * 8)) : 1; ctx.save(); ctx.translate(cx, cy); ctx.scale(sq, 1 / sq); const pink = '#F4A6B8';
  for (const x of [-110, -50, 60, 120]) GAYA.shape(rr(x - 22, 70, 44, 80, 10), mixh(pink, '#000000', .15), 3640 + x, {}); GAYA.shape(ell(0, 0, 230, 160, 40), pink, 3645, {}); GAYA.shape([[-120, -120], [-80, -190], [-40, -140]], pink, 3646, {});
  GAYA.shape(ell(225, 10, 42, 52, 24), mixh(pink, '#000000', .1), 3647, {}); for (const s of [-1, 1]) GAYA.shape(ell(225, 10 + s * 16, 7, 9, 10), '#9B4A5C', 3648 + (s > 0), {}); GAYA.shape(ell(120, -50, 12, 12, 12), GAYA.ink, 3650, {});
  GAYA.shape(rr(-30, -168, 90, 18, 8), '#9B4A5C', 3651, {}); ctx.restore();
  tag(_rp(masuk * (sp.nilai ?? 1000)), cx, 1200, 60, { age: a - .2, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (sp.label) tag(sp.label, cx, 560, 40, { age: a - 1, maxW: 700 }); } };
// gelas: gelas terisi air satu per satu. jumlah (≤8), isi (gelas terisi), label
TEMPLAT.gelas = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const N = Math.min(8, sp.jumlah ?? 8), isi = Math.min(N, sp.isi ?? N), per = Math.min(.5, (_durA(sp, sp.pada ?? .3) - 1) / Math.max(1, isi)), kol = N > 4 ? Math.ceil(N / 2) : N, gw = 140, gh = 200; let penuh = 0;
  for (let i = 0; i < N; i++) { const r = Math.floor(i / kol), c = i % kol, x = 440 + (c - (kol - 1) / 2) * 175, y = N > 4 ? (r ? 1000 : 740) : 840, k0 = backOut(seg(a - i * .08, 0, .3)); if (k0 <= 0) continue;
    const f = i < isi ? ease(seg(a, .4 + i * per, .4 + i * per + per * .9)) : 0; if (f >= 1) penuh++; const P = [[x - gw / 2, y - gh / 2], [x + gw / 2, y - gh / 2], [x + gw * .38, y + gh / 2], [x - gw * .38, y + gh / 2]];
    ctx.save(); ctx.translate(x, y); ctx.scale(k0, k0); ctx.translate(-x, -y); if (f > 0) { ctx.save(); ctx.beginPath(); P.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip(); const yt = y + gh / 2 - (gh - 20) * f, wv = []; for (let xx = x - gw / 2; xx <= x + gw / 2; xx += 10) wv.push([xx, yt + Math.sin(xx * .1 + t * 6) * 5 * (f < 1 ? 1 : .4)]); wv.push([x + gw / 2, y + gh / 2], [x - gw / 2, y + gh / 2]); GAYA.shape(wv, '#4FA9D8', 3660 + i, {}); ctx.restore(); }
    GAYA.line(P.concat([P[0]]), 6, GAYA.ink, 3670 + i); ctx.restore(); }
  tag(penuh + ' / ' + N + ' gelas', 440, 1220, 52, { age: a - .3, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (sp.label) tag(sp.label, 440, 560, 40, { age: a - 1, maxW: 760 }); } };
// dadu: dadu dikocok (atau koin dilempar) lalu berhenti. hasil (1–6, atau 'angka'/'gambar'), mode: 'dadu'|'koin', berhentiPada, label
const _PIP = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
TEMPLAT.dadu = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t), ab = umur(sp.berhentiPada ?? 2.2, t); if (a <= 0) return; const cx = 440, cy = 830, koin = sp.mode === 'koin';
  if (koin) { const sx = ab > 0 ? 1 : Math.abs(Math.cos(t * 16)), y = ab > 0 ? cy - 30 * Math.exp(-ab * 6) * Math.abs(Math.sin(ab * 20)) : cy - 200 * Math.abs(Math.sin(a * 3.2)), depan = ab > 0 ? sp.hasil !== 'gambar' : Math.cos(t * 16) > 0;
    ctx.save(); ctx.translate(cx, y); ctx.scale(sx, 1); GAYA.shape(ell(0, 0, 200, 200, 40), '#E8B83B', 3680, {}); GAYA.line(ell(0, 0, 165, 165, 40).concat([[165, 0]]), 6, '#B8862B', 3681); if (depan) teks(sp.angka || '1000', 0, 6, 90, '#8A5A10'); else ikon('bintang', 0, 0, 200, { warna: '#B8862B', goyang: 0 }); ctx.restore(); }
  else { const muka = ab > 0 ? clamp(Math.round(+sp.hasil || 6), 1, 6) : 1 + Math.floor(t * 12) % 6, rot = ab > 0 ? .08 * Math.exp(-ab * 4) * Math.sin(ab * 20) : Math.sin(t * 9) * .5, y = ab > 0 ? cy : cy - 120 * Math.abs(Math.sin(a * 4));
    ctx.save(); ctx.translate(cx, y); ctx.rotate(rot); GAYA.shape(rr(-150, -150, 300, 300, 40), GAYA.card || '#FFF', 3685, {}); GAYA.line(rr(-150, -150, 300, 300, 40).concat([[-110, -150]]), 6, GAYA.ink, 3686);
    _PIP[muka].forEach(([px, py], i) => GAYA.shape(ell(px * 80, py * 80, 28, 28, 18), muka === 1 ? PAL.aksen : GAYA.ink || '#222', 3687 + i, {})); ctx.restore(); }
  if (ab > 0) tag(sp.label || (koin ? (sp.hasil === 'gambar' ? 'Gambar!' : 'Angka!') : 'Dapat ' + sp.hasil + '!'), cx, 1130, 56, { age: ab, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } };
// senter: layar gelap, sorot senter mencari lalu menemukan benda. benda, sekitar: [ikon/objek pengecoh], ketemuPada, jawab
TEMPLAT.senter = { posisi: 'kanan', pose: 'lihat', gambar(sp, t) { const a = umur(sp.pada ?? .1, t), ak = umur(sp.ketemuPada ?? 3, t); if (a <= 0) return; const tx = 380, ty = 820;
  (sp.sekitar || ['awan', 'buku', 'jam']).forEach((n, i) => { const u = i / 3 * TAU + .6; gambarBenda(_benda(n), 440 + Math.cos(u) * 300, 840 + Math.sin(u) * 260, 150, 1); });
  gambarBenda(sp._bendaS, tx, ty, 240, 1); const x = ak > 0 ? lerp(440 + Math.sin(t * 1.3) * 300, tx, ease(seg(ak, 0, .4))) : 440 + Math.sin(t * 1.3) * 300, y = ak > 0 ? lerp(820 + Math.sin(t * 2.1) * 220, ty, ease(seg(ak, 0, .4))) : 820 + Math.sin(t * 2.1) * 220, r = 170 + 80 * ease(seg(ak, .3, .8));
  ctx.save(); ctx.fillStyle = 'rgba(8,10,20,0.9)'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(x, y, r, 0, TAU, true); ctx.fill('evenodd'); const g = ctx.createRadialGradient(x, y, r * .7, x, y, r); g.addColorStop(0, 'rgba(8,10,20,0)'); g.addColorStop(1, 'rgba(8,10,20,0.9)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,180,0.10)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  if (ak > .4) tag(sp.jawab || 'Ketemu!', tx, 1130, 56, { age: ak - .4, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } };
// langkah-kaki: jejak kaki berjalan, angka menghitung. jumlah (angka akhir), satuan ('langkah'), label
TEMPLAT['langkah-kaki'] = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const P = u => [lerp(130, 780, u) + Math.sin(u * 7) * 70, lerp(1180, 620, u)], N = 16, k = seg(a, .2, Math.min(_durA(sp, sp.pada ?? .2) - .3, 3.5));
  for (let i = 0; i < N; i++) { const u = i / (N - 1); if (u > k) break; const [x, y] = P(u), [x2, y2] = P(Math.min(1, u + .01)), d = Math.atan2(y2 - y, x2 - x), s = i % 2 ? 1 : -1, fx = x + Math.cos(d + Math.PI / 2) * 28 * s, fy = y + Math.sin(d + Math.PI / 2) * 28 * s;
    ctx.save(); ctx.globalAlpha *= lerp(.35, 1, u); ctx.translate(fx, fy); ctx.rotate(d + Math.PI / 2); GAYA.shape(ell(0, 6, 18, 30, 16), GAYA.ink || '#333', 3700 + i, {}); for (let j = 0; j < 3; j++) GAYA.shape(ell(-10 + j * 10, -30 - (j === 1 ? 4 : 0), 6, 6, 10), GAYA.ink || '#333', 3720 + i * 3 + j, {}); ctx.restore(); }
  const v = Math.round((sp.jumlah ?? 10000) * easeOut(k)); tag(v.toLocaleString('id-ID') + ' ' + (sp.satuan ?? 'langkah'), 330, 600, 54, { age: a, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (sp.label) tag(sp.label, 400, 1240, 38, { age: a - 1, maxW: 700 }); } };
// detak: monitor detak jantung (EKG) + angka BPM. bpm (72), label
const _ekg = f => f < .1 ? .1 * Math.sin(f / .1 * Math.PI) : f < .18 ? 0 : f < .2 ? -(f - .18) / .02 * .15 : f < .23 ? lerp(-.15, 1, (f - .2) / .03) : f < .26 ? lerp(1, -.3, (f - .23) / .03) : f < .29 ? lerp(-.3, 0, (f - .26) / .03) : f > .4 && f < .55 ? .22 * Math.sin((f - .4) / .15 * Math.PI) : 0;
TEMPLAT.detak = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const bpm = sp.bpm ?? 72, x0 = 80, y0 = 600, w = 920, h = 400, k = backOut(seg(a, 0, .35)), c = sp.warna || '#3BE07A';
  ctx.save(); ctx.translate(540, 800); ctx.scale(k, k); ctx.translate(-540, -800); GAYA.shape(rr(x0, y0, w, h, 26), '#11161F', 3740, { fill: .98 }); ctx.strokeStyle = 'rgba(59,224,122,0.12)'; ctx.lineWidth = 2;
  for (let x = x0 + 40; x < x0 + w; x += 60) { ctx.beginPath(); ctx.moveTo(x, y0 + 10); ctx.lineTo(x, y0 + h - 10); ctx.stroke(); } for (let y = y0 + 40; y < y0 + h; y += 60) { ctx.beginPath(); ctx.moveTo(x0 + 10, y); ctx.lineTo(x0 + w - 10, y); ctx.stroke(); }
  const per = 320, sp2 = bpm / 60 * per; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 10, y0, w - 20, h); ctx.clip(); ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.shadowColor = c; ctx.shadowBlur = 14; ctx.beginPath();
  for (let x = x0 + 20; x < x0 + w - 20; x += 4) { const f = ((((x - x0) + a * sp2) / per) % 1 + 1) % 1, y = y0 + h * .62 - _ekg(1 - f) * h * .45; if (x === x0 + 20) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
  const beat = ((a * bpm / 60) % 1), dn = 1 + .18 * Math.exp(-beat * 8); ikon('hati', x0 + 90, y0 + 70, 80 * dn, { warna: '#E0533B', goyang: 0 }); teks(String(bpm), x0 + 220, y0 + 72, 64, c); teks('BPM', x0 + 320, y0 + 80, 30, c, { ax: 'left' }); ctx.restore();
  if (sp.label) tag(sp.label, 440, 1110, 44, { age: a - 1, maxW: 760 }); } };
// memuat: layar loading lucu. teks ('Memuat'), nilai (100), tips, label (setelah selesai)
TEMPLAT.memuat = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const dur = Math.min(_durA(sp, sp.pada ?? .2) - .8, 3.2), tot = sp.nilai ?? 100, k = seg(a, .3, dur), v = Math.round(tot * (k < .7 ? k / .7 * .86 : k < .85 ? .86 + (k - .7) * .2 : .89 + (k - .85) / .15 * .11)), selesai = a > dur + .1;
  for (let i = 0; i < 8; i++) { const u = i / 8 * TAU + t * 5; ctx.save(); ctx.globalAlpha *= selesai ? 0 : (i + 1) / 8; ctx.fillStyle = PAL.aksen2; ctx.beginPath(); ctx.arc(440 + Math.cos(u) * 70, 640 + Math.sin(u) * 70, 14, 0, TAU); ctx.fill(); ctx.restore(); }
  if (selesai) ikon('centang', 440, 640, 160, { age: a - dur - .1, goyang: 0 }); teks((sp.teks || 'Memuat') + (selesai ? '' : '.'.repeat(1 + Math.floor(t * 3) % 3)), 440, 790, 56, PAL.teks);
  GAYA.shape(rr(100, 850, 700, 70, 35), GAYA.card || '#FFF', 3750, {}); if (v > 0) GAYA.shape(rr(110, 860, Math.max(50, 680 * v / tot), 50, 25), selesai ? PAL.baik : PAL.aksen2, 3751, {}); teks(v + '%', 450, 960, 40, PAL.teks);
  if (sp.tips && !selesai) tag('Tips: ' + sp.tips, 440, 1080, 34, { age: a - .8, maxW: 700, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (selesai && sp.label) tag(sp.label, 440, 1080, 52, { age: a - dur - .2, bg: mixh(PAL.baik, '#FFFFFF', .5) }); } };

// ---- 10 templat tambahan (pustaka 15): eksperimen tumbuh lampu-lalin peta-harta luncur ekspektasi surat podium jepret stopwatch ----
// eksperimen: dua tabung dituang ke labu, warna berubah + gelembung. warnaA, warnaB, hasil (warna), reaksiPada, label
TEMPLAT.eksperimen = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const A = sp.warnaA || '#4FA9D8', Bw = sp.warnaB || '#F2C94C', Hc = sp.hasil || '#6FBF73', ar = umur(sp.reaksiPada ?? 3, t);
  const F = [[400, 640], [480, 640], [480, 780], [630, 1090], [250, 1090], [400, 780]], kA = seg(a, .5, 1.4), kB = seg(a, 1.6, 2.5), lv = 1090 - 120 * kA - 90 * kB, warna = ar > 0 ? mixh(mixh(A, Bw, .5), Hc, seg(ar, 0, .6)) : kB > 0 ? mixh(A, Bw, kB * .5) : A;
  const tabung = (x, y, rot, c, k, id) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * ease(seg(k, 0, .2)) * (1 - seg(k, .85, 1))); GAYA.shape(rr(-34, -120, 68, 240, 30), mixh(GAYA.card || '#FFFFFF', '#BFE3F2', .3), id, { fill: .85 }); if (k < .9) GAYA.shape(rr(-26, -10 - 100 * (1 - k), 52, 120 * (1 - k) + 10, 22), c, id + 1, {}); GAYA.line(rr(-34, -120, 68, 240, 30).concat([[-4, -120]]), 5, GAYA.ink, id + 2); ctx.restore(); };
  tabung(250, 560, 1.1, A, kA, 3800); tabung(630, 560, -1.1, Bw, kB, 3803); if (kA > .15 && kA < .9) GAYA.line([[330, 520], [420, 560], [440, 660]], 10, A, 3806, .9); if (kB > .15 && kB < .9) GAYA.line([[550, 520], [460, 560], [440, 660]], 10, Bw, 3807, .9);
  ctx.save(); ctx.beginPath(); F.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); if (kA > 0) { const P = []; for (let x = 240; x <= 640; x += 12) P.push([x, lv + Math.sin(x * .05 + t * 5) * 5]); P.push([640, 1100], [240, 1100]); GAYA.shape(P, warna, 3808, {}); }
  if (ar > 0) for (let i = 0; i < 12; i++) { const p = (t * .7 + i / 12) % 1; ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(300 + (i * 53) % 280 + Math.sin(t * 3 + i) * 8, 1080 - p * (1080 - lv), 7 + (i % 3) * 3, 0, TAU); ctx.fill(); } ctx.restore();
  GAYA.line(F.concat([F[0]]), 7, GAYA.ink, 3809);
  if (ar > .3) { for (let i = 0; i < 5; i++) { const p = (t * .5 + i / 5) % 1; ctx.save(); ctx.globalAlpha *= (1 - p) * seg(ar, .3, .8); GAYA.shape(ell(440 + Math.sin(t * 2 + i) * 40, 620 - p * 160, 30 + p * 30, 26 + p * 20, 18), mixh(Hc, '#FFFFFF', .5), 3810 + i, {}); ctx.restore(); } }
  if (sp.label) tag(sp.label, 330, 1190, 38, { age: ar - .6, maxW: 520, bg: mixh(Hc, '#FFFFFF', .5) }); } };
// tumbuh: biji tumbuh jadi pohon berbuah. tahap: ['biji', 'tunas', 'tanaman', 'pohon', 'berbuah'] (label tiap tahap), label
TEMPLAT.tumbuh = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const L = sp.tahap || ['biji', 'tunas', 'tanaman', 'pohon', 'berbuah'], g = seg(a, .3, Math.max(1.5, sp._b - wkt(sp.pada ?? .2, sp) - .8)) * (L.length - 1), cx = 400, gy = 1100;
  ikon('matahari', 150, 560, 150); GAYA.shape([[0, gy], [W, gy], [W, gy + 120], [0, gy + 120]], '#8C6A48', 3820, {}); GAYA.line([[0, gy], [W, gy]], 8, '#6FBF73', 3821);
  if (g < 1) GAYA.shape(ell(cx, gy - 20 + 10 * g, 30, 20, 16), '#A0703A', 3822, {});
  if (g >= .3 && g < 3) { const h = lerp(30, 380, seg(g, .3, 2.8)); GAYA.line([[cx, gy], [cx + Math.sin(t * 2) * 6, gy - h]], 12, '#4E9A4F', 3823); const nd = g < 1.5 ? 2 : 4;
    for (let i = 0; i < nd; i++) { const y = gy - h * (i < 2 ? 1 : .55) + 10, s = i % 2 ? 1 : -1, z = lerp(30, 70, seg(g, .3, 2)); GAYA.shape(ell(cx + s * z * .9, y, z, z * .45, 18, s * -.4), '#6FBF73', 3824 + i, {}); } }
  if (g >= 2.6) { const k = seg(g, 2.6, 3.2); ctx.save(); ctx.globalAlpha *= k; ikon('pohon', cx, gy - 260 * k, 520 * lerp(.7, 1, k), { goyang: 0 }); ctx.restore(); }
  if (g >= 3.5) [[-110, -360], [60, -420], [130, -290], [-40, -250]].forEach(([dx, dy], i) => ikon('apel', cx + dx, gy + dy, 70 * backOut(seg(g, 3.5 + i * .1, 3.8 + i * .1)), { goyang: 0 }));
  const i = Math.min(L.length - 1, Math.round(g)); tag(L[i], 640, 640, 50, { age: 1, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); if (sp.label) tag(sp.label, 400, 1200, 38, { age: a - 1, maxW: 700 }); } };
// lampu-lalin: lampu lalu lintas berganti. urutan: [{warna: 'merah'|'kuning'|'hijau', teks, pada}] (bawaan merah→kuning→hijau)
TEMPLAT['lampu-lalin'] = { posisi: 'kanan', pose: 'tunjuk', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const U = sp.urutan || [{ warna: 'merah', teks: 'STOP' }, { warna: 'kuning', teks: 'SIAP' }, { warna: 'hijau', teks: 'JALAN' }], d = (sp._b - wkt(sp.pada ?? .2, sp)) / U.length;
  let j = 0; U.forEach((u, i) => { if (t >= (u.pada != null ? wkt(u.pada, sp) : wkt(sp.pada ?? .2, sp) + i * d)) j = i; }); const C = { merah: '#E0533B', kuning: '#F2C230', hijau: '#3BC46A' }, Y = { merah: 640, kuning: 820, hijau: 1000 }, on = U[j].warna, k = backOut(seg(a, 0, .3));
  ctx.save(); ctx.translate(330, 820); ctx.scale(k, k); ctx.translate(-330, -820); GAYA.shape(rr(310, 1080, 40, 160, 8), '#555B66', 3830, {}); GAYA.shape(rr(220, 540, 220, 560, 40), '#2B2F3A', 3831, {});
  for (const n of ['merah', 'kuning', 'hijau']) { const nyala = n === on; if (nyala) { const g = ctx.createRadialGradient(330, Y[n], 30, 330, Y[n], 160); g.addColorStop(0, rgba(C[n], .55)); g.addColorStop(1, rgba(C[n], 0)); ctx.fillStyle = g; ctx.fillRect(170, Y[n] - 160, 320, 320); } GAYA.shape(ell(330, Y[n], 70, 70, 30), nyala ? C[n] : mixh(C[n], '#000000', .65), 3832 + Y[n], {}); } ctx.restore();
  if (U[j].teks) { const aj = t - (U[j].pada != null ? wkt(U[j].pada, sp) : wkt(sp.pada ?? .2, sp) + j * d); tag(U[j].teks, 660, Y[on] || 820, 64, { age: aj, bg: mixh(C[on] || PAL.aksen, '#FFFFFF', .45) }); } } };
// peta-harta: peta kertas, jalur putus-putus tergambar menuju X, peti harta muncul. harta (benda), label
TEMPLAT['peta-harta'] = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const k0 = backOut(seg(a, 0, .4)), P = [[170, 1090], [300, 980], [250, 850], [420, 800], [560, 880], [640, 740], [720, 640]], kj = ease(seg(a, .5, 3)), ah = a - 3.1;
  ctx.save(); ctx.translate(460, 840); ctx.scale(k0, k0); ctx.rotate(-.02); ctx.translate(-460, -840); const kertas = []; for (let i = 0; i <= 20; i++) kertas.push([90 + i * 37, 500 + (i % 2) * 8]); for (let i = 0; i <= 20; i++) kertas.push([830 + (i % 2) * 8, 500 + i * 33]); for (let i = 20; i >= 0; i--) kertas.push([90 + i * 37, 1170 - (i % 2) * 8]); for (let i = 20; i >= 0; i--) kertas.push([90 - (i % 2) * 8, 500 + i * 33]);
  GAYA.shape(kertas, '#E9D5A6', 3840, { fill: .98 }); ikon('gunung', 640, 960, 170); ikon('pohon', 220, 650, 130); ikon('pohon', 330, 700, 100); ikon('ombak', 520, 1080, 150); ikon('kompas', 760, 1080, 110, { goyang: 0 });
  let tot = 0; const seglen = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seglen.push(l); tot += l; } let sisa = tot * kj; ctx.save(); ctx.setLineDash([18, 16]); ctx.strokeStyle = '#B23A2E'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...P[0]);
  for (let i = 1; i < P.length && sisa > 0; i++) { const f = Math.min(1, sisa / seglen[i - 1]); ctx.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)); sisa -= seglen[i - 1]; } ctx.stroke(); ctx.restore();
  if (kj >= 1) { const [x, y] = P[P.length - 1], s = backOut(seg(a, 3, 3.3)); GAYA.line([[x - 40 * s, y - 40 * s], [x + 40 * s, y + 40 * s]], 14, '#B23A2E', 3841); GAYA.line([[x + 40 * s, y - 40 * s], [x - 40 * s, y + 40 * s]], 14, '#B23A2E', 3842); } ctx.restore();
  if (ah > 0) { const [x, y] = P[P.length - 1]; for (let i = 0; i < 8; i++) { const u = i / 8 * TAU + t; GAYA.line([[x + Math.cos(u) * 90, y - 110 + Math.sin(u) * 90], [x + Math.cos(u) * 140, y - 110 + Math.sin(u) * 140]], 6, PAL.aksen3, 3843 + i); } if (sp._bendaS) gambarBenda(sp._bendaS, x, y - 110, 160, ah); else ikon('peti', x, y - 110, 170, { age: ah }); if (sp.label) tag(sp.label, 400, 1250, 42, { age: ah - .3, maxW: 700 }); } } };
// luncur: hitung mundur lalu roket meluncur. benda (bawaan ikon roket), luncurPada, hitung (true), label
TEMPLAT.luncur = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .2, t), al = umur(sp.luncurPada ?? 3, t); if (a <= 0) return; const cx = 420, y0 = 960, yy = al > 0 ? y0 - 1400 * easeIn(seg(al, .2, 1.8)) : y0, sh = al > -.6 && al < .4 ? Math.sin(t * 70) * 6 : 0;
  GAYA.shape(rr(cx - 160, 1150, 320, 40, 8), '#555B66', 3860, {}); GAYA.line([[cx - 120, 1150], [cx - 120, 760]], 14, '#777E8A', 3861); GAYA.line([[cx - 120, 820], [cx - 60, 820]], 10, '#777E8A', 3862);
  if (al > -.4) { for (let i = 0; i < 10; i++) { const p = (t * 1.2 + i / 10) % 1, s = i % 2 ? 1 : -1; ctx.save(); ctx.globalAlpha *= (1 - p) * seg(al, -.4, 0); ikon('awan', cx + s * p * 280, 1140 - p * 60, 120 + p * 140, { warna: '#D8DCE2', goyang: 0 }); ctx.restore(); }
    if (yy > -300) { const fl = 1 + .25 * Math.sin(t * 40); GAYA.shape([[cx - 34, yy + 160], [cx + 34, yy + 160], [cx, yy + 160 + 150 * fl]], '#F2A93B', 3863, {}); GAYA.shape([[cx - 18, yy + 160], [cx + 18, yy + 160], [cx, yy + 160 + 90 * fl]], '#FFE066', 3864, {}); } }
  if (sp._bendaS) gambarBenda(sp._bendaS, cx + sh, yy, 300, 1); else ikon('roket', cx + sh, yy, 360, { goyang: 0 });
  if (sp.hitung !== false && al < 0) { const sisa = Math.ceil(-al), ak = 1 - (-al - Math.floor(-al)); if (sisa <= 3 && sisa >= 1 && a > .3) { const s = lerp(1.6, 1, easeOut(seg(ak, 0, .3))); ctx.save(); ctx.translate(720, 600); ctx.scale(s, s); teks(String(sisa), 0, 0, 180, PAL.aksen, { garis: GAYA.ink }); ctx.restore(); } }
  if (al > .4 && sp.label) tag(sp.label, 420, 640, 54, { age: al - .4, maxW: 760, bg: mixh(PAL.aksen3, '#FFFFFF', .5) }); } };
// ekspektasi: dua panel EKSPEKTASI vs REALITA. ekspektasi / realita: {teks, objek/ikon}, realitaPada
TEMPLAT.ekspektasi = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .1, t), ar = umur(sp.realitaPada ?? 2.2, t); if (a <= 0) return;
  const panel = (y, judul, it, ab, warna, miring) => { if (ab <= 0) return; const k = backOut(seg(ab, 0, .35)); ctx.save(); ctx.translate(410, y); ctx.rotate(miring * k); ctx.scale(k, k); GAYA.shape(rr(-350, -165, 700, 330, 22), GAYA.card || '#FFF', 3870 + y, { fill: .97 });
    GAYA.shape(rr(-350, -165, 260, 60, 22), warna, 3871 + y, {}); teks(judul, -220, -134, 30, '#FFFFFF'); if (it) { gambarBenda(it, -160, 30, 200, 1); tag(it.teks || it.label || '', 140, 30, 40, { bare: true, maxW: 360 }); } ctx.restore(); };
  panel(670, 'EKSPEKTASI', sp._ekspektasi, a, PAL.baik, -.015); panel(1040, 'REALITA', sp._realita, ar, PAL.aksen, ar > 0 ? .03 * Math.sin(Math.min(ar, 1) * 20) * (1 - Math.min(ar, 1)) + .02 : 0); } };
// surat: amplop terbuka, surat keluar berisi pesan. teks, untuk, dari, bukaPada
TEMPLAT.surat = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t), ab = umur(sp.bukaPada ?? 1, t); if (a <= 0) return; const cx = 430, top = 820, w = 460, h = 300, k0 = backOut(seg(a, 0, .35)), kf = ease(seg(ab, 0, .4)), ks = ease(seg(ab, .4, 1.1)), C = mixh(PAL.aksen2, '#FFFFFF', .35), Cd = mixh(C, '#000000', .12);
  ctx.save(); ctx.translate(cx, top + h / 2); ctx.scale(k0, k0); ctx.translate(-cx, -(top + h / 2)); GAYA.shape(rr(cx - w / 2, top, w, h, 12), Cd, 3880, {});
  if (kf > .5) { ctx.save(); ctx.translate(cx, top); ctx.scale(1, -(kf - .5) * 2); GAYA.shape([[-w / 2, 0], [w / 2, 0], [0, 150]], C, 3881, {}); ctx.restore(); }
  const ly = lerp(top + 30, 470, ks); GAYA.shape(rr(cx - w / 2 + 30, ly, w - 60, 420, 10), '#FFFDF5', 3882, { fill: .99 }); if (ks > .3) { ctx.save(); ctx.globalAlpha *= seg(ks, .3, 1); if (sp.untuk) teks('Untuk ' + sp.untuk + ',', cx - w / 2 + 60, ly + 50, 30, '#555', { ax: 'left' }); ctx.restore(); if (sp.teks) tag(sp.teks, cx, ly + 190, 36, { bare: true, maxW: w - 110, age: ks - .3 }); if (sp.dari) { ctx.save(); ctx.globalAlpha *= seg(ks, .6, 1); teks('— ' + sp.dari, cx + w / 2 - 60, ly + 360, 28, '#555', { ax: 'right' }); ctx.restore(); } }
  GAYA.shape([[cx - w / 2, top], [cx, top + h * .6], [cx - w / 2, top + h]], C, 3883, {}); GAYA.shape([[cx + w / 2, top], [cx, top + h * .6], [cx + w / 2, top + h]], C, 3884, {}); GAYA.shape([[cx - w / 2, top + h], [cx, top + h * .45], [cx + w / 2, top + h]], mixh(C, '#FFFFFF', .15), 3885, {});
  if (kf <= .5) { ctx.save(); ctx.translate(cx, top); ctx.scale(1, 1 - kf * 2); GAYA.shape([[-w / 2, 0], [w / 2, 0], [0, 150]], mixh(C, '#000000', .05), 3886, {}); if (kf < .1) ikon('hati', 0, 120, 70, { warna: '#E0533B', goyang: 0 }); ctx.restore(); } ctx.restore(); } };
// podium: juara 1-2-3 di atas podium. item: [juara1, juara2, juara3] ({objek/ikon, label}), label
TEMPLAT.podium = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const I = (sp.item || []).map(_item).slice(0, 3), a = umur(sp.pada ?? .2, t); if (a <= 0) return; const X = [400, 175, 625], Hh = [300, 220, 160], base = 1160, urut = [2, 1, 0];
  urut.forEach((j, n) => { const it = I[j]; if (!it) return; const ai = a - n * .7, kb = easeOut(seg(ai, 0, .4)); if (ai <= 0) return; const x = X[j], h = Hh[j] * kb; GAYA.shape(rr(x - 105, base - h, 210, h, 10), [PAL.aksen3, mixh(PAL.teks, '#FFFFFF', .7), mixh('#C08040', '#FFFFFF', .2)][j], 3890 + j, {}); teks(String(j + 1), x, base - h / 2 + 10, 90, '#FFFFFF', { garis: GAYA.ink });
    const ab = ai - .35; if (ab <= 0) return; const tinggi = 170; if (it._src && _GBR[it._src]?.width) gambarObjek(it._src, x, base - Hh[j] - tinggi / 2 - 10, 180, ab, { ayun: 0 }); else if (it.ikon) ikon(it.ikon, x, base - Hh[j] - 100, 170, { age: ab }); tag(_nm(it), x, base - Hh[j] - 230, 34, { age: ab - .2, maxW: 220 });
    if (j === 0 && ab > 0) ikon('medali', x + 90, base - Hh[j] - 170, 80, { age: ab - .3 }); });
  if (sp.label) tag(sp.label, 400, 1240, 40, { age: a - 2.4, maxW: 700 }); } };
// jepret: bingkai kamera membidik, kilat, lalu foto polaroid jadi. benda, jepretPada, teks (tulisan di foto)
TEMPLAT.jepret = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .1, t), aj = umur(sp.jepretPada ?? 1.4, t); if (a <= 0) return; const cx = 430, cy = 820;
  if (aj <= 0) { gambarBenda(sp._bendaS, cx, cy, 380, a); const s = 1 + .04 * Math.sin(t * 4); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) GAYA.line([[cx + sx * 260 * s, cy + sy * 200 * s - sy * 60], [cx + sx * 260 * s, cy + sy * 200 * s], [cx + sx * 260 * s - sx * 60, cy + sy * 200 * s]], 8, PAL.aksen, 3900 + sx + sy * 3);
    if (Math.floor(t * 2) % 2) { ctx.fillStyle = '#E0533B'; ctx.beginPath(); ctx.arc(cx - 220, cy - 160, 12, 0, TAU); ctx.fill(); } teks('REC', cx - 170, cy - 158, 28, '#E0533B', { ax: 'left' }); return; }
  const k = backOut(seg(aj, .15, .55)), dv = seg(aj, .4, 1.8); ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.06 * k); ctx.scale(k, k); GAYA.shape(rr(-240, -270, 480, 560, 12), '#FFFFFF', 3910, { fill: .99 }); GAYA.shape(rr(-205, -235, 410, 400, 6), '#2B2F3A', 3911, {});
  ctx.save(); ctx.beginPath(); ctx.rect(-205, -235, 410, 400); ctx.clip(); ctx.filter = `brightness(${(.15 + .85 * dv).toFixed(2)}) saturate(${dv.toFixed(2)})`; gambarBenda(sp._bendaS, 0, -35, 330, 1); ctx.restore(); if (sp.teks) tag(sp.teks, 0, 225, 38, { bare: true, maxW: 420, age: aj - 1 }); ctx.restore();
  if (aj < .35) { ctx.fillStyle = `rgba(255,255,255,${1 - aj / .35})`; ctx.fillRect(0, 0, W, H); } } };
// stopwatch: stopwatch menghitung sampai waktu tertentu. detik (mis. 9.58), lama (durasi animasi), label
const _waktuStr = s => s < 60 ? s.toFixed(2).replace('.', ',') + ' dtk' : Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
TEMPLAT.stopwatch = { posisi: 'kanan', pose: 'kaget', gambar(sp, t) { const a = umur(sp.pada ?? .3, t); if (a <= 0) return; const D = sp.detik ?? 10, L = sp.lama ?? Math.min(D, 3), k = seg(a, .3, .3 + L), v = D * k, cx = 430, cy = 860, r = 240, selesai = k >= 1, k0 = backOut(seg(a, 0, .35));
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k0, k0); GAYA.shape(rr(-40, -r - 70, 80, 50, 12), GAYA.ink || '#333', 3920, {}); GAYA.shape(rr(-20, -r - 30, 40, 40, 6), GAYA.ink || '#333', 3921, {}); GAYA.shape(ell(0, 0, r + 20, r + 20, 48), PAL.aksen2, 3922, {}); GAYA.shape(ell(0, 0, r, r, 48), GAYA.card || '#FFF', 3923, {});
  for (let i = 0; i < 60; i += 5) { const u = i / 60 * TAU; GAYA.line([[Math.cos(u) * (r - 15), Math.sin(u) * (r - 15)], [Math.cos(u) * (r - 40), Math.sin(u) * (r - 40)]], i % 15 ? 4 : 8, GAYA.ink, 3924 + i); }
  const u = (v % 60) / 60 * TAU - Math.PI / 2; GAYA.line([[0, 0], [Math.cos(u) * (r - 50), Math.sin(u) * (r - 50)]], 8, PAL.aksen, 3990); GAYA.shape(ell(0, 0, 16, 16, 16), PAL.aksen, 3991, {}); ctx.restore();
  tag(_waktuStr(v), cx, 1180, 64, { age: a, bg: selesai ? mixh(PAL.baik, '#FFFFFF', .5) : mixh(PAL.aksen3, '#FFFFFF', .5) }); if (selesai && sp.label) tag(sp.label, cx, 540, 46, { age: a - .3 - L, maxW: 760 }); if (selesai && a - .3 - L < .25) { ctx.fillStyle = `rgba(255,255,255,${.6 * (1 - (a - .3 - L) / .25)})`; ctx.fillRect(0, 0, W, H); } } };

// ---- pustaka 18: skor tantangan pov wawancara jadwal-hari level benar-salah kantong kamus kenapa ----
const _tt = (s, x, y, size, warna, maxW = 900, o = {}) => _teksTengah(String(s ?? ''), x, y, size, warna, { maxW, ...o });
// skor: papan skor debat. kiri, kanan: nama tim; ronde: [[1,0],[0,1],…] poin per ronde (muncul bergiliran); label ronde opsional: namaRonde: [...]
TEMPLAT.skor = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const R = sp.ronde || [[1, 0], [0, 1], [1, 0]], d = Math.max(.8, (_durA(sp, sp.pada ?? .2) - .8) / R.length), ar = a - .7, n = clamp(Math.floor(ar / d) + 1, 0, R.length);
  const sk = [0, 1].map(i => R.slice(0, n).reduce((s, r) => s + (r[i] || 0), 0)), k0 = backOut(seg(a, 0, .4)), ink = GAYA.ink || '#222';
  ctx.save(); ctx.translate(540, 720); ctx.scale(k0, k0);
  GAYA.shape(rr(-450, -230, 900, 460, 34), ink, 4101, {}); GAYA.shape(rr(-430, -210, 860, 420, 24), '#151A26', 4102, {});
  for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(255,220,120,${.08 + .06 * Math.sin(t * 3 + i)})`; ctx.beginPath(); ctx.arc(-410 + i * 33, -190, 5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-410 + i * 33, 190, 5, 0, TAU); ctx.fill(); }
  [0, 1].forEach(i => { const x = i ? 215 : -215, w = i ? PAL.aksen2 : PAL.aksen; GAYA.shape(rr(x - 190, -180, 380, 84, 16), w, 4103 + i, {}); _tt(i ? sp.kanan || 'TIM B' : sp.kiri || 'TIM A', x, -138, 40, '#FFFFFF', 350);
    const ub = .6 + (R.slice(0, n).map((r, j) => r[i] ? j : -1).filter(j => j >= 0).pop() ?? -9) * d + .7, kp = a - ub, s = kp >= 0 && kp < .4 ? 1 + .35 * Math.sin(kp / .4 * Math.PI) : 1;
    ctx.save(); ctx.translate(x, 30); ctx.scale(s, s); ctx.shadowColor = '#FFD25A'; ctx.shadowBlur = 30; _tt(String(sk[i]), 0, 0, 170, '#FFE36E', 300, { fam: 'monospace' }); ctx.restore(); });
  GAYA.line([[0, -80], [0, 150]], 4, 'rgba(255,255,255,0.25)', 4105); _tt('VS', 0, 30, 54, '#FFFFFF', 120);
  R.forEach((r, j) => { const x = (j - (R.length - 1) / 2) * 70, on = j < n; ctx.fillStyle = !on ? '#39404F' : r[0] > r[1] ? PAL.aksen : r[1] > r[0] ? PAL.aksen2 : '#BBBBBB'; ctx.beginPath(); ctx.arc(x, 165, 18, 0, TAU); ctx.fill(); });
  ctx.restore();
  if (n >= 1 && ar >= 0) tag((sp.namaRonde && sp.namaRonde[n - 1]) || 'RONDE ' + n, 540, 430, 44, { age: ar - (n - 1) * d, bg: mixh(PAL.aksen3, '#FFFFFF', .4) });
  const af = a - .7 - R.length * d; if (af > 0) { const menang = sk[0] === sk[1] ? -1 : sk[0] > sk[1] ? 0 : 1; if (menang < 0) _stempelKecil('SERI', 540, 1060, af); else { ikon('piala', menang ? 755 : 325, 490 + Math.sin(t * 4) * 8, 130, { age: af }); _stempelKecil('MENANG', menang ? 755 : 325, 1060, af - .2, PAL.baik); } } } };
// tantangan: kalender tantangan N hari dicentang satu per satu. hari (7), selesai (= hari), label, judul ('TANTANGAN')
TEMPLAT.tantangan = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const N = clamp(sp.hari ?? 7, 1, 14), S = clamp(sp.selesai ?? N, 0, N), kol = N > 8 ? 5 : 4, bar = Math.ceil(N / kol), d = Math.max(.25, Math.min(.6, (_durA(sp, sp.pada ?? .2) - 1.4) / Math.max(1, S)));
  kartu(470, 780, 820, 260 + bar * 170, GAYA.card, a, (w, h) => { GAYA.shape(rr(-w / 2, -h / 2, w, 100, 26), PAL.aksen, 4120, {}); _tt((sp.judul || 'TANTANGAN') + ' ' + N + ' HARI', 0, -h / 2 + 50, 46, '#FFFFFF', 740);
    for (let i = 0; i < N; i++) { const r = Math.floor(i / kol), c = i % kol, nk = Math.min(kol, N - r * kol), x = (c - (nk - 1) / 2) * 175, y = -h / 2 + 200 + r * 170, ai = a - .5 - i * d, done = i < S && ai > 0;
      GAYA.shape(rr(x - 75, y - 70, 150, 140, 18), done ? mixh(PAL.baik, '#FFFFFF', .55) : mixh(GAYA.card || '#FFFFFF', '#888888', .12), 4121 + i, {}); _tt('HARI', x, y - 42, 22, mixh(PAL.teks, '#FFFFFF', .35), 120); _tt(String(i + 1), x, y + 5, 54, PAL.teks, 120);
      if (done) { const k = backOut(seg(ai, 0, .3)); ctx.save(); ctx.translate(x + 38, y + 36); ctx.scale(k, k); ctx.rotate(-.15); GAYA.line([[-26, 0], [-8, 18], [28, -22]], 11, PAL.baik, 4140 + i); ctx.restore(); } }
    const p = clamp((a - .5) / (d * Math.max(1, S))) * S / N; GAYA.shape(rr(-w / 2 + 50, h / 2 - 70, w - 100, 34, 17), mixh(GAYA.card || '#FFFFFF', '#888888', .2), 4150, {}); if (p > .01) GAYA.shape(rr(-w / 2 + 50, h / 2 - 70, (w - 100) * p, 34, 17), PAL.baik, 4151, {}); });
  const af = a - .5 - S * d; if (sp.label && af > .2) tag(sp.label, 470, 1200 + (bar - 2) * 85, 44, { age: af - .2, maxW: 760 }); } };
// pov: teks "POV:" gaya video pendek + bingkai kamera merekam. teks, benda (opsional), sub
TEMPLAT.pov = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const k = easeOut(seg(a, 0, .35)), ink = GAYA.ink || '#222';
  ctx.save(); ctx.globalAlpha *= k; const x0 = 90, y0 = 470, w = 760, h = 700; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 8;
  for (const [cx, cy, sx, sy] of [[x0, y0, 1, 1], [x0 + w, y0, -1, 1], [x0, y0 + h, 1, -1], [x0 + w, y0 + h, -1, -1]]) { ctx.beginPath(); ctx.moveTo(cx, cy + sy * 70); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * 70, cy); ctx.stroke(); }
  ctx.shadowBlur = 0; if (Math.sin(t * 6) > 0) { ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.arc(x0 + 45, y0 + 50, 15, 0, TAU); ctx.fill(); } ctx.font = `700 30px ${FONT}`; ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REC', x0 + 72, y0 + 52);
  const sek = Math.floor(a); ctx.textAlign = 'right'; ctx.fillText('00:' + String(sek).padStart(2, '0'), x0 + w - 30, y0 + 52);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + w / 2 - 30, y0 + h / 2); ctx.lineTo(x0 + w / 2 + 30, y0 + h / 2); ctx.moveTo(x0 + w / 2, y0 + h / 2 - 30); ctx.lineTo(x0 + w / 2, y0 + h / 2 + 30); ctx.stroke(); ctx.restore();
  if (sp._bendaS) gambarBenda(sp._bendaS, x0 + w / 2, y0 + h / 2 + 30 + Math.sin(t * 2) * 10, 380, a - .2);
  const ap = a - .15; if (ap > 0) { const kk = backOut(seg(ap, 0, .3)); ctx.save(); ctx.translate(470, 330); ctx.scale(kk, kk); const fz = _fit('POV: ' + (sp.teks || '…'), 54, 860); ctx.font = `800 ${fz}px ${FONT}`; const tw = ctx.measureText('POV: ' + (sp.teks || '…')).width;
    ctx.fillStyle = '#FFFFFF'; _rrP(-tw / 2 - 26, -fz * .8, tw + 52, fz * 1.6, 14); ctx.fill(); ctx.fillStyle = '#111111'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('POV: ' + (sp.teks || '…'), 0, 2); ctx.restore(); }
  if (sp.sub && a > 1) tag(sp.sub, 470, 1240, 40, { age: a - 1, maxW: 760 }); } };
// wawancara: studio wawancara. benda = tamu (objek/ikon), nama (lower third), tanya (ADRIY), jawab (tamu), jawabPada
TEMPLAT.wawancara = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const ink = GAYA.ink || '#222', k = easeOut(seg(a, 0, .4));
  ctx.save(); ctx.globalAlpha *= k; GAYA.shape(rr(60, 420, 960, 820, 30), mixh(PAL.aksen2, '#000000', .55), 4160, {}); for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(255,255,255,${.05 + .03 * (i % 2)})`; ctx.fillRect(60 + i * 137, 420, 68, 820); }
  ctx.fillStyle = 'rgba(255,230,160,0.18)'; ctx.beginPath(); ctx.moveTo(330, 420); ctx.lineTo(120, 1180); ctx.lineTo(560, 1180); ctx.closePath(); ctx.fill(); GAYA.shape(ell(340, 1130, 230, 40, 30), mixh(PAL.aksen3, '#000000', .3), 4161, {}); ctx.restore();
  if (sp._bendaS) gambarBenda(sp._bendaS, 340, 930 + Math.sin(t * 2.2) * 6, 340, a - .2);
  GAYA.line([[560, 1180], [560, 900]], 8, '#555555', 4162); GAYA.line([[560, 900], [470, 860]], 7, '#555555', 4163); ctx.save(); ctx.translate(462, 852); ctx.rotate(-.5); GAYA.shape(rr(-26, -42, 52, 84, 24), '#2C2C2C', 4164, {}); ctx.restore();
  const al = a - .5; if (al > 0) { const x = lerp(-700, 60, easeOut(seg(al, 0, .4))); GAYA.shape(rr(x, 1050, 620, 110, 12), '#FFFFFF', 4165, {}); GAYA.shape(rr(x, 1050, 18, 110, 4), PAL.aksen, 4166, {}); _tt(sp.nama || 'TAMU', x + 320, 1085, 40, '#111111', 560); _tt(sp.peran || 'NARASUMBER', x + 320, 1130, 24, '#666666', 560);
    GAYA.shape(rr(x + 470, 1010, 120, 44, 8), '#E53935', 4167, {}); _tt('● LIVE', x + 530, 1032, 24, '#FFFFFF', 110); }
  if (sp.tanya) tag(sp.tanya, 640, 560, 38, { age: a - .3, maxW: 560, bg: GAYA.card }); const aj = umur(sp.jawabPada ?? 1.6, t); if (sp.jawab && aj > 0) tag(sp.jawab, 340, 690, 40, { age: aj, maxW: 520, bg: mixh(PAL.aksen3, '#FFFFFF', .55) }); } };
// jadwal-hari: pagi / siang / malam berdampingan, satu disorot. isi: [pagi, siang, malam], sorot (0-2), sorotPada, label
TEMPLAT['jadwal-hari'] = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const I = sp.isi || ['…', '…', '…'], as = umur(sp.sorotPada ?? 2, t), S = sp.sorot;
  const TEMA = [['PAGI', '#FFD58A', '#FF9E6B', 'matahari'], ['SIANG', '#8FD3FF', '#4DA3FF', 'matahari'], ['MALAM', '#2B2F6B', '#141633', 'bulan']];
  TEMA.forEach(([nm, c1, c2, ik], i) => { const ai = a - i * .3; if (ai <= 0) return; const x = 175 + i * 250, on = S === i && as > 0, kk = backOut(seg(ai, 0, .35)) * (on ? 1 + .08 * easeOut(seg(as, 0, .3)) : 1), dim = S != null && as > 0 && !on ? .45 : 1;
    ctx.save(); ctx.translate(x, 800); ctx.scale(kk, kk); ctx.globalAlpha *= dim; const g = ctx.createLinearGradient(0, -300, 0, 300); g.addColorStop(0, c1); g.addColorStop(1, c2); _rrP(-110, -300, 220, 600, 26); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = on ? PAL.baik : GAYA.ink || '#222'; ctx.lineWidth = on ? 12 : 5; ctx.stroke();
    if (i === 2) for (let s = 0; s < 9; s++) { ctx.fillStyle = `rgba(255,255,255,${.5 + .5 * Math.sin(t * 3 + s)})`; ctx.beginPath(); ctx.arc(-90 + (s * 47) % 180, -270 + (s * 71) % 220, 3, 0, TAU); ctx.fill(); }
    ikon(ik, 0, -180 + (i === 1 ? -20 : 0), 120, { age: ai }); _tt(nm, 0, -60, 40, i === 2 ? '#FFFFFF' : '#2A1A10', 200); tag(I[i] || '…', 0, 120, 30, { age: ai - .2, maxW: 190 }); ctx.restore(); if (on) _stempelKecil(sp.cap || 'TERBAIK', x, 1150, as - .1, PAL.baik); });
  if (sp.label && as > .6) tag(sp.label, 470, 400, 44, { age: as - .6, maxW: 820 }); } };
// level: jalur level ala game, penanda naik ke level aktif. level: ['…','…','…'], aktif (1..n, bawaan n), label
TEMPLAT.level = { posisi: 'kanan', pose: 'senang', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const L = sp.level || ['…', '…', '…'], n = L.length, akt = clamp(sp.aktif ?? n, 1, n), d = Math.max(.6, (_durA(sp, sp.pada ?? .2) - 1) / akt), P = L.map((_, i) => [i % 2 ? 560 : 260, 1130 - i * (620 / Math.max(1, n - 1))]);
  for (let i = 0; i < n - 1; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1]; ctx.save(); ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 40; GAYA.line([[x1, y1], [(x1 + x2) / 2 + 80, (y1 + y2) / 2], [x2, y2]], 10, i < akt - 1 && a > .6 + (i + 1) * d ? PAL.baik : '#9AA0AA', 4170 + i); ctx.restore(); }
  L.forEach((lb, i) => { const [x, y] = P[i], ai = a - i * .2, buka = i === 0 || a > .6 + i * d && i < akt; if (ai <= 0) return; const kk = backOut(seg(ai, 0, .35));
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); GAYA.shape(ell(0, 12, 92, 92, 36), mixh(buka ? PAL.aksen : '#888888', '#000000', .3), 4180 + i, {}); GAYA.shape(ell(0, 0, 92, 92, 36), buka ? PAL.aksen : '#B5B9C2', 4185 + i, {}); _tt(String(i + 1), 0, 2, 64, '#FFFFFF', 120, { garis: GAYA.ink || '#222' });
    if (!buka) ikon('gembok', 0, 0, 80, { age: 1 }); for (let s = 0; s < 3; s++) { const on = buka && (i < akt - 1 || a > .6 + i * d + .4 + s * .15); ctx.save(); ctx.translate((s - 1) * 52, -120 + (s === 1 ? -14 : 0)); ctx.fillStyle = on ? '#FFC83D' : 'rgba(0,0,0,0.18)'; ctx.beginPath(); _bintangP(0, 0, 24, 11).forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore(); tag('LEVEL ' + (i + 1) + (lb && lb !== '…' ? ': ' + lb : ''), i % 2 ? x - 270 : x + 260, y, 32, { age: ai - .2, maxW: 380 }); });
  const ip = Math.min(akt - 1, Math.max(0, Math.floor((a - .6) / d))), u = clamp((a - .6 - ip * d) / .5), [xa, ya] = P[ip], [xb, yb] = P[Math.min(akt - 1, ip + (a > .6 + (ip + 1) * d - .5 && ip < akt - 1 ? 1 : 0))], hop = Math.abs(Math.sin(t * 6)) * 14;
  ctx.save(); ctx.translate(lerp(xa, xb, easeOut(u)), lerp(ya, yb, easeOut(u)) - 120 - hop); GAYA.shape(ell(0, 0, 34, 34, 20), PAL.aksen, 4190, {}); GAYA.shape(rr(-22, 20, 44, 50, 14), PAL.aksen, 4191, {}); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(-10, -4, 6, 0, TAU); ctx.arc(10, -4, 6, 0, TAU); ctx.fill(); ctx.restore();
  if (sp.label && a > .6 + akt * d) tag(sp.label, 470, 380, 44, { age: a - .6 - akt * d, maxW: 820 }); } };
// benar-salah: pernyataan + tombol BENAR / SALAH + hitung mundur, lalu jawaban. teks, benar (true/false), jawabPada (bawaan 3.4)
TEMPLAT['benar-salah'] = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const aj = umur(sp.jawabPada ?? 3.4, t), B = sp.benar !== false, tunggu = clamp(wkt(sp.jawabPada ?? 3.4, sp) - wkt(sp.pada ?? .1, sp) - .6, .5, 5);
  kartu(470, 560, 820, 280, GAYA.card, a, () => { _tt('BENAR ATAU SALAH?', 0, -95, 30, mixh(PAL.teks, '#FFFFFF', .35), 700); const L = layout(sp.teks || '…', 46, 740); L.lines.forEach((ln, i) => _tt(ln.map(w => w.t).join(' '), 0, -20 + (i - (L.lines.length - 1) / 2) * 56 + 30, 46, PAL.teks, 740)); });
  if (aj < 0 && a > .6) { const p = clamp((a - .6) / tunggu), sisa = Math.ceil(3 * (1 - p)) || 1; ctx.save(); ctx.translate(470, 790); GAYA.shape(ell(0, 0, 62, 62, 30), GAYA.card || '#FFFFFF', 4200, {}); ctx.strokeStyle = PAL.aksen; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 54, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - p)); ctx.stroke(); _tt(String(sisa), 0, 3, 56, PAL.teks, 100); ctx.restore(); }
  [['BENAR', PAL.baik, 'centang', true], ['SALAH', PAL.aksen, 'silang', false]].forEach(([nm, w, ik, v], i) => { const ai = a - .3 - i * .15; if (ai <= 0) return; const x = i ? 650 : 290, y = 1030, ben = aj > 0 && v === B, sal = aj > 0 && v !== B, kk = backOut(seg(ai, 0, .3)) * (ben ? 1 + .1 * easeOut(seg(aj, 0, .3)) : sal ? .9 : 1 + .03 * Math.sin(t * 8 + i));
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ctx.globalAlpha *= sal ? .35 : 1; GAYA.shape(rr(-160, -95 + 14, 320, 190, 34), mixh(w, '#000000', .35), 4210 + i, {}); GAYA.shape(rr(-160, -95, 320, 190, 34), w, 4212 + i, {}); ikon(ik, 0, -38, 64, { age: 1 }); _tt(nm, 0, 48, 50, '#FFFFFF', 280); ctx.restore();
    if (ben) { ctx.save(); ctx.globalAlpha *= .5 * (1 - seg(aj, .3, 1.2)); ctx.strokeStyle = w; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x, y, 160 + aj * 140, 0, TAU); ctx.stroke(); ctx.restore(); } });
  if (aj > 0 && sp.sub) tag(sp.sub, 470, 1230, 40, { age: aj - .4, maxW: 780 }); } };
// kantong: uang dibagi ke beberapa kantong/toples, isinya naik sesuai persen. kantong: [{label, persen, ikon}], total (teks)
TEMPLAT.kantong = { posisi: 'kanan', pose: 'tunjukkan', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const K = (sp.kantong || [{ label: 'Kebutuhan', persen: 50 }, { label: 'Tabungan', persen: 30 }, { label: 'Jajan', persen: 20 }]).slice(0, 4), n = K.length, lb = 660 / n;
  if (sp.total) tag(sp.total, 470, 420, 46, { age: a, bg: mixh(PAL.aksen3, '#FFFFFF', .5) });
  K.forEach((kk, i) => { const ai = a - .3 - i * .35; if (ai <= 0) return; const x = 70 + lb * (i + .5), w = Math.min(180, lb - 34), top = 640, bot = 1100, p = clamp(kk.persen ?? 33, 0, 100) / 100 * easeOut(seg(ai, .3, 1.6)), wr = _warna(i);
    ctx.save(); ctx.globalAlpha *= seg(ai, 0, .2); GAYA.shape(rr(x - w / 2, top, w, bot - top, 30), mixh(GAYA.card || '#FFFFFF', '#AACCEE', .25), 4220 + i, {}); ctx.save(); _rrP(x - w / 2, top, w, bot - top, 30); ctx.clip(); const yi = bot - (bot - top - 20) * p;
      ctx.fillStyle = wr; ctx.beginPath(); ctx.moveTo(x - w / 2, yi); for (let s = 0; s <= 10; s++) ctx.lineTo(x - w / 2 + w * s / 10, yi + Math.sin(t * 5 + s + i) * 6); ctx.lineTo(x + w / 2, bot); ctx.lineTo(x - w / 2, bot); ctx.closePath(); ctx.fill();
      for (let c = 0; c < 6; c++) { const cy = bot - 30 - c * 45; if (cy > yi + 20) { ctx.fillStyle = 'rgba(255,215,80,0.85)'; ctx.beginPath(); ctx.ellipse(x - w / 4 + (c % 2) * w / 2.4, cy, 26, 11, 0, 0, TAU); ctx.fill(); } } ctx.restore();
    ctx.strokeStyle = GAYA.ink || '#222'; ctx.lineWidth = 6; _rrP(x - w / 2, top, w, bot - top, 30); ctx.stroke(); GAYA.shape(rr(x - w / 2 - 12, top - 40, w + 24, 52, 14), mixh(wr, '#000000', .25), 4230 + i, {});
    const fc = ai - .3 > 0 && ai - .3 < 1.3 ? (ai - .3) % .45 / .45 : -1; if (fc >= 0) ikon('koin', x, lerp(top - 120, yi - 10, fc), 56, { age: 1 });
    _tt(Math.round(p * 100) + '%', x, (top + bot) / 2 - 40, 56, '#FFFFFF', w - 10, { garis: GAYA.ink || '#222' }); if (kk.ikon) ikon(kk.ikon, x, top - 110, 80, { age: ai }); tag(kk.label || '…', x, bot + 60, 30, { age: ai - .2, maxW: lb - 10 }); ctx.restore(); }); } };
// kamus: halaman kamus untuk satu kata. entri (kata yang dibahas), ejaan, jenis ('n'), arti, asal, contoh
TEMPLAT.kamus = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const a = umur(sp.pada ?? .2, t); if (a <= 0) return; const k = backOut(seg(a, 0, .4)), kertas = '#FBF3DF', ink = '#2B2118';
  ctx.save(); ctx.translate(470, 820); ctx.scale(k, k); ctx.rotate(-.02); GAYA.shape(rr(-400, -380, 800, 760, 16), mixh(PAL.aksen2, '#000000', .35), 4240, {}); GAYA.shape(rr(-385, -370, 770, 740, 10), kertas, 4241, {});
  for (let i = 0; i < 13; i++) { ctx.strokeStyle = 'rgba(80,120,180,0.15)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-360, -250 + i * 52); ctx.lineTo(360, -250 + i * 52); ctx.stroke(); } ctx.strokeStyle = 'rgba(220,80,80,0.3)'; ctx.beginPath(); ctx.moveTo(-300, -370); ctx.lineTo(-300, 370); ctx.stroke();
  _tt('KAMUS', 280, -335, 22, 'rgba(43,33,24,0.5)', 200); const kt = sp.entri || '…', ak = a - .3; ctx.textAlign = 'left';
  if (ak > 0) { const hw = Math.min(1, ak / .5); ctx.save(); ctx.globalAlpha *= .55; ctx.fillStyle = '#FFE35A'; const fz = _fit(kt, 86, 600); ctx.font = `800 ${fz}px ${FONT}`; ctx.fillRect(-275, -240, (ctx.measureText(kt).width + 20) * hw, 56); ctx.restore(); _tt(kt, -270, -250, 86, ink, 600, { ax: 'left' }); }
  const baris = [[sp.ejaan ? '/' + sp.ejaan + '/' + (sp.jenis ? '  ' + sp.jenis : '') : sp.jenis || '', 34, '#6B5A48', .6], [sp.arti || '…', 40, ink, 1], [sp.asal ? 'Asal: ' + sp.asal : '', 34, mixh(PAL.aksen, '#000000', .2), 1.8], [sp.contoh ? '“' + sp.contoh + '”' : '', 32, '#6B5A48', 2.6]];
  let y = -160; for (const [s, fz, w, tp] of baris) { if (!s) continue; const L = layout(s, fz, 620).lines; const vis = s.length * clamp((a - tp) / Math.max(.6, s.length / 40)); let used = 0;
    L.forEach(ln => { const str = ln.map(x => x.t).join(' '), sh = str.slice(0, Math.max(0, Math.floor(vis - used))); used += str.length + 1; if (sh) _tt(sh, -270, y, fz, w, 640, { ax: 'left' }); y += fz * 1.3; }); y += 18; }
  ctx.restore(); if (sp.asal && a > 1.8) { ikon('buku', 820, 470, 110, { age: a - 1.8 }); } } };
// kenapa: anak terus bertanya "kenapa?" (gelembung menumpuk), lalu jawaban. tanya: ['Kenapa …?', …], jawab, jawabPada, anak ({jenis, muka})
TEMPLAT.kenapa = { posisi: 'kanan', pose: 'pikir', gambar(sp, t) { const a = umur(sp.pada ?? .1, t); if (a <= 0) return; const Q = sp.tanya || ['Kenapa?', 'Kenapa?', 'Kenapa?'], aj = umur(sp.jawabPada ?? .6 + Q.length * .9, t), an = sp.anak || {};
  orangLain(250, 1500, 420, { jenis: an.jenis || 'anak', muka: aj > 0 ? 'senang' : an.muka || 'bingung', lengan: 'angkat', hadap: 'kanan' });
  Q.forEach((q, i) => { const ai = a - .4 - i * .9; if (ai <= 0) return; const y = 1000 - i * 150 - (aj > 0 ? 40 : 0), x = 300 + (i % 2) * 140; ctx.save(); ctx.globalAlpha *= aj > 0 ? .55 : 1; tag(q, x, y, 40 + Math.min(i, 3) * 4, { age: ai, maxW: 560, rot: (i % 2 ? .04 : -.04), bg: i === Q.length - 1 ? mixh(PAL.aksen3, '#FFFFFF', .45) : GAYA.card }); ctx.restore(); });
  if (aj > 0 && sp.jawab) { tag(sp.jawab, 520, 420, 44, { age: aj, maxW: 820, bg: mixh(PAL.baik, '#FFFFFF', .6) }); ikon('lampu', 140, 420, 100, { age: aj }); } } };

// ======== ADEGAN KHAS GAYA: { pakai: 'khas', jenis: 'neon' } — tiap gaya punya adegan dengan ciri visualnya sendiri (digambar penuh, berlapis, banyak detail) ========
// neon pixel terminal blueprint pop-art noir hologram papan-kapur manga wayang batik retro-80an clay kaca. Tanpa `jenis` = ikut gaya aktif.
const _fit = (s, size, maxW, fam = FONT, w = 700) => { ctx.font = `${w} ${size}px ${fam}`; const m = ctx.measureText(s).width; return m > maxW ? Math.floor(size * maxW / m) : size; };
const _acak = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const _bendaKhas = sp => sp._bendaS || (sp.ikon ? { ikon: sp.ikon } : null);
const _gambarFilter = (b, x, y, uk, filter, alpha = 1) => { if (!b) return; ctx.save(); ctx.globalAlpha *= alpha; ctx.filter = filter; gambarBenda(b, x, y, uk, 1); ctx.restore(); };
const _teksTengah = (s, x, y, size, warna, o = {}) => { const fz = _fit(s, size, o.maxW || 900, o.fam || FONT); ctx.save(); ctx.font = `700 ${fz}px ${o.fam || FONT}`; ctx.textAlign = o.ax || 'center'; ctx.textBaseline = 'middle'; if (o.rot) { ctx.translate(x, y); ctx.rotate(o.rot); x = 0; y = 0; }
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur || 30; } if (o.garis) { ctx.lineJoin = 'round'; ctx.lineWidth = fz * (o.tebal || .14); ctx.strokeStyle = o.garis; ctx.strokeText(s, x, y); } ctx.fillStyle = warna; ctx.fillText(s, x, y); ctx.restore(); };
const _rrP = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
const _poly = (P, fill, stroke, lw) => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 4; ctx.stroke(); } };
const _vinyet = (k = .55) => { const v = ctx.createRadialGradient(540, 900, 420, 540, 900, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${k})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); };
const _sprite = (rows, pal, x, y, s) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x + i * s), Math.round(y + j * s), s, s); } } });
const KHAS = {
  // ---------- NEON: dinding bata, papan neon berkedip per huruf, panah MASUK, tanda BUKA, lantai basah memantulkan cahaya ----------
  neon(sp, t, a) { ctx.fillStyle = '#120A1F'; ctx.fillRect(0, 0, W, H);
    for (let y = 0, r = 0; y < 1200; y += 56, r++) for (let x = (r % 2) * -60; x < W; x += 120) { ctx.fillStyle = `rgb(${30 + _acak(x, y) * 18},${16 + _acak(y, x) * 10},${42 + _acak(x + y) * 16})`; ctx.fillRect(x + 3, y + 3, 114, 50); }
    const C1 = sp.warna || '#FF3EA5', C2 = '#3EE8FF', C3 = '#FFE066', nyala = k => a > k && !(a < k + .6 && Math.sin(t * 90 + k * 7) > .2), rusak = i => Math.sin(t * 37 + i) > .85;
    if (nyala(.2)) { const g = ctx.createRadialGradient(540, 780, 50, 540, 780, 620); g.addColorStop(0, rgba(C1, .28)); g.addColorStop(1, rgba(C1, 0)); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1000); }
    ctx.strokeStyle = '#3A3346'; ctx.lineWidth = 5; for (const x of [260, 820]) { ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x, 545); ctx.stroke(); ctx.fillStyle = '#4A4356'; ctx.fillRect(x - 18, 420, 36, 16); }
    ctx.beginPath(); ctx.moveTo(970, 900); ctx.bezierCurveTo(1030, 960, 1000, 1080, 1080, 1120); ctx.stroke();
    if (nyala(.15)) { ctx.save(); ctx.shadowColor = C2; ctx.shadowBlur = 40; ctx.strokeStyle = C2; ctx.lineWidth = 10; _rrP(110, 550, 860, 520, 60); ctx.stroke(); ctx.lineWidth = 4; _rrP(135, 575, 810, 470, 44); ctx.stroke(); ctx.restore(); }
    const s = sp.teks || 'BUKA 24 JAM', fz = _fit(s, 130, 760); ctx.save(); ctx.font = `700 ${fz}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; let x = 540 - ctx.measureText(s).width / 2;
    for (let i = 0; i < s.length; i++) { const ch = s[i], w = ctx.measureText(ch).width; if (nyala(.5 + i * .05) && !(i === 2 && rusak(i))) { ctx.shadowColor = C1; ctx.shadowBlur = 50; ctx.lineWidth = fz * .08; ctx.strokeStyle = C1; ctx.strokeText(ch, x, 760); ctx.fillStyle = '#FFE6F4'; ctx.fillText(ch, x, 760); } else { ctx.shadowBlur = 0; ctx.fillStyle = '#3A2238'; ctx.fillText(ch, x, 760); } x += w; } ctx.restore();
    if (sp.sub && nyala(1)) _teksTengah(sp.sub, 540, 925, 54, '#FFF6C8', { glow: C3, maxW: 760 });
    if (nyala(1.2)) { ctx.save(); ctx.shadowColor = C3; ctx.shadowBlur = 30; ctx.strokeStyle = C3; ctx.lineWidth = 9; ctx.lineJoin = 'round'; const ax = 130 + Math.sin(t * 4) * 12; ctx.beginPath(); ctx.moveTo(ax, 1150); ctx.lineTo(ax + 230, 1150); ctx.moveTo(ax + 180, 1110); ctx.lineTo(ax + 235, 1150); ctx.lineTo(ax + 180, 1190); ctx.stroke(); ctx.restore(); _teksTengah('MASUK', 245, 1100, 40, '#FFF6C8', { glow: C3 }); }
    if (Math.floor(t * 1.5) % 2 && a > .9) { ctx.save(); ctx.shadowColor = '#FF5A3C'; ctx.shadowBlur = 25; ctx.strokeStyle = '#FF5A3C'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(890, 470, 90, 44, 0, 0, TAU); ctx.stroke(); ctx.restore(); _teksTengah('BUKA', 890, 472, 40, '#FFD6CC', { glow: '#FF5A3C' }); }
    const b = _bendaKhas(sp); if (b && nyala(1.4)) _gambarFilter(b, 860, 640, 150, `drop-shadow(0 0 16px ${C2}) saturate(1.6)`);
    const fl = ctx.createLinearGradient(0, 1200, 0, H); fl.addColorStop(0, '#1C1028'); fl.addColorStop(1, '#07040C'); ctx.fillStyle = fl; ctx.fillRect(0, 1200, W, H - 1200);
    if (nyala(.5)) { ctx.save(); ctx.globalAlpha *= .22; ctx.translate(0, 2400); ctx.scale(1, -1); ctx.filter = 'blur(6px)'; _teksTengah(s, 540, 760, 130, C1, { glow: C1, maxW: 760 }); ctx.restore(); }
    for (let i = 0; i < 6; i++) { ctx.strokeStyle = `rgba(255,62,165,${.08 + .06 * Math.sin(t * 2 + i)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(100 + i * 160, 1260 + i * 30); ctx.lineTo(220 + i * 160, 1260 + i * 30); ctx.stroke(); }
    if (rusak(2) && a > 1) for (let i = 0; i < 5; i++) { ctx.fillStyle = C3; ctx.fillRect(400 + _acak(i, Math.floor(t * 30)) * 120, 700 + _acak(i + 5, Math.floor(t * 30)) * 120, 4, 4); }
    _vinyet(.5); },
  // ---------- PIXEL: game platformer 8-bit buatan sendiri, tokoh ADRIY 8-bit, permata, slime, nyawa ----------
  pixel(sp, t, a) { const P = 12, q = v => Math.round(v / P) * P, kot = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(q(x), q(y), q(w), q(h)); };
    ['#6EC6FF', '#86D1FF', '#A0DCFF', '#BDE7FF'].forEach((c, i) => kot(0, i * 300, W, 300, c)); kot(0, 1200, W, H, '#BDE7FF');
    kot(840, 560, 96, 96, '#FFE45C'); kot(852, 548, 72, 120, '#FFE45C'); kot(828, 572, 120, 72, '#FFE45C');
    for (let i = 0; i < 4; i++) { const x = ((i * 330 - t * 30) % 1500 + 1500) % 1500 - 260; kot(x, 600 + (i % 2) * 90, 192, 48, '#FFFFFF'); kot(x + 48, 564 + (i % 2) * 90, 96, 36, '#FFFFFF'); kot(x, 648 + (i % 2) * 90, 192, 12, '#D6EEFF'); }
    for (let i = 0; i < 6; i++) { const cx = i * 220 - 40, h = 180 + (i % 3) * 70; for (let y = 0; y < h; y += P * 2) kot(cx + y * .6, 1140 - h + y, (h - y) * 1.2 + 24, P * 2, i % 2 ? '#5FB760' : '#4FA552'); }
    const tree = x => { kot(x + 36, 1020, 24, 120, '#7A4A22'); kot(x, 948, 96, 84, '#2E8B3E'); kot(x + 12, 924, 72, 36, '#3FA24F'); kot(x + 24, 960, 12, 12, '#56C266'); }; tree(60); tree(700);
    for (let x = 0; x < W; x += 60) { kot(x, 1140, 60, 24, '#4CC35B'); kot(x + 12, 1128, 12, 12, '#4CC35B'); kot(x, 1164, 60, 48, '#B5651D'); kot(x + 12, 1176, 12, 12, '#8E4E16'); kot(x + 36, 1188, 12, 12, '#D9893C'); } kot(0, 1212, W, 720, '#8E4E16');
    for (let x = 0; x < W; x += 48) for (let y = 1224; y < 1500; y += 48) if (_acak(x, y) > .7) kot(x + 12, y + 12, 12, 12, '#6E3A10');
    const bx = [240, 360, 480], by = 840, hitT = i => .9 + i * .75; let permata = 0;
    bx.forEach((x, i) => { const ah = a - hitT(i), hit = ah > 0, dy = hit && ah < .2 ? -24 : 0; if (hit) permata++; kot(x, by + dy, 96, 96, hit ? '#A86A2C' : '#C45AE0'); kot(x, by + dy, 96, 12, hit ? '#C88A4C' : '#E08AF5'); ctx.strokeStyle = '#2A1030'; ctx.lineWidth = 6; ctx.strokeRect(q(x), q(by + dy), 96, 96);
      if (!hit) { _sprite(['..W..', '.WWW.', 'WWWWW', '.W.W.'], { W: '#FFF6A0' }, x + 18, by + 24, 12); } else if (ah < .8) { const gy = by - 60 - Math.sin(Math.min(ah, .4) / .4 * Math.PI / 2) * 160; _sprite(['.CC.', 'CWCC', 'CCCC', '.CC.'], { C: '#3EE8FF', W: '#FFFFFF' }, x + 24, gy, 12); } });
    const seg2 = Math.min(2, Math.floor(Math.max(0, a - .3) / .75)), f = clamp((a - .3 - seg2 * .75) / .75, 0, 1), jx = lerp(bx[0] + 0, bx[2] + 0, clamp((a - .3) / 2.25, 0, 1)), loncat = a > .3 && a < 2.55, jy = 1140 - 144 - Math.sin(f * Math.PI) * 170 * (loncat ? 1 : 0), jalan = Math.floor(t * 8) % 2;
    _sprite(['..KKKK..', '.KKKKKK.', '.KSSSSK.', '.SEESES.', '..SSSS..', '.GGGGGG.', 'GGGAGGGG', 'SGGGGGGS', '.GGGGGG.', jalan || loncat ? '.KK..KK.' : '..KKKK..', jalan || loncat ? '.KK..KK.' : '.KK..KK.', '.WW..WW.'], { K: '#222222', S: '#F1C27D', E: '#222222', G: '#8A8F99', A: '#2F6FD6', W: '#FFFFFF' }, jx, jy, 12);
    const sx = 600 + Math.sin(t * 1.5) * 40, sq = Math.abs(Math.sin(t * 5)); _sprite(['..GGGG..', '.GGGGGG.', 'GGWKGWKG', 'GGGGGGGG', 'GGGGGGGG'], { G: '#46C86A', W: '#FFFFFF', K: '#1B1B2F' }, sx, 1140 - 60 - sq * 12, 12);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(30, 470, W - 60, 70); for (let i = 0; i < 3; i++) _sprite(['.RR.RR.', 'RRRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'], { R: i < 3 ? '#E43B44' : '#555' }, 50 + i * 90, 478, 8);
    _sprite(['.CC.', 'CWCC', 'CCCC', '.CC.'], { C: '#3EE8FF', W: '#FFFFFF' }, 820, 484, 10); ctx.fillStyle = '#FFFFFF'; ctx.font = '700 40px monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('×' + String(permata).padStart(2, '0'), 870, 506); ctx.fillText('SKOR ' + String(permata * 100).padStart(5, '0'), 350, 506);
    if (a > 3) { const k = Math.floor((a - 3) * 6) % 2; kot(140, 640, 800, 140, '#1B1B2F'); ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 12; ctx.strokeRect(q(152), q(652), 776, 116); _teksTengah(sp.teks || 'LEVEL UP!', 540, 710, 84, k ? '#FFD23F' : '#FFFFFF', { fam: 'monospace', maxW: 720 });
      for (let i = 0; i < 8; i++) { const u = i / 8 * TAU, r = 460 + ((a - 3) * 300) % 120; kot(540 + Math.cos(u) * r, 710 + Math.sin(u) * r * .35, 12, 12, '#FFD23F'); } } },
  // ---------- TERMINAL: jendela konsol, pohon file, perintah diketik, grafik CPU, hujan karakter samar ----------
  terminal(sp, t, a) { ctx.fillStyle = '#04080A'; ctx.fillRect(0, 0, W, H); const G = sp.warna || '#3BFF6A', L = sp.isi || ['> scan otak --mode belajar', 'memuat data ... OK', '> jalankan fakta.exe', 'HASIL: 100% penasaran'], laju = sp.laju ?? 22;
    ctx.save(); ctx.font = '700 26px monospace'; ctx.textAlign = 'center'; for (let c = 0; c < 22; c++) { const sp2 = 80 + _acak(c) * 140, y0 = ((t * sp2 + _acak(c, 2) * H) % (H + 400)) - 200; for (let k = 0; k < 14; k++) { ctx.fillStyle = `rgba(59,255,106,${.12 * (1 - k / 14)})`; ctx.fillText(String.fromCharCode(0x30 + Math.floor(_acak(c * 31 + k, Math.floor(t * 8 + k)) * 42)), 25 + c * 50, y0 - k * 30); } } ctx.restore();
    ctx.fillStyle = '#0B1410'; _rrP(40, 440, 1000, 860, 18); ctx.fill(); ctx.strokeStyle = rgba(G, .5); ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#16241C'; _rrP(40, 440, 1000, 56, 18); ctx.fill(); ctx.fillRect(40, 470, 1000, 26);
    ['#FF5F57', '#FFBD2E', '#28C840'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(80 + i * 36, 468, 11, 0, TAU); ctx.fill(); }); _teksTengah('arfiy@world: ~/fakta', 540, 470, 26, '#9FD9B0', { fam: 'monospace' });
    ctx.fillStyle = 'rgba(59,255,106,0.05)'; ctx.fillRect(40, 496, 250, 804); ctx.strokeStyle = rgba(G, .25); ctx.beginPath(); ctx.moveTo(290, 496); ctx.lineTo(290, 1300); ctx.stroke();
    ctx.save(); ctx.font = '700 26px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; [['▾ otak/', 0], ['fakta.txt', 1], ['mitos.log', 1], ['tidur.dat', 1], ['▾ data/', 0], ['grafik.csv', 1]].forEach(([s, d], i) => { ctx.fillStyle = i === 1 + Math.floor(a) % 3 ? G : 'rgba(159,217,176,0.7)'; ctx.fillText(s, 60 + d * 26, 530 + i * 42); }); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(59,255,106,0.08)'; ctx.fillRect(60, 820, 210, 160); ctx.fillStyle = G; for (let i = 0; i < 10; i++) { const h = 20 + 110 * Math.abs(Math.sin(t * 3 + i * .9)) * _acak(i, Math.floor(t * 4)); ctx.fillRect(70 + i * 20, 970 - h, 14, h); } ctx.font = '700 22px monospace'; ctx.textAlign = 'left'; ctx.fillText('CPU', 66, 840); ctx.restore();
    ctx.save(); ctx.shadowColor = G; ctx.shadowBlur = 12; ctx.fillStyle = G; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '700 28px monospace'; ctx.fillStyle = 'rgba(59,255,106,0.55)'; ctx.fillText('ARFIY-OS v1.0  ·  siap', 320, 530); ctx.fillStyle = G; let tt = a - .2, y = 600, selesai = true;
    for (const s of L) { if (tt <= 0) { selesai = false; break; } const fz = _fit(s, 34, 690, 'monospace'), n = Math.min(s.length, Math.floor(tt * laju)); ctx.font = `700 ${fz}px monospace`; ctx.fillText(s.slice(0, n), 320, y);
      if (n < s.length) { if (Math.floor(t * 3) % 2) ctx.fillRect(324 + ctx.measureText(s.slice(0, n)).width, y - 18, 20, 36); selesai = false; break; } tt -= s.length / laju + .35; y += 64; }
    if (selesai && sp.progres !== false) { const pk = clamp(tt / 1.4, 0, 1), nb = 18, f = Math.round(pk * nb); ctx.font = '700 32px monospace'; ctx.fillText('[' + '█'.repeat(f) + '░'.repeat(nb - f) + '] ' + Math.round(pk * 100) + '%', 320, y + 10);
      if (pk >= 1 && sp.teks) { ctx.fillStyle = '#061008'; ctx.fillRect(310, y + 60, 700, 80); ctx.strokeStyle = G; ctx.lineWidth = 3; ctx.strokeRect(310, y + 60, 700, 80); ctx.fillStyle = G; ctx.font = `700 ${_fit(sp.teks, 44, 660, 'monospace')}px monospace`; ctx.fillText(sp.teks, 330, y + 100); } }
    ctx.restore(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let yy = 0; yy < H; yy += 6) ctx.fillRect(0, yy, W, 2); if (Math.sin(t * 13) > .97) { ctx.fillStyle = 'rgba(59,255,106,0.06)'; ctx.fillRect(0, 0, W, H); } _vinyet(.6); },
  // ---------- BLUEPRINT: kertas biru berkisi berlabel, pindaian benda, garis ukur, catatan, roda gigi, kompas, stempel ----------
  blueprint(sp, t, a) { ctx.fillStyle = '#1A4E9A'; ctx.fillRect(0, 0, W, H); const Wh = '#EAF4FF'; ctx.lineWidth = 2;
    for (let x = 0; x < W; x += 40) { ctx.strokeStyle = x % 200 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 40) { ctx.strokeStyle = y % 200 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = Wh; ctx.lineWidth = 4; ctx.strokeRect(40, 430, 1000, 880); ctx.lineWidth = 2; ctx.strokeRect(56, 446, 968, 848); ctx.fillStyle = Wh; ctx.font = '700 22px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    'ABCDEFGH'.split('').forEach((c, i) => { ctx.fillText(c, 100 + i * 121, 438 + 0); }); for (let i = 0; i < 7; i++) ctx.fillText(String(i + 1), 48, 500 + i * 120);
    const k = ease(seg(a, .2, 1.8)), b = _bendaKhas(sp) || { ikon: 'roket' }, cx = 540, cy = 770, uk = 400;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 140 + 760 * k, H); ctx.clip(); _gambarFilter(b, cx, cy, uk, 'grayscale(1) brightness(1.6) contrast(1.4)', .5); _gambarFilter(b, cx + 3, cy + 3, uk, 'grayscale(1) brightness(3) contrast(3) opacity(.4)', .3);
    ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(234,244,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - 280, cy); ctx.lineTo(cx + 280, cy); ctx.moveTo(cx, cy - 260); ctx.lineTo(cx, cy + 260); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    if (k < 1) { ctx.save(); ctx.strokeStyle = '#9FE1FF'; ctx.shadowColor = '#9FE1FF'; ctx.shadowBlur = 20; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(140 + 760 * k, 470); ctx.lineTo(140 + 760 * k, 1060); ctx.stroke(); ctx.restore(); }
    const dim = (x0, y0, x1, y1, lab, ka) => { if (ka <= 0) return; ctx.save(); ctx.globalAlpha *= ka; ctx.strokeStyle = Wh; ctx.fillStyle = Wh; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); const d = Math.atan2(y1 - y0, x1 - x0);
      for (const [x, y, s] of [[x0, y0, 1], [x1, y1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * Math.cos(d + .35) * 22, y + s * Math.sin(d + .35) * 22); ctx.lineTo(x + s * Math.cos(d - .35) * 22, y + s * Math.sin(d - .35) * 22); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - Math.sin(d) * 26, y + Math.cos(d) * 26); ctx.lineTo(x + Math.sin(d) * 26, y - Math.cos(d) * 26); ctx.stroke(); }
      ctx.font = '700 30px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = ctx.measureText(lab).width + 20; ctx.fillStyle = '#1A4E9A'; ctx.fillRect(mx - w / 2, my - 20, w, 40); ctx.fillStyle = Wh; ctx.fillText(lab, mx, my); ctx.restore(); };
    dim(cx - 220, 1010, cx + 220, 1010, sp.lebar || 'lebar ?', seg(a, 1.8, 2.2)); dim(210, cy - 210, 210, cy + 210, sp.tinggi || 'tinggi ?', seg(a, 2.1, 2.5));
    (sp.catatan || ['A. rangka', 'B. bagian utama']).slice(0, 3).forEach((s, i) => { const ka = seg(a, 2.4 + i * .3, 2.7 + i * .3); if (ka <= 0) return; ctx.save(); ctx.globalAlpha *= ka; const px = cx + (i % 2 ? 120 : -60), py = cy - 120 + i * 90, tx = 780, ty = 540 + i * 70; ctx.strokeStyle = Wh; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 8, 0, TAU); ctx.moveTo(px, py); ctx.lineTo(tx - 10, ty); ctx.lineTo(tx + 10, ty); ctx.stroke(); ctx.fillStyle = Wh; ctx.font = '700 26px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, tx + 16, ty); ctx.restore(); });
    const gear = (x, y, r, n, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = 'rgba(234,244,255,0.75)'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const u = i / (n * 2) * TAU, rr = i % 2 ? r : r * 1.2; ctx.lineTo(Math.cos(u - .12) * rr, Math.sin(u - .12) * rr); ctx.lineTo(Math.cos(u + .12) * rr, Math.sin(u + .12) * rr); } ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * .3, 0, TAU); ctx.stroke(); ctx.restore(); };
    gear(130, 1110, 50, 10, t * .8); gear(212, 1150, 34, 8, -t * 1.18);
    ctx.save(); ctx.translate(960, 530); ctx.strokeStyle = Wh; ctx.fillStyle = Wh; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.stroke(); _poly([[0, -52], [10, 0], [0, 8], [-10, 0]], Wh); ctx.font = '700 22px monospace'; ctx.textAlign = 'center'; ctx.fillText('U', 0, -66); ctx.restore();
    if (a > 2.6) { ctx.save(); ctx.globalAlpha *= seg(a, 2.6, 3); ctx.strokeStyle = Wh; ctx.lineWidth = 4; ctx.strokeRect(300, 1150, 500, 130); ctx.beginPath(); ctx.moveTo(300, 1205); ctx.lineTo(800, 1205); ctx.moveTo(620, 1205); ctx.lineTo(620, 1280); ctx.stroke(); ctx.fillStyle = Wh; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.font = `700 ${_fit('GAMBAR: ' + (sp.teks || 'RANCANGAN'), 32, 470, 'monospace')}px monospace`; ctx.fillText('GAMBAR: ' + (sp.teks || 'RANCANGAN'), 318, 1178); ctx.font = '700 24px monospace'; ctx.fillText(sp.sub || 'SKALA 1:10', 318, 1243); ctx.fillText('LBR 01/01', 636, 1243); ctx.restore(); }
    if (a > 3.2) { const ks = a < 3.35 ? lerp(1.8, 1, (a - 3.2) / .15) : 1; ctx.save(); ctx.translate(870, 1000); ctx.rotate(-.2); ctx.scale(ks, ks); ctx.strokeStyle = '#FFB0B0'; ctx.lineWidth = 6; ctx.strokeRect(-130, -40, 260, 80); _teksTengah('DISETUJUI', 0, 2, 40, '#FFB0B0', { fam: 'monospace' }); ctx.restore(); } },
  // ---------- POP-ART: halaman komik, garis aksi, ledakan utama & kecil, bintang, balon bicara, benda bergaya komik ----------
  'pop-art'(sp, t, a) { ctx.fillStyle = '#111'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = sp.warna || '#FFE14D'; ctx.fillRect(50, 430, 980, 880); ctx.save(); ctx.beginPath(); ctx.rect(50, 430, 980, 880); ctx.clip();
    ctx.fillStyle = '#F29A2E'; for (let y = 430; y < 1310; y += 34) for (let x = 50 + (y / 34 % 2) * 17; x < 1030; x += 34) { ctx.beginPath(); ctx.arc(x, y, 4 + 7 * (1 - Math.hypot(x - 540, y - 820) / 700), 0, TAU); ctx.fill(); }
    const sh = a < .6 ? Math.sin(t * 60) * 10 * (1 - a / .6) : 0; ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 28; i++) { const u = i / 28 * TAU; ctx.beginPath(); ctx.moveTo(540 + Math.cos(u) * 420, 820 + Math.sin(u) * 330); ctx.lineTo(540 + Math.cos(u - .03) * 900, 820 + Math.sin(u - .03) * 900); ctx.lineTo(540 + Math.cos(u + .03) * 900, 820 + Math.sin(u + .03) * 900); ctx.fill(); }
    const k = backOut(seg(a, .1, .45)); ctx.save(); ctx.translate(540 + sh, 820); ctx.scale(k, k); ctx.rotate(Math.sin(t * 2) * .03); const ledak = (rIn, rOut, n, c1, c2) => { ctx.fillStyle = c1; ctx.strokeStyle = '#111'; ctx.lineWidth = 14; ctx.beginPath(); for (let i = 0; i < n; i++) { const r = i % 2 ? rIn : rOut * (.85 + .15 * _acak(i)), u = i / n * TAU; i ? ctx.lineTo(Math.cos(u) * r * 1.05, Math.sin(u) * r * .8) : ctx.moveTo(Math.cos(u) * r * 1.05, Math.sin(u) * r * .8); } ctx.closePath(); ctx.fill(); ctx.stroke(); if (c2) { ctx.fillStyle = c2; ctx.save(); ctx.scale(.78, .78); ctx.beginPath(); for (let i = 0; i < n; i++) { const r = i % 2 ? rIn : rOut * (.85 + .15 * _acak(i)), u = i / n * TAU; i ? ctx.lineTo(Math.cos(u) * r * 1.05, Math.sin(u) * r * .8) : ctx.moveTo(Math.cos(u) * r * 1.05, Math.sin(u) * r * .8); } ctx.fill(); ctx.restore(); } };
    ledak(250, 440, 34, '#E8322B', '#FF6A3D'); ctx.restore(); _teksTengah(sp.teks || 'BAM!', 540 + sh, 820, 180 * k, '#FFE14D', { garis: '#111', tebal: .16, rot: -.12, maxW: 640 });
    if (a > .5) { const k2 = backOut(seg(a, .5, .8)) * (1 + .06 * Math.sin(t * 12)); ctx.save(); ctx.translate(880, 560); ctx.scale(k2, k2); ctx.rotate(.2); ctx.fillStyle = '#3EA0FF'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.beginPath(); for (let i = 0; i < 20; i++) { const r = i % 2 ? 70 : 125, u = i / 20 * TAU; i ? ctx.lineTo(Math.cos(u) * r, Math.sin(u) * r * .8) : ctx.moveTo(Math.cos(u) * r, Math.sin(u) * r * .8); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); _teksTengah(sp.teks2 || 'POW!', 880, 560, 54 * k2, '#FFFFFF', { garis: '#111', tebal: .2, rot: .2 }); }
    for (let i = 0; i < 6; i++) { const ks = backOut(seg(a, .4 + i * .1, .7 + i * .1)), x = [170, 260, 900, 820, 150, 960][i], y = [1120, 1240, 1180, 1260, 900, 820][i]; ctx.save(); ctx.translate(x, y); ctx.rotate(t * .8 + i); ctx.scale(ks, ks); _poly(Array.from({ length: 10 }, (_, j) => [Math.cos(j / 10 * TAU) * (j % 2 ? 14 : 34), Math.sin(j / 10 * TAU) * (j % 2 ? 14 : 34)]), '#FFFFFF', '#111', 5); ctx.restore(); }
    const b = _bendaKhas(sp); if (b && a > .9) _gambarFilter(b, 220, 1080, 220 * backOut(seg(a, .9, 1.2)), 'saturate(2.2) contrast(1.4) drop-shadow(8px 8px 0 #111)'); ctx.restore();
    ctx.strokeStyle = '#111'; ctx.lineWidth = 16; ctx.strokeRect(50, 430, 980, 880);
    if (sp.sub && a > .7) { const kb = backOut(seg(a, .7, 1)); ctx.save(); ctx.translate(330, 540); ctx.scale(kb, kb); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 250, 92, 0, 0, TAU); ctx.fill(); ctx.stroke(); _poly([[110, 70], [200, 170], [30, 88]], '#FFFFFF', '#111', 8); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, 0, 246, 88, 0, 0, TAU); ctx.fill(); ctx.restore(); _teksTengah(sp.sub, 330, 540, 44 * kb, '#111', { maxW: 400 }); } },
  // ---------- NOIR: kantor detektif hitam-putih: jendela berkerai, kota & bulan, hujan di kaca, meja, lampu, kopi mengepul, siluet, film tua ----------
  noir(sp, t, a) { ctx.fillStyle = '#0B0B0D'; ctx.fillRect(0, 0, W, H); const wx = 520, wy = 470, ww = 480, wh = 520;
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); const sky = ctx.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, '#3A3A40'); sky.addColorStop(1, '#16161A'); ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = '#D8D4C8'; ctx.beginPath(); ctx.arc(900, 560, 40, 0, TAU); ctx.fill(); for (let i = 0; i < 9; i++) { const bw = 40 + _acak(i) * 50, bh = 120 + _acak(i, 2) * 240, bx = wx + i * 56; ctx.fillStyle = '#0A0A0C'; ctx.fillRect(bx, wy + wh - bh, bw, bh); for (let j = 0; j < 8; j++) if (_acak(i * 9 + j, Math.floor(t * .5)) > .6) { ctx.fillStyle = 'rgba(230,225,200,0.6)'; ctx.fillRect(bx + 8 + (j % 2) * 16, wy + wh - bh + 14 + Math.floor(j / 2) * 26, 8, 12); } }
    ctx.strokeStyle = 'rgba(210,210,220,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = wx + _acak(i) * ww, y = wy + ((t * 700 + _acak(i, 3) * 600) % (wh + 60)) - 30; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 26); ctx.stroke(); }
    for (let i = 0; i < 14; i++) { const x = wx + _acak(i, 7) * ww, y = wy + ((t * 40 * (.5 + _acak(i))) + _acak(i, 8) * wh) % wh; ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(x, y, 4, 7, 0, 0, TAU); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#1C1C20'; for (let i = 0; i < 10; i++) ctx.fillRect(wx, wy + 10 + i * 52, ww, 26 + 6 * Math.sin(t * .5)); ctx.strokeStyle = '#2C2C30'; ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    ctx.save(); ctx.globalAlpha *= seg(a, 0, .8); ctx.translate(300, 1000); ctx.transform(1, 0, -.5, 1, 0, 0); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(235,230,215,0.13)'; ctx.fillRect(-200, -380 + i * 60, 520, 30); } ctx.restore();
    ctx.fillStyle = '#18181B'; ctx.fillRect(0, 1100, W, 300); ctx.fillStyle = '#26262A'; ctx.fillRect(0, 1100, W, 18);
    const lg = ctx.createRadialGradient(230, 1100, 10, 230, 1100, 330); lg.addColorStop(0, 'rgba(255,248,225,0.45)'); lg.addColorStop(1, 'rgba(255,248,225,0)'); ctx.fillStyle = lg; _poly([[170, 900], [290, 900], [480, 1300], [-20, 1300]], lg); _poly([[160, 860], [300, 860], [270, 910], [190, 910]], '#2A2A2E'); ctx.fillStyle = '#2A2A2E'; ctx.fillRect(225, 910, 10, 190); ctx.fillRect(180, 1092, 100, 12);
    ctx.save(); ctx.rotate(-.06); ctx.fillStyle = '#D8D2C2'; ctx.fillRect(330, 1090, 200, 130); ctx.fillStyle = '#E6E0D0'; ctx.fillRect(360, 1076, 200, 130); ctx.restore(); _teksTengah('RAHASIA', 455, 1120, 30, '#6A1E1E', { rot: -.06, fam: 'monospace' });
    ctx.fillStyle = '#E8E4DA'; _rrP(620, 1050, 70, 80, 10); ctx.fill(); ctx.strokeStyle = '#E8E4DA'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(696, 1088, 20, -1.2, 1.2); ctx.stroke(); ctx.strokeStyle = 'rgba(220,220,220,0.3)'; ctx.lineWidth = 4; for (let s = 0; s < 2; s++) { ctx.beginPath(); for (let i = 0; i < 18; i++) ctx.lineTo(640 + s * 26 + Math.sin(t * 2 + i * .5 + s) * 10, 1040 - i * 9); ctx.stroke(); }
    const b = sp._bendaS; if (b) _gambarFilter(b, 300, 880, 300, 'brightness(0)'); else { ctx.fillStyle = '#000'; _poly([[170, 1100], [420, 1100], [390, 860], [200, 860]], '#000'); ctx.beginPath(); ctx.arc(296, 800, 50, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(296, 766, 96, 16, -.06, 0, TAU); ctx.fill(); ctx.fillRect(252, 690, 88, 76); _poly([[240, 860], [296, 920], [352, 860], [330, 830], [262, 830]], '#000'); }
    if (sp.teks) { const s = sp.teks, n = Math.floor(seg(a, .6, .6 + s.length / 18) * s.length); ctx.fillStyle = 'rgba(232,228,218,0.92)'; ctx.fillRect(60, 470, 420, 140); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.strokeRect(70, 480, 400, 120); ctx.save(); ctx.font = `700 ${_fit(s, 34, 760, 'monospace')}px monospace`; ctx.fillStyle = '#111'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      const kata = s.slice(0, n).split(' '); let baris = '', yy = 496; for (const w of kata) { if (ctx.measureText(baris + w).width > 370) { ctx.fillText(baris, 88, yy); baris = ''; yy += 40; } baris += w + ' '; } ctx.fillText(baris, 88, yy); ctx.restore(); }
    const fr = Math.floor(t * 24); for (let i = 0; i < 220; i++) { ctx.fillStyle = `rgba(255,255,255,${_acak(i, fr) * .07})`; ctx.fillRect(_acak(i, fr + 1) * W, _acak(i, fr + 2) * H, 2, 2); } if (_acak(fr) > .7) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(_acak(fr, 3) * W, 0, 2, H); }
    ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore(); _vinyet(.75); },
  // ---------- HOLOGRAM: lantai kisi, proyektor, objek hologram + cincin berputar, partikel naik, panel data, radar, glitch ----------
  hologram(sp, t, a) { ctx.fillStyle = '#020C18'; ctx.fillRect(0, 0, W, H); const C = sp.warna || '#4FE3FF', k = seg(a, 0, .6), cx = 540, cy = 790;
    ctx.save(); ctx.strokeStyle = rgba(C, .25); ctx.lineWidth = 2; for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 30, 1120); ctx.lineTo(540 + i * 140, H); ctx.stroke(); } for (let i = 0; i < 10; i++) { const y = 1120 + Math.pow(((i + t * .8) % 10) / 10, 2) * 800; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
    ctx.save(); ctx.globalAlpha *= k; const g = ctx.createLinearGradient(0, 1160, 0, 520); g.addColorStop(0, rgba(C, .38)); g.addColorStop(1, rgba(C, 0)); ctx.fillStyle = g; _poly([[410, 1160], [670, 1160], [880, 520], [200, 520]], g);
    ctx.fillStyle = '#10273D'; ctx.beginPath(); ctx.ellipse(540, 1170, 180, 34, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = C; ctx.lineWidth = 3; ctx.stroke(); for (let i = 0; i < 12; i++) { const u = i / 12 * TAU + t; ctx.fillStyle = rgba(C, .5 + .5 * Math.sin(t * 6 + i)); ctx.beginPath(); ctx.arc(540 + Math.cos(u) * 150, 1170 + Math.sin(u) * 26, 4, 0, TAU); ctx.fill(); } ctx.restore();
    const b = _bendaKhas(sp), gl = Math.sin(t * 7) > .93 ? (Math.sin(t * 50) * 18) : 0; ctx.save(); ctx.translate(gl, 0);
    if (b) _gambarFilter(b, cx, cy, 360, 'grayscale(1) sepia(1) hue-rotate(150deg) saturate(4) brightness(1.2)', .82 * k * (.85 + .15 * Math.sin(t * 20)));
    else { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = C; ctx.lineWidth = 2.5; ctx.shadowColor = C; ctx.shadowBlur = 12; const R = 210; for (let i = 1; i < 6; i++) { const la = -Math.PI / 2 + i * Math.PI / 6, r = R * Math.cos(la); ctx.beginPath(); ctx.ellipse(cx, cy + R * Math.sin(la), r, r * .25, 0, 0, TAU); ctx.stroke(); } for (let j = 0; j < 8; j++) { ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(Math.cos(t * .6 + j * Math.PI / 8)) * R, R, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = C; ctx.shadowColor = C; ctx.shadowBlur = 10; [[280, .3, 1], [320, -.5, -1.4], [250, 1.2, .7]].forEach(([r, tilt, sp3], i) => { ctx.lineWidth = 2; ctx.setLineDash(i === 1 ? [20, 14] : []); ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .22, tilt, 0, TAU); ctx.stroke(); const u = t * sp3; ctx.fillStyle = C; ctx.beginPath(); ctx.arc(cx + Math.cos(u) * r * Math.cos(tilt) - Math.sin(u) * r * .22 * Math.sin(tilt), cy + Math.cos(u) * r * Math.sin(tilt) + Math.sin(u) * r * .22 * Math.cos(tilt), 7, 0, TAU); ctx.fill(); }); ctx.setLineDash([]); ctx.restore(); ctx.restore();
    for (let i = 0; i < 30; i++) { const p = (t * .3 + _acak(i)) % 1; ctx.fillStyle = rgba(C, .7 * (1 - p)); ctx.fillRect(400 + _acak(i, 2) * 280 + Math.sin(t + i) * 10, 1150 - p * 600, 3, 3); }
    ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = C; ctx.lineWidth = 5; for (const [x, y, sx, sy] of [[60, 470, 1, 1], [1020, 470, -1, 1], [60, 1290, 1, -1], [1020, 1290, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + sy * 60); ctx.lineTo(x, y); ctx.lineTo(x + sx * 60, y); ctx.stroke(); }
    ctx.fillStyle = rgba(C, .07); ctx.fillRect(80, 500, 300, 190); ctx.strokeStyle = rgba(C, .5); ctx.lineWidth = 2; ctx.strokeRect(80, 500, 300, 190); ctx.fillStyle = C; ctx.shadowColor = C; ctx.shadowBlur = 10; ctx.font = '700 26px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    (sp.isi || ['PINDAI: 98%', 'SUHU: 36,5°C', 'STATUS: AMAN']).forEach((s, i) => { const n = Math.floor(clamp((a - .5 - i * .5) * 20, 0, s.length)); ctx.fillText(s.slice(0, n), 96, 530 + i * 44); }); ctx.fillText('ID #' + String(Math.floor(t * 37) % 9999).padStart(4, '0'), 96, 664);
    ctx.fillStyle = rgba(C, .07); ctx.fillRect(760, 500, 240, 190); ctx.strokeRect(760, 500, 240, 190); ctx.fillStyle = C; for (let i = 0; i < 7; i++) { const h = 20 + 130 * Math.abs(Math.sin(t * 1.5 + i)); ctx.fillRect(780 + i * 30, 676 - h, 18, h); }
    ctx.beginPath(); ctx.arc(170, 1150, 90, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(170, 1150, 55, 0, TAU); ctx.stroke(); const ur = t * 2; ctx.beginPath(); ctx.moveTo(170, 1150); ctx.arc(170, 1150, 90, ur - .6, ur); ctx.closePath(); ctx.fillStyle = rgba(C, .25); ctx.fill(); ctx.fillStyle = C; ctx.beginPath(); ctx.arc(170 + Math.cos(1.1) * 60, 1150 + Math.sin(1.1) * 60, 6, 0, TAU); ctx.fill(); ctx.restore();
    if (sp.teks) _teksTengah(sp.teks, 540, 1070, 48, '#DFFBFF', { glow: C, maxW: 600 }); ctx.fillStyle = rgba(C, .05); for (let y = (t * 120) % 8; y < H; y += 8) ctx.fillRect(0, y, W, 2); _vinyet(.55); },
  // ---------- PAPAN KAPUR: bingkai kayu, tanggal, rumus ditulis + batang kapur, coretan atom/panah/matahari, bekas hapusan, penghapus ----------
  'papan-kapur'(sp, t, a) { ctx.fillStyle = '#5A381E'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { ctx.strokeStyle = `rgba(30,15,5,${.15 + _acak(i) * .15})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 380 + i * 30 + _acak(i, 2) * 10); ctx.bezierCurveTo(300, 380 + i * 30 + 20 * _acak(i, 3), 700, 370 + i * 30, W, 380 + i * 30); ctx.stroke(); }
    const bg = ctx.createRadialGradient(540, 860, 100, 540, 860, 700); bg.addColorStop(0, '#355845'); bg.addColorStop(1, '#253F31'); ctx.fillStyle = bg; ctx.fillRect(50, 430, 980, 860); ctx.strokeStyle = '#3B2412'; ctx.lineWidth = 10; ctx.strokeRect(50, 430, 980, 860);
    for (let i = 0; i < 16; i++) { ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.beginPath(); ctx.ellipse(100 + (i * 173) % 900, 480 + (i * 97) % 760, 170, 50, i, 0, TAU); ctx.fill(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 30; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(620 + i * 40, 1100 + i * 30); ctx.bezierCurveTo(720, 1060 + i * 20, 820, 1140, 980, 1090 + i * 25); ctx.stroke(); } ctx.lineCap = 'butt';
    const kapur = (s, x, y, fz, c = '#F4F1E6', k = 1) => { ctx.save(); ctx.font = `700 ${fz}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width; ctx.beginPath(); ctx.rect(x - 4, y - fz, w * k + 8, fz * 2); ctx.clip(); ctx.fillStyle = c; ctx.globalAlpha *= .5; ctx.fillText(s, x + 2, y + 2); ctx.globalAlpha *= 1.7; ctx.fillText(s, x, y); ctx.restore(); return w; };
    kapur(sp.hari || 'Senin', 830, 480, 36, '#F4F1E6'); const judul = sp.teks || 'Catatan hari ini'; const wj = kapur(judul, 100, 495, 50, '#F7E27A', seg(a, .1, .6)); if (a > .6) GAYA.line([[100, 530], [100 + wj * seg(a, .6, .9), 534]], 5, '#F7E27A', 4001);
    const L = sp.isi || ['E = mc²', 'air = H₂O', '1 + 1 = 2']; let tt = a - .8, y = 620, kepala = null, lastW = 0, lastY = 0;
    L.forEach((s, i) => { if (tt <= 0) return; const fz = _fit(s, 66, 600), d = s.length * .09 + .2, k = clamp(tt / d, 0, 1); const w = kapur(s, 110, y, fz, '#F4F1E6', k); if (k < 1) kepala = [110 + w * k, y + 10]; lastW = w; lastY = y; tt -= d + .3; y += 130; });
    if (tt > 0 && sp.lingkari !== false) { const kc = seg(tt, 0, .6), P = []; for (let j = 0; j <= 40 * kc; j++) { const u = j / 40 * TAU * 1.05; P.push([110 + lastW / 2 + Math.cos(u) * (lastW / 2 + 40), lastY + Math.sin(u) * 62]); } if (P.length > 1) GAYA.line(P, 5, '#F7E27A', 4000); }
    const doodle = (k, f) => { if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = '#F4F1E6'; ctx.lineWidth = 4; f(); ctx.restore(); } };
    doodle(seg(a, 1, 1.4), () => { const x = 870, y = 680; ctx.beginPath(); ctx.arc(x, y, 12, 0, TAU); ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(x, y, 80, 28, i * Math.PI / 3 + t * .3, 0, TAU); ctx.stroke(); } });
    doodle(seg(a, 1.6, 2), () => { ctx.beginPath(); ctx.moveTo(760, 860); ctx.quadraticCurveTo(860, 800, 900, 900); ctx.stroke(); _poly([[900, 900], [878, 872], [915, 875]], '#F4F1E6'); });
    doodle(seg(a, 2.2, 2.6), () => { ctx.strokeStyle = '#F2B8C6'; ctx.beginPath(); ctx.arc(880, 1000, 34, 0, TAU); ctx.stroke(); for (let i = 0; i < 8; i++) { const u = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(880 + Math.cos(u) * 46, 1000 + Math.sin(u) * 46); ctx.lineTo(880 + Math.cos(u) * 66, 1000 + Math.sin(u) * 66); ctx.stroke(); } });
    if (kepala) { ctx.save(); ctx.translate(kepala[0], kepala[1]); ctx.rotate(-.7 + Math.sin(t * 20) * .05); ctx.fillStyle = '#F4F1E6'; ctx.fillRect(0, -10, 90, 20); ctx.fillStyle = '#D9D4C4'; ctx.fillRect(0, -10, 12, 20); ctx.restore(); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(244,241,230,0.6)'; const p = ((t * 2 + _acak(i)) % 1); ctx.fillRect(kepala[0] - 10 + _acak(i, 5) * 30, kepala[1] + 10 + p * 120, 3, 3); } }
    ctx.fillStyle = '#7A4E28'; ctx.fillRect(40, 1290, 1000, 34); ctx.fillStyle = '#F4F1E6'; ctx.fillRect(160, 1274, 80, 18); ctx.fillStyle = '#F2B8C6'; ctx.fillRect(260, 1276, 60, 16); ctx.fillStyle = '#2E5BA8'; ctx.fillRect(380, 1262, 130, 30); ctx.fillStyle = '#D8D2C2'; ctx.fillRect(380, 1278, 130, 14); },
  // ---------- MANGA: kotak narasi, garis kecepatan, efek suara, screentone, balon, panel mata besar berkilau ----------
  manga(sp, t, a) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H); const panel = (x, y, w, h, k, isi) => { if (k <= 0) return; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(lerp(.92, 1, easeOut(k)), lerp(.92, 1, easeOut(k))); ctx.translate(-x - w / 2, -y - h / 2); ctx.globalAlpha *= k; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); isi(); ctx.restore(); ctx.strokeStyle = '#111'; ctx.lineWidth = 10; ctx.strokeRect(x, y, w, h); ctx.restore(); };
    panel(50, 430, 980, 560, seg(a, 0, .3), () => { const cx = 540, cy = 720; ctx.fillStyle = '#111'; for (let i = 0; i < 110; i++) { const u = i / 110 * TAU + _acak(i) * .05, r0 = 210 + _acak(i, 3) * 70 + Math.sin(t * 20 + i) * 10; ctx.beginPath(); ctx.moveTo(cx + Math.cos(u) * r0, cy + Math.sin(u) * r0); ctx.lineTo(cx + Math.cos(u - .011) * 900, cy + Math.sin(u - .011) * 900); ctx.lineTo(cx + Math.cos(u + .011) * 900, cy + Math.sin(u + .011) * 900); ctx.fill(); }
      const b = _bendaKhas(sp); if (b) { _gambarFilter(b, cx + 8, cy + 8, 300, 'brightness(0)', .25); _gambarFilter(b, cx, cy, 300, 'grayscale(1) contrast(1.7)'); }
      _teksTengah(sp.teks || 'DOKI!', 840, 560, 110, '#FFFFFF', { garis: '#111', tebal: .22, rot: .15, maxW: 340 }); _teksTengah(sp.teks || 'DOKI!', 230, 900, 60, '#FFFFFF', { garis: '#111', tebal: .22, rot: -.2, maxW: 240 });
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(70, 450, 300, 70); ctx.strokeStyle = '#111'; ctx.lineWidth = 4; ctx.strokeRect(70, 450, 300, 70); _teksTengah(sp.narasi || 'Sementara itu…', 220, 485, 34, '#111', { maxW: 270 });
      for (let i = 0; i < 3; i++) { const sx = 740 + i * 70, sy = 820 + Math.sin(t * 6 + i) * 10; ctx.save(); ctx.translate(sx, sy); ctx.rotate(t + i); _poly([[0, -26], [6, -6], [26, 0], [6, 6], [0, 26], [-6, 6], [-26, 0], [-6, -6]], '#FFFFFF', '#111', 3); ctx.restore(); } });
    panel(50, 1010, 580, 300, seg(a, .8, 1.1), () => { ctx.fillStyle = '#F4F4F4'; ctx.fillRect(50, 1010, 580, 300); ctx.strokeStyle = '#CFCFCF'; ctx.lineWidth = 3; for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.moveTo(50 + i * 28, 1010); ctx.lineTo(20 + i * 28, 1310); ctx.stroke(); }
      for (const ex of [230, 450]) { ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, 1160, 62, 74, 0, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.ellipse(ex + 4, 1172, 44, 56, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(ex - 12, 1148, 16, 20, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(ex + 20, 1196, 8, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(ex, 1160, 84, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); } ctx.fillStyle = '#8FD3FF'; ctx.strokeStyle = '#111'; ctx.lineWidth = 3; ctx.beginPath(); const sy2 = 1060 + ((t * 40) % 30); ctx.moveTo(580, sy2); ctx.quadraticCurveTo(598, sy2 + 30, 580, sy2 + 40); ctx.quadraticCurveTo(562, sy2 + 30, 580, sy2); ctx.fill(); ctx.stroke(); });
    panel(650, 1010, 380, 300, seg(a, 1.3, 1.6), () => { const gr = ctx.createLinearGradient(0, 1010, 0, 1310); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(1, '#BBBBBB'); ctx.fillStyle = gr; ctx.fillRect(650, 1010, 380, 300); ctx.fillStyle = '#8A8A8A'; for (let y = 1010; y < 1310; y += 14) for (let x = 650 + (y / 14 % 2) * 7; x < 1030; x += 14) { ctx.beginPath(); ctx.arc(x, y, .5 + (y - 1010) / 90, 0, TAU); ctx.fill(); } });
    if (a > 1.5) { const kb = backOut(seg(a, 1.5, 1.8)); ctx.save(); ctx.translate(300, 880); ctx.scale(kb, kb); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#111'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 220, 80, 0, 0, TAU); ctx.fill(); ctx.stroke(); _poly([[120, -50], [220, -150], [60, -72]], '#FFFFFF', '#111', 6); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, 0, 216, 76, 0, 0, TAU); ctx.fill(); ctx.restore(); _teksTengah(sp.sub || 'Ternyata…', 300, 880, 42 * kb, '#111', { maxW: 360 }); } },
  // ---------- WAYANG: kelir berbingkai ukir, lampu blencong menyala, gunungan berukir, dua wayang berhadapan, bayangan ganda ----------
  wayang(sp, t, a) { ctx.fillStyle = '#140A04'; ctx.fillRect(0, 0, W, H); const fl = .9 + .1 * Math.sin(t * 9) * Math.sin(t * 3.7), lx = 540 + Math.sin(t * 2.3) * 6, g = ctx.createRadialGradient(lx, 560, 40, 540, 820, 760);
    g.addColorStop(0, `rgba(255,240,200,${fl})`); g.addColorStop(.5, '#EBA352'); g.addColorStop(1, '#4A2309'); ctx.fillStyle = g; ctx.fillRect(80, 450, 920, 800);
    ctx.strokeStyle = '#7A1E12'; ctx.lineWidth = 30; ctx.strokeRect(65, 435, 950, 830); ctx.strokeStyle = '#C8962E'; ctx.lineWidth = 4; ctx.strokeRect(52, 422, 976, 856); ctx.strokeRect(80, 450, 920, 800); for (let i = 0; i < 46; i++) { ctx.fillStyle = '#E0B34A'; ctx.beginPath(); ctx.arc(80 + i * 20.5, 436, 4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(80 + i * 20.5, 1264, 4, 0, TAU); ctx.fill(); }
    const bayang = (x, y, rot, f, tebal = 1) => { for (const [dx, al, bl] of [[14, .25, 8], [0, .9, 2]]) { ctx.save(); ctx.filter = `blur(${bl}px)`; ctx.globalAlpha *= al * tebal; ctx.translate(x + dx, y); ctx.rotate(rot); ctx.fillStyle = 'rgb(28,10,0)'; ctx.strokeStyle = 'rgb(28,10,0)'; f(); ctx.restore(); } };
    const k = ease(seg(a, 0, .9)), sw = Math.sin(t * 1.2) * .035 * seg(a, 0, .5);
    bayang(540, 1240, sw, () => { _poly([[-130, 0], [-165, -100], [-140, -230], [-90, -400], [-40, -540], [0, -640 + 300 * (1 - k)], [40, -540], [90, -400], [140, -230], [165, -100], [130, 0]], 'rgb(28,10,0)');
      ctx.fillStyle = g; ctx.save(); ctx.translate(-540, -1240); ctx.fillRect(500, 1150, 80, 70); for (let i = 0; i < 10; i++) { const yy = 1100 - i * 48, w = 14 + i * 2; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(540 + s * (30 + (9 - i) * 7), yy, 10, 5 + (i % 3), s * .6, 0, TAU); ctx.fill(); } } ctx.beginPath(); ctx.moveTo(540, 1120); for (let i = 0; i < 8; i++) ctx.lineTo(540 + (i % 2 ? 8 : -8), 1100 - i * 50); ctx.lineWidth = 6; ctx.strokeStyle = g; ctx.stroke(); ctx.beginPath(); ctx.arc(540, 820, 30, 0, TAU); ctx.fill(); ctx.restore(); });
    const wayang = (dir, ka, armT) => { _poly([[-34, 260], [34, 260], [44, 70], [-26, 60]], 'rgb(28,10,0)'); _poly([[-14, 60], [16, -14], [56 * dir, -10], [34 * dir, 6], [40 * dir, 40], [6, 66]].map(([x, y]) => [x * (dir < 0 ? -1 : 1) * (x === -14 || x === 16 || x === 6 ? 1 : 1), y]), 'rgb(28,10,0)');
      _poly([[-10, -10], [0, -110], [14, -70], [26, -120], [34, -40]].map(([x, y]) => [x * dir, y]), 'rgb(28,10,0)'); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(30 * dir, 90); ctx.lineTo((90 + 30 * Math.sin(armT)) * dir, 170); ctx.lineTo((120 + 20 * Math.sin(armT)) * dir, 300); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10 * dir, 90); ctx.lineTo(-60 * dir, 190); ctx.lineTo(-70 * dir, 330); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(0, 420); ctx.stroke(); };
    if (a > .8) { const ka = seg(a, .8, 1.5); bayang(lerp(-120, 250, ka), 900, Math.sin(t * 2) * .05, () => wayang(1, ka, t * 3)); }
    if (a > 1.2) { const kb = seg(a, 1.2, 1.9); bayang(lerp(1200, 830, kb), 910, Math.sin(t * 2 + 1) * .05, () => wayang(-1, kb, t * 3 + 1.5)); }
    ctx.fillStyle = '#4E3216'; ctx.fillRect(40, 1250, 1000, 70); ctx.fillStyle = '#6B4A22'; for (let x = 40; x < 1040; x += 40) ctx.fillRect(x, 1250, 5, 70);
    ctx.save(); ctx.translate(540, 410); _poly([[-70, 20], [-40, -10], [40, -10], [80, -30], [60, 10], [70, 20]], '#8A6A2A', '#5A4010', 3); const fz = 1 + .15 * Math.sin(t * 14); ctx.fillStyle = `rgba(255,200,90,${.6 + .2 * Math.sin(t * 9)})`; ctx.beginPath(); ctx.ellipse(-20, -28 * fz, 12, 26 * fz, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.ellipse(-20, -20 * fz, 5, 12 * fz, 0, 0, TAU); ctx.fill(); ctx.restore();
    if (sp.teks) _teksTengah(sp.teks, 540, 520, 50, '#3A1A05', { maxW: 780 }); _vinyet(.5); },
  // ---------- BATIK: latar sogan + parang, bingkai kawung tumbuh, sudut mega mendung, kartu dengan isen-isen, canting menetes ----------
  batik(sp, t, a) { const C1 = sp.warna || '#6B3A1E', C2 = '#2E3A6A', bgc = ctx.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#EAD3A2'); bgc.addColorStop(1, '#D9B77C'); ctx.fillStyle = bgc; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha *= .28; for (let d = -H, n = 0; d < W + 200; d += 130, n++) { ctx.strokeStyle = n % 2 ? C1 : '#8A5A2E'; ctx.lineWidth = 12; ctx.beginPath(); for (let s = 0; s <= 1; s += .008) { const x = d + s * H * .8 + Math.sin(s * 80) * 18, y = s * H; s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.fillStyle = C1; for (let s = 0; s <= 1; s += .03) { ctx.beginPath(); ctx.arc(d + 45 + s * H * .8, s * H, 4, 0, TAU); ctx.fill(); } } ctx.restore();
    const kawung = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); for (let i = 0; i < 4; i++) { const u = Math.PI / 4 + i * Math.PI / 2; ctx.save(); ctx.translate(Math.cos(u) * s * .5, Math.sin(u) * s * .5); ctx.rotate(u); ctx.fillStyle = C1; ctx.beginPath(); ctx.ellipse(0, 0, s * .42, s * .26, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#E7C98E'; ctx.beginPath(); ctx.ellipse(0, 0, s * .26, s * .12, 0, 0, TAU); ctx.fill(); ctx.fillStyle = C1; ctx.beginPath(); ctx.arc(s * .1, 0, s * .04, 0, TAU); ctx.fill(); ctx.restore(); } ctx.fillStyle = C2; ctx.beginPath(); ctx.arc(0, 0, s * .1, 0, TAU); ctx.fill(); ctx.restore(); };
    const T = []; for (let x = 110; x <= 970; x += 86) T.push([x, 470], [x, 1240]); for (let y = 556; y < 1240; y += 86) T.push([110, y], [970, y]); T.sort((p, q) => Math.atan2(p[1] - 855, p[0] - 540) - Math.atan2(q[1] - 855, q[0] - 540)); const n = Math.floor(T.length * seg(a, 0, 1.4)); T.slice(0, n).forEach(([x, y], i) => kawung(x, y, 72, Math.sin(t * .6 + i * .3) * .08));
    const mega = (x, y, s, fx) => { ctx.save(); ctx.translate(x, y); ctx.scale(s * fx, s); ['#1E2A58', '#3B4E8C', '#6A7FC0', '#A8B8E8', '#E8EEF9'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); const r = 70 - i * 12; ctx.arc(0, 0, r, Math.PI, 0); ctx.arc(r * .9, 0, r * .55, Math.PI, 0); ctx.arc(r * 1.6, r * .2, r * .4, Math.PI * 1.2, Math.PI * .1); ctx.closePath(); ctx.fill(); }); ctx.restore(); };
    const km = seg(a, .3, .9); if (km > 0) { mega(170, 540, km, 1); mega(910, 540, km, -1); mega(170, 1180, km * .9, 1); mega(910, 1180, km * .9, -1); }
    const k = backOut(seg(a, .6, 1)); if (k > 0) { ctx.save(); ctx.translate(540, 855); ctx.scale(k, k); ctx.fillStyle = '#FFF8E8'; ctx.fillRect(-330, -300, 660, 600); ctx.strokeStyle = C1; ctx.lineWidth = 8; ctx.strokeRect(-330, -300, 660, 600); ctx.lineWidth = 3; ctx.strokeRect(-312, -282, 624, 564);
      ctx.fillStyle = C1; for (let i = 0; i < 60; i++) { const u = i / 60; ctx.beginPath(); ctx.arc(-300 + u * 600, -268, 3, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-300 + u * 600, 268, 3, 0, TAU); ctx.fill(); } ctx.restore();
      const b = _bendaKhas(sp); if (b) gambarBenda(b, 540, 760, 260 * k, 1); ctx.save(); ctx.translate(540, b ? 1000 : 840); ctx.scale(k, k); _poly([[-280, -45], [280, -45], [250, 0], [280, 45], [-280, 45], [-250, 0]], C1); ctx.restore(); _teksTengah(sp.teks || 'Warisan Nusantara', 540, b ? 1000 : 840, 52 * k, '#FFF2D8', { maxW: 480 }); if (sp.sub) _teksTengah(sp.sub, 540, b ? 1080 : 920, 36 * k, C2, { maxW: 560 }); }
    if (a > 1.2) { const kc = seg(a, 1.2, 3), cxp = 260 + kc * 560; ctx.fillStyle = C1; for (let i = 0; i < 40 * kc; i++) { ctx.beginPath(); ctx.arc(262 + i * 14, 1120, 3.5, 0, TAU); ctx.fill(); } ctx.save(); ctx.translate(cxp, 1090); ctx.rotate(.5); ctx.fillStyle = '#B88A3A'; ctx.fillRect(-6, -110, 12, 90); ctx.fillStyle = '#C9A24A'; _poly([[-20, -24], [20, -24], [10, 6], [-10, 6]], '#C9A24A', '#7A5A1A', 3); ctx.fillStyle = '#7A5A1A'; ctx.fillRect(-2, 4, 4, 18); ctx.restore(); } },
  // ---------- RETRO 80-AN: langit bintang + bintang jatuh, matahari bergaris, gunung garis neon, pohon palem, lantai kisi, teks krom, overlay VHS ----------
  'retro-80an'(sp, t, a) { const hz = 1010, sky = ctx.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#0B0124'); sky.addColorStop(.55, '#4B0C63'); sky.addColorStop(1, '#FF2E88'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, hz);
    for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(255,255,255,${.25 + .6 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(_acak(i) * W, _acak(i, 2) * 760, 3, 3); } const bj = (t * .5) % 1; if (bj < .3) { const p = bj / .3; ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(900 - p * 500, 450 + p * 200); ctx.lineTo(980 - p * 500, 420 + p * 200); ctx.stroke(); }
    const sy = lerp(1120, 840, ease(seg(a, 0, 1))), sg = ctx.createLinearGradient(0, sy - 270, 0, sy + 270); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(.6, '#FF7A59'); sg.addColorStop(1, '#FF2E88'); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, hz); ctx.clip(); ctx.shadowColor = '#FF7A59'; ctx.shadowBlur = 60; ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(540, sy, 270, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
    for (let i = 0; i < 8; i++) { const y = sy + 10 + i * 32 + ((t * 20) % 32); ctx.fillStyle = '#4B0C63'; ctx.fillRect(250, y, 580, 4 + i * 2.2); } ctx.restore();
    const gunung = (P, c) => { ctx.fillStyle = '#12032A'; ctx.beginPath(); ctx.moveTo(P[0][0], hz); P.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(P[P.length - 1][0], hz); ctx.fill(); ctx.save(); ctx.strokeStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12; ctx.lineWidth = 3; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); for (let i = 1; i < P.length - 1; i++) { ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[i][0] + (i % 2 ? -40 : 40), hz); ctx.stroke(); } ctx.restore(); };
    gunung([[0, 940], [120, 860], [230, 930], [330, 870], [470, hz]], '#3EE8FF'); gunung([[610, hz], [720, 880], [820, 940], [950, 840], [W, 900]], '#3EE8FF');
    const palem = (x, s, f) => { ctx.save(); ctx.translate(x, hz + 10); ctx.scale(s * f, s); ctx.fillStyle = '#07010F'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-20, -200, 30, -380); ctx.lineTo(42, -376); ctx.quadraticCurveTo(0, -200, 12, 0); ctx.fill(); for (let i = 0; i < 7; i++) { const u = -Math.PI + i * Math.PI / 6 + Math.sin(t * 1.5 + i) * .05; ctx.beginPath(); ctx.moveTo(36, -378); ctx.quadraticCurveTo(36 + Math.cos(u) * 120, -378 + Math.sin(u) * 60 - 40, 36 + Math.cos(u) * 220, -378 + Math.sin(u) * 120 + 60); ctx.quadraticCurveTo(36 + Math.cos(u) * 110, -378 + Math.sin(u) * 60 - 10, 36, -370); ctx.fill(); } ctx.restore(); };
    palem(90, 1, 1); palem(990, 1.1, -1);
    ctx.fillStyle = '#0B0120'; ctx.fillRect(0, hz, W, H - hz); ctx.save(); ctx.strokeStyle = '#FF3EF0'; ctx.shadowColor = '#FF3EF0'; ctx.shadowBlur = 14; ctx.lineWidth = 3; for (let i = -14; i <= 14; i++) { ctx.beginPath(); ctx.moveTo(540, hz); ctx.lineTo(540 + i * 160, H); ctx.stroke(); }
    for (let i = 0; i < 16; i++) { const p = ((i + (t * 1.2) % 1) / 16), y = hz + Math.pow(p, 2.2) * (H - hz); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore(); const hg = ctx.createLinearGradient(0, hz - 30, 0, hz + 60); hg.addColorStop(0, 'rgba(255,46,136,0)'); hg.addColorStop(.5, 'rgba(255,46,136,0.6)'); hg.addColorStop(1, 'rgba(255,46,136,0)'); ctx.fillStyle = hg; ctx.fillRect(0, hz - 30, W, 90);
    if (a > .5) { const s = sp.teks || 'TAHUN 1985', fz = _fit(s, 130, 880), kk = backOut(seg(a, .5, .9)); for (const [dx, c] of [[-5, 'rgba(255,0,80,0.55)'], [5, 'rgba(0,220,255,0.55)']]) _teksTengah(s, 540 + dx, 620, fz * kk, c, { rot: -.06, maxW: 880 }); ctx.save(); ctx.translate(540, 620); ctx.rotate(-.06); ctx.scale(kk, kk); ctx.font = `700 ${fz}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const cg = ctx.createLinearGradient(0, -fz / 2, 0, fz / 2); cg.addColorStop(0, '#FFFFFF'); cg.addColorStop(.47, '#8FD8FF'); cg.addColorStop(.53, '#2B3A8C'); cg.addColorStop(1, '#E6F6FF'); ctx.lineWidth = fz * .12; ctx.strokeStyle = '#FF2E88'; ctx.strokeText(s, 0, 0); ctx.fillStyle = cg; ctx.fillText(s, 0, 0); ctx.restore(); }
    if (sp.sub && a > 1) _teksTengah(sp.sub, 560, 760, 62, '#7DF9FF', { glow: '#7DF9FF', rot: -.06, maxW: 760 });
    ctx.save(); ctx.font = '700 40px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = '#000'; ctx.shadowBlur = 4; if (Math.floor(t * 2) % 2) ctx.fillText('▶ PLAY', 70, 470); const dt = Math.floor(a * 30); ctx.fillText('SP  00:' + String(Math.floor(dt / 1800)).padStart(2, '0') + ':' + String(Math.floor(dt / 30) % 60).padStart(2, '0'), 600, 470); ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 2); const tr = ((t * 140) % (H + 200)) - 100; ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(0, tr, W, 40); },
  // ---------- CLAY: stop-motion 12 fps, langit & awan tanah liat, matahari berwajah, bukit, pohon, bunga, tokoh bulat memantul, sidik jari ----------
  clay(sp, t, a) { const tq = Math.floor(t * 12) / 12, fr = Math.floor(t * 12), j = (i, s = 3) => (_acak(i, fr) - .5) * s; a = Math.floor(a * 12) / 12;
    const sky = ctx.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#9FD8F5'); sky.addColorStop(1, '#D8F0FA'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const lempeng = (x, y, w, h, c, k = 1, rot = 0) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.fillStyle = mixh(c, '#000000', .28); ctx.beginPath(); ctx.ellipse(6, 12, w / 2, h / 2, 0, 0, TAU); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.beginPath(); ctx.ellipse(-w * .18, -h * .22, w * .2, h * .12, -.3, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.07)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(w * .12, h * .08, 8 + i * 6, .3, 2.6); ctx.stroke(); } ctx.restore(); };
    const awan = (x, y, s) => { [[-50, 10, 90, 60], [0, -10, 110, 80], [55, 8, 90, 60]].forEach(([dx, dy, w, h]) => lempeng(x + dx * s, y + dy * s, w * s, h * s, '#FFFFFF')); };
    awan(220 + j(1, 4) + (tq * 10) % 40, 560, 1); awan(820 + j(2, 4), 620, .8);
    const sk = backOut(seg(a, 0, .5)); lempeng(880 + j(3), 470 + j(4), 150, 150, '#FFC93C', sk); for (let i = 0; i < 10; i++) { const u = i / 10 * TAU + tq * .5; lempeng(880 + Math.cos(u) * 105, 470 + Math.sin(u) * 105, 26, 44, '#FFB020', sk, u + Math.PI / 2); }
    if (sk > .5) { ctx.fillStyle = '#5A3A10'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(880 + s * 24, 458, 8, 0, TAU); ctx.fill(); } ctx.strokeStyle = '#5A3A10'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(880, 474, 22, .3, Math.PI - .3); ctx.stroke(); }
    lempeng(250, 1180, 900, 340, '#7CCB6E'); lempeng(860, 1200, 800, 300, '#6DBE60'); lempeng(540, 1290, W + 300, 260, '#5DAE52');
    const pohon = (x, y, s) => { ctx.fillStyle = '#9A6A3A'; ctx.fillRect(x - 14 * s + j(5, 2), y - 120 * s, 28 * s, 130 * s); lempeng(x + j(6, 2), y - 170 * s, 150 * s, 130 * s, '#3E9E4A'); lempeng(x - 50 * s, y - 130 * s, 90 * s, 80 * s, '#48AE55'); lempeng(x + 50 * s, y - 135 * s, 90 * s, 80 * s, '#3E9E4A'); lempeng(x + 30 * s, y - 190 * s, 22 * s, 22 * s, '#E64A4A'); };
    pohon(150, 1080, 1); pohon(960, 1060, .8); for (let i = 0; i < 6; i++) { const fx = 120 + i * 150, fy = 1150 + (i % 2) * 30, kf = backOut(seg(a, .8 + i * .1, 1.1 + i * .1)); ctx.fillStyle = '#3A8A3A'; ctx.fillRect(fx - 3, fy - 40 * kf, 6, 40 * kf); for (let p = 0; p < 5; p++) lempeng(fx + Math.cos(p / 5 * TAU) * 14 * kf, fy - 44 * kf + Math.sin(p / 5 * TAU) * 14 * kf, 18, 18, ['#FF6FA3', '#FFD166', '#C38BFF'][i % 3], kf); lempeng(fx, fy - 44 * kf, 14, 14, '#FFF3B0', kf); }
    const kp = backOut(seg(a, 0, .5)); lempeng(540 + j(7), 690 + j(8), 820, 190, sp.warna || '#F28C8C', kp); if (kp > .3) _teksTengah(sp.teks || 'Mainan Tanah Liat', 540 + j(7), 690 + j(8), 66 * kp, '#FFFFFF', { garis: '#B04A4A', tebal: .12, maxW: 700 });
    const ph = (tq * 1.6) % 1, h = Math.abs(Math.sin(ph * Math.PI)), sq = ph < .08 || ph > .92 ? 1.28 : 1 - .1 * h, x = 400, y = 1110 - h * 220 * seg(a, .4, .8); ctx.fillStyle = 'rgba(40,80,30,0.25)'; ctx.beginPath(); ctx.ellipse(x, 1125, 120 * (1 - h * .4), 20, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(x + j(9, 2), y); ctx.scale(sq, 1 / sq); lempeng(0, -110, 240, 220, '#7FC8F8'); lempeng(-110, -110, 50, 70, '#6AB4E8', 1, -.4); lempeng(110, -110, 50, 70, '#6AB4E8', 1, .4); for (const s of [-1, 1]) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(s * 40, -140, 26, 30, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(s * 40 + 6, -134, 12, 0, TAU); ctx.fill(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(s * 40 + 10, -140, 4, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,120,140,0.5)'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 72, -100, 16, 10, 0, 0, TAU); ctx.fill(); } ctx.strokeStyle = '#2B5A80'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -96, 30, .2, Math.PI - .2); ctx.stroke(); ctx.restore();
    const b = _bendaKhas(sp); if (b && a > 1) gambarBenda(b, 680 + j(10), 940 + j(11), 170, a - 1); ctx.fillStyle = 'rgba(255,240,220,0.06)'; ctx.fillRect(0, 0, W, H); },
  // ---------- KACA: gumpalan warna, kartu kaca berlapis, bola & cincin kaca, notifikasi meluncur, chip, kursor klik ----------
  kaca(sp, t, a) { ctx.fillStyle = '#121226'; ctx.fillRect(0, 0, W, H); const B = [['#FF4FA3', 300, 700, 380], ['#4FD1FF', 820, 620, 340], ['#8A5CFF', 640, 1160, 400], ['#FFB14F', 220, 1220, 300], ['#3CF0B0', 900, 1050, 240]];
    const blob = (c, x, y, r) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(c, .85)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }, posB = i => [B[i][1] + Math.sin(t * .7 + i * 2) * 90, B[i][2] + Math.cos(t * .5 + i) * 70];
    B.forEach(([c, , , r], i) => blob(c, ...posB(i), r));
    const kartuKaca = (x0, y0, w, h, r, rot, alpha, isi) => { ctx.save(); ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(rot); ctx.translate(-x0 - w / 2, -y0 - h / 2); ctx.globalAlpha *= alpha; ctx.save(); _rrP(x0, y0, w, h, r); ctx.clip(); ctx.filter = 'blur(36px)'; B.forEach(([c, , , rr], i) => blob(c, ...posB(i), rr * 1.2)); ctx.filter = 'none'; ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.fillRect(x0, y0, w, h);
      const hl = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h); hl.addColorStop(0, 'rgba(255,255,255,0.3)'); hl.addColorStop(.4, 'rgba(255,255,255,0)'); ctx.fillStyle = hl; ctx.fillRect(x0, y0, w, h); ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.5; _rrP(x0, y0, w, h, r); ctx.stroke(); if (isi) isi(); ctx.restore(); };
    kartuKaca(200, 520, 700, 520, 44, -.08, .6 * seg(a, 0, .4)); kartuKaca(180, 600, 720, 520, 44, .05, .75 * seg(a, .1, .5));
    const k = backOut(seg(a, .2, .6)); ctx.save(); ctx.translate(540, 870); ctx.scale(k, k); ctx.translate(-540, -870); kartuKaca(140, 600, 800, 560, 48, 0, 1, () => { const b = _bendaKhas(sp); if (b) gambarBenda(b, 540, 760, 190, 1); _teksTengah(sp.teks || 'Desain Modern', 540, b ? 910 : 840, 70, '#FFFFFF', { maxW: 700 }); if (sp.sub) _teksTengah(sp.sub, 540, b ? 975 : 910, 36, 'rgba(255,255,255,0.8)', { maxW: 700 });
      (sp.isi || []).slice(0, 3).forEach((s, i, L) => { const cw = 210, px = 540 + (i - (L.length - 1) / 2) * 235, py = 1075, aktif = a > 2.4 && i === 1; ctx.fillStyle = aktif ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.16)'; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2; _rrP(px - cw / 2, py - 32, cw, 64, 32); ctx.fill(); ctx.stroke(); _teksTengah(s, px, py, 30, '#FFFFFF', { maxW: cw - 30 }); }); }); ctx.restore();
    const bola = (x, y, r) => { const g = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.65)'); g.addColorStop(.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0.28)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2; ctx.stroke(); };
    bola(130 + Math.sin(t) * 14, 560 + Math.cos(t * .8) * 18, 60); bola(960, 1190 + Math.sin(t * 1.3) * 16, 44); bola(880, 480 + Math.sin(t * .9) * 12, 30);
    ctx.save(); ctx.translate(150, 1230); ctx.rotate(t * .4); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 18; ctx.beginPath(); ctx.ellipse(0, 0, 70, 30, 0, 0, TAU); ctx.stroke(); ctx.restore();
    if (a > 1.2) { const kn = easeOut(seg(a, 1.2, 1.6)) - easeIn(seg(a, 3.6, 4)); ctx.save(); ctx.translate(0, lerp(-160, 0, kn)); kartuKaca(240, 440, 600, 100, 30, 0, kn, () => { ctx.fillStyle = '#4FD1FF'; ctx.beginPath(); ctx.arc(300, 490, 26, 0, TAU); ctx.fill(); _teksTengah(sp.notif || '1 pesan baru · baru saja', 560, 490, 32, '#FFFFFF', { maxW: 460 }); }); ctx.restore(); }
    if (a > 1.8 && (sp.isi || []).length) { const kc = ease(seg(a, 1.8, 2.4)), cx2 = lerp(900, 545, kc), cy2 = lerp(1250, 1085, kc); if (a > 2.4) { const r = (a - 2.4) * 160; ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, .6 - (a - 2.4))})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(545, 1085, r, 0, TAU); ctx.stroke(); }
      _poly([[cx2, cy2], [cx2, cy2 + 56], [cx2 + 15, cy2 + 42], [cx2 + 28, cy2 + 68], [cx2 + 38, cy2 + 62], [cx2 + 26, cy2 + 38], [cx2 + 46, cy2 + 38]], '#FFFFFF', '#121226', 3); } },
};
// ---- adegan khas 21 gaya lagi + alias gaya skill (papercut, kolase, papan-tulis, dokumenter, infografis, kinetik) ----
const _bintangP = (x, y, r1, r2, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const u = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? r2 : r1; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const _kertas = (c, n = 400, a = .05) => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); for (let i = 0; i < n; i++) { ctx.fillStyle = `rgba(0,0,0,${_acak(i, 9) * a})`; ctx.fillRect(_acak(i) * W, _acak(i, 2) * H, 2 + _acak(i, 3) * 3, 2 + _acak(i, 4) * 3); } };
Object.assign(KHAS, {
  // ---------- CUKIL KAYU: kertas krem, serat kayu, matahari & gunung berarsir, ombak, cetakan 2 warna meleset, bercak tinta, kertas ditarik dari papan cetak ----------
  'cukil-kayu'(sp, t, a) { _kertas('#EFE3C8', 500, .06); const tinta = '#1E1A16', merah = '#B23A2E', k = ease(seg(a, 0, 1.2));
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 430 + 900 * k); ctx.clip();
    ctx.strokeStyle = 'rgba(30,26,22,0.08)'; ctx.lineWidth = 2; for (let i = 0; i < 60; i++) { ctx.beginPath(); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, 430 + i * 15 + Math.sin(x * .01 + i) * 6); ctx.stroke(); }
    ctx.save(); ctx.translate(6, 4); ctx.globalAlpha *= .85; _poly(_bintangP(760, 600, 150, 90, 14), merah); ctx.restore(); ctx.beginPath(); ctx.arc(760, 600, 80, 0, TAU); ctx.fillStyle = '#EFE3C8'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = tinta; ctx.stroke();
    for (let i = 0; i < 14; i++) { const u = i / 14 * TAU; _poly([[760 + Math.cos(u - .08) * 95, 600 + Math.sin(u - .08) * 95], [760 + Math.cos(u) * 150, 600 + Math.sin(u) * 150], [760 + Math.cos(u + .08) * 95, 600 + Math.sin(u + .08) * 95]], tinta); }
    const gunung = (P, hatch) => { _poly(P, tinta); ctx.save(); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); ctx.strokeStyle = '#EFE3C8'; ctx.lineWidth = 4; for (let i = -40; i < 40; i++) { ctx.beginPath(); ctx.moveTo(P[0][0] + i * hatch, 1100); ctx.lineTo(P[0][0] + i * hatch + 260, 700); ctx.stroke(); } ctx.restore(); };
    gunung([[60, 1050], [330, 720], [600, 1050]], 26); gunung([[380, 1050], [620, 800], [900, 1050]], 18);
    for (let r = 0; r < 4; r++) { ctx.strokeStyle = r % 2 ? merah : tinta; ctx.lineWidth = 10; ctx.beginPath(); for (let x = 40; x <= 1040; x += 10) ctx.lineTo(x, 1080 + r * 40 + Math.sin(x * .03 + t * 2 + r) * 14); ctx.stroke(); }
    const b = _bendaKhas(sp); if (b) _gambarFilter(b, 230, 640, 230, 'grayscale(1) contrast(3) brightness(.9) sepia(.3)');
    ctx.fillStyle = tinta; ctx.fillRect(110, 450, 560, 110); ctx.save(); ctx.translate(5, 4); _teksTengah(sp.teks || 'CERITA LAMA', 390, 505, 70, merah, { maxW: 520 }); ctx.restore(); _teksTengah(sp.teks || 'CERITA LAMA', 390, 505, 70, '#EFE3C8', { maxW: 520 });
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(30,26,22,0.5)'; ctx.beginPath(); ctx.arc(_acak(i, 21) * W, 430 + _acak(i, 22) * 900, _acak(i, 23) * 4, 0, TAU); ctx.fill(); } ctx.restore();
    if (k < 1) { ctx.fillStyle = '#5A3A1E'; ctx.fillRect(0, 430 + 900 * k - 20, W, 40); ctx.fillStyle = '#7A5230'; ctx.fillRect(0, 430 + 900 * k - 20, W, 8); } ctx.strokeStyle = tinta; ctx.lineWidth = 8; ctx.strokeRect(60, 430, 960, 880); },
  // ---------- MICROGAME: instruksi kilat, sumbu bom membakar, target & tangan menekan, level & nyawa, stempel BERHASIL ----------
  microgame(sp, t, a) { const C = ['#FF4D6D', '#FFC93C', '#3EC1D3', '#7B61FF'], bgc = C[Math.floor(a * 2) % 4]; ctx.fillStyle = bgc; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(540, 820); ctx.rotate(t * .3); for (let i = 0; i < 16; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.06)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1400, i / 16 * TAU, (i + 1) / 16 * TAU); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#111'; ctx.fillRect(40, 440, 1000, 90); _teksTengah('LEVEL ' + (sp.level || 3), 200, 486, 46, '#FFFFFF'); for (let i = 0; i < 4; i++) _poly(_bintangP(700 + i * 80, 486, 30, 13), i < 3 ? '#FFC93C' : '#555');
    const kIn = backOut(seg(a, 0, .3)), s = (sp.teks || 'TEKAN!') ; _teksTengah(s, 540, 640, 150 * kIn, '#FFFFFF', { garis: '#111', tebal: .2, rot: Math.sin(t * 8) * .04, maxW: 900 });
    const tx = 540, ty = 900, hit = a > 1.6, kk = hit ? 1 + .2 * Math.exp(-(a - 1.6) * 6) : 1 + .05 * Math.sin(t * 10); ctx.save(); ctx.translate(tx, ty); ctx.scale(kk, kk); [[150, '#FF4D6D'], [105, '#FFFFFF'], [60, '#FF4D6D'], [20, '#FFFFFF']].forEach(([r, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#111'; ctx.lineWidth = 8; ctx.stroke(); }); ctx.restore();
    const b = _bendaKhas(sp); if (b) gambarBenda(b, tx, ty, 150, 1);
    const hk = ease(seg(a, .5, 1.6)), hx = lerp(900, tx + 30, hk), hy = lerp(1250, ty + 40, hk) + (hit && a < 1.8 ? 10 : 0); ctx.save(); ctx.translate(hx, hy); ctx.fillStyle = '#FFE0C2'; ctx.strokeStyle = '#111'; ctx.lineWidth = 7; _rrP(-10, 0, 52, 120, 24); ctx.fill(); ctx.stroke(); _rrP(-20, 70, 110, 120, 30); ctx.fill(); ctx.stroke(); ctx.restore();
    if (hit) { for (let i = 0; i < 10; i++) { const u = i / 10 * TAU, r = 170 + (a - 1.6) * 300; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(tx + Math.cos(u) * r, ty + Math.sin(u) * r); ctx.lineTo(tx + Math.cos(u) * (r + 40), ty + Math.sin(u) * (r + 40)); ctx.stroke(); } }
    const sisa = clamp(1 - a / 3, 0, 1); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(110, 1210, 60, 0, TAU); ctx.fill(); ctx.fillStyle = '#555'; ctx.fillRect(140, 1150, 20, 30); ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(160, 1160); ctx.lineTo(160 + 760 * sisa, 1160); ctx.stroke();
    if (sisa > 0) { for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#FFC93C', '#FF4D6D', '#FFFFFF'][i % 3]; ctx.beginPath(); ctx.arc(160 + 760 * sisa + (_acak(i, Math.floor(t * 20)) - .5) * 40, 1160 + (_acak(i + 5, Math.floor(t * 20)) - .5) * 40, 6, 0, TAU); ctx.fill(); } }
    if (a > 2) { const ks = a < 2.15 ? lerp(2, 1, (a - 2) / .15) : 1; ctx.save(); ctx.translate(540, 1080); ctx.rotate(-.12); ctx.scale(ks, ks); ctx.fillStyle = '#3EC16A'; ctx.strokeStyle = '#111'; ctx.lineWidth = 10; _rrP(-260, -60, 520, 120, 30); ctx.fill(); ctx.stroke(); ctx.restore(); _teksTengah(sp.sub || 'BERHASIL!', 540, 1080, 70 * ks, '#FFFFFF', { garis: '#111', tebal: .14, rot: -.12, maxW: 460 }); } },
  // ---------- FLAT MALAM: kota malam datar, bulan, bintang, jendela menyala bergantian, lampu jalan, kucing di tembok, papan iklan, bintang jatuh ----------
  'flat-malam'(sp, t, a) { const sky = ctx.createLinearGradient(0, 0, 0, 1200); sky.addColorStop(0, '#0E1530'); sky.addColorStop(1, '#2B2F5C'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(255,255,255,${.3 + .7 * Math.abs(Math.sin(t * 1.5 + i * 3))})`; const r = _acak(i, 3) * 2 + .5; ctx.beginPath(); ctx.arc(_acak(i) * W, _acak(i, 2) * 900, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#F6E7B0'; ctx.beginPath(); ctx.arc(820, 560, 80, 0, TAU); ctx.fill(); ctx.fillStyle = '#0E1530'; ctx.beginPath(); ctx.arc(850, 540, 72, 0, TAU); ctx.fill(); const g = ctx.createRadialGradient(820, 560, 70, 820, 560, 220); g.addColorStop(0, 'rgba(246,231,176,0.2)'); g.addColorStop(1, 'rgba(246,231,176,0)'); ctx.fillStyle = g; ctx.fillRect(600, 340, 440, 440);
    const bj = (t * .35) % 1; if (bj < .25) { const p = bj / .25; ctx.strokeStyle = `rgba(255,255,255,${1 - p})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(300 - p * 250, 450 + p * 120); ctx.lineTo(360 - p * 250, 430 + p * 120); ctx.stroke(); }
    [['#232A55', 0, 900, 220], ['#2B3366', 200, 820, 180], ['#232A55', 380, 760, 240], ['#2B3366', 620, 860, 200], ['#232A55', 820, 800, 260]].forEach(([c, x, y, w], i) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, 500); for (let r = 0; r < 8; r++) for (let q = 0; q < Math.floor(w / 50); q++) { const on = _acak(i * 50 + r * 7 + q, Math.floor(t * .7 + (i + r + q) * .37)) > .45; ctx.fillStyle = on ? '#FFD98A' : '#1A2045'; ctx.fillRect(x + 18 + q * 50, y + 30 + r * 60, 26, 34); } });
    ctx.fillStyle = '#161B3A'; ctx.fillRect(0, 1180, W, H); ctx.fillStyle = '#3A3F6A'; ctx.fillRect(0, 1140, W, 40);
    ctx.fillStyle = '#4A4F7A'; ctx.fillRect(180, 900, 10, 260); _poly([[160, 900], [210, 900], [200, 880], [170, 880]], '#4A4F7A'); const lg = ctx.createRadialGradient(185, 910, 5, 185, 1100, 260); lg.addColorStop(0, 'rgba(255,224,140,0.5)'); lg.addColorStop(1, 'rgba(255,224,140,0)'); _poly([[165, 905], [205, 905], [330, 1170], [40, 1170]], lg);
    const ke = Math.sin(t * 3) * .1; ctx.fillStyle = '#0B0F24'; ctx.beginPath(); ctx.ellipse(440, 1125, 34, 22, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(470, 1100, 18, 0, TAU); ctx.fill(); _poly([[458, 1090], [462, 1070], [470, 1086]], '#0B0F24'); _poly([[476, 1086], [484, 1068], [486, 1090]], '#0B0F24'); ctx.strokeStyle = '#0B0F24'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(408, 1125); ctx.quadraticCurveTo(380 + ke * 100, 1090, 395, 1060); ctx.stroke(); ctx.fillStyle = '#F6E7B0'; ctx.fillRect(464, 1096, 4, 3); ctx.fillRect(474, 1096, 4, 3);
    ctx.fillStyle = '#3A3F6A'; ctx.fillRect(520, 470, 20, 300); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#FFD98A'; ctx.lineWidth = 8; _rrP(240, 470, 560, 250, 20); ctx.fill(); ctx.stroke(); _teksTengah(sp.teks || 'Kota Tak Pernah Tidur', 520, 560, 54, '#1A2045', { maxW: 500 }); if (sp.sub) _teksTengah(sp.sub, 520, 640, 34, '#5A5F8A', { maxW: 500 });
    const b = _bendaKhas(sp); if (b) gambarBenda(b, 660, 1040, 140, 1); },
  // ---------- PETA BINTANG: peta langit antik, rasi tergambar, cincin derajat, mawar mata angin, kartus judul ----------
  'peta-bintang'(sp, t, a) { ctx.fillStyle = '#0E1A33'; ctx.fillRect(0, 0, W, H); const G = '#E8C77A', cx = 540, cy = 850;
    for (let i = 0; i < 200; i++) { ctx.fillStyle = `rgba(232,220,190,${.2 + _acak(i, 4) * .6})`; ctx.beginPath(); ctx.arc(_acak(i) * W, _acak(i, 2) * H, _acak(i, 3) * 2.2, 0, TAU); ctx.fill(); }
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * .05); ctx.strokeStyle = G; ctx.lineWidth = 3; for (const r of [440, 400]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } for (let i = 0; i < 72; i++) { const u = i / 72 * TAU, r0 = i % 6 ? 425 : 405; ctx.beginPath(); ctx.moveTo(Math.cos(u) * r0, Math.sin(u) * r0); ctx.lineTo(Math.cos(u) * 440, Math.sin(u) * 440); ctx.stroke(); }
    ctx.font = '700 22px serif'; ctx.fillStyle = G; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (let i = 0; i < 12; i++) { const u = i / 12 * TAU; ctx.save(); ctx.rotate(u); ctx.fillText(String(i * 30) + '°', 0, -380); ctx.restore(); } ctx.setLineDash([6, 8]); ctx.lineWidth = 1.5; for (const r of [130, 260]) { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); } ctx.setLineDash([]); ctx.restore();
    const R = [[[300, 640], [380, 700], [460, 680], [540, 740], [600, 700], [640, 780]], [[640, 900], [700, 960], [780, 940], [820, 1020], [740, 1060]], [[300, 900], [360, 980], [440, 1000], [400, 1080]]];
    R.forEach((P, j) => { const k = seg(a, .3 + j * .7, 1 + j * .7); ctx.strokeStyle = 'rgba(232,199,122,0.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); const n = (P.length - 1) * k; for (let i = 0; i <= Math.floor(n); i++) i ? ctx.lineTo(...P[i]) : ctx.moveTo(...P[i]); if (n % 1 && n < P.length - 1) { const i = Math.floor(n), f = n - i; ctx.lineTo(lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)); } ctx.stroke();
      P.forEach(([x, y], i) => { if (i <= n + .01) { ctx.fillStyle = '#FFF6D8'; ctx.shadowColor = '#FFF6D8'; ctx.shadowBlur = 10; _poly(_bintangP(x, y, 12, 5, 4), '#FFF6D8'); ctx.shadowBlur = 0; } }); });
    ctx.save(); ctx.translate(900, 1180); ctx.rotate(Math.sin(t * .5) * .1); _poly([[0, -80], [14, 0], [0, 80], [-14, 0]], G); _poly([[-80, 0], [0, -14], [80, 0], [0, 14]], 'rgba(232,199,122,0.6)'); ctx.font = '700 24px serif'; ctx.fillStyle = G; ctx.textAlign = 'center'; ctx.fillText('U', 0, -96); ctx.restore();
    const kc = backOut(seg(a, .1, .5)); ctx.save(); ctx.translate(540, 500); ctx.scale(kc, kc); ctx.fillStyle = '#F0E2BC'; ctx.strokeStyle = '#6B4A1E'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-320, -55); ctx.lineTo(320, -55); ctx.quadraticCurveTo(350, 0, 320, 55); ctx.lineTo(-320, 55); ctx.quadraticCurveTo(-350, 0, -320, -55); ctx.fill(); ctx.stroke(); ctx.restore(); _teksTengah(sp.teks || 'Peta Langit Malam', 540, 500, 54 * kc, '#3A2A10', { fam: 'serif', maxW: 600 });
    if (sp.sub) _teksTengah(sp.sub, 430, 1275, 30, G, { fam: 'serif', maxW: 640 }); },
  // ---------- SKETCHBOOK: buku spiral bergaris, sketsa pensil (benda), arsiran, catatan tangan, sticky note, pensil bergerak, remah penghapus ----------
  sketchbook(sp, t, a) { ctx.fillStyle = '#3B4A5A'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.rotate(-.02); ctx.fillStyle = '#FBF8EF'; ctx.fillRect(70, 430, 940, 900); ctx.strokeStyle = 'rgba(80,130,200,0.25)'; ctx.lineWidth = 2; for (let y = 500; y < 1320; y += 42) { ctx.beginPath(); ctx.moveTo(90, y); ctx.lineTo(990, y); ctx.stroke(); } ctx.strokeStyle = 'rgba(220,80,80,0.35)'; ctx.beginPath(); ctx.moveTo(170, 430); ctx.lineTo(170, 1330); ctx.stroke();
    for (let i = 0; i < 18; i++) { ctx.strokeStyle = '#9AA3AD'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(110 + i * 50, 432, 12, 24, 0, Math.PI * .1, Math.PI * 1.9); ctx.stroke(); } ctx.restore();
    const k = seg(a, .2, 2), b = _bendaKhas(sp) || { ikon: 'kucing' }; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 220 + 640 * k, H); ctx.clip(); _gambarFilter(b, 480, 800, 380, 'grayscale(1) contrast(1.8) brightness(1.15)', .7);
    ctx.strokeStyle = 'rgba(60,60,70,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.moveTo(320 + i * 14, 1040); ctx.lineTo(300 + i * 14, 1070); ctx.stroke(); } ctx.restore();
    const ux = 220 + 640 * k, uy = 800 + Math.sin(t * 9) * 160 * (k < 1 ? 1 : 0); if (k < 1) { ctx.save(); ctx.translate(ux, uy); ctx.rotate(.7); ctx.fillStyle = '#F2C94C'; ctx.fillRect(0, -12, 200, 24); ctx.fillStyle = '#F4D7A8'; _poly([[0, -12], [0, 12], [-36, 0]], '#F4D7A8'); ctx.fillStyle = '#333'; _poly([[-24, -4], [-24, 4], [-36, 0]], '#333'); ctx.fillStyle = '#E8A0A0'; ctx.fillRect(200, -12, 30, 24); ctx.restore(); }
    const tulis = (s, x, y, fz, c, ka) => { if (ka <= 0) return; ctx.save(); ctx.font = `italic 700 ${_fit(s, fz, 420)}px ${FONT}`; const w = ctx.measureText(s).width; ctx.beginPath(); ctx.rect(x - 4, y - fz, w * ka + 8, fz * 2); ctx.clip(); ctx.fillStyle = c; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore(); };
    tulis(sp.teks || 'Catatan hari ini', 200, 490, 50, '#2A3A6A', seg(a, 0, .8)); (sp.isi || ['← ini bagian penting', 'lihat bentuknya!']).forEach((s, i) => tulis(s, 680, 640 + i * 90, 34, '#C0392B', seg(a, 1.2 + i * .5, 1.8 + i * .5)));
    if (a > 1.4) { ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(670, 650); ctx.quadraticCurveTo(620, 690, 600, 740); ctx.stroke(); }
    const kn = backOut(seg(a, 2, 2.4)); ctx.save(); ctx.translate(330, 1170); ctx.rotate(.06); ctx.scale(kn, kn); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-150, -96, 310, 200); ctx.fillStyle = '#FFF07A'; ctx.fillRect(-160, -106, 300, 200); ctx.fillStyle = '#F3E06A'; _poly([[140, 54], [140, 94], [100, 94]], '#E8D45A'); ctx.restore(); if (kn > .5) _teksTengah(sp.sub || 'Jangan lupa!', 320, 1160, 38, '#5A4A10', { rot: .06, maxW: 260 });
    for (let i = 0; i < 12; i++) { ctx.fillStyle = '#E8A0A0'; ctx.beginPath(); ctx.ellipse(560 + _acak(i, 5) * 160, 1240 + _acak(i, 6) * 40, 6, 3, _acak(i) * 3, 0, TAU); ctx.fill(); } },
  // ---------- CAT AIR: kertas bertekstur, warna mekar meresap, tetesan mengalir, sapuan kuas judul, benda dilukis, cipratan ----------
  'cat-air'(sp, t, a) { _kertas('#FBF6EC', 700, .03); const C = sp.warna ? [sp.warna, '#7FB8E0', '#F2A7B8'] : ['#7FB8E0', '#F2A7B8', '#F6CF7A', '#9BD3AE'];
    const mekar = (x, y, r, c, k, s) => { for (let i = 0; i < 7; i++) { const rr = r * k * (.6 + i * .08), ox = (_acak(s, i) - .5) * r * .4, oy = (_acak(s + 9, i) - .5) * r * .4, g = ctx.createRadialGradient(x + ox, y + oy, rr * .2, x + ox, y + oy, rr); g.addColorStop(0, rgba(c, .1)); g.addColorStop(.85, rgba(c, .16)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); for (let j = 0; j <= 24; j++) { const u = j / 24 * TAU, w = rr * (.85 + .15 * _acak(s * 31 + i, j)); j ? ctx.lineTo(x + ox + Math.cos(u) * w, y + oy + Math.sin(u) * w) : ctx.moveTo(x + ox + Math.cos(u) * w, y + oy + Math.sin(u) * w); } ctx.fill(); } };
    mekar(300, 700, 300, C[0], ease(seg(a, 0, 1.4)), 1); mekar(780, 900, 320, C[1], ease(seg(a, .3, 1.7)), 2); mekar(420, 1150, 260, C[2 % C.length], ease(seg(a, .6, 2)), 3); mekar(880, 560, 180, C[3 % C.length], ease(seg(a, .9, 2.2)), 4);
    for (let i = 0; i < 5; i++) { const x = 200 + i * 170, len = 120 * ease(seg(a, 1 + i * .2, 2.4 + i * .2)); ctx.strokeStyle = rgba(C[i % C.length], .35); ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, 1220); ctx.lineTo(x + 3, 1220 + len); ctx.stroke(); ctx.fillStyle = rgba(C[i % C.length], .45); ctx.beginPath(); ctx.arc(x + 3, 1224 + len, 9, 0, TAU); ctx.fill(); } ctx.lineCap = 'butt';
    const b = _bendaKhas(sp); if (b) _gambarFilter(b, 560, 840, 340, 'saturate(.8) contrast(.9) blur(.6px)', .9 * seg(a, .8, 1.6));
    const kb = ease(seg(a, .3, 1)); ctx.save(); ctx.beginPath(); ctx.rect(120, 440, 840 * kb, 160); ctx.clip(); ctx.fillStyle = rgba('#3A6EA5', .75); ctx.beginPath(); ctx.moveTo(130, 480); for (let x = 130; x <= 950; x += 20) ctx.lineTo(x, 470 + Math.sin(x * .05) * 10 + _acak(x) * 8); for (let x = 950; x >= 130; x -= 20) ctx.lineTo(x, 580 + Math.sin(x * .04) * 10 + _acak(x, 2) * 8); ctx.fill(); ctx.restore(); if (kb > .3) _teksTengah(sp.teks || 'Lukisan Alam', 540, 525, 64, '#FFFFFF', { maxW: 760 });
    for (let i = 0; i < 40; i++) { const ks = seg(a, 1.5, 1.8); if (ks <= 0) break; ctx.fillStyle = rgba(C[i % C.length], .5); ctx.beginPath(); ctx.arc(820 + (_acak(i) - .5) * 260, 1150 + (_acak(i, 2) - .5) * 200, _acak(i, 3) * 9 * ks, 0, TAU); ctx.fill(); } },
  // ---------- LINE ART: satu garis tergambar (matahari, cangkir beruap, tanaman, rumah), lalu blok warna lembut mengisi ----------
  'line-art'(sp, t, a) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H); const I = '#1E1E1E', A = sp.warna || '#F2A7B8';
    const garis = (P, k, w = 5) => { if (k <= 0) return; const n = (P.length - 1) * k; ctx.strokeStyle = I; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= Math.floor(n); i++) i ? ctx.lineTo(...P[i]) : ctx.moveTo(...P[i]); if (n % 1) { const i = Math.floor(n), f = n - i; ctx.lineTo(lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)); } ctx.stroke(); };
    const lingk = (x, y, r, n = 40) => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r]);
    const isi = (k, f) => { if (k > 0) { ctx.save(); ctx.globalAlpha *= k; f(); ctx.restore(); } }, kw = seg(a, 2.2, 2.8);
    isi(kw, () => { ctx.fillStyle = '#FFE8A3'; ctx.beginPath(); ctx.arc(800, 600, 90, 0, TAU); ctx.fill(); ctx.fillStyle = A; _rrP(300, 860, 260, 230, 30); ctx.fill(); ctx.fillStyle = '#BFE6C9'; ctx.beginPath(); ctx.ellipse(180, 950, 80, 130, .3, 0, TAU); ctx.fill(); });
    garis(lingk(800, 600, 80), seg(a, 0, .6)); for (let i = 0; i < 8; i++) { const u = i / 8 * TAU; garis([[800 + Math.cos(u) * 105, 600 + Math.sin(u) * 105], [800 + Math.cos(u) * 145, 600 + Math.sin(u) * 145]], seg(a, .5 + i * .04, .7 + i * .04)); }
    garis([[300, 860], [300, 1060], [340, 1100], [520, 1100], [560, 1060], [560, 860], [300, 860]], seg(a, .7, 1.4)); garis([[560, 910], [620, 910], [640, 960], [620, 1010], [560, 1010]], seg(a, 1.3, 1.6));
    for (let s = 0; s < 3; s++) { const P = []; for (let i = 0; i < 20; i++) P.push([360 + s * 70 + Math.sin(t * 2 + i * .5 + s) * 14, 840 - i * 9]); garis(P, seg(a, 1.5 + s * .1, 1.9 + s * .1), 3); }
    garis([[180, 1180], [180, 960], [120, 880], [180, 960], [250, 860], [180, 1000]], seg(a, 1.6, 2.2)); garis([[100, 1180], [280, 1180], [260, 1260], [120, 1260], [100, 1180]], seg(a, 1.9, 2.3));
    garis([[120, 1290], [980, 1290]], seg(a, 0, 1), 3); if (a > .4) { ctx.save(); ctx.globalAlpha *= seg(a, .4, .8); ctx.font = `300 ${_fit(sp.teks || 'sederhana itu indah', 64, 820)}px ${FONT}`; ctx.fillStyle = I; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sp.teks || 'sederhana itu indah', 540, 500); ctx.restore(); }
    const b = _bendaKhas(sp); if (b && a > 2.4) _gambarFilter(b, 600, 700, 160, 'grayscale(1) contrast(2)', seg(a, 2.4, 2.8)); },
  // ---------- PAPAN GABUS: tekstur gabus, polaroid & kliping disematkan, sticky note, benang merah menghubungkan pin ----------
  'papan-gabus'(sp, t, a) { ctx.fillStyle = '#5A3A1E'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#C69A62'; ctx.fillRect(50, 430, 980, 880); for (let i = 0; i < 1400; i++) { ctx.fillStyle = `rgba(${90 + _acak(i, 3) * 60},${55 + _acak(i, 4) * 40},20,${.3 + _acak(i, 5) * .4})`; ctx.fillRect(50 + _acak(i) * 980, 430 + _acak(i, 2) * 880, 3, 3); }
    ctx.strokeStyle = '#7A5230'; ctx.lineWidth = 22; ctx.strokeRect(50, 430, 980, 880);
    const pin = (x, y, c = '#D33') => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(x + 4, y + 6, 13, 0, TAU); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(x - 4, y - 4, 4, 0, TAU); ctx.fill(); };
    const item = (x, y, w, h, rot, k, f) => { if (k <= 0) return; const s = backOut(k); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); f(w, h); ctx.restore(); };
    const P = [[300, 560], [770, 600], [560, 900], [250, 1080], [820, 1060]];
    item(300, 650, 280, 300, -.06, seg(a, 0, .4), (w, h) => { ctx.fillStyle = '#FFF'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = '#2B2F3A'; ctx.fillRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 80); const b = _bendaKhas(sp); if (b) gambarBenda(b, 0, -26, 190, 1); _teksTengah(sp.sub || 'bukti #1', 0, h / 2 - 32, 28, '#333', { maxW: w - 30 }); });
    item(770, 700, 300, 220, .05, seg(a, .3, .7), (w, h) => { ctx.fillStyle = '#EDE6D2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = '#333'; ctx.fillRect(-w / 2 + 20, -h / 2 + 24, w - 40, 26); for (let i = 0; i < 6; i++) ctx.fillRect(-w / 2 + 20, -h / 2 + 70 + i * 22, (w - 40) * (.6 + .4 * _acak(i)), 8); });
    item(560, 920, 400, 170, -.02, seg(a, .6, 1), (w, h) => { ctx.fillStyle = '#FFF07A'; ctx.fillRect(-w / 2, -h / 2, w, h); _teksTengah(sp.teks || 'Siapa pelakunya?', 0, 0, 48, '#4A3A00', { maxW: w - 30 }); });
    item(260, 1110, 250, 200, .08, seg(a, .9, 1.3), (w, h) => { ctx.fillStyle = '#8FD3FF'; ctx.fillRect(-w / 2, -h / 2, w, h); (sp.isi || ['fakta 1', 'fakta 2', 'fakta 3']).slice(0, 3).forEach((s, i) => _teksTengah('• ' + s, 0, -50 + i * 50, 30, '#123', { maxW: w - 30 })); });
    item(820, 1080, 200, 160, -.07, seg(a, 1.1, 1.5), (w, h) => { ctx.fillStyle = '#F7B6C2'; ctx.fillRect(-w / 2, -h / 2, w, h); _teksTengah('?!', 0, 0, 90, '#7A1E3A'); });
    const kb = seg(a, 1.6, 3); ctx.strokeStyle = '#C0392B'; ctx.lineWidth = 4; const S = [[0, 2], [2, 1], [2, 3], [2, 4]]; S.forEach(([i, j], q) => { const kk = clamp(kb * S.length - q, 0, 1); if (kk <= 0) return; const [x0, y0] = P[i], [x1, y1] = P[j]; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 40, lerp(x0, x1, kk), lerp(y0, y1, kk)); ctx.stroke(); });
    P.forEach(([x, y], i) => { if (a > i * .3 + .2) pin(x, y, ['#D33', '#2B7BD3', '#2BB35A', '#D3A02B', '#9B3BD3'][i]); }); },
  // ---------- STUDIO GELAP: lampu sorot dari atas, debu dalam cahaya, lantai mengkilap memantul, alas berputar, label elegan ----------
  'studio-gelap'(sp, t, a) { ctx.fillStyle = '#0A0A0C'; ctx.fillRect(0, 0, W, H); const k = seg(a, 0, .8);
    const cone = ctx.createLinearGradient(0, 430, 0, 1150); cone.addColorStop(0, `rgba(255,248,230,${.32 * k})`); cone.addColorStop(1, `rgba(255,248,230,${.05 * k})`); _poly([[470, 430], [610, 430], [820, 1150], [260, 1150]], cone);
    for (let i = 0; i < 50; i++) { const p = (t * .05 + _acak(i)) % 1, y = 430 + p * 720, w = lerp(70, 280, p), x = 540 + (_acak(i, 2) - .5) * 2 * w + Math.sin(t + i) * 10; ctx.fillStyle = `rgba(255,248,230,${.5 * k * (1 - p)})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + _acak(i, 3) * 2, 0, TAU); ctx.fill(); }
    const lg = ctx.createRadialGradient(540, 1150, 20, 540, 1150, 420); lg.addColorStop(0, `rgba(255,248,230,${.25 * k})`); lg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 1000, W, 500);
    const ped = (y, w, h, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(540, y, w, h, 0, 0, TAU); ctx.fill(); }; ctx.fillStyle = '#1C1C22'; ctx.fillRect(400, 1080, 280, 70); ped(1150, 140, 24, '#121216'); ped(1080, 140, 24, '#2A2A32'); ctx.strokeStyle = `rgba(255,248,230,${.5 * k})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(540, 1080, 140, 24, 0, Math.PI, TAU); ctx.stroke();
    const b = _bendaKhas(sp) || { ikon: 'piala' }, sx = Math.cos(t * 1.2); ctx.save(); ctx.translate(540, 900); ctx.scale(Math.max(.15, Math.abs(sx)) * (sx < 0 ? -1 : 1), 1); ctx.translate(-540, -900); _gambarFilter(b, 540, 900, 300, `brightness(${.6 + .5 * k}) contrast(1.1)`); ctx.restore();
    ctx.save(); ctx.translate(540, 1300); ctx.scale(1, -.4); ctx.globalAlpha *= .18 * k; _gambarFilter(b, 0, 1000, 300, 'blur(3px)'); ctx.restore();
    if (a > .8) { const kl = ease(seg(a, .8, 1.3)); ctx.fillStyle = `rgba(255,255,255,${.9 * kl})`; ctx.fillRect(140, 520, 4, 140 * kl); ctx.save(); ctx.globalAlpha *= kl; ctx.font = `300 ${_fit(sp.teks || 'Koleksi Langka', 60, 760)}px ${FONT}`; ctx.fillStyle = '#F2EEE6'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(sp.teks || 'Koleksi Langka', 170, 565); ctx.font = `700 26px ${FONT}`; ctx.fillStyle = '#B8A98A'; ctx.fillText((sp.sub || 'ARFIY WORLD · ARSIP').toUpperCase(), 172, 630); ctx.restore(); }
    _vinyet(.7); },
  // ---------- KOSMIK: nebula berlapis, bintang paralaks, planet bercincin berputar, komet, bulan kecil mengorbit, teks bercahaya ----------
  kosmik(sp, t, a) { ctx.fillStyle = '#05030F'; ctx.fillRect(0, 0, W, H); [['#7B2FF7', 280, 700, 420], ['#F72FA8', 820, 900, 380], ['#2F8BF7', 500, 1200, 460]].forEach(([c, x, y, r], i) => { const g = ctx.createRadialGradient(x + Math.sin(t * .2 + i) * 40, y, 0, x, y, r); g.addColorStop(0, rgba(c, .35)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
    for (let l = 0; l < 3; l++) for (let i = 0; i < 60; i++) { const x = ((_acak(i, l) * W - t * (8 + l * 14)) % W + W) % W, y = _acak(i, l + 5) * H; ctx.fillStyle = `rgba(255,255,255,${.3 + l * .25})`; ctx.fillRect(x, y, 1 + l, 1 + l); }
    const px = 560, py = 860, R = 190, kp = ease(seg(a, 0, 1)); ctx.save(); ctx.translate(px, py); ctx.scale(kp, kp); ctx.save(); ctx.rotate(-.35); ctx.strokeStyle = 'rgba(240,210,160,0.8)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(0, 0, R * 1.7, R * .45, 0, Math.PI, TAU); ctx.stroke(); ctx.restore();
    const pg = ctx.createRadialGradient(-60, -60, 20, 0, 0, R); pg.addColorStop(0, '#FFD9A0'); pg.addColorStop(.6, '#D9884A'); pg.addColorStop(1, '#5A2A1A'); ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.clip(); for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? 'rgba(120,60,30,0.3)' : 'rgba(255,230,190,0.2)'; ctx.fillRect(-R, -R + i * 56 + Math.sin(t + i) * 4, 2 * R, 26); } ctx.restore();
    ctx.save(); ctx.rotate(-.35); ctx.strokeStyle = 'rgba(240,210,160,0.9)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(0, 0, R * 1.7, R * .45, 0, 0, Math.PI); ctx.stroke(); ctx.restore(); ctx.restore();
    const mu = t * .9, mx = px + Math.cos(mu) * 320, my = py + Math.sin(mu) * 90; if (Math.sin(mu) > -1) { ctx.fillStyle = '#C9CED6'; ctx.beginPath(); ctx.arc(mx, my, 26, 0, TAU); ctx.fill(); ctx.fillStyle = '#9AA3AD'; ctx.beginPath(); ctx.arc(mx + 6, my + 4, 6, 0, TAU); ctx.fill(); }
    const kc = (t * .25) % 1, cx = lerp(1100, -200, kc), cy = lerp(450, 750, kc); const cg = ctx.createLinearGradient(cx, cy, cx + 260, cy - 60); cg.addColorStop(0, 'rgba(200,240,255,0.9)'); cg.addColorStop(1, 'rgba(200,240,255,0)'); ctx.strokeStyle = cg; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 260, cy - 60); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, TAU); ctx.fill();
    if (a > .6) _teksTengah(sp.teks || 'Di Luar Angkasa', 540, 520, 76, '#FFFFFF', { glow: '#B48CFF', blur: 40, maxW: 860 }); if (sp.sub && a > 1) _teksTengah(sp.sub, 430, 1170, 38, '#D8C8FF', { glow: '#7B2FF7', maxW: 640 }); },
  // ---------- FLAT CERAH: langit, matahari, awan, bukit berlapis, pohon, rumah, layang-layang, burung, papan judul ----------
  'flat-cerah'(sp, t, a) { const sky = ctx.createLinearGradient(0, 0, 0, 1100); sky.addColorStop(0, '#7FD3FF'); sky.addColorStop(1, '#D8F3FF'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FFD84D'; ctx.beginPath(); ctx.arc(860, 520, 80, 0, TAU); ctx.fill(); ctx.save(); ctx.translate(860, 520); ctx.rotate(t * .3); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.fillStyle = '#FFE57F'; ctx.fillRect(100, -6, 40, 12); } ctx.restore();
    const awan = (x, y, s) => { ctx.fillStyle = '#FFFFFF'; [[0, 0, 50], [45, -20, 60], [95, 0, 48], [45, 15, 55]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); }; awan(((t * 20) % 1400) - 200, 600, 1); awan(((t * 12 + 700) % 1400) - 200, 700, .7);
    const bukit = (y, c, f, amp) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x * f + amp) * 50); ctx.lineTo(W, H); ctx.fill(); }; bukit(1000, '#8FD694', .006, 1); bukit(1080, '#6CC475', .008, 3); bukit(1180, '#4FAF5C', .005, 5);
    const pohon = (x, y, s) => { ctx.fillStyle = '#8A5A34'; ctx.fillRect(x - 10 * s, y - 70 * s, 20 * s, 80 * s); ctx.fillStyle = '#2F9E52'; ctx.beginPath(); ctx.arc(x, y - 100 * s, 60 * s, 0, TAU); ctx.fill(); ctx.fillStyle = '#3DB863'; ctx.beginPath(); ctx.arc(x - 20 * s, y - 115 * s, 30 * s, 0, TAU); ctx.fill(); }; pohon(140, 1060, 1); pohon(960, 1040, .8); pohon(260, 1110, .7);
    ctx.fillStyle = '#FF8A65'; ctx.fillRect(640, 960, 160, 120); _poly([[620, 965], [720, 890], [820, 965]], '#C0392B'); ctx.fillStyle = '#5A3A1E'; ctx.fillRect(700, 1020, 40, 60); ctx.fillStyle = '#BEE7FF'; ctx.fillRect(656, 985, 34, 30); ctx.fillRect(754, 985, 34, 30);
    const kx = 300 + Math.sin(t * 1.2) * 40, ky = 620 + Math.cos(t * 1.5) * 30; _poly([[kx, ky - 60], [kx + 45, ky], [kx, ky + 70], [kx - 45, ky]], '#FF5C8A'); _poly([[kx, ky - 60], [kx, ky + 70], [kx - 45, ky]], '#FF85A8'); ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(kx, ky + 70); ctx.quadraticCurveTo(kx + 40, ky + 300, 180, 1080); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#FFD84D', '#7FD3FF', '#FF5C8A', '#4FAF5C'][i]; ctx.save(); ctx.translate(kx + Math.sin(i * 1.4 + t * 3) * 10, ky + 90 + i * 30); ctx.rotate(.5); ctx.fillRect(-8, -5, 16, 10); ctx.restore(); }
    for (let i = 0; i < 3; i++) { const bx = ((t * 60 + i * 160) % 1300) - 100, by = 560 + i * 30, w = Math.sin(t * 10 + i) * 10; ctx.strokeStyle = '#333'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx - 20, by - w); ctx.quadraticCurveTo(bx - 10, by - 12, bx, by); ctx.quadraticCurveTo(bx + 10, by - 12, bx + 20, by - w); ctx.stroke(); }
    const kp = backOut(seg(a, .2, .6)); ctx.fillStyle = '#8A5A34'; ctx.fillRect(470, 1000 - 40 * kp, 16, 190); ctx.save(); ctx.translate(480, 860); ctx.scale(kp, kp); ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#2B6CB0'; ctx.lineWidth = 8; _rrP(-280, -80, 560, 160, 24); ctx.fill(); ctx.stroke(); ctx.restore(); _teksTengah(sp.teks || 'Hari yang Cerah', 480, 860, 58 * kp, '#2B6CB0', { maxW: 500 }); },
  // ---------- MINIMAL HITAM: latar hitam, tipografi raksasa, garis tipis, lingkaran aksen, kisi tanda, keterangan kecil ----------
  'minimal-hitam'(sp, t, a) { ctx.fillStyle = '#0B0B0B'; ctx.fillRect(0, 0, W, H); const A = sp.warna || '#E8E3D9', R = '#E0533B';
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; for (let x = 90; x < W; x += 150) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    const kl = ease(seg(a, 0, .8)); ctx.strokeStyle = A; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(90, 470); ctx.lineTo(90 + 900 * kl, 470); ctx.stroke(); ctx.beginPath(); ctx.moveTo(990, 1260); ctx.lineTo(990 - 900 * kl, 1260); ctx.stroke();
    ctx.save(); ctx.font = '700 22px monospace'; ctx.fillStyle = 'rgba(232,227,217,0.6)'; ctx.textAlign = 'left'; ctx.fillText('01 — ' + (sp.label || 'FAKTA'), 90, 445); ctx.textAlign = 'right'; ctx.fillText(String(Math.floor(a * 24) % 100).padStart(2, '0') + ' / 24', 990, 445); ctx.restore();
    const s = sp.teks || '8', fz = _fit(s, 520, 860), k = ease(seg(a, .3, 1.2)); ctx.save(); ctx.beginPath(); ctx.rect(0, 860 - fz * .6 + (1 - k) * fz, W, fz * 1.2); ctx.clip(); ctx.font = `700 ${fz}px ${FONT}`; ctx.fillStyle = A; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, 540, 860 + (1 - k) * 80); ctx.restore();
    const kc = seg(a, 1, 1.8); ctx.strokeStyle = R; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(780, 700, 70, -Math.PI / 2, -Math.PI / 2 + TAU * kc); ctx.stroke(); if (kc >= 1) { ctx.fillStyle = R; ctx.beginPath(); ctx.arc(780, 700, 10 + 3 * Math.sin(t * 4), 0, TAU); ctx.fill(); }
    if (sp.sub) { ctx.save(); ctx.globalAlpha *= seg(a, 1.4, 2); ctx.font = `300 ${_fit(sp.sub, 40, 640)}px ${FONT}`; ctx.fillStyle = A; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(sp.sub, 90, 1180); ctx.restore(); }
    for (let i = 0; i < 12; i++) { ctx.fillStyle = i < Math.floor(a * 4) % 13 ? A : 'rgba(232,227,217,0.2)'; ctx.fillRect(90 + i * 22, 1220, 12, 12); } },
  // ---------- KARTUN: bingkai TV kartun, latar garis tebal, asap "POOF" besar, benda melesat dengan garis gerak, bintang & kilau, tulisan memantul ----------
  kartun(sp, t, a) { ctx.fillStyle = '#FFE9B8'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(540, 860); ctx.rotate(t * .2); for (let i = 0; i < 20; i++) { ctx.fillStyle = i % 2 ? '#FFD27A' : '#FFE9B8'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 1400, i / 20 * TAU, (i + 1) / 20 * TAU); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#8A5A34'; ctx.strokeStyle = '#2A1A0A'; ctx.lineWidth = 10; _rrP(60, 440, 960, 860, 70); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#9FE0FF'; _rrP(110, 490, 760, 760, 50); ctx.fill(); ctx.stroke(); for (let i = 0; i < 2; i++) { ctx.fillStyle = '#FFC93C'; ctx.beginPath(); ctx.arc(945, 600 + i * 120, 34, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.save(); _rrP(110, 490, 760, 760, 50); ctx.clip(); ctx.fillStyle = '#7FD36A'; ctx.beginPath(); ctx.ellipse(490, 1300, 600, 220, 0, 0, TAU); ctx.fill(); ctx.stroke();
    const ap = (a * 1.2) % 3, puf = a > 1 ? seg(a, 1, 1.6) : 0; if (puf > 0 && puf < 1) { for (let i = 0; i < 9; i++) { const u = i / 9 * TAU, r = 60 + puf * 140; ctx.fillStyle = `rgba(255,255,255,${1 - puf})`; ctx.strokeStyle = `rgba(42,26,10,${1 - puf})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(490 + Math.cos(u) * r, 880 + Math.sin(u) * r * .7, 70 * (1 - puf * .4), 0, TAU); ctx.fill(); ctx.stroke(); } _teksTengah('POOF!', 490, 880, 110 * (1 - puf * .3), '#FFFFFF', { garis: '#2A1A0A', tebal: .18 }); }
    const b = _bendaKhas(sp) || { ikon: 'kucing' }, bx = a < 1 ? lerp(-100, 490, easeOut(seg(a, 0, 1))) : 490, by = 900 + (a < 1 ? -Math.abs(Math.sin(a * 9)) * 80 : -Math.abs(Math.sin(t * 5)) * 30);
    if (a < 1) for (let i = 0; i < 5; i++) { ctx.strokeStyle = '#2A1A0A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(bx - 150 - i * 10, by - 60 + i * 30); ctx.lineTo(bx - 230 - i * 20, by - 60 + i * 30); ctx.stroke(); }
    if (a > 1.3 || a < 1) { ctx.save(); ctx.translate(bx, by); ctx.scale(1 + .08 * Math.sin(t * 10), 1 - .08 * Math.sin(t * 10)); gambarBenda(b, 0, 0, 260, 1); ctx.restore(); }
    for (let i = 0; i < 6; i++) { const u = t * 2 + i * 1.05, r = 200; if (a > 1.4) _poly(_bintangP(490 + Math.cos(u) * r, 760 + Math.sin(u) * r * .4, 24, 10), '#FFE14D', '#2A1A0A', 4); } ctx.restore();
    ctx.lineWidth = 10; ctx.strokeStyle = '#2A1A0A'; _rrP(110, 490, 760, 760, 50); ctx.stroke(); const kb = Math.abs(Math.sin(t * 3)) * 16; _teksTengah(sp.teks || 'WAH!', 490, 580 - kb, 100, '#FF5C5C', { garis: '#2A1A0A', tebal: .16, maxW: 640 }); },
  // ---------- EMAS: beludru hitam, bingkai emas berornamen, partikel kilau, benda berkilau emas, teks emas timbul, sapuan cahaya ----------
  emas(sp, t, a) { const bg = ctx.createRadialGradient(540, 860, 100, 540, 860, 900); bg.addColorStop(0, '#2A1A10'); bg.addColorStop(1, '#0A0604'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const emasG = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#FFF1B8'); g.addColorStop(.35, '#E8B84A'); g.addColorStop(.55, '#9A6A1E'); g.addColorStop(.8, '#F2C95C'); g.addColorStop(1, '#7A5212'); return g; };
    const k = ease(seg(a, 0, .8)); ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = emasG(440, 1300); ctx.lineWidth = 14; ctx.strokeRect(90, 460, 900, 820); ctx.lineWidth = 3; ctx.strokeRect(120, 490, 840, 760);
    for (const [x, y, sx, sy] of [[90, 460, 1, 1], [990, 460, -1, 1], [90, 1280, 1, -1], [990, 1280, -1, -1]]) { ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.fillStyle = emasG(-20, 120); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(90, 0, 60, 60, 120, 40); ctx.bezierCurveTo(80, 80, 30, 50, 0, 120); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(40, 40, 16, 0, TAU); ctx.fill(); ctx.restore(); } ctx.restore();
    const b = _bendaKhas(sp) || { ikon: 'piala' }; _gambarFilter(b, 540, 820, 300, 'sepia(1) saturate(3) hue-rotate(-12deg) brightness(1.15) contrast(1.2)', seg(a, .3, .9)); const sw = ((t * .5) % 1.6) - .3; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const sg = ctx.createLinearGradient(380 + sw * 400, 600, 480 + sw * 400, 1040); sg.addColorStop(0, 'rgba(255,240,200,0)'); sg.addColorStop(.5, 'rgba(255,240,200,0.35)'); sg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = sg; ctx.fillRect(380, 640, 320, 360); ctx.restore();
    for (let i = 0; i < 40; i++) { const p = (t * .15 + _acak(i)) % 1, x = 150 + _acak(i, 2) * 780, y = 1250 - p * 760, s = Math.abs(Math.sin(t * 4 + i)); ctx.fillStyle = `rgba(255,225,140,${.8 * s * (1 - p)})`; _poly(_bintangP(x, y, 8 * s + 2, 2, 4), `rgba(255,225,140,${.8 * s * (1 - p)})`); }
    if (a > .7) { const s = sp.teks || 'JUARA', fz = _fit(s, 110, 780); ctx.save(); ctx.globalAlpha *= seg(a, .7, 1.1); ctx.font = `700 ${fz}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3A2408'; ctx.fillText(s, 544, 1094); ctx.fillStyle = emasG(1100 - fz / 2, 1100 + fz / 2); ctx.fillText(s, 540, 1090); ctx.restore(); }
    if (sp.sub) _teksTengah(sp.sub, 540, 1190, 36, '#E8C77A', { maxW: 760 }); if (a > .5) _teksTengah('★ ★ ★', 540, 560, 40, '#E8B84A'); },
  // ---------- GRADIEN: gradien mesh bergerak, bentuk lembut melayang, tipografi modern, label pil, garis halus ----------
  gradien(sp, t, a) { const g = ctx.createLinearGradient(0, 0, W, H); const h = t * 8; g.addColorStop(0, `hsl(${260 + h % 60},80%,62%)`); g.addColorStop(.5, `hsl(${320 + h % 40},75%,65%)`); g.addColorStop(1, `hsl(${20 + h % 30},90%,66%)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    [['#FFFFFF', 260, 620, 220, .18], ['#FFD36E', 860, 760, 260, .35], ['#6EE7FF', 380, 1180, 300, .3], ['#FF6EC7', 900, 1240, 200, .3]].forEach(([c, x, y, r, al], i) => { const gg = ctx.createRadialGradient(x + Math.sin(t * .6 + i) * 60, y + Math.cos(t * .5 + i) * 50, 0, x, y, r); gg.addColorStop(0, rgba(c, al * 2)); gg.addColorStop(1, rgba(c, 0)); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); });
    for (let i = 0; i < 4; i++) { const x = 200 + i * 230, y = 1000 + Math.sin(t * 1.2 + i) * 30, r = 40 + i * 10; ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2; ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; for (let j = 0; j < 4; j++) { ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1300 + j * 26 + Math.sin(x * .01 + t * 1.5 + j) * 18); ctx.stroke(); }
    const k = easeOut(seg(a, .2, .8)); ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 40); _teksTengah(sp.teks || 'Masa Depan', 540, 700, 120, '#FFFFFF', { maxW: 900 }); if (sp.sub) _teksTengah(sp.sub, 540, 820, 44, 'rgba(255,255,255,0.85)', { maxW: 860 }); ctx.restore();
    (sp.isi || ['baru', 'segar', 'modern']).slice(0, 3).forEach((s, i, L) => { const kp = backOut(seg(a, .8 + i * .2, 1.1 + i * .2)), px = 540 + (i - (L.length - 1) / 2) * 250; ctx.save(); ctx.translate(px, 930); ctx.scale(kp, kp); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2; _rrP(-105, -34, 210, 68, 34); ctx.fill(); ctx.stroke(); ctx.restore(); _teksTengah(s, px, 930, 32 * kp, '#FFFFFF', { maxW: 180 }); });
    const b = _bendaKhas(sp); if (b) gambarBenda(b, 540, 520, 120, a); },
  // ---------- STIKER: latar kraft, banyak stiker bertepi putih bermunculan miring, sudut terkelupas, stiker judul besar ----------
  stiker(sp, t, a) { _kertas('#C9A27A', 600, .05); const stk = (x, y, s, rot, k, f, warna = '#FFFFFF') => { if (k <= 0) return; const kk = backOut(k); ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 2 + x) * .02); ctx.scale(kk * s, kk * s); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6; f(warna); ctx.restore(); };
    const I = sp.isi || ['bintang', 'hati', 'petir', 'lampu', 'roket', 'kucing', 'bumi', 'musik'], P = [[180, 560], [880, 520], [150, 1050], [900, 1080], [330, 1230], [760, 1240], [930, 800], [140, 800]];
    I.slice(0, 8).forEach((n, i) => stk(P[i][0], P[i][1], 1, (_acak(i) - .5) * .6, seg(a, .2 + i * .15, .5 + i * .15), c => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = ['#FFE14D', '#FF8FB1', '#8FD3FF', '#B6F09C'][i % 4]; ctx.beginPath(); ctx.arc(0, 0, 78, 0, TAU); ctx.fill(); ikon(n, 0, 0, 110, { goyang: 0 }); }));
    stk(540, 830, 1, -.05, seg(a, 0, .4), c => { ctx.fillStyle = c; _rrP(-380, -170, 760, 340, 60); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = sp.warna || '#FF5C8A'; _rrP(-360, -150, 720, 300, 46); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; _rrP(-340, -135, 680, 90, 36); ctx.fill(); _poly([[360, 100], [360, 170], [300, 170]], '#E8E2D6'); _poly([[300, 170], [360, 100], [310, 120]], '#FFFFFF'); });
    if (a > .3) _teksTengah(sp.teks || 'KOLEKSI STIKER', 540, 810, 84, '#FFFFFF', { garis: '#7A1E3A', tebal: .12, rot: -.05, maxW: 640 }); if (sp.sub && a > .5) _teksTengah(sp.sub, 540, 900, 40, '#FFFFFF', { rot: -.05, maxW: 620 });
    const b = _bendaKhas(sp); if (b && a > 1.5) stk(540, 560, .8, .1, seg(a, 1.5, 1.8), c => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent'; gambarBenda(b, 0, 0, 200, 1); }); },
  // ---------- KRAYON: gambar anak-anak: langit & rumput diarsir krayon, matahari tersenyum, rumah, keluarga lidi, bunga, huruf krayon ----------
  krayon(sp, t, a) { _kertas('#FFFDF6', 300, .03); const ars = (x0, y0, x1, y1, c, gap = 10, ang = .5, k = 1) => { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, (x1 - x0) * k, y1 - y0); ctx.clip(); ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.globalAlpha *= .75; for (let i = -(y1 - y0); i < x1 - x0; i += gap) { ctx.beginPath(); ctx.moveTo(x0 + i + _acak(i) * 6, y1); ctx.lineTo(x0 + i + (y1 - y0) * ang + _acak(i, 2) * 6, y0); ctx.stroke(); } ctx.restore(); };
    const coret = (P, c, w = 7, k = 1) => { for (let r = 0; r < 2; r++) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.globalAlpha = .8; ctx.lineCap = 'round'; ctx.beginPath(); const n = Math.max(2, Math.floor(P.length * k)); P.slice(0, n).forEach(([x, y], i) => i ? ctx.lineTo(x + (_acak(i, r) - .5) * 5, y + (_acak(i + 3, r) - .5) * 5) : ctx.moveTo(x, y)); ctx.stroke(); } ctx.globalAlpha = 1; };
    ars(60, 430, 1020, 700, '#7FC4F5', 14, .4, seg(a, 0, .6)); ars(60, 1100, 1020, 1320, '#6CC85A', 12, .6, seg(a, .2, .8));
    const sk = seg(a, .4, .9); if (sk > 0) { ars(740, 470, 900, 630, '#FFD23F', 8, .3, sk); coret(Array.from({ length: 30 }, (_, i) => [820 + Math.cos(i / 29 * TAU) * 80, 550 + Math.sin(i / 29 * TAU) * 80]), '#F2A93B', 7, sk); for (let i = 0; i < 10; i++) { const u = i / 10 * TAU + Math.sin(t) * .1; coret([[820 + Math.cos(u) * 100, 550 + Math.sin(u) * 100], [820 + Math.cos(u) * 140, 550 + Math.sin(u) * 140]], '#F2A93B', 6, sk); } coret(Array.from({ length: 10 }, (_, i) => [795 + i * 5, 570 + Math.sin(i / 9 * Math.PI) * 18]), '#C0392B', 5, sk); }
    const rk = seg(a, .7, 1.3); if (rk > 0) { ars(200, 880, 460, 1110, '#F28C8C', 10, .5, rk); coret([[200, 880], [460, 880], [460, 1110], [200, 1110], [200, 880]], '#B23A2E', 7, rk); ars(180, 740, 480, 880, '#9B5DE5', 10, .2, rk); coret([[170, 885], [330, 740], [490, 885]], '#5A2A8A', 7, rk); ars(300, 990, 360, 1110, '#8A5A34', 8, .1, rk); }
    const ok = seg(a, 1.2, 1.9); [[600, 1120, '#3A6EA5', 1], [690, 1140, '#E0533B', .8], [760, 1150, '#F2A93B', .6]].forEach(([x, y, c, s], i) => { const kk = clamp(ok * 3 - i, 0, 1); if (kk <= 0) return; coret(Array.from({ length: 16 }, (_, j) => [x + Math.cos(j / 15 * TAU) * 26 * s, y - 170 * s + Math.sin(j / 15 * TAU) * 26 * s]), c, 6, kk); coret([[x, y - 144 * s], [x, y - 60 * s], [x - 30 * s, y], [x, y - 60 * s], [x + 30 * s, y]], c, 6, kk); coret([[x - 40 * s, y - 120 * s + Math.sin(t * 4 + i) * 10], [x, y - 110 * s], [x + 40 * s, y - 120 * s - Math.sin(t * 4 + i) * 10]], c, 6, kk); });
    for (let i = 0; i < 5; i++) { const fx = 120 + i * 200, kf = seg(a, 1.6 + i * .1, 2 + i * .1); if (kf <= 0) continue; coret([[fx, 1260], [fx, 1200]], '#2F8E3A', 6, kf); for (let p = 0; p < 5; p++) ars(fx - 14 + Math.cos(p / 5 * TAU) * 16, 1180 + Math.sin(p / 5 * TAU) * 16, fx + 14 + Math.cos(p / 5 * TAU) * 16, 1200 + Math.sin(p / 5 * TAU) * 16, ['#FF6FA3', '#9B5DE5', '#FFD23F'][i % 3], 5, .2, kf); }
    if (a > .3) { const s = sp.teks || 'Gambar Aku!', fz = _fit(s, 76, 560); ctx.save(); ctx.font = `700 ${fz}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; let x = 100; const C = ['#E0533B', '#3A6EA5', '#2F8E3A', '#9B5DE5', '#F2A93B']; for (let i = 0; i < s.length; i++) { if (i / s.length > seg(a, .3, 1.2)) break; for (let r = 0; r < 3; r++) { ctx.globalAlpha = .45; ctx.fillStyle = C[i % C.length]; ctx.fillText(s[i], x + (_acak(i, r) - .5) * 4, 560 + Math.sin(i) * 8 + (_acak(i + 2, r) - .5) * 4); } x += ctx.measureText(s[i]).width; } ctx.restore(); }
    const b = _bendaKhas(sp); if (b && a > 2) _gambarFilter(b, 560, 760, 150, 'saturate(1.3)', seg(a, 2, 2.3)); },
  // ---------- PASTEL: langit pastel, awan lembut, pelangi pastel tergambar, balon melayang, hati & kilau, kartu bulat ----------
  pastel(sp, t, a) { const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#FDE2F3'); sky.addColorStop(.5, '#E4E9FF'); sky.addColorStop(1, '#D9F7EE'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const rk = ease(seg(a, 0, 1.2)); ['#FFB5C8', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#A0E7FF', '#BDB2FF'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 34; ctx.beginPath(); ctx.arc(540, 1150, 520 - i * 34, Math.PI, Math.PI + Math.PI * rk); ctx.stroke(); });
    const awan = (x, y, s) => { ctx.fillStyle = 'rgba(255,255,255,0.95)'; [[0, 0, 60], [55, -25, 70], [115, 0, 58], [55, 18, 64]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }); }; awan(20 + Math.sin(t * .6) * 10, 1130, 1.1); awan(820 + Math.sin(t * .5) * 10, 1120, 1);
    [['#FFB5C8', 200, 0], ['#A0E7FF', 880, 1.5], ['#BDB2FF', 330, 3], ['#CAFFBF', 760, 4.2]].forEach(([c, x, ph], i) => { const y = 1350 - ((t * 60 + ph * 150 + a * 30) % 1000), sw = Math.sin(t * 2 + ph) * 16; ctx.strokeStyle = 'rgba(120,120,140,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + sw, y + 70); ctx.quadraticCurveTo(x - 10, y + 120, x + sw, y + 170); ctx.stroke(); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x + sw, y, 50, 62, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x + sw - 16, y - 20, 12, 18, -.4, 0, TAU); ctx.fill(); _poly([[x + sw - 8, y + 62], [x + sw + 8, y + 62], [x + sw, y + 72]], c); });
    for (let i = 0; i < 14; i++) { const x = _acak(i) * W, y = 470 + _acak(i, 2) * 800, s = Math.abs(Math.sin(t * 2 + i)); if (i % 2) _poly(_bintangP(x, y, 12 * s + 3, 4, 4), 'rgba(255,255,255,0.9)'); else { ctx.fillStyle = 'rgba(255,150,180,0.6)'; ctx.save(); ctx.translate(x, y); ctx.scale(s * .6 + .4, s * .6 + .4); ctx.beginPath(); ctx.moveTo(0, 8); ctx.bezierCurveTo(-18, -6, -8, -18, 0, -8); ctx.bezierCurveTo(8, -18, 18, -6, 0, 8); ctx.fill(); ctx.restore(); } }
    const kc = backOut(seg(a, .4, .8)); ctx.save(); ctx.translate(540, 760); ctx.scale(kc, kc); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.shadowColor = 'rgba(190,150,220,0.4)'; ctx.shadowBlur = 30; _rrP(-330, -130, 660, 260, 130); ctx.fill(); ctx.restore(); _teksTengah(sp.teks || 'Lembut & Manis', 540, 740, 66 * kc, '#9B6FD0', { maxW: 560 }); if (sp.sub) _teksTengah(sp.sub, 540, 810, 34 * kc, '#C58FB8', { maxW: 560 });
    const b = _bendaKhas(sp); if (b && a > 1) gambarBenda(b, 540, 560, 130, a - 1); },
  // ---------- VAPORWAVE: langit merah muda-tosca, matahari berpotong, lantai kotak-kotak, pilar & palem, jendela pop-up retro dengan progress, glitch ----------
  vaporwave(sp, t, a) { const sky = ctx.createLinearGradient(0, 0, 0, 1050); sky.addColorStop(0, '#2B1055'); sky.addColorStop(.5, '#D53A9D'); sky.addColorStop(1, '#7ED6DF'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    const sg = ctx.createLinearGradient(0, 640, 0, 1000); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(1, '#FF4FA3'); ctx.save(); ctx.beginPath(); ctx.arc(540, 860, 220, 0, TAU); ctx.clip(); ctx.fillStyle = sg; ctx.fillRect(300, 620, 480, 480); ctx.fillStyle = '#D53A9D'; for (let i = 0; i < 7; i++) ctx.fillRect(300, 870 + i * 30 + (t * 15) % 30, 480, 4 + i * 2); ctx.restore();
    const hz = 1050; ctx.fillStyle = '#1A0B33'; ctx.fillRect(0, hz, W, H - hz); for (let r = 0; r < 12; r++) { const y0 = hz + Math.pow(r / 12, 1.8) * 900, y1 = hz + Math.pow((r + 1) / 12, 1.8) * 900; for (let c = -12; c < 12; c++) { if ((r + c + Math.floor(t * 2)) % 2) continue; const xa = 540 + c * (40 + r * 40), xb = 540 + (c + 1) * (40 + r * 40), xc = 540 + (c + 1) * (40 + (r + 1) * 40), xd = 540 + c * (40 + (r + 1) * 40); _poly([[xa, y0], [xb, y0], [xc, y1], [xd, y1]], 'rgba(126,214,223,0.35)'); } }
    const pilar = x => { ctx.fillStyle = '#F2E9F7'; ctx.fillRect(x - 30, 820, 60, 230); ctx.fillRect(x - 46, 800, 92, 24); ctx.fillRect(x - 46, 1040, 92, 20); ctx.fillStyle = 'rgba(150,120,170,0.4)'; for (let i = 0; i < 4; i++) ctx.fillRect(x - 22 + i * 14, 826, 4, 214); }; pilar(150); pilar(930);
    const palem = (x, s) => { ctx.fillStyle = '#12052A'; ctx.fillRect(x - 6 * s, 1050 - 300 * s, 12 * s, 300 * s); for (let i = 0; i < 6; i++) { const u = -Math.PI + i * Math.PI / 5; ctx.beginPath(); ctx.moveTo(x, 1050 - 300 * s); ctx.quadraticCurveTo(x + Math.cos(u) * 80 * s, 1050 - 340 * s, x + Math.cos(u) * 150 * s, 1050 - 260 * s + Math.sin(u) * 40); ctx.lineTo(x, 1050 - 290 * s); ctx.fill(); } }; palem(290, .9); palem(800, 1);
    const kw = backOut(seg(a, .4, .8)); ctx.save(); ctx.translate(540, 560); ctx.scale(kw, kw); ctx.fillStyle = '#C0C0C0'; ctx.fillRect(-340, -110, 680, 220); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-340, -110, 680, 4); ctx.fillRect(-340, -110, 4, 220); ctx.fillStyle = '#404040'; ctx.fillRect(-340, 106, 680, 4); ctx.fillRect(336, -110, 4, 220);
    const tg = ctx.createLinearGradient(-336, 0, 336, 0); tg.addColorStop(0, '#000080'); tg.addColorStop(1, '#1084D0'); ctx.fillStyle = tg; ctx.fillRect(-334, -104, 668, 40); ctx.fillStyle = '#C0C0C0'; ctx.fillRect(296, -98, 28, 28); ctx.fillStyle = '#000'; ctx.font = '700 22px monospace'; ctx.textAlign = 'center'; ctx.fillText('×', 310, -78);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '700 24px monospace'; ctx.textAlign = 'left'; ctx.fillText((sp.jendela || 'arfiy.exe'), -320, -78); const pk = clamp((a - .8) / 2, 0, 1); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-300, 40, 600, 36); ctx.fillStyle = '#000080'; for (let i = 0; i < Math.floor(pk * 20); i++) ctx.fillRect(-296 + i * 30, 44, 26, 28); ctx.restore();
    if (kw > .5) _teksTengah(sp.teks || 'S E L A M A T  D A T A N G', 540, 555, 40, '#000', { fam: 'monospace', maxW: 640 });
    if (Math.sin(t * 6) > .92) { const y = 400 + _acak(Math.floor(t * 10)) * 900; ctx.drawImage(ctx.canvas, 0, y, W, 40, 20, y, W, 40); }
    if (sp.sub && a > 1) _teksTengah(sp.sub, 430, 1240, 42, '#7ED6DF', { glow: '#FF4FA3', fam: 'serif', maxW: 640 }); },
  // ---------- ES: biru beku, kristal salju heksagonal, bunga es merambat dari tepi, balok es membekukan benda, salju turun, teks beku ----------
  es(sp, t, a) { const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0B2A4A'); bg.addColorStop(1, '#3E7CB1'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const kristal = (x, y, r, rot, al) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = `rgba(230,245,255,${al})`; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r); ctx.moveTo(0, -r * .5); ctx.lineTo(-r * .2, -r * .7); ctx.moveTo(0, -r * .5); ctx.lineTo(r * .2, -r * .7); ctx.moveTo(0, -r * .75); ctx.lineTo(-r * .12, -r * .88); ctx.moveTo(0, -r * .75); ctx.lineTo(r * .12, -r * .88); ctx.stroke(); } ctx.restore(); };
    const fk = ease(seg(a, 0, 1.8)); for (let i = 0; i < 26; i++) { const tepi = i % 4, s = _acak(i), x = tepi === 0 ? s * W : tepi === 1 ? s * W : tepi === 2 ? 0 : W, y = tepi === 0 ? 430 : tepi === 1 ? 1320 : 430 + s * 890; const len = 160 * fk * (.5 + _acak(i, 2)); ctx.strokeStyle = 'rgba(220,240,255,0.55)'; ctx.lineWidth = 3; const u = Math.atan2(860 - y, 540 - x) + (_acak(i, 3) - .5); ctx.beginPath(); ctx.moveTo(x, y); const ex = x + Math.cos(u) * len, ey = y + Math.sin(u) * len; ctx.lineTo(ex, ey); for (let j = 1; j < 4; j++) { const mx = lerp(x, ex, j / 4), my = lerp(y, ey, j / 4); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(u + .8) * 30 * fk, my + Math.sin(u + .8) * 30 * fk); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(u - .8) * 30 * fk, my + Math.sin(u - .8) * 30 * fk); } ctx.stroke(); }
    const kb = backOut(seg(a, .3, .8)), b = _bendaKhas(sp) || { ikon: 'ikan' }; ctx.save(); ctx.translate(540, 860); ctx.scale(kb, kb); ctx.rotate(-.04); _gambarFilter(b, 0, 0, 260, 'saturate(.5) hue-rotate(160deg) brightness(1.1)', .85);
    const ig = ctx.createLinearGradient(-200, -200, 200, 200); ig.addColorStop(0, 'rgba(220,245,255,0.55)'); ig.addColorStop(.5, 'rgba(160,215,245,0.25)'); ig.addColorStop(1, 'rgba(220,245,255,0.5)'); ctx.fillStyle = ig; _rrP(-200, -200, 400, 400, 30); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-160, -170); ctx.lineTo(-60, -170); ctx.moveTo(-170, -150); ctx.lineTo(-170, -80); ctx.moveTo(60, 40); ctx.lineTo(120, 120); ctx.lineTo(100, 160); ctx.stroke(); ctx.restore();
    kristal(170, 560, 70, t * .3, .8); kristal(910, 640, 50, -t * .4, .7); kristal(200, 1200, 56, t * .2, .7); kristal(880, 1180, 80, -t * .25, .8);
    for (let i = 0; i < 70; i++) { const x = (_acak(i) * W + Math.sin(t + i) * 30), y = ((t * (40 + _acak(i, 2) * 60) + _acak(i, 3) * H) % H); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, 1.5 + _acak(i, 4) * 3, 0, TAU); ctx.fill(); }
    if (a > .6) { _teksTengah(sp.teks || 'BEKU!', 540, 500, 110, '#E8F6FF', { garis: '#2A6A9A', tebal: .1, glow: '#9FDFFF', blur: 30, maxW: 820 }); for (let i = 0; i < 8; i++) { const x = 300 + i * 70, h = 20 + _acak(i) * 40; _poly([[x - 8, 545], [x + 8, 545], [x, 545 + h * seg(a, .8, 1.4)]], 'rgba(200,235,255,0.85)'); } }
    if (sp.sub) _teksTengah(sp.sub, 540, 1140, 40, '#E8F6FF', { maxW: 760 }); },
  // ---------- TROPIS: laut bergradasi, ombak bergerak, pasir, palem, bunga sepatu, kelapa, matahari terbenam, papan selancar berjudul ----------
  tropis(sp, t, a) { const sky = ctx.createLinearGradient(0, 0, 0, 900); sky.addColorStop(0, '#FF9A8B'); sky.addColorStop(.6, '#FFD27A'); sky.addColorStop(1, '#FFE9B0'); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, 900);
    ctx.fillStyle = '#FFF2C2'; ctx.beginPath(); ctx.arc(540, 860, 150, Math.PI, TAU); ctx.fill();
    const laut = ctx.createLinearGradient(0, 860, 0, 1150); laut.addColorStop(0, '#2EC4D6'); laut.addColorStop(1, '#1A8FB0'); ctx.fillStyle = laut; ctx.fillRect(0, 860, W, 300); ctx.fillStyle = 'rgba(255,242,194,0.5)'; for (let i = 0; i < 8; i++) ctx.fillRect(470 + Math.sin(t * 2 + i) * 20 - i * 8, 880 + i * 18, 140 + i * 16, 5);
    for (let j = 0; j < 4; j++) { ctx.fillStyle = j % 2 ? 'rgba(255,255,255,0.5)' : 'rgba(150,235,245,0.6)'; ctx.beginPath(); ctx.moveTo(0, 1160); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 960 + j * 50 + Math.sin(x * .02 + t * 2 + j) * 12); ctx.lineTo(W, 1160); ctx.fill(); }
    ctx.fillStyle = '#F4D9A0'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 1150); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1150 + Math.sin(x * .01 + t) * 10); ctx.lineTo(W, H); ctx.fill(); ctx.fillStyle = 'rgba(200,160,100,0.4)'; for (let i = 0; i < 80; i++) ctx.fillRect(_acak(i) * W, 1180 + _acak(i, 2) * 300, 3, 3);
    const palem = (x, s, f) => { ctx.save(); ctx.translate(x, 1200); ctx.scale(s * f, s); ctx.fillStyle = '#8A5A34'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-10, -260, 50, -460); ctx.lineTo(68, -455); ctx.quadraticCurveTo(14, -250, 14, 0); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.strokeStyle = '#6E4424'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-12 + i * 4, -i * 55); ctx.lineTo(12 + i * 6, -i * 55 - 6); ctx.stroke(); }
      for (let i = 0; i < 7; i++) { const u = -Math.PI * .95 + i * Math.PI / 6.5 + Math.sin(t * 1.5 + i) * .06; ctx.fillStyle = i % 2 ? '#2F9E52' : '#3DB863'; ctx.beginPath(); ctx.moveTo(60, -460); ctx.quadraticCurveTo(60 + Math.cos(u) * 120, -500 + Math.sin(u) * 60, 60 + Math.cos(u) * 230, -440 + Math.sin(u) * 120); ctx.quadraticCurveTo(60 + Math.cos(u) * 110, -470 + Math.sin(u) * 40, 60, -450); ctx.fill(); } for (const [dx, dy] of [[40, -440], [72, -436], [56, -420]]) { ctx.fillStyle = '#6B4A22'; ctx.beginPath(); ctx.arc(dx, dy, 18, 0, TAU); ctx.fill(); } ctx.restore(); };
    palem(120, 1, 1); palem(960, .9, -1);
    const bunga = (x, y, s, c) => { ctx.save(); ctx.translate(x, y); ctx.rotate(t * .3); for (let i = 0; i < 5; i++) { ctx.rotate(TAU / 5); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, -28 * s, 20 * s, 32 * s, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = '#FFE066'; ctx.beginPath(); ctx.arc(0, 0, 10 * s, 0, TAU); ctx.fill(); ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(16 * s, -40 * s); ctx.stroke(); ctx.restore(); }; bunga(260, 1250, 1, '#FF4D6D'); bunga(330, 1290, .7, '#FF7EB3'); bunga(820, 1270, .9, '#FF4D6D');
    const ks = backOut(seg(a, .3, .7)); ctx.save(); ctx.translate(540, 1040 + Math.sin(t * 2) * 8); ctx.rotate(-.08 + Math.sin(t * 1.5) * .02); ctx.scale(ks, ks); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, 0, 340, 80, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#FF7A59'; ctx.beginPath(); ctx.ellipse(0, 0, 340, 80, 0, -.4, .4); ctx.ellipse(0, 0, 330, 70, 0, .4, -.4, true); ctx.fill(); ctx.fillStyle = '#2EC4D6'; ctx.fillRect(-340, -8, 680, 16); ctx.restore(); _teksTengah(sp.teks || 'Liburan Tropis', 540, 1036, 54 * ks, '#1A5A7A', { rot: -.08, maxW: 520 });
    if (sp.sub && a > .8) _teksTengah(sp.sub, 540, 560, 54, '#FFFFFF', { garis: '#E0533B', tebal: .12, maxW: 800 }); const b = _bendaKhas(sp); if (b && a > 1) gambarBenda(b, 760, 820, 140, a - 1); },
});
// gaya skill memakai adegan khas skill-nya
const KHAS_ALIAS = n => n.startsWith('papercut') ? { pakai: 'diorama', palet: n.split('-')[1] || 'senja', isi: 'bukit' } : n.startsWith('kolase') ? { pakai: 'kolase' } : n === 'papan-tulis' ? { pakai: 'papan' } : n.startsWith('dokumenter') ? { pakai: 'arsip' } : n.startsWith('infografis') ? { pakai: 'donat' } : n === 'kinetik' ? { pakai: 'kinetik' } : null;
const _isiAlias = (al, sp) => { const o = { ...sp, ...al }; if (al.pakai === 'diorama') o.teks = sp.teks || '…'; if (al.pakai === 'kolase') { o.guntingan = sp.guntingan || [sp.teks || 'WOW!']; o.kliping = sp.kliping || sp.sub; o.cap = sp.cap || 'FAKTA'; }
  if (al.pakai === 'papan') o.isi = sp.isi || [sp.teks || '…', { gambar: 'lampu' }]; if (al.pakai === 'arsip') { o.tahun = sp.tahun || '…'; o.ikon = sp.ikon || 'kamera'; o.label = sp.label || sp.teks; } if (al.pakai === 'donat') { o.data = sp.data || [{ label: '…', nilai: 60 }, { label: '…', nilai: 40 }]; o.tengah = sp.tengah || sp.teks; } return o; };
TEMPLAT.khas = { posisi: 'kanan', pose: 'jelaskan', gambar(sp, t) { const j = sp.jenis || window.GAYA_AKTIF, al = KHAS_ALIAS(j || ''); if (al) { const o = sp._alias || (sp._alias = _isiAlias(al, sp)); TEMPLAT[al.pakai].gambar(o, t); return; }
  const f = KHAS[j]; if (!f) throw new Error(`adegan khas "${j}" tidak ada. Pilihan: ${Object.keys(KHAS).join(', ')}`); f(sp, t, umur(sp.pada ?? 0, t)); } };

// ======== PUSTAKA ANIMASI (kolom data di adegan mana pun; hemat token: tidak perlu menulis kode gerak) ========
// gerak:     'mantul'|'putar'|'goyang'|'melayang'|'jatuh'|'masuk-kiri'|'masuk-kanan'|'zoom-in'|'denyut'|'getar'|'timbul'   (isi adegan bergerak)
// kamera:    'dorong'|'tarik'|'geser-kiri'|'geser-kanan'|'naik'|'turun'|'tangan'|'fokus' (fokus: ke titik sp.fokus)
// transisi:  'geser-kiri'|'geser-atas'|'zoom'|'putar'|'lingkaran'|'tirai'|'kilat'|'larut'   (masuk ke adegan ini)
// partikel:  'debu'|'gelembung'|'daun'|'kunang'|'asap'|'bintang'|'hati'|'uang'|'zzz'|'not'|'air-mata' (boleh array)
// cahaya:    'malam'|'pagi'|'siang'|'senja'|'lampu'|'hp'|'gelap'|'sorot-atas'  atau per kalimat { h1: 'malam', h3: 'pagi' } (berganti halus, §7)
// tandai:    [{ x, y, r, teks, pada, warna }]  lingkaran tangan + panah + label pada titik penting
// judulGerak:'ketik'|'naik'|'stempel'|'gelombang'|'geser'
const GERAK = {
  mantul: (t, a) => ({ dy: -Math.abs(Math.sin(t * 4)) * 30 }), putar: (t, a) => ({ rot: t * 1.2 }), goyang: (t, a) => ({ rot: Math.sin(t * 3) * .08 }),
  melayang: (t, a) => ({ dy: Math.sin(t * 1.6) * 18 }), jatuh: (t, a) => ({ dy: -900 * (1 - backOut(seg(a, 0, .6))) }), 'masuk-kiri': (t, a) => ({ dx: -1000 * (1 - easeOut(seg(a, 0, .5))) }),
  'masuk-kanan': (t, a) => ({ dx: 1000 * (1 - easeOut(seg(a, 0, .5))) }), 'zoom-in': (t, a) => ({ sk: .3 + .7 * backOut(seg(a, 0, .5)) }), denyut: (t, a) => ({ sk: 1 + .05 * Math.sin(t * 7) }),
  getar: (t, a) => ({ dx: Math.sin(t * 70) * 5, dy: Math.cos(t * 63) * 4 }), timbul: (t, a) => ({ dy: 60 * (1 - easeOut(seg(a, 0, .6))), al: seg(a, 0, .5) }),
};
function gerakkan(nama, x, y, t, a, fn) { const g = (GERAK[nama] || (() => ({})))(t, a); ctx.save(); if (g.al != null) ctx.globalAlpha *= g.al; ctx.translate(x + (g.dx || 0), y + (g.dy || 0)); ctx.rotate(g.rot || 0); ctx.scale(g.sk || 1, g.sk || 1); ctx.translate(-x, -y); fn(); ctx.restore(); }
function _kamera(sp, t) { const k = seg(t, sp._a, sp._b), e = ease(k), [fx, fy] = sp.fokus || [540, 860]; let s = 1, dx = 0, dy = 0;
  switch (sp.kamera) { case 'dorong': s = 1 + .14 * e; break; case 'tarik': s = 1.14 - .14 * e; break; case 'geser-kiri': dx = 70 - 140 * e; s = 1.08; break; case 'geser-kanan': dx = -70 + 140 * e; s = 1.08; break;
    case 'naik': dy = 80 - 160 * e; s = 1.08; break; case 'turun': dy = -80 + 160 * e; s = 1.08; break; case 'tangan': dx = Math.sin(t * 1.3) * 8 + Math.sin(t * 3.1) * 4; dy = Math.cos(t * 1.1) * 7; s = 1.03; break; case 'fokus': s = 1 + .35 * ease(seg(k, 0, .5)); break; default: return; }
  ctx.translate(fx + dx, fy + dy); ctx.scale(s, s); ctx.translate(-fx, -fy); }
const TRANSISI = {
  'geser-kiri': (k, lama) => { ctx.save(); ctx.translate(-W * easeIn(k), 0); lama(); ctx.restore(); }, 'geser-atas': (k, lama) => { ctx.save(); ctx.translate(0, -H * easeIn(k)); lama(); ctx.restore(); },
  zoom: (k, lama) => { ctx.save(); ctx.globalAlpha = 1 - ease(k); const s = 1 + .6 * easeIn(k); ctx.translate(540, 960); ctx.scale(s, s); ctx.translate(-540, -960); lama(); ctx.restore(); },
  putar: (k, lama) => { ctx.save(); const e = easeIn(k); ctx.translate(540, 960); ctx.rotate(e * 1.2); ctx.scale(1 - e, 1 - e); ctx.translate(-540, -960); lama(); ctx.restore(); },
  lingkaran: (k, lama) => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(540, 900, 1250 * ease(k), 0, TAU, true); ctx.clip(); lama(); ctx.restore(); },
  tirai: (k, lama) => { const e = ease(k); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2 * (1 - e), H); ctx.rect(W / 2 + W / 2 * e, 0, W / 2, H); ctx.clip(); lama(); ctx.restore(); },
  kilat: (k, lama) => { if (k < .5) lama(); ctx.fillStyle = `rgba(255,255,255,${1 - Math.abs(k - .5) * 2})`; ctx.fillRect(0, 0, W, H); },
  larut: (k, lama) => { ctx.save(); ctx.globalAlpha = 1 - ease(k); lama(); ctx.restore(); },
};
const PARTIKEL = {
  debu: (t, i) => { const x = (hash(i) * W + Math.sin(t * .5 + i) * 60) % W, y = (hash(i + 3) * H - t * 12 + H) % H; ctx.fillStyle = 'rgba(255,240,200,0.5)'; ctx.beginPath(); ctx.arc(x, y, 2 + hash(i + 5) * 3, 0, TAU); ctx.fill(); },
  gelembung: (t, i) => { const x = hash(i) * W + Math.sin(t * 1.5 + i) * 20, y = H - ((t * (60 + hash(i) * 60) + hash(i + 2) * H) % H); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 6 + hash(i + 4) * 12, 0, TAU); ctx.stroke(); },
  daun: (t, i) => { const x = (hash(i) * W + t * 40 + Math.sin(t + i) * 50) % W, y = (hash(i + 2) * H + t * (70 + hash(i) * 40)) % H; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = ['#7CB342', '#F2A93B', '#D9663B'][i % 3]; ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, TAU); ctx.fill(); ctx.restore(); },
  kunang: (t, i) => { const x = hash(i) * W + Math.sin(t * .7 + i * 2) * 60, y = 300 + hash(i + 1) * 1200 + Math.cos(t * .6 + i) * 40, k = .5 + .5 * Math.sin(t * 3 + i * 1.7); const g = ctx.createRadialGradient(x, y, 0, x, y, 22); g.addColorStop(0, `rgba(255,245,150,${.9 * k})`); g.addColorStop(1, 'rgba(255,245,150,0)'); ctx.fillStyle = g; ctx.fillRect(x - 22, y - 22, 44, 44); },
  asap: (t, i) => { const p = (t * .35 + hash(i)) % 1, x = 540 + Math.sin(p * 6 + i) * 40 + (hash(i + 1) - .5) * 80, y = 900 - p * 500; ctx.fillStyle = `rgba(255,255,255,${.35 * (1 - p)})`; ctx.beginPath(); ctx.arc(x, y, 20 + p * 50, 0, TAU); ctx.fill(); },
  bintang: (t, i) => { const k = .5 + .5 * Math.sin(t * 2.5 + i * 1.3); GAYA.shape(star(hash(i) * W, 200 + hash(i + 1) * 1300, 10 * k + 3, 4 * k + 1, 4, 0), '#FFE48A', 1400 + i, { lw: 1 }); },
  hati: (t, i) => { const p = (t * .3 + hash(i)) % 1; ctx.save(); ctx.globalAlpha = 1 - p; ikon('hati', hash(i + 2) * W, 1500 - p * 1100, 50 + hash(i) * 30, { goyang: 0 }); ctx.restore(); },
  uang: (t, i) => { const y = (hash(i + 2) * H + t * (150 + hash(i) * 120)) % (H + 200) - 100; ctx.save(); ctx.translate(hash(i) * W + Math.sin(t * 2 + i) * 40, y); ctx.rotate(Math.sin(t * 3 + i) * .6); ikon('uang', 0, 0, 70, { goyang: 0 }); ctx.restore(); },
  zzz: (t, i) => { if (i > 5) return; const p = (t * .4 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - p; teks(i % 2 ? 'z' : 'Z', 700 + p * 120 + Math.sin(p * 8) * 20, 1050 - p * 420, 40 + p * 50, PAL.aksen2); ctx.restore(); },
  not: (t, i) => { if (i > 8) return; const p = (t * .35 + i / 9) % 1; ctx.save(); ctx.globalAlpha = 1 - p; ikon('musik', 200 + hash(i) * 700 + Math.sin(p * 7 + i) * 40, 1350 - p * 900, 60, { goyang: 0, warna: _warna(i) }); ctx.restore(); },
  'air-mata': (t, i) => { if (i > 3) return; const p = (t * 1.2 + i / 4) % 1; ctx.fillStyle = `rgba(110,180,240,${1 - p})`; ctx.beginPath(); ctx.arc(250 + (i % 2) * 40, 1120 + p * 160, 8, 0, TAU); ctx.fill(); },
};
const _NPART = { debu: 40, gelembung: 25, daun: 18, kunang: 22, asap: 10, bintang: 30, hati: 10, uang: 14, zzz: 6, not: 9, 'air-mata': 4 };
const CAHAYA = {
  malam: () => { ctx.fillStyle = 'rgba(15,25,70,0.45)'; ctx.fillRect(0, 0, W, H); }, pagi: () => { const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,214,120,0.32)'); g.addColorStop(1, 'rgba(255,214,120,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  siang: () => { ctx.fillStyle = 'rgba(255,255,240,0.12)'; ctx.fillRect(0, 0, W, H); }, senja: () => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,120,80,0.32)'); g.addColorStop(1, 'rgba(120,60,140,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  lampu: () => { const g = ctx.createRadialGradient(540, 300, 50, 540, 600, 1300); g.addColorStop(0, 'rgba(255,220,150,0.35)'); g.addColorStop(1, 'rgba(20,10,0,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
  hp: () => { ctx.fillStyle = 'rgba(8,12,30,0.62)'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(540, 900, 30, 540, 900, 600); g.addColorStop(0, 'rgba(120,190,255,0.35)'); g.addColorStop(1, 'rgba(120,190,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 1200); ctx.restore(); },
  gelap: () => { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H); },
  'sorot-atas': () => { const g = ctx.createRadialGradient(540, 700, 150, 540, 800, 1000); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
};
function _cahaya(sp, t) { if (!sp.cahaya) return; if (typeof sp.cahaya === 'string') return CAHAYA[sp.cahaya]?.();
  const E = Object.entries(sp.cahaya).map(([w, n]) => [wkt(w, sp), n]).sort((a, b) => a[0] - b[0]); let i = E.findLastIndex(([w]) => w <= t); if (i < 0) i = 0;
  const [w, n] = E[i], k = ease(seg(t, w, w + 1)); if (i > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; CAHAYA[E[i - 1][1]]?.(); ctx.restore(); ctx.save(); ctx.globalAlpha = k; CAHAYA[n]?.(); ctx.restore(); } else CAHAYA[n]?.(); }
function _partikel(sp, t) { for (const n of [].concat(sp.partikel || [])) { const f = PARTIKEL[n]; if (f) for (let i = 0; i < (_NPART[n] || 20); i++) f(t, i); } }
function _tandai(sp, t) { (sp.tandai || []).forEach((m, i) => { const a = umur(m.pada ?? .8 + i * .6, t); if (a <= 0) return; const r = m.r ?? 90, k = seg(a, 0, .5), c = m.warna || PAL.aksen, P = [];
  for (let j = 0; j <= 40 * k; j++) { const u = j / 40 * TAU * 1.08 - .6; P.push([m.x + Math.cos(u) * r * (1 + .06 * Math.sin(u * 3)), m.y + Math.sin(u) * r * .9]); } if (P.length > 1) GAYA.line(P, 9, c, 1500 + i);
  if (m.teks && a > .5) { const lx = m.x < 540 ? m.x + r + 160 : m.x - r - 160, ly = m.y - r - 60, k2 = seg(a, .5, .8); GAYA.line([[m.x + (lx > m.x ? r : -r) * .7, m.y - r * .6], [lerp(m.x, lx, k2), lerp(m.y - r * .6, ly + 30, k2)]], 6, c, 1510 + i); tag(m.teks, lx, ly, 42, { age: a - .7, maxW: 360 }); } }); }
// ---- SITUASI siap pakai: latar + benda (aset) + gerak + partikel + cahaya + pose ADRIY, cukup 1 kata ----
// { pakai: 'situasi', jenis: 'kasur-malam', baris: 'h1-h2' } · tambah: [{ objek|ikon, x, y, w, gerak }] · semua kolom umum tetap bisa ditimpa
const SITUASI = {
  'kasur-malam':   { latar: 'kamar', cahaya: 'hp', posisi: 'kiri', adriy: 'pegang', el: [{ objek: 'kasur', x: 640, y: 1330, w: 700 }, { objek: 'ponsel', x: 560, y: 860, w: 190, gerak: 'melayang' }, { objek: 'jam_dinding', x: 880, y: 420, w: 170 }] },
  'alarm-pagi':    { latar: 'kamar', cahaya: 'pagi', posisi: 'kiri', adriy: 'kaget', kamera: 'tangan', el: [{ objek: 'jam_weker', x: 640, y: 820, w: 300, gerak: 'getar' }, { objek: 'kasur', x: 680, y: 1340, w: 640 }], sfx: [[.2, 'saya:alat_alarm_pagi.wav', .8]] },
  'kelas-ujian':   { latar: 'kelas', posisi: 'kanan', adriy: 'pikir', el: [{ objek: 'meja', x: 420, y: 1250, w: 520 }, { objek: 'buku', x: 420, y: 1030, w: 220 }, { objek: 'jam_dinding', x: 930, y: 380, w: 150, gerak: 'denyut' }] },
  'belanja-online':{ latar: 'kamar', posisi: 'kiri', adriy: 'senang', partikel: 'uang', el: [{ objek: 'ponsel', x: 620, y: 820, w: 300, gerak: 'denyut' }, { objek: 'keranjang', x: 860, y: 1180, w: 260, gerak: 'mantul' }, { objek: 'dompet', x: 420, y: 1250, w: 170 }] },
  'kerja-laptop':  { latar: 'kantor', cahaya: 'lampu', posisi: 'kanan', adriy: 'jelaskan', el: [{ objek: 'meja', x: 420, y: 1280, w: 560 }, { objek: 'laptop', x: 420, y: 1020, w: 360 }, { objek: 'kopi', x: 630, y: 1080, w: 120 }], partikel: 'asap' },
  makan:           { latar: 'dapur', posisi: 'kanan', adriy: 'senang', partikel: 'asap', el: [{ objek: 'meja', x: 440, y: 1290, w: 560 }, { objek: 'mangkuk', x: 440, y: 1040, w: 300 }] },
  macet:           { latar: 'kota', posisi: 'kanan', adriy: 'tanya', kamera: 'tangan', el: [{ objek: 'bus', x: 430, y: 1170, w: 440 }, { objek: 'mobil', x: 300, y: 1400, w: 360, gerak: 'goyang' }, { objek: 'motor', x: 620, y: 1420, w: 230, gerak: 'getar' }] },
  hujan:           { latar: 'rumah', cuaca: 'hujan', cahaya: 'malam', posisi: 'kanan', adriy: 'pikir', el: [{ objek: 'jendela', x: 420, y: 700, w: 420 }, { objek: 'payung', x: 420, y: 1300, w: 260, gerak: 'goyang' }] },
  olahraga:        { latar: 'taman', cahaya: 'pagi', posisi: 'kiri', adriy: 'jalan', el: [{ objek: 'bola', x: 720, y: 1380, w: 170, gerak: 'mantul' }, { objek: 'sepatu', x: 880, y: 1470, w: 180 }] },
  tidur:           { latar: 'kamar', cahaya: 'malam', posisi: 'kiri', adriy: 'netral', partikel: 'zzz', el: [{ objek: 'kasur', x: 660, y: 1330, w: 720 }, { objek: 'lampu', x: 920, y: 900, w: 170 }] },
  belajar:         { latar: 'perpustakaan', cahaya: 'lampu', posisi: 'kanan', adriy: 'pikir', el: [{ objek: 'meja', x: 420, y: 1290, w: 540 }, { objek: 'buku', x: 380, y: 1060, w: 240, gerak: 'melayang' }, { objek: 'lampu', x: 600, y: 980, w: 170 }] },
  sakit:           { latar: 'kamar', cahaya: 'gelap', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'kasur', x: 660, y: 1340, w: 680 }, { objek: 'termometer', x: 620, y: 820, w: 160, gerak: 'goyang' }, { objek: 'pil', x: 840, y: 1000, w: 130 }, { objek: 'gelas_air', x: 960, y: 1060, w: 120 }] },
  liburan:         { latar: 'pantai', cahaya: 'siang', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'payung', x: 760, y: 1250, w: 380 }, { objek: 'bola', x: 520, y: 1500, w: 150, gerak: 'mantul' }] },
  peliharaan:      { latar: 'rumah', posisi: 'kiri', adriy: 'senang', partikel: 'hati', el: [{ objek: 'kucing', x: 640, y: 1360, w: 340, gerak: 'melayang' }, { objek: 'anjing', x: 880, y: 1380, w: 300 }] },
  'nonton-tv':     { latar: 'rumah', cahaya: 'hp', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'televisi', x: 680, y: 900, w: 420, gerak: 'denyut' }] },
  musik:           { latar: 'kamar', posisi: 'kiri', adriy: 'senang', partikel: 'not', el: [{ objek: 'gitar', x: 700, y: 1150, w: 300, gerak: 'goyang' }] },
  // ---- tambahan: semua tema §1 ----
  'chat-malam':    { latar: 'kamar', cahaya: 'hp', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'ponsel', x: 640, y: 820, w: 260, gerak: 'getar' }, { ikon: 'bicara', x: 820, y: 560, w: 160, gerak: 'mantul' }, { objek: 'kasur', x: 700, y: 1360, w: 600 }] },
  'notif-banyak':  { latar: 'kamar', posisi: 'kiri', adriy: 'kaget', kamera: 'tangan', el: [{ objek: 'ponsel', x: 660, y: 900, w: 300, gerak: 'getar' }, { ikon: 'bicara', x: 500, y: 580, w: 120, gerak: 'mantul' }, { ikon: 'hati', x: 820, y: 560, w: 120, gerak: 'mantul' }, { ikon: 'seru', x: 900, y: 820, w: 110, gerak: 'denyut' }] },
  'main-game':     { latar: 'kamar', cahaya: 'hp', posisi: 'kiri', adriy: 'rayakan', partikel: 'bintang', el: [{ objek: 'televisi', x: 680, y: 820, w: 400, gerak: 'denyut' }, { objek: 'stik_game', x: 640, y: 1180, w: 220, gerak: 'getar' }, { objek: 'headphone', x: 900, y: 1150, w: 160 }] },
  'foto-selfie':   { latar: 'taman', cahaya: 'siang', posisi: 'kiri', adriy: 'senang', efek: { 0.8: 'kilat' }, el: [{ objek: 'kamera', x: 680, y: 860, w: 280, gerak: 'denyut' }, { objek: 'ponsel', x: 880, y: 1150, w: 160 }] },
  menyelam:        { latar: 'bawah-laut', posisi: 'kiri', adriy: 'kaget', partikel: 'gelembung', el: [{ objek: 'penyu_laut_a', x: 700, y: 760, w: 320, gerak: 'melayang' }, { objek: 'ikan_badut_a', x: 900, y: 1050, w: 160, gerak: 'masuk-kanan' }, { objek: 'ubur_ubur_biru', x: 520, y: 560, w: 160, gerak: 'melayang' }] },
  'pantai-kapal':  { latar: 'pantai', cahaya: 'senja', posisi: 'kiri', adriy: 'lihat', el: [{ objek: 'kapal', x: 720, y: 880, w: 360, gerak: 'goyang' }, { objek: 'lumba_lumba_melompat_a', x: 520, y: 960, w: 220, gerak: 'mantul' }] },
  'hewan-hutan':   { latar: 'hutan', posisi: 'kiri', adriy: 'kaget', partikel: 'daun', el: [{ objek: 'orangutan_bergelantung', x: 760, y: 700, w: 300, gerak: 'goyang' }, { objek: 'harimau_berjalan', x: 720, y: 1300, w: 420, gerak: 'masuk-kanan' }] },
  peternakan:      { latar: 'sawah', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'sapi_bali', x: 700, y: 1250, w: 380 }, { objek: 'kambing', x: 930, y: 1400, w: 220, gerak: 'goyang' }] },
  'galau-hujan':   { latar: 'kamar', cuaca: 'hujan', cahaya: 'malam', posisi: 'kiri', adriy: 'tanya', partikel: 'air-mata', el: [{ objek: 'jendela', x: 720, y: 720, w: 400 }, { objek: 'ponsel', x: 700, y: 1250, w: 160 }] },
  'senang-teman':  { latar: 'taman', cahaya: 'siang', posisi: 'kiri', adriy: 'rayakan', partikel: 'hati', el: [{ objek: 'balon', x: 720, y: 760, w: 220, gerak: 'melayang' }, { objek: 'hadiah', x: 760, y: 1320, w: 220, gerak: 'mantul' }, { objek: 'kue', x: 940, y: 1350, w: 180 }] },
  'malu-merah':    { latar: 'kelas', posisi: 'kiri', adriy: 'kaget', efek: { 0.6: 'garis-cepat' }, el: [{ ikon: 'seru', x: 700, y: 700, w: 180, gerak: 'getar' }, { objek: 'buku', x: 760, y: 1250, w: 220, gerak: 'jatuh' }] },
  'robot-ai':      { latar: 'lab', cahaya: 'lampu', posisi: 'kiri', adriy: 'tanya', partikel: 'bintang', el: [{ objek: 'robot', x: 700, y: 1060, w: 360, gerak: 'melayang' }, { objek: 'komputer', x: 900, y: 1350, w: 240 }] },
  'internet-lemot':{ latar: 'kamar', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'laptop', x: 680, y: 1000, w: 380 }, { ikon: 'wifi', x: 680, y: 640, w: 200, gerak: 'denyut' }, { ikon: 'jam-pasir', x: 900, y: 800, w: 140, gerak: 'putar' }] },
  deadline:        { latar: 'kantor', cahaya: 'malam', posisi: 'kanan', adriy: 'kaget', kamera: 'dorong', el: [{ objek: 'jam_dinding', x: 380, y: 560, w: 220, gerak: 'getar' }, { objek: 'laptop', x: 420, y: 1060, w: 360 }, { objek: 'kopi', x: 640, y: 1120, w: 120 }] },
  'telat-sekolah': { latar: 'kota', cahaya: 'pagi', posisi: 'kanan', adriy: 'jalan', kamera: 'geser-kiri', el: [{ objek: 'tas', x: 400, y: 1250, w: 220, gerak: 'mantul' }, { objek: 'jam_tangan', x: 420, y: 760, w: 180, gerak: 'getar' }] },
  astronot:        { latar: 'angkasa', posisi: 'kiri', adriy: 'kaget', partikel: 'bintang', el: [{ objek: 'helm_astronot', x: 700, y: 780, w: 260, gerak: 'melayang' }, { objek: 'roket', x: 880, y: 1200, w: 260, gerak: 'getar' }, { objek: 'satelit', x: 500, y: 540, w: 200, gerak: 'putar' }] },
  'lihat-bintang': { latar: 'malam', posisi: 'kiri', adriy: 'lihat', partikel: 'bintang', el: [{ objek: 'teleskop', x: 700, y: 1220, w: 340 }, { objek: 'bumi', x: 820, y: 560, w: 220, gerak: 'putar' }] },
  'naik-motor':    { latar: 'kota', posisi: 'kanan', adriy: 'senang', kamera: 'geser-kanan', partikel: 'debu', el: [{ objek: 'motor', x: 420, y: 1300, w: 420, gerak: 'getar' }, { objek: 'helm', x: 420, y: 900, w: 180 }] },
  'naik-kereta':   { latar: 'stasiun', posisi: 'kanan', adriy: 'tunjuk', el: [{ objek: 'tiket', x: 420, y: 1250, w: 200, gerak: 'goyang' }, { objek: 'koper', x: 620, y: 1330, w: 220 }] },
  'naik-pesawat':  { latar: 'kota', cahaya: 'siang', posisi: 'kanan', adriy: 'senang', el: [{ objek: 'pesawat', x: 440, y: 560, w: 420, gerak: 'masuk-kiri' }, { objek: 'koper', x: 420, y: 1330, w: 240 }] },
  museum:          { latar: 'museum', cahaya: 'sorot-atas', posisi: 'kanan', adriy: 'lihat', el: [{ objek: 'koin_kuno', x: 420, y: 900, w: 160, gerak: 'denyut' }, { objek: 'pedang', x: 640, y: 1220, w: 110 }, { objek: 'peta', x: 380, y: 1300, w: 220 }] },
  'zaman-dulu':    { latar: 'perpustakaan', cahaya: 'lampu', posisi: 'kanan', adriy: 'pikir', partikel: 'debu', el: [{ objek: 'lilin', x: 380, y: 1150, w: 140, gerak: 'denyut' }, { objek: 'amplop', x: 560, y: 1250, w: 200 }, { objek: 'kompas', x: 420, y: 800, w: 180, gerak: 'putar' }] },
  'nabung-uang':   { latar: 'rumah', posisi: 'kiri', adriy: 'senang', partikel: 'uang', el: [{ objek: 'celengan', x: 700, y: 1150, w: 300, gerak: 'mantul' }, { objek: 'koin', x: 900, y: 900, w: 120, gerak: 'jatuh' }, { objek: 'kalkulator', x: 520, y: 1380, w: 160 }] },
  'jajan-warung':  { latar: 'warung', posisi: 'kiri', adriy: 'senang', partikel: 'asap', el: [{ objek: 'bakso', x: 640, y: 1120, w: 220 }, { objek: 'sate', x: 880, y: 1120, w: 110 }, { objek: 'teh', x: 760, y: 1300, w: 130 }] },
  'masak-dapur':   { latar: 'dapur', posisi: 'kanan', adriy: 'jelaskan', partikel: 'asap', el: [{ objek: 'wajan', x: 420, y: 1050, w: 320, gerak: 'goyang' }, { objek: 'panci', x: 660, y: 1100, w: 220 }] },
  'periksa-dokter':{ latar: 'rumah-sakit', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'stetoskop', x: 700, y: 820, w: 260, gerak: 'goyang' }, { objek: 'masker', x: 900, y: 1100, w: 180 }, { objek: 'plester', x: 640, y: 1250, w: 140 }] },
  'olahraga-bola': { latar: 'lapangan', cahaya: 'siang', posisi: 'kiri', adriy: 'rayakan', efek: { 1.2: 'konfeti' }, el: [{ objek: 'bola', x: 720, y: 1250, w: 200, gerak: 'mantul' }, { objek: 'piala', x: 860, y: 860, w: 220, gerak: 'denyut' }] },
  'nonton-bioskop':{ latar: 'bioskop', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'popcorn', x: 720, y: 1250, w: 220, gerak: 'mantul' }] },
  berkebun:        { latar: 'kebun', cahaya: 'pagi', posisi: 'kiri', adriy: 'senang', partikel: 'daun', el: [{ objek: 'pot_bunga', x: 720, y: 1180, w: 240 }, { objek: 'gembor', x: 900, y: 1050, w: 200, gerak: 'goyang' }, { objek: 'sayuran', x: 560, y: 1320, w: 180 }] },
  'bengkel-alat':  { latar: 'kantor', posisi: 'kanan', adriy: 'jelaskan', el: [{ objek: 'palu', x: 400, y: 900, w: 220, gerak: 'goyang' }, { objek: 'obeng', x: 560, y: 1050, w: 200 }, { objek: 'kunci_inggris', x: 360, y: 1200, w: 220, gerak: 'putar' }] },
  // ---- tambahan 3: latar baru & kebiasaan sehari-hari ----
  'antre-kasir':   { latar: 'minimarket', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'mesin_kasir', x: 800, y: 1080, w: 260 }, { objek: 'keranjang_belanja', x: 600, y: 1350, w: 240, gerak: 'goyang' }] },
  'makan-kantin':  { latar: 'kantin', posisi: 'kanan', adriy: 'senang', partikel: 'asap', el: [{ objek: 'bakso', x: 300, y: 1060, w: 220 }, { objek: 'teh', x: 470, y: 1080, w: 120 }] },
  'tunggu-bus':    { latar: 'halte', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'jam_tangan', x: 620, y: 760, w: 160, gerak: 'getar' }, { objek: 'bus', x: 760, y: 1180, w: 460, gerak: 'masuk-kanan' }] },
  'naik-angkot':   { latar: 'angkot', posisi: 'kiri', adriy: 'senang', kamera: 'tangan', el: [{ objek: 'tas', x: 660, y: 1000, w: 200 }, { objek: 'uang_kertas', x: 860, y: 920, w: 180, gerak: 'goyang' }] },
  'kos-berantakan':{ latar: 'kos', posisi: 'kanan', adriy: 'tanya', el: [{ objek: 'kardus', x: 360, y: 1300, w: 240 }, { objek: 'sandal', x: 560, y: 1430, w: 160 }, { objek: 'jaket', x: 200, y: 900, w: 200, gerak: 'goyang' }] },
  'main-gang':     { latar: 'gang', cahaya: 'siang', posisi: 'kiri', adriy: 'rayakan', el: [{ objek: 'bola', x: 620, y: 1300, w: 160, gerak: 'mantul' }, { objek: 'sepeda', x: 820, y: 1300, w: 300 }] },
  mancing:         { latar: 'sungai', cahaya: 'pagi', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'gulungan_pancing', x: 620, y: 960, w: 220, gerak: 'goyang' }, { objek: 'ikan_cakalang', x: 820, y: 1180, w: 240, gerak: 'mantul' }] },
  'wisata-air':    { latar: 'air-terjun', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'kamera', x: 760, y: 1250, w: 200, gerak: 'denyut' }] },
  'gurun-panas':   { latar: 'gurun', cahaya: 'siang', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'unta', x: 760, y: 1220, w: 420, gerak: 'goyang' }, { objek: 'kaktus', x: 500, y: 1300, w: 180 }, { objek: 'botol_air', x: 920, y: 1420, w: 110 }] },
  'kutub-dingin':  { latar: 'kutub', posisi: 'kiri', adriy: 'kaget', cuaca: 'salju', el: [{ objek: 'beruang_kutub', x: 760, y: 1240, w: 420, gerak: 'melayang' }] },
  'jelajah-gua':   { latar: 'gua', posisi: 'kiri', adriy: 'lihat', partikel: 'debu', el: [{ objek: 'senter', x: 700, y: 1000, w: 200, gerak: 'goyang' }, { objek: 'helm', x: 880, y: 1300, w: 180 }] },
  'malam-atap':    { latar: 'atap', posisi: 'kiri', adriy: 'pikir', partikel: 'kunang', el: [{ objek: 'gitar', x: 720, y: 1100, w: 260, gerak: 'goyang' }, { objek: 'kopi', x: 900, y: 1180, w: 110 }] },
  'ulang-tahun':   { latar: 'rumah', posisi: 'kiri', adriy: 'rayakan', efek: { 0.8: 'konfeti' }, el: [{ objek: 'kue', x: 700, y: 1150, w: 260, gerak: 'denyut' }, { objek: 'balon', x: 880, y: 700, w: 200, gerak: 'melayang' }, { objek: 'hadiah', x: 900, y: 1350, w: 180 }] },
  'kelas-online':  { latar: 'kamar', posisi: 'kanan', adriy: 'pikir', el: [{ objek: 'laptop', x: 400, y: 1050, w: 380 }, { objek: 'earphone', x: 620, y: 1200, w: 150 }, { objek: 'kalender', x: 380, y: 600, w: 200 }] },
  'mati-lampu':    { latar: 'rumah', cahaya: 'gelap', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'lilin', x: 700, y: 1150, w: 140, gerak: 'denyut' }, { objek: 'senter', x: 880, y: 1000, w: 180, gerak: 'goyang' }] },
  'gosok-gigi':    { latar: 'kamar-mandi', posisi: 'kiri', adriy: 'senang', partikel: 'gelembung', el: [{ objek: 'sikat_gosok', x: 720, y: 980, w: 200, gerak: 'goyang' }, { objek: 'sabun', x: 880, y: 1150, w: 150 }] },
  'minum-air':     { latar: 'dapur', posisi: 'kanan', adriy: 'senang', el: [{ objek: 'botol_air', x: 380, y: 1000, w: 160, gerak: 'denyut' }, { objek: 'gelas_air', x: 560, y: 1080, w: 140 }] },
  'timbang-badan': { latar: 'kamar-mandi', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'timbangan', x: 720, y: 1350, w: 280, gerak: 'getar' }] },
  gajian:          { latar: 'kantor', cahaya: 'pagi', posisi: 'kiri', adriy: 'rayakan', partikel: 'uang', el: [{ objek: 'dompet', x: 720, y: 1050, w: 240, gerak: 'mantul' }, { objek: 'atm', x: 900, y: 1200, w: 220 }] },
  'boros-belanja': { latar: 'minimarket', posisi: 'kiri', adriy: 'kaget', efek: { 1.2: 'garis-cepat' }, el: [{ objek: 'keranjang_belanja', x: 720, y: 1250, w: 320, gerak: 'mantul' }, { objek: 'dompet', x: 900, y: 900, w: 180, gerak: 'getar' }] },
  kemah:           { latar: 'hutan', cahaya: 'malam', posisi: 'kiri', adriy: 'senang', partikel: 'kunang', el: [{ objek: 'tenda', x: 740, y: 1250, w: 420 }, { objek: 'kompor', x: 520, y: 1400, w: 160 }] },
  'hujan-petir':   { latar: 'kota', cuaca: 'hujan', cahaya: 'malam', posisi: 'kiri', adriy: 'kaget', efek: { 0.6: 'kilat', 1.8: 'kilat' }, el: [{ objek: 'payung', x: 760, y: 1250, w: 300, gerak: 'getar' }] },
  kepanasan:       { latar: 'kota', cahaya: 'siang', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'kipas_angin', x: 740, y: 1180, w: 280 }, { ikon: 'termometer', x: 820, y: 620, w: 200, gerak: 'denyut' }] },
  mudik:           { latar: 'stasiun', posisi: 'kanan', adriy: 'senang', el: [{ objek: 'koper', x: 420, y: 1300, w: 260 }, { objek: 'tas', x: 620, y: 1330, w: 200 }] },
  'naik-taksi':    { latar: 'kota', posisi: 'kanan', adriy: 'tunjuk', el: [{ objek: 'taksi', x: 420, y: 1350, w: 440, gerak: 'masuk-kiri' }, { objek: 'koper', x: 640, y: 1430, w: 180 }] },
  'rekam-suara':   { latar: 'kamar', cahaya: 'lampu', posisi: 'kiri', adriy: 'senang', partikel: 'not', el: [{ objek: 'mikrofon', x: 720, y: 1000, w: 220, gerak: 'denyut' }, { objek: 'earphone', x: 900, y: 1200, w: 150 }] },
  'jadwal-padat': { latar: 'kantor', posisi: 'kanan', adriy: 'tanya', el: [{ objek: 'kalender', x: 380, y: 740, w: 280, gerak: 'getar' }, { objek: 'jam_dinding', x: 640, y: 520, w: 160, gerak: 'denyut' }] },
  'cuci-tangan':   { latar: 'kamar-mandi', posisi: 'kiri', adriy: 'jelaskan', partikel: 'gelembung', el: [{ objek: 'sabun', x: 760, y: 1100, w: 200, gerak: 'mantul' }] },
  'santai-kelapa': { latar: 'pantai', cahaya: 'siang', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'kelapa', x: 720, y: 1250, w: 200, gerak: 'goyang' }, { objek: 'topi', x: 880, y: 1420, w: 180 }, { objek: 'sandal', x: 560, y: 1480, w: 150 }] },
  'buka-paket':    { latar: 'rumah', posisi: 'kiri', adriy: 'senang', efek: { 1.0: 'bintang' }, el: [{ objek: 'kardus', x: 740, y: 1250, w: 320, gerak: 'mantul' }] },
  // ---- tambahan 4 ----
  'kerja-kelompok':{ latar: 'kelas', posisi: 'kanan', adriy: 'jelaskan', el: [{ objek: 'meja', x: 420, y: 1280, w: 560 }, { objek: 'laptop', x: 330, y: 1060, w: 260 }, { objek: 'buku', x: 560, y: 1080, w: 180 }, { ikon: 'bicara', x: 420, y: 700, w: 160, gerak: 'mantul' }] },
  'presentasi':    { latar: 'kantor', posisi: 'kanan', adriy: 'tunjuk', el: [{ ikon: 'laptop', x: 420, y: 700, w: 360, gerak: 'denyut' }, { objek: 'mikrofon', x: 600, y: 1150, w: 160 }] },
  'piket-kelas':   { latar: 'kelas', posisi: 'kanan', adriy: 'senang', partikel: 'debu', el: [{ objek: 'sapu', x: 420, y: 1200, w: 300, gerak: 'goyang' }] },
  'lomba-lari':    { latar: 'lapangan', cahaya: 'siang', posisi: 'kiri', adriy: 'jalan', kamera: 'geser-kanan', efek: { 2.0: 'konfeti' }, el: [{ objek: 'medali', x: 800, y: 800, w: 200, gerak: 'denyut' }, { objek: 'sepatu', x: 700, y: 1450, w: 200, gerak: 'masuk-kanan' }] },
  'kebanjiran':    { latar: 'gang', cuaca: 'hujan', cahaya: 'malam', posisi: 'kiri', adriy: 'kaget', partikel: 'gelembung', el: [{ objek: 'perahu', x: 720, y: 1300, w: 300, gerak: 'melayang' }, { objek: 'payung', x: 900, y: 1000, w: 220, gerak: 'goyang' }] },
  'pagi-sarapan':  { latar: 'dapur', cahaya: 'pagi', posisi: 'kanan', adriy: 'senang', partikel: 'asap', el: [{ objek: 'meja', x: 420, y: 1280, w: 560 }, { objek: 'kopi', x: 320, y: 1080, w: 140 }, { objek: 'apel', x: 520, y: 1100, w: 140 }] },
  'masak-mie':     { latar: 'kos', posisi: 'kanan', adriy: 'senang', partikel: 'asap', el: [{ objek: 'kompor', x: 400, y: 1250, w: 280 }, { objek: 'mi', x: 400, y: 1020, w: 220, gerak: 'mantul' }] },
  'begadang-tugas':{ latar: 'kos', cahaya: 'lampu', posisi: 'kanan', adriy: 'pikir', partikel: 'zzz', el: [{ objek: 'laptop', x: 400, y: 1050, w: 340 }, { objek: 'kopi', x: 600, y: 1120, w: 120 }, { objek: 'jam_dinding', x: 380, y: 520, w: 160, gerak: 'getar' }] },
  'nonton-konser': { latar: 'panggung', posisi: 'kiri', adriy: 'rayakan', partikel: 'not', kamera: 'tangan', el: [{ objek: 'mikrofon', x: 720, y: 860, w: 220, gerak: 'denyut' }, { objek: 'gitar', x: 900, y: 1200, w: 240, gerak: 'goyang' }] },
  'belanja-pasar': { latar: 'pasar', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'keranjang', x: 700, y: 1300, w: 260, gerak: 'goyang' }, { objek: 'sayuran', x: 880, y: 1100, w: 200 }, { objek: 'uang_kertas', x: 640, y: 900, w: 160, gerak: 'melayang' }] },
  'perpus-tenang': { latar: 'perpustakaan', posisi: 'kiri', adriy: 'netral', partikel: 'debu', el: [{ objek: 'buku', x: 720, y: 1150, w: 240 }, { ikon: 'seru', x: 860, y: 700, w: 120, gerak: 'denyut' }] },
  'cek-kesehatan': { latar: 'rumah-sakit', posisi: 'kiri', adriy: 'tanya', el: [{ objek: 'termometer', x: 700, y: 900, w: 160, gerak: 'denyut' }, { ikon: 'hati', x: 880, y: 700, w: 160, gerak: 'denyut' }, { objek: 'stetoskop', x: 820, y: 1250, w: 220 }] },
  'ilmuwan-lab':   { latar: 'lab', cahaya: 'lampu', posisi: 'kiri', adriy: 'jelaskan', partikel: 'gelembung', el: [{ ikon: 'kaca-pembesar', x: 720, y: 900, w: 220, gerak: 'goyang' }, { ikon: 'virus', x: 880, y: 1200, w: 160, gerak: 'putar' }] },
  'gempa':         { latar: 'rumah', posisi: 'kiri', adriy: 'kaget', kamera: 'tangan', efek: { 0.4: 'getar', 1.2: 'getar', 2.0: 'getar' }, el: [{ objek: 'lampu', x: 760, y: 700, w: 180, gerak: 'goyang' }, { objek: 'kardus', x: 820, y: 1300, w: 240, gerak: 'getar' }] },
  'nelayan':       { latar: 'pantai', cahaya: 'pagi', posisi: 'kiri', adriy: 'senang', el: [{ objek: 'perahu', x: 720, y: 980, w: 360, gerak: 'goyang' }, { objek: 'ikan_kerapu', x: 860, y: 1380, w: 220, gerak: 'mantul' }] },
  'akuarium':      { latar: 'rumah', posisi: 'kiri', adriy: 'lihat', partikel: 'gelembung', el: [{ objek: 'ikan_badut_a', x: 700, y: 900, w: 180, gerak: 'melayang' }, { objek: 'ikan_tang_biru', x: 880, y: 1050, w: 200, gerak: 'masuk-kanan' }, { objek: 'kuda_laut_a', x: 640, y: 1180, w: 120, gerak: 'melayang' }] },
  'kebun-binatang':{ latar: 'taman', cahaya: 'siang', posisi: 'kiri', adriy: 'kaget', el: [{ objek: 'jerapah', x: 760, y: 1050, w: 340 }, { objek: 'gajah', x: 640, y: 1350, w: 320, gerak: 'melayang' }] },
  'langit-malam':  { latar: 'malam', posisi: 'kiri', adriy: 'lihat', partikel: ['bintang', 'kunang'], el: [{ objek: 'bulan', x: 780, y: 540, w: 220, gerak: 'melayang' }, { objek: 'teropong', x: 760, y: 1250, w: 260 }] },
  'peluncuran':    { latar: 'angkasa', posisi: 'kiri', adriy: 'kaget', efek: { 1.4: 'getar' }, partikel: 'asap', el: [{ objek: 'roket', x: 720, y: 1000, w: 300, gerak: 'getar' }] },
  'macet-mudik':   { latar: 'kota', cahaya: 'senja', posisi: 'kanan', adriy: 'tanya', el: [{ objek: 'mobil', x: 260, y: 1350, w: 320, gerak: 'getar' }, { objek: 'bus', x: 500, y: 1200, w: 360 }, { objek: 'koper', x: 640, y: 1420, w: 160 }] },
  'sepeda-sore':   { latar: 'taman', cahaya: 'senja', posisi: 'kanan', adriy: 'senang', partikel: 'daun', el: [{ objek: 'sepeda', x: 400, y: 1300, w: 380, gerak: 'masuk-kiri' }] },
  'surat-lama':    { latar: 'museum', cahaya: 'sorot-atas', posisi: 'kanan', adriy: 'pikir', partikel: 'debu', el: [{ objek: 'amplop', x: 400, y: 900, w: 260, gerak: 'melayang' }, { objek: 'lilin', x: 600, y: 1150, w: 120, gerak: 'denyut' }] },
  'tabungan-naik': { latar: 'rumah', posisi: 'kiri', adriy: 'rayakan', efek: { 1.6: 'konfeti' }, el: [{ objek: 'celengan', x: 740, y: 1250, w: 280, gerak: 'mantul' }, { ikon: 'panah', x: 760, y: 820, w: 220, gerak: 'denyut' }] },
  'utang-numpuk':  { latar: 'kos', cahaya: 'gelap', posisi: 'kiri', adriy: 'tanya', partikel: 'uang', el: [{ objek: 'dompet', x: 760, y: 1100, w: 220, gerak: 'getar' }, { objek: 'kalkulator', x: 900, y: 1300, w: 160 }] },
};
TEMPLAT.situasi = { posisi: 'kiri', gambar(sp, t) { const a0 = t - sp._a;
  (sp._elem || []).forEach((e, i) => { const a = a0 - .1 - i * .25; if (a <= 0) return; const dr = () => e._src ? gambarObjek(e._src, e.x, e.y, e.w ?? 260, a, { ayun: 0 }) : e.ikon ? ikon(e.ikon, e.x, e.y, e.w ?? 200, { age: a, goyang: 0 }) : null;
    e.gerak ? gerakkan(e.gerak, e.x, e.y, t, a, dr) : dr(); }); } };
function _siapkanSituasi(s) { const S = SITUASI[s.jenis]; if (!S) throw new Error(`situasi "${s.jenis}" tidak ada. Pilihan: ${Object.keys(SITUASI).join(', ')}`);
  for (const k of ['latar', 'cahaya', 'posisi', 'adriy', 'partikel', 'kamera', 'cuaca', 'sfx', 'efek']) if (s[k] === undefined && S[k] !== undefined) s[k] = S[k];
  s._elem = [...S.el, ...(s.tambah || [])].map(e => ({ ...e, _src: e.objek ? objekSrc(e.objek) : e.src })); }

// ---- penyambung ke dasar.js ----
const SFX_BAWAAN = {   // dipakai otomatis; boleh ditimpa: SFX_BAWAAN.muncul = 'saya:tubuh_gelembung_pop.wav'
  pindah: ['kit:whooshes/whoosh-fast-soft.wav', .3], muncul: ['kit:pops/pop-medium-in.wav', .45], kata: ['kit:impacts/impact-heavy-firm.wav', .6],
  benar: ['kit:notifications/notification-success-ding-ding.wav', .5], salah: ['saya:ui_salah_buzzer.wav', .45], angka: ['kit:data/data-progress-long.wav', .4],
  nama: ['kit:logo-stings/sting-bright-short.wav', 1], penutup: ['kit:logo-stings/sting-warm-long.wav', 1], vs: ['kit:impacts/impact-medium-soft.wav', .5] };
function _isi(sp, i) { sp._ids = _rentang(sp.baris); sp._nama = 'adg' + i; }
const _bsAsli = buildScenes;
buildScenes = function () {
  if (!_SPEK.length) return _bsAsli();
  const spek = _SPEK.slice(); if (LN.z && !spek.some(s => _rentang(s.baris).includes('z'))) spek.push({ pakai: 'akhir', baris: 'z', adriy: false });
  spek.forEach(_isi); GROUPS = spek.map(sp => [sp._nama, sp._ids]); CAM_PUNCH = [];
  spek.forEach(sp => { const tp = TEMPLAT[sp.pakai]; if (!tp) throw new Error(`templat "${sp.pakai}" tidak ada. Pilihan: ${Object.keys(TEMPLAT).join(', ')}`);
    S[sp._nama] = t => { _ADG.sc = sp; if (_ADG.frameT !== T) { _ADG.frameT = T; window.TANPA_CAPTION = !!(tp.tanpaCaption || window._TANPA_CAPTION_GAYA); } ctx.save(); _kamera(sp, t); if (sp.latar) gambarLatar(sp.latar, t, { redup: sp.latarRedup, kuat: sp.latarKuat, asli: sp.latarAsli }); const [gx, gy] = _getar(sp, t); ctx.save(); ctx.translate(gx, gy); _efekBawah(sp, t); if (sp.gerak) gerakkan(sp.gerak, 540, 780, t, t - sp._a, () => tp.gambar(sp, t)); else tp.gambar(sp, t); _partikel(sp, t);
      if (!tp.tanpaTokoh) { if (tp.adriy && sp.adriy == null) { const v = tp.adriy(sp, t); tokoh({ ...sp, adriy: v }, t, tp.posisi, { poseBawaan: tp.pose }); } else tokoh(sp, t, tp.posisi, { poseBawaan: tp.pose }); }
      if (sp.kata) for (const [k, s] of Object.entries(sp.kata)) { const a = t - wkt(k, sp); if (a > 0 && a < 2.2) { gelombang(540, 700, a, 3, PAL.aksen); kataBesar(s, 540, 700, s.length > 9 ? 100 : 130, PAL.aksen, a); } }
      _tandai(sp, t); ctx.restore(); _cahaya(sp, t); ctx.restore(); judulAtas(sp, t); _sumber(sp, t); _reaksi(sp, t); _pip(sp, t); _efekAtas(sp, t); }; });
  _bsAsli();
  SC.forEach((s, i) => { const sp = spek[i]; sp._a = s.a; sp._b = s.b; if (sp.fokus) { s.fx = sp.fokus[0]; s.fy = sp.fokus[1]; } });
  spek.forEach(sp => { if (sp.kata) for (const k of Object.keys(sp.kata)) CAM_PUNCH.push([wkt(k, sp), .08]); if (sp.pakai === 'cap') CAM_PUNCH.push([wkt(sp.pada, sp), .06]); });
  _SPEK_AKTIF = spek; buildCues();
  if (!GAYA._transAsli) { GAYA._transAsli = GAYA.trans; GAYA.trans = (k, lama, t) => { const sp = _SPEK_AKTIF.find(x => t >= x._a && t < x._b); return sp && TRANSISI[sp.transisi] ? TRANSISI[sp.transisi](k, lama) : GAYA._transAsli(k, lama, t); }; }
};
let _SPEK_AKTIF = [];
window.cues = () => {
  const B = SFX_BAWAAN, cc = (t, [f, g]) => c(t, f, g);
  _SPEK_AKTIF.forEach((sp, i) => { if (sp.sfx === false) return; const tp = sp.pakai;
    if (i > 0 && tp !== 'akhir') cc(sp._a, B.pindah);
    if (sp.kata) for (const k of Object.keys(sp.kata)) cc(wkt(k, sp), B.kata);
    if (tp === 'daftar') sp.item.map(_item).forEach((it, j) => cc(it.pada ? wkt(it.pada, sp) : sp.pada ? wkt(sp.pada, sp) + j * .7 : sp._a + .4 + j * .7, B.muncul));
    if (tp === 'pilihan') (sp.pilihan || []).forEach((_, j) => cc(wkt(sp.pada, sp) + j * .5, B.muncul));
    if (['langkah', 'ikon', 'gambar', 'tanya'].includes(tp) && (tp !== 'tanya' || sp.ikon)) cc(wkt(sp.pada, sp), B.muncul);
    if (tp === 'angka') cc(wkt(sp.pada, sp), B.angka);
    if (tp === 'banding') cc(wkt(sp.pada, sp) + .3, B.vs);
    if (tp === 'banding' && sp.pemenang && sp.pilihPada) cc(wkt(sp.pilihPada, sp), B.benar);
    if (tp === 'cap') cc(wkt(sp.pada, sp), ['benar', 'fakta'].includes(sp.jenis) ? B.benar : B.salah);
    if (tp === 'nama-akun') cc(_stempel(sp), B.nama);
    if (tp === 'akhir') cc(sp._a, B.penutup);
    if (tp === 'kuis') { (sp.pilihan || []).forEach((_, j) => cc(wkt(sp.pada ?? .3, sp) + j * .35, B.muncul)); cc(wkt(sp.jawabPada ?? 3.5, sp), B.benar); }
    if (tp === 'dialog') (sp.bicara || []).forEach((b, j) => cc(_muncul(sp, b, j, 1.6, .4), B.muncul));
    if (tp === 'galeri') sp.item.map(_item).forEach((it, j) => cc(_muncul(sp, it, j, .6), B.muncul));
    if (tp === 'cari') { const L0 = (sp.ketik || 'kenapa langit biru').length / (sp.laju ?? 14) + .3; (sp.saran || []).forEach((_, j) => cc(wkt(sp.pada ?? .2, sp) + L0 + j * .3, B.muncul)); }
    if (tp === 'tebak-gambar') cc(wkt(sp.bukaPada ?? 3, sp), B.benar);
    if (tp === 'bagaimana-jika') (sp.akibat || []).map(_item).forEach((it, j) => cc(wkt(it.pada ?? 1.2 + j * .9, sp) + .3, B.muncul));
    if (tp === 'rekor' && sp.nilai != null) cc(wkt(sp.pada ?? .2, sp) + .5, B.angka);
    if (tp === 'polling') cc(wkt(sp.hasilPada ?? 2.4, sp), B.benar);
    if (tp === 'termometer') cc(wkt(sp.pada ?? .3, sp) + .3, B.angka);
    if (tp === 'balas-komentar') { cc(wkt(sp.pada ?? .1, sp), B.muncul); if (sp.jawab) cc(wkt(sp.jawabPada ?? 1.4, sp), B.muncul); }
    if (tp === 'profil') (sp.data || []).slice(0, 5).forEach((_, j) => cc(wkt(sp.pada ?? .2, sp) + .5 + j * .35, B.muncul));
    if (tp === 'geser-kartu') { const K = sp._kartu || [], t0 = wkt(sp.pada ?? .3, sp), per = Math.max(.9, (sp._b - t0 - .6) / Math.max(1, K.length)); K.forEach((k, j) => cc((k.pada != null ? wkt(k.pada, sp) : t0 + (j + 1) * per - .3) + .05, k.benar ? B.benar : B.salah)); }
    if (tp === 'rumus') (sp._rumus || []).forEach((r, j, R) => cc(wkt(sp.pada ?? .3, sp) + j * (sp.jeda ?? .55), j === R.length - 1 ? B.benar : B.muncul));
    if (tp === 'alur') { cc(wkt(sp.pada ?? .2, sp) + .6, B.muncul); cc(wkt(sp.pada ?? .2, sp) + 1.1, B.muncul); if (sp.pilih && sp.pilihPada) cc(wkt(sp.pilihPada, sp), B.benar); }
    if (tp === 'kotak-misteri') cc(wkt(sp.bukaPada ?? 2.5, sp), B.benar);
    if (tp === 'struk') cc(wkt(sp.pada ?? .2, sp) + .5 + (sp.item || []).length * .2, B.angka);
    if (tp === 'tinggi') (sp.item || []).slice(0, 4).forEach((_, j) => cc(wkt(sp.pada ?? .3, sp) + j * .5, B.muncul));
    if (tp === 'peringatan') cc(wkt(sp.pada ?? .1, sp) + .15, B.salah);
    if (tp === 'resep') { (sp._bahan || []).forEach((_, j) => cc(wkt(sp.pada ?? .3, sp) + j * (sp.jeda ?? .9) + .8, B.muncul)); if (sp._hasil) cc(wkt(sp.hasilPada ?? .3 + (sp._bahan || []).length * (sp.jeda ?? .9) + .5, sp), B.benar); }
    if (tp === 'baterai') cc(wkt(sp.pada ?? .3, sp) + .3, B.angka);
    if (tp === 'jam-maju') c(wkt(sp.pada ?? .2, sp) + .4, 'saya:alat_jam_tik_tok.wav', .5);
    if (tp === 'kalender-sobek') { const N = Math.max(1, sp.jumlah ?? 7), t0 = wkt(sp.pada ?? .3, sp), d = Math.min(sp._b - t0 - .9, N * .5) / Math.max(1, N - 1); for (let j = 1; j < Math.min(N, 8); j++) c(t0 + .4 + j * d, 'bersama:kertas-sobek.wav', .35); }
    if (tp === 'celengan') { const N = Math.min(12, sp.jumlah ?? 6), t0 = wkt(sp.pada ?? .3, sp), per = Math.min(.6, (sp._b - t0 - 1.5) / N); for (let j = 0; j < N; j++) c(t0 + .4 + j * per + .45, 'kit:money/money-coin-drop.wav', .4); }
    if (tp === 'gelas') { const N = Math.min(8, sp.jumlah ?? 8), isi = Math.min(N, sp.isi ?? N), t0 = wkt(sp.pada ?? .3, sp), per = Math.min(.5, (sp._b - t0 - 1.5) / Math.max(1, isi)); for (let j = 0; j < isi; j++) cc(t0 + .4 + j * per + per * .9, B.muncul); }
    if (tp === 'dadu') { c(wkt(sp.pada ?? .2, sp), 'bebas:54-casino-sound-effects-cards-dice-chips/' + (sp.mode === 'koin' ? 'chip-lay-1.mp3' : 'dice-shake-1.mp3'), .5); cc(wkt(sp.berhentiPada ?? 2.2, sp), B.benar); }
    if (tp === 'senter') cc(wkt(sp.ketemuPada ?? 3, sp), B.benar);
    if (tp === 'langkah-kaki') cc(wkt(sp.pada ?? .2, sp) + .2, B.angka);
    if (tp === 'detak') c(wkt(sp.pada ?? .1, sp) + .2, 'saya:tubuh_detak_jantung.wav', .5);
    if (tp === 'memuat') { const t0 = wkt(sp.pada ?? .2, sp), dur = Math.min(sp._b - t0 - 1.3, 3.2); c(t0 + .3, 'kit:digital/digital-process-subtle.wav', .35); cc(t0 + dur + .1, B.benar); }
    if (tp === 'eksperimen') { const t0 = wkt(sp.pada ?? .2, sp); c(t0 + .6, 'saya:laut_gelembung_naik.wav', .35); c(t0 + 1.7, 'saya:laut_gelembung_naik.wav', .35); cc(wkt(sp.reaksiPada ?? 3, sp), B.benar); c(wkt(sp.reaksiPada ?? 3, sp) + .2, 'saya:tubuh_gelembung_pop.wav', .4); }
    if (tp === 'tumbuh') { const t0 = wkt(sp.pada ?? .2, sp), n = (sp.tahap || [1, 2, 3, 4, 5]).length, d = Math.max(1.5, sp._b - t0 - .8) - .3; for (let j = 1; j < n; j++) cc(t0 + .3 + d * (j - .5) / (n - 1), B.muncul); }
    if (tp === 'lampu-lalin') { const U = sp.urutan || [1, 2, 3], t0 = wkt(sp.pada ?? .2, sp), d = (sp._b - t0) / U.length; U.forEach((u, j) => cc(u.pada != null ? wkt(u.pada, sp) : t0 + j * d, B.muncul)); }
    if (tp === 'peta-harta') cc(wkt(sp.pada ?? .2, sp) + 3.1, B.benar);
    if (tp === 'luncur') { const tl = wkt(sp.luncurPada ?? 3, sp); if (sp.hitung !== false) for (let j = 3; j >= 1; j--) if (tl - j > sp._a + .3) cc(tl - j, B.muncul); c(tl - .4, 'kit:risers-and-fallers/riser-1s-soft.wav', .5); c(tl + .2, 'kit:whooshes/whoosh-fast-soft.wav', .6); }
    if (tp === 'ekspektasi') c(wkt(sp.realitaPada ?? 2.2, sp), 'saya:musik_piringan_tergores.wav', .6);
    if (tp === 'surat') c(wkt(sp.bukaPada ?? 1, sp), 'bersama:kertas-lepas.wav', .5);
    if (tp === 'podium') { const t0 = wkt(sp.pada ?? .2, sp); [0, 1].forEach(j => cc(t0 + j * .7, B.muncul)); cc(t0 + 1.4, B.benar); c(t0 + 1.8, 'kit:celebration/celebration-applause-small.wav', .4); }
    if (tp === 'jepret') c(wkt(sp.jepretPada ?? 1.4, sp), 'saya:alat_kamera_rana_blitz.wav', .5);
    if (tp === 'stopwatch') { const t0 = wkt(sp.pada ?? .3, sp), L = sp.lama ?? Math.min(sp.detik ?? 10, 3); c(t0 + .3, 'saya:alat_jam_tik_tok.wav', .4); cc(t0 + .3 + L, B.benar); }
    if (tp === 'skor') { const R = sp.ronde || [[1, 0], [0, 1], [1, 0]], t0 = wkt(sp.pada ?? .2, sp), d = Math.max(.8, (_durA(sp, sp.pada ?? .2) - .8) / R.length); R.forEach((_, j) => cc(t0 + .7 + j * d, B.angka)); c(t0 + .7 + R.length * d, 'kit:celebration/celebration-applause-small.wav', .4); }
    if (tp === 'tantangan') { const N = Math.min(14, sp.hari ?? 7), S = Math.min(N, sp.selesai ?? N), t0 = wkt(sp.pada ?? .2, sp), d = Math.max(.25, Math.min(.6, (_durA(sp, sp.pada ?? .2) - 1.4) / Math.max(1, S))); for (let j = 0; j < S; j++) cc(t0 + .5 + j * d, B.muncul); }
    if (tp === 'pov') c(wkt(sp.pada ?? .1, sp) + .1, 'saya:alat_kamera_rana_blitz.wav', .35);
    if (tp === 'wawancara') { cc(wkt(sp.pada ?? .1, sp) + .5, B.muncul); if (sp.jawab) cc(wkt(sp.jawabPada ?? 1.6, sp), B.muncul); }
    if (tp === 'jadwal-hari') { [0, 1, 2].forEach(j => cc(wkt(sp.pada ?? .2, sp) + j * .3, B.muncul)); if (sp.sorot != null) cc(wkt(sp.sorotPada ?? 2, sp), B.benar); }
    if (tp === 'level') { const n = (sp.level || [1, 2, 3]).length, akt = Math.min(n, sp.aktif ?? n), t0 = wkt(sp.pada ?? .2, sp), d = Math.max(.6, (_durA(sp, sp.pada ?? .2) - 1) / akt); for (let j = 1; j < akt; j++) c(t0 + .6 + j * d, 'kit:money/money-coin-drop.wav', .4); }
    if (tp === 'benar-salah') { const tj = wkt(sp.jawabPada ?? 3.4, sp); c(wkt(sp.pada ?? .1, sp) + .6, 'saya:alat_jam_tik_tok.wav', .4); cc(tj, sp.benar !== false ? B.benar : B.salah); }
    if (tp === 'kantong') (sp.kantong || [1, 2, 3]).slice(0, 4).forEach((_, j) => c(wkt(sp.pada ?? .2, sp) + .7 + j * .35, 'kit:money/money-coin-drop.wav', .35));
    if (tp === 'kamus') c(wkt(sp.pada ?? .2, sp) + .1, 'bersama:kertas-lepas.wav', .4);
    if (tp === 'kenapa') { (sp.tanya || [1, 2, 3]).forEach((_, j) => cc(wkt(sp.pada ?? .1, sp) + .4 + j * .9, B.muncul)); if (sp.jawab) cc(wkt(sp.jawabPada ?? .6 + (sp.tanya || [1, 2, 3]).length * .9, sp), B.benar); }
    if (tp === 'khas') { const j = sp.jenis || window.GAYA_AKTIF, t0 = wkt(sp.pada ?? 0, sp);
      if (j === 'pop-art') cc(t0 + .15, B.kata); else if (j === 'pixel') [.9, 1.65, 2.4].forEach(d => c(t0 + d, 'kit:money/money-coin-drop.wav', .4)); else if (j === 'terminal') c(t0 + .2, 'kit:digital/digital-process-subtle.wav', .35);
      else if (j === 'neon') c(t0 + .55, 'kit:digital/digital-process-clear.wav', .3); else if (j === 'retro-80an') c(t0 + .4, 'kit:risers-and-fallers/riser-1s-soft.wav', .4); else cc(t0 + .5, B.muncul); }
    for (const [w, n] of _efekDaftar(sp)) if (SFX_EFEK[n]) cc(w, SFX_EFEK[n]);
    if (Array.isArray(sp.sfx)) sp.sfx.forEach(([w, f, g = .5]) => c(wkt(w, sp), f, g)); });
  if (window.cuesTambahan) window.cuesTambahan();
};
