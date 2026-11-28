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
function ADEGAN(list) {
  _SPEK.length = 0; list.forEach(s => _SPEK.push(s));
  for (const s of list) for (const src of [s.src, ...(s.item || []).map(i => i && i.src)].filter(Boolean)) if (!_GBR[src]) {
    const im = new Image(); _GBR[src] = im; _IMG_JANJI.push(new Promise(r => { im.onload = r; im.onerror = () => { console.log('gambar tidak ada: ' + src); r(); }; }));
    im.src = /^(\.|\/|https?:|data:)/.test(src) ? src : '../../' + src; }
  window.ready = window.ready.then(() => Promise.all(_IMG_JANJI)).then(() => true);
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
  tag(s, 540, sp.judulY ?? 330, sp.judulUk ?? (n < 20 ? 84 : n < 32 ? 70 : n < 48 ? 60 : 52), { age: a, maxW: 900 }); }
const POSISI = { bawah: [540, 1335, 18], kiri: [230, 1335, 17], kanan: [850, 1335, 17], tengah: [540, 1260, 30] };
const POSISI_ORANG = { bawah: [250, 1610, 18], kiri: [250, 1610, 18], kanan: [830, 1610, 18], tengah: [540, 1630, 26] };   // tokoh orang (tokoh.js): tinggi = u×30
const ORANG = () => typeof TOKOH_ORANG !== 'undefined' && TOKOH_ORANG.siap;
const TANDA = { '!': '!', '?': '?', 'idea': 'idea', '*': 'sparkle', '~': 'notes', ';': 'sweat', '<3': 'heart', 'z': 'zzz' };
function tokoh(sp, t, bawaan = 'bawah', o = {}) {
  if (sp.adriy === false) return; const [v, a] = pilih(sp.adriy ?? 'curious', t);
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
// nama-akun: stempel "Adriy.Project" + Adriy gembira (aturan §10). pada = saat stempel (bawaan: akhir kalimat pertama adegan - 0,15)
const _stempel = sp => sp.pada ? wkt(sp.pada, sp) : sp._ids.length > 1 ? LN[sp._ids[0]].t1 - .15 : LN[sp._ids[0]].t0 + .6;   // 1 kalimat: stempel cepat supaya tampil ≥ 2 s
TEMPLAT['nama-akun'] = { posisi: 'tengah', gambar(sp, t) { brandStamp(540, 620, t - _stempel(sp), TL.duration); },
  adriy: (sp, t) => { const st = _stempel(sp); return t < st ? 'curious' : { muka: 'happy', arms: [.6, 1.45 + .1 * Math.sin(T * 8)] }; } };
// kustom: gambar sendiri. gambar(t, a, sp) dengan a = umur sejak adegan mulai. Semua fungsi dasar.js/ikon() bisa dipakai
TEMPLAT.kustom = { gambar(sp, t) { sp.gambar(t, t - sp._a, sp); } };
// akhir: kartu penutup "Stay Curious, World!" (digambar dasar.js pada kalimat 'z')
TEMPLAT.akhir = { gambar() {}, tanpaTokoh: true };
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
    S[sp._nama] = t => { _ADG.sc = sp; tp.gambar(sp, t);
      if (!tp.tanpaTokoh) { if (tp.adriy && sp.adriy == null) { const v = tp.adriy(sp, t); tokoh({ ...sp, adriy: v }, t, tp.posisi, { poseBawaan: tp.pose }); } else tokoh(sp, t, tp.posisi, { poseBawaan: tp.pose }); }
      if (sp.kata) for (const [k, s] of Object.entries(sp.kata)) { const a = t - wkt(k, sp); if (a > 0 && a < 2.2) { gelombang(540, 700, a, 3, PAL.aksen); kataBesar(s, 540, 700, s.length > 9 ? 100 : 130, PAL.aksen, a); } }
      judulAtas(sp, t); }; });
  _bsAsli();
  SC.forEach((s, i) => { const sp = spek[i]; sp._a = s.a; sp._b = s.b; if (sp.fokus) { s.fx = sp.fokus[0]; s.fy = sp.fokus[1]; } });
  spek.forEach(sp => { if (sp.kata) for (const k of Object.keys(sp.kata)) CAM_PUNCH.push([wkt(k, sp), .08]); if (sp.pakai === 'cap') CAM_PUNCH.push([wkt(sp.pada, sp), .06]); });
  _SPEK_AKTIF = spek; buildCues();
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
    if (Array.isArray(sp.sfx)) sp.sfx.forEach(([w, f, g = .5]) => c(wkt(w, sp), f, g)); });
  if (window.cuesTambahan) window.cuesTambahan();
};
