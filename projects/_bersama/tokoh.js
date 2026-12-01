// TOKOH ORANG ADRIY (pengganti burung hantu). Muat SETELAH dasar.js dan tokoh_peta.js:
//   <script src="../_bersama/tokoh_peta.js"></script><script src="../_bersama/tokoh.js"></script>
// Setelah dimuat, adriy()/clawd() menggambar orang ADRIY dari aset PNG (projects/karakter/aset, ambil: bash projects/karakter/ambil_aset.sh).
// Outfit: pakaiTokoh('lab') → santai (bawaan), travel, arkeolog, formal, angkasa, penyelam, lab.
// Pose dipilih dari muka (kaget, senang, …) atau langsung: adriy(x, y, u, { pose: 'jelaskan' }).
// Pose: netral sapa jelaskan tunjuk angkat jalan kaget pikir pegang sentuh lihat ajak senang tanya banding rayakan simpulkan tunjukkan
// Tinggi tokoh = u × 30 px (u 18 ≈ 540 px). Outfit ADRIY TIDAK pernah dicerminkan (ada tulisan ADRIY di baju).
// Outfit arfiy (bolehCermin): pose menunjuk otomatis dicerminkan agar menunjuk ke tengah layar; paksa dengan { cermin: true/false }.
const TOKOH_ORANG = {
  outfit: 'santai', dasar: window.TOKOH_DASAR || '../karakter/aset/', img: {}, siluet: {}, siap: false,
  MUKA: { neutral: 'netral', curious: 'pikir', happy: 'senang', laugh: 'rayakan', worried: 'tanya', sad: 'tanya', surprised: 'kaget', shock: 'kaget',
    sleepy: 'netral', squint: 'pikir', star: 'rayakan', angry: 'tanya' },
  TANDA: { '?': 'tanya', idea: 'simpulkan', '!': 'kaget', sparkle: 'senang', heart: 'senang' },
  peta() { const p = TOKOH_PETA[this.outfit]; if (!p) throw new Error('outfit tidak ada: ' + this.outfit + '. Pilihan: ' + Object.keys(TOKOH_PETA).join(', ')); return p; },
  async muat() {
    const P = this.peta(), daftar = [...Object.values(P.penuh).map(v => v[0]), ...Object.values(P.penuh.jalan || []), ...Object.values(P.dekat).map(v => v[0]), ...(P.bicara || []), ...(P.kedip ? [P.kedip] : [])];
    const gagal = [];
    await Promise.all(daftar.map(([f]) => this.img[f] ? null : new Promise(r => { const im = new Image(); im.onload = () => { this.img[f] = im; this.siluet[f] = this._siluet(im); r(); }; im.onerror = () => { gagal.push(f); r(); }; im.src = this.dasar + f; })));
    if (gagal.length) throw new Error(`Aset tokoh ADRIY tidak ditemukan (${gagal.length} file, mis. ${this.dasar + gagal[0]}). Jalankan: bash projects/karakter/ambil_aset.sh`);
    this.siap = true;
  },
  // stiker siap pakai (dibuat SEKALI per pose): garis tepi putih + bayangan lembut + gambar. PAD = tepi tambahan di setiap sisi
  PAD: 40,
  _siluet(im) { const sil = document.createElement('canvas'); sil.width = im.width; sil.height = im.height; const q = sil.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#FFFFFF'; q.fillRect(0, 0, sil.width, sil.height);
    const P = this.PAD, c = document.createElement('canvas'); c.width = im.width + 2 * P; c.height = im.height + 2 * P; const z = c.getContext('2d'), t = 8;
    z.save(); z.shadowColor = 'rgba(0,0,0,0.25)'; z.shadowBlur = 18; z.shadowOffsetY = 7; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; z.drawImage(sil, P + Math.cos(a) * t, P + Math.sin(a) * t); } z.restore();
    z.drawImage(im, P, P); return c; },
  pilihPose(o) {
    if (o.pose) return o.pose; const F = o.face || 'neutral';
    if (o.arms && o.arms[1] > 1.2) return F === 'happy' || F === 'laugh' ? 'rayakan' : 'angkat';
    if (o.mark && this.TANDA[o.mark] && !['surprised', 'shock', 'happy', 'laugh'].includes(F)) return this.TANDA[o.mark];
    const M = this.peta().muka || {}; return M[F] || this.MUKA[F] || 'netral';
  },
  // gambar badan penuh; (x, y) = titik kaki
  gambar(x, y, u, o = {}) {
    const PT = this.peta(), P = PT.penuh, nama = this.pilihPose(o), var_ = P[nama] || P.netral || Object.values(P)[0];
    // cermin: hanya outfit tanpa tulisan (bolehCermin). Otomatis bila arah tunjuk pose menjauhi tengah layar; o.cermin true/false memaksa
    const arah = (PT.arah || {})[nama], cermin = PT.bolehCermin && (o.cermin ?? ((arah === 'kiri' && x < 540) || (arah === 'kanan' && x > 540)));
    const [f, w, h, rowH] = nama === 'jalan' ? var_[Math.floor(T * 6) % var_.length] : var_[0], im = this.img[f]; if (!im) return;
    const tinggi = u * 30, s = tinggi / rowH, dw = w * s, dh = h * s, sq = o.sq || 0, napas = 1 + .008 * Math.sin(T * 2.6 + x * .01);
    ctx.save(); ctx.translate(x, y + (o.dy || 0) * u);
    ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.beginPath(); ctx.ellipse(0, 0, dw * .42, tinggi * .025, 0, 0, TAU); ctx.fill();   // bayangan kaki
    ctx.scale((1 + sq * .35) * (cermin ? -1 : 1), (1 - sq * .45) * napas);
    const st = this.siluet[f], pd = this.PAD * s; ctx.drawImage(st, -dw / 2 - pd, -dh - pd, dw + 2 * pd, dh + 2 * pd); ctx.restore();
    if (o.mark) mark(o.mark, x + (x < 540 ? -1 : 1) * tinggi * .2, y - tinggi * .93 + (o.dy || 0) * u, u * 1.5, o.markAge ?? 1);
  },
  // close-up setengah badan: (x, yBawah) = tengah bawah gambar, lebar px. o.bicara = mulut bergerak (bentuk mulut asli bila ada, selain itu angguk + ganti pose)
  dekat(x, yb, lebar, pose = 'jelaskan', o = {}) {
    const P = this.peta(), Dk = P.dekat; let v = (Dk[pose] || Dk.jelaskan || Dk.netral || Object.values(Dk)[0])[0];
    if (o.bicara && P.bicara && P.bicara.length && (pose === 'jelaskan' || pose === 'netral' || pose === 'sapa')) v = P.bicara[Math.floor(T * 9) % P.bicara.length];
    else if (o.bicara && Math.floor(T * 3) % 2 && Dk.netral && pose === 'jelaskan') v = Dk.netral[0];
    if (!o.bicara && P.kedip && ((T + x * .01) % 3.6) < .12 && (pose === 'netral' || pose === 'jelaskan')) v = P.kedip;
    const [f, w, h] = v, st = this.siluet[f]; if (!st) return; const s = lebar / w, angguk = o.bicara ? Math.abs(Math.sin(T * 7)) * lebar * .006 : Math.sin(T * 1.6) * lebar * .004, pd = this.PAD * s;
    ctx.drawImage(st, x - lebar / 2 - pd, yb - h * s - pd + angguk, lebar + 2 * pd, h * s + 2 * pd); },
  // wajah dalam lingkaran (untuk lencana nama channel)
  wajah(cx, cy, r) { const P = this.peta().dekat, v = (P.netral || P.sapa || Object.values(P)[0])[0], im = v && this.img[v[0]]; if (!im) return false;
    const s = (r * 2.3) / im.width; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.clip();
    ctx.drawImage(im, cx - im.width * s * .5, cy - im.height * s * .3, im.width * s, im.height * s); ctx.restore(); return true; },
};
function pakaiTokoh(outfit) { TOKOH_ORANG.outfit = outfit; TOKOH_ORANG.peta(); }
window.ready = window.ready.then(() => TOKOH_ORANG.muat()).then(() => true);
