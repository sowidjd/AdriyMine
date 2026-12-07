// TAMPILAN LAYAR (HUD) episode 04 ke atas, digambar di atas gambar 3D, plus sisipan layar HP, koran, dan kartu pilihan A/B.
// Di shots.js: hud: { tawaran: 100000000, jam: 3501 (detik tersisa), cap: 'DITOLAK', capT: 0.3 } atau hud: false (sembunyikan).
// tawaran & jam terbawa ke shot berikutnya; jam terus berdetak. Area aman TikTok: atas >= 200 px, kanan <= 950 px.
const W = 1080, H = 1920, INK = '#111';
const ez = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
const rp = (n) => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const dua = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');
function kotak(g, x, y, w, h, r, isi, garis = INK, lw = 6) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = isi; g.fill(); g.lineWidth = lw; g.strokeStyle = garis; g.stroke(); }
function tulis(g, s, x, y, size, warna, { w = 900, align = 'center', garis = 0, font = 'Inter, sans-serif' } = {}) {
  g.font = `${w} ${size}px ${font}`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (garis) { g.lineWidth = garis; g.strokeStyle = INK; g.strokeText(s, x, y); }
  g.fillStyle = warna; g.fillText(s, x, y);
}
function pas(g, s, size, maks, w = 900) { g.font = `${w} ${size}px Inter, sans-serif`; const l = g.measureText(s).width; return l > maks ? size * maks / l : size; }

// ---------- HUD di atas adegan ----------
// st = { tawaran, tawaranLama, tawaranT (detik sejak tawaran berubah), jam (detik tersisa saat ini), cap, capT, t }
export function drawHUD(g, st) {
  const { t } = st;
  if (st.tawaran != null) {   // kotak TAWARAN TERTINGGI (kiri atas)
    const naik = st.tawaranT != null && st.tawaranT < 0.9, e = naik ? ez(st.tawaranT / 0.7) : 1;
    const nilai = naik ? (st.tawaranLama || 0) + (st.tawaran - (st.tawaranLama || 0)) * e : st.tawaran;
    const s = naik ? 1 + 0.12 * Math.sin(Math.min(1, st.tawaranT / 0.35) * Math.PI) : 1;
    g.save(); g.translate(60, 236); g.scale(s, s);
    kotak(g, 0, 0, 560, 156, 22, 'rgba(14,14,18,0.86)', '#f5c542', 5);
    kotak(g, 22, -24, 380, 50, 25, '#f5c542', INK, 5);
    tulis(g, 'TAWARAN TERTINGGI', 212, 2, 30, INK, { w: 900 });
    const teks = rp(nilai); tulis(g, teks, 280, 94, pas(g, teks, 72, 510), naik ? '#7dff8a' : '#ffffff', { w: 900 });
    if (naik && st.tawaranT < 0.7) { g.globalAlpha = 1 - st.tawaranT / 0.7; tulis(g, '▲ NAIK!', 470, -2, 30, '#7dff8a', { garis: 8 }); }
    g.restore();
  }
  if (st.jam != null) {       // jam hitung mundur (kanan atas)
    const sisa = Math.max(0, st.jam), kritis = sisa <= 60, kedip = kritis && (t % 1) < 0.5;
    g.save(); g.translate(650, 236);
    kotak(g, 0, 0, 330, 156, 22, kritis ? (kedip ? 'rgba(150,10,20,0.92)' : 'rgba(60,6,10,0.9)') : 'rgba(14,14,18,0.86)', '#ff4a4a', 5);
    tulis(g, '⏰ MENUJU JAM 5 SORE', 165, 36, 26, '#ffb3b3', { w: 800 });
    const s = `${dua(sisa / 3600)}:${dua((sisa % 3600) / 60)}:${dua(sisa % 60)}`;
    tulis(g, s, 165, 102, 66, '#ff5a5a', { w: 900, font: 'DejaVu Sans Mono, monospace' });
    g.restore();
  }
  if (st.cap && st.capT != null && t >= st.capT) {   // cap stempel menghantam layar
    const u = t - st.capT, e = Math.min(1, u / 0.16), s = 2.4 - 1.4 * e;
    const warna = st.capWarna || '#e0202e';
    g.save(); g.translate(540 + (u < 0.3 ? Math.sin(u * 90) * 10 * (1 - u / 0.3) : 0), 820); g.rotate(-0.17); g.scale(s, s); g.globalAlpha = Math.min(1, e * 1.3);
    g.font = '900 150px Inter, sans-serif'; const lw = g.measureText(st.cap).width + 90;
    g.lineWidth = 16; g.strokeStyle = warna; g.beginPath(); g.roundRect(-lw / 2, -110, lw, 220, 26); g.stroke();
    g.lineWidth = 6; g.beginPath(); g.roundRect(-lw / 2 + 18, -92, lw - 36, 184, 16); g.stroke();
    tulis(g, st.cap, 0, 8, 150, warna, { w: 900 });
    g.globalCompositeOperation = 'destination-out';   // tekstur tinta stempel (bintik bolong)
    let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(0,0,0,${0.2 + rnd() * 0.5})`; g.beginPath(); g.arc((rnd() - 0.5) * lw, (rnd() - 0.5) * 220, 1.5 + rnd() * 3.5, 0, 7); g.fill(); }
    g.restore();
  }
}

// keadaan HUD untuk shot idx pada detik t: membaca shot-shot sebelumnya (tawaran & jam terbawa)
export function hudState(SHOTS, TL, idx, t) {
  const S = SHOTS[idx]; if (S.hud === false || S.sisipan) return null;
  const st = { t }; let ada = false;
  for (let i = 0; i <= idx; i++) {
    const h = SHOTS[i].hud; if (h === false || !h) continue;
    const t0 = TL.shots[i].start, now = TL.shots[idx].start + t;
    if (h.tawaran != null) { st.tawaranLama = st.tawaran; st.tawaran = h.tawaran; st.tawaranT = i === idx ? t : null; ada = true; }
    if (h.jam != null) { st.jam = h.jam - (now - t0); ada = true; }
    if (h.sembunyi) { st.tawaran = st.jam = st.tawaranLama = null; }
    if (i === idx && h.cap) { st.cap = h.cap; st.capT = h.capT ?? 0.25; st.capWarna = h.capWarna; ada = true; }
  }
  if (st.tawaranT != null && st.tawaranLama === st.tawaran) st.tawaranT = null;
  return ada ? st : null;
}

// ================= SISIPAN (layar penuh) =================
function latarGelap(g) { const r = g.createRadialGradient(540, 900, 60, 540, 960, 1250); r.addColorStop(0, '#2b2f3a'); r.addColorStop(1, '#07080b'); g.fillStyle = r; g.fillRect(0, 0, W, H); }
// HP di tangan: badan, layar (dipanggil isi(g, x, y, w, h) dengan klip), jari
function hp(g, t, isi, { getar = false } = {}) {
  latarGelap(g);
  const x = 250, y = 330, w = 580, h = 1180, gx = getar ? Math.sin(t * 70) * 6 : 0;
  g.save(); g.translate(gx, 0);
  g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.ellipse(560, 1580, 360, 60, 0, 0, 7); g.fill();          // bayangan
  kotak(g, x - 22, y - 22, w + 44, h + 44, 80, '#1b1d22', INK, 8);
  g.save(); g.beginPath(); g.roundRect(x, y, w, h, 60); g.clip(); isi(g, x, y, w, h); g.restore();
  kotak(g, x + w / 2 - 70, y + 16, 140, 34, 17, '#000', '#000', 1);                                  // poni kamera
  g.restore();
}
function batangStatus(g, x, y, w, persen, putih = true) {
  const c = putih ? '#fff' : '#111'; tulis(g, '17:00', x + 40, y + 34, 26, c, { w: 700, align: 'left' });
  g.lineWidth = 3; g.strokeStyle = c; g.strokeRect(x + w - 92, y + 22, 50, 24); g.fillStyle = persen < 15 ? '#ff3b30' : '#34c759'; g.fillRect(x + w - 89, y + 25, 44 * persen / 100, 18);
  g.fillStyle = c; g.fillRect(x + w - 40, y + 29, 5, 10);
}
function mejaKayu(g, c = '#8a5a36') { g.fillStyle = c; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(40,20,10,0.25)'; g.lineWidth = 5; for (let y = 60; y < H; y += 150) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(300, y + 20, 700, y - 20, W, y + 10); g.stroke(); } const v = g.createRadialGradient(540, 960, 400, 540, 960, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.5)'); g.fillStyle = v; g.fillRect(0, 0, W, H); }
const LAYAR = {
  // ---- sisipan EXTREME CLOSE-UP benda (SUTRADARA.md §5): latar meja kayu/dinding, garis tebal ----
  kontrak: (g, t, dur, S, tanpaPena) => {   // pena di atas kontrak, tangan gemetar mendekat lalu berhenti
    mejaKayu(g);
    g.save(); g.translate(540, 980); g.rotate(-0.05);
    kotak(g, -400, -620, 800, 1180, 14, '#fbf7ec', INK, 8);
    tulis(g, 'SURAT PERJANJIAN', 0, -530, 56, INK); tulis(g, 'JUAL BELI KUCING', 0, -465, 44, '#444');
    g.fillStyle = '#bdb6a6'; for (let i = 0; i < 9; i++) g.fillRect(-330, -380 + i * 52, 660 - (i % 3) * 120, 14);
    tulis(g, 'HARGA: Rp1.000.000.000', 0, 150, 52, '#b3121f'); tulis(g, 'Diserahkan sebelum pukul 17.00', 0, 220, 34, '#333', { w: 700 });
    g.strokeStyle = INK; g.lineWidth = 4; g.setLineDash([14, 10]); g.beginPath(); g.moveTo(-300, 430); g.lineTo(40, 430); g.stroke(); g.setLineDash([]);
    tulis(g, 'Penjual', -130, 470, 30, '#555', { w: 700 }); tulis(g, 'x', -320, 410, 40, '#b3121f');
    g.restore(); if (tanpaPena) return;
    const maju = ez(t / 1.6), gm = (1 - ez((t - 1.6) / 1.2)) * 0.6 + 0.4, gx = Math.sin(t * 31) * 7 * gm, gy = Math.cos(t * 27) * 5 * gm;
    g.save(); g.translate(430 + 420 * (1 - maju) + gx, 1405 + 330 * (1 - maju) + gy); g.rotate(-0.75);
    kotak(g, -26, -330, 52, 300, 18, '#1d2a4a', INK, 7); kotak(g, -26, -380, 52, 60, 18, '#c9a64a', INK, 6);
    g.fillStyle = '#c9c9c9'; g.beginPath(); g.moveTo(-22, -30); g.lineTo(22, -30); g.lineTo(0, 30); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.fillStyle = '#f1d7bd'; g.beginPath(); g.ellipse(70, -170, 120, 85, 0.3, 0, 7); g.fill(); g.stroke();   // tangan
    g.beginPath(); g.ellipse(-10, -150, 40, 26, 0.6, 0, 7); g.fill(); g.stroke();
    g.restore();
  },
  // kontrak ditandatangani: pena menulis tanda tangan di garis, lalu cap SAH
  'kontrak-ttd': (g, t, dur) => {
    LAYAR.kontrak(g, 9, dur, null, true);
    const p = Math.max(0, Math.min(1, (t - 0.5) / 1.6));
    g.save(); g.translate(540, 980); g.rotate(-0.05); g.strokeStyle = '#1d2a8a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath();
    const N = 80; let px = -280, py = 420; for (let i = 0; i <= N * p; i++) { const u = i / N; px = -280 + u * 300; py = 420 - Math.sin(u * 19) * 26 * (1 - u * 0.4) - Math.sin(u * 5) * 10; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); g.restore();
    const q = [540 + px * Math.cos(-0.05) - (py) * Math.sin(-0.05), 980 + px * Math.sin(-0.05) + py * Math.cos(-0.05)];
    if (p < 1) { const gx = Math.sin(t * 31) * 5; g.save(); g.translate(q[0] + gx, q[1]); g.rotate(-0.75);
      kotak(g, -26, -330, 52, 300, 18, '#1d2a4a', INK, 7); kotak(g, -26, -380, 52, 60, 18, '#c9a64a', INK, 6);
      g.fillStyle = '#c9c9c9'; g.beginPath(); g.moveTo(-22, -30); g.lineTo(22, -30); g.lineTo(0, 30); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
      g.fillStyle = '#f1d7bd'; g.beginPath(); g.ellipse(70, -170, 120, 85, 0.3, 0, 7); g.fill(); g.stroke(); g.restore(); }
    const c = t - 2.4; if (c > 0) { const e = Math.min(1, c / 0.16), sc = 2.2 - 1.2 * e; g.save(); g.translate(560, 700); g.rotate(-0.2); g.scale(sc, sc); g.globalAlpha = Math.min(1, e * 1.3);
      g.lineWidth = 12; g.strokeStyle = '#e0202e'; g.strokeRect(-200, -80, 400, 160); tulis(g, 'TERJUAL', 0, 6, 100, '#e0202e'); g.restore(); }
  },
  // hasil pilihan penonton Part 1 (tanpa angka palsu: hanya pilihan yang menang)
  'hasil-pilihan': (g, t, dur, S) => {
    const P = S?.hasil || { h: 'A', s: 'TANDA TANGAN', c: '#ff4a5a' };
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#1b1030'); r.addColorStop(1, '#09060f'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    g.globalAlpha = ez(t / 0.3); tulis(g, 'PILIHAN TERBANYAK', 540, 560, 70, '#ffd34a', { garis: 12 }); g.globalAlpha = 1;
    const e = ez((t - 0.25) / 0.35), sc = 1 + 0.25 * (1 - e); if (e > 0) { g.save(); g.translate(540, 860); g.scale(sc, sc); g.globalAlpha = e;
      kotak(g, -430, -150, 860, 300, 50, P.c, INK, 10); kotak(g, -390, -95, 190, 190, 95, '#fff', INK, 8); tulis(g, P.h, -295, 4, 130, P.c); tulis(g, P.s, 110, 4, pas(g, P.s, 86, 560), '#fff', { garis: 12 }); g.restore(); }
    if (t > 0.9) { const e2 = ez((t - 0.9) / 0.3), jp = P.part || 'PART 2'; g.globalAlpha = e2; tulis(g, jp, 540, 1180 + (1 - e2) * 40, pas(g, jp, 170, 950), '#fff', { garis: 18 }); if (P.sub) tulis(g, P.sub, 540, 1330, 64, '#ffd34a', { garis: 10 }); g.globalAlpha = 1; }
  },
  // kertas segitiga dibuka: bukan uang, tapi surat terima kasih Pak Karto
  'pesan-segitiga': (g, t, dur) => {
    mejaKayu(g, '#9a6a44'); const e = ez((t - 0.3) / 1.0);
    g.save(); g.translate(540, 940); g.rotate(-0.04 * (1 - e));
    if (e < 0.5) { const k = 1 - e * 2; g.scale(0.4 + 0.6 * (1 - k), 0.4 + 0.6 * (1 - k)); g.fillStyle = '#f4ecd6'; g.beginPath(); g.moveTo(-260, 160); g.lineTo(260, 160); g.lineTo(0, -240); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
    else { const a = (e - 0.5) * 2; g.globalAlpha = 1; kotak(g, -400, -560, 800, 1060, 10, '#f6efd9', INK, 8);
      g.strokeStyle = 'rgba(120,100,70,0.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-400, -560); g.lineTo(400, 500); g.moveTo(400, -560); g.lineTo(-400, 500); g.stroke();
      g.globalAlpha = a; const pena = (s, y, sz) => tulis(g, s, 0, y, sz, '#1d2a6a', { w: 700, font: '"Comic Sans MS", "DejaVu Sans", cursive' });
      pena('Terima kasih, Nak.', -330, 66); pena('Kamu sudah', -200, 52); pena('mengembalikan', -120, 52); pena('nama baik saya.', -40, 52); pena('— Karto', 120, 56);
      // gambar kucing kecil
      g.lineWidth = 6; g.strokeStyle = '#1d2a6a'; g.beginPath(); g.arc(0, 300, 70, 0, 7); g.moveTo(-60, 260); g.lineTo(-50, 200); g.lineTo(-20, 240); g.moveTo(60, 260); g.lineTo(50, 200); g.lineTo(20, 240); g.stroke();
      g.fillStyle = '#1d2a6a'; g.beginPath(); g.arc(-25, 290, 8, 0, 7); g.arc(25, 290, 8, 0, 7); g.fill(); g.beginPath(); g.arc(0, 315, 22, 0.2, Math.PI - 0.2); g.stroke();
      tulis(g, '♥', 140, 280, 70, '#d9483b'); g.globalAlpha = 1; }
    g.restore();
  },
  // kartu penutup cerita (TAMAT + ajakan komen & follow)
  tamat: (g, t, dur) => {
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#2a1638'); r.addColorStop(1, '#0b0710'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const e = ez(t / 0.5); g.globalAlpha = e; tulis(g, 'TAMAT', 540, 560 + (1 - e) * 40, 190, '#ffd34a', { garis: 20 }); g.globalAlpha = 1;
    if (t > 0.7) { const e2 = ez((t - 0.7) / 0.4); g.globalAlpha = e2; kotak(g, 90, 790, 900, 220, 40, '#fff', INK, 8); tulis(g, '💬 Kucingmu pernah', 540, 860, 60, INK); tulis(g, 'pulang bawa apa?', 540, 945, 60, '#d9483b'); g.globalAlpha = 1; }
    if (t > 1.4) { const p = 1 + 0.05 * Math.sin(t * 7); g.save(); g.translate(540, 1180); g.scale(p, p); kotak(g, -300, -75, 600, 150, 75, '#fe2c55', INK, 8); tulis(g, '➕ FOLLOW', 0, 4, 76, '#fff'); g.restore();
      tulis(g, 'buat cerita berikutnya', 540, 1320, 46, '#fff', { w: 800, garis: 8 }); }
  },
  // Oyen di dalam kandang besi, menatap Nisa (close-up)
  kandang: (g, t, dur) => {
    const r = g.createRadialGradient(540, 900, 80, 540, 960, 1200); r.addColorStop(0, '#c98e6a'); r.addColorStop(1, '#3a2230'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const tutup = ez((t - 0.3) / 0.35), cx = 540, cy = 1060, s = 1 + 0.05 * t / Math.max(dur, 0.1);
    g.save(); g.translate(cx, cy); g.scale(s, s); g.translate(-cx, -cy);
    // Oyen duduk, telinga turun, menatap ke kamera (ke Nisa)
    g.lineWidth = 9; g.strokeStyle = INK; g.fillStyle = '#f0a040';
    g.beginPath(); g.ellipse(cx, cy + 200, 230, 210, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx, cy - 60, 210, 180, 0, 0, 7); g.fill(); g.stroke();
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(cx + k * 150, cy - 160); g.lineTo(cx + k * 250, cy - 170); g.lineTo(cx + k * 180, cy - 80); g.closePath(); g.fill(); g.stroke(); }
    for (const k of [-1, 1]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx + k * 78, cy - 70, 46, 52, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(cx + k * 78, cy - 60, 26, 34, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(cx + k * 78 + 9, cy - 74, 9, 0, 7); g.fill();
      g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(cx + k * 40, cy - 140); g.lineTo(cx + k * 120, cy - 128 + 14); g.stroke(); }
    const air = Math.max(0, Math.min(1, (t - 1.2) / 0.8)); if (air > 0) { g.fillStyle = 'rgba(140,200,255,0.9)'; g.beginPath(); g.ellipse(cx - 92, cy - 10 + air * 30, 10, 16, 0, 0, 7); g.fill(); }
    g.fillStyle = '#e8a0a8'; g.beginPath(); g.moveTo(cx - 16, cy + 4); g.lineTo(cx + 16, cy + 4); g.lineTo(cx, cy + 20); g.closePath(); g.fill(); g.lineWidth = 6; g.stroke();
    g.beginPath(); g.moveTo(cx - 30, cy + 42); g.quadraticCurveTo(cx, cy + 26, cx + 30, cy + 42); g.stroke();
    g.fillStyle = '#d9483b'; g.fillRect(cx - 150, cy + 60, 300, 34); g.strokeRect(cx - 150, cy + 60, 300, 34);   // kalung merah
    g.restore();
    // jeruji kandang (pintu menutup dari kanan)
    g.strokeStyle = '#2a2a30'; g.lineWidth = 26; for (let x = 120; x <= 960; x += 120) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 1700); g.stroke(); }
    g.strokeStyle = '#9aa0aa'; g.lineWidth = 14; for (let x = 120; x <= 960; x += 120) { g.beginPath(); g.moveTo(x, 300); g.lineTo(x, 1700); g.stroke(); }
    g.lineWidth = 30; g.strokeStyle = '#2a2a30'; g.beginPath(); g.moveTo(80, 520); g.lineTo(1000, 520); g.moveTo(80, 1520); g.lineTo(1000, 1520); g.stroke();
    if (tutup < 1) { g.save(); g.translate((1 - tutup) * 0, 0); g.fillStyle = 'rgba(0,0,0,0)'; g.restore(); }
    g.globalAlpha = 1 - tutup; g.fillStyle = '#000'; g.globalAlpha = 0;
  },
  'foto-uang': (g, t) => {   // cetakan foto uang 5.000, nomor seri dilingkari merah
    mejaKayu(g, '#6d5a4a');
    const z = 1 + 0.05 * ez(t / 2.5); g.save(); g.translate(540, 940); g.scale(z, z); g.rotate(0.03);
    kotak(g, -440, -330, 880, 660, 10, '#fff', INK, 8);
    kotak(g, -390, -280, 780, 400, 18, '#c9a274', INK, 6);
    g.fillStyle = '#a7804f'; g.beginPath(); g.ellipse(-180, -80, 110, 130, 0, 0, 7); g.fill();
    tulis(g, '5000', 200, -170, 96, '#6b4a26'); tulis(g, 'LIMA RIBU RUPIAH', 150, -60, 36, '#6b4a26', { w: 800 });
    tulis(g, 'BKP 047291', 200, 60, 44, '#3a2a18', { font: 'monospace' });
    const lingkar = ez((t - 0.6) / 0.7);
    if (lingkar > 0) { g.strokeStyle = '#e0202a'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.ellipse(200, 60, 180, 62, -0.08, -1.2, -1.2 + Math.PI * 2.1 * lingkar); g.stroke(); }
    if (t > 1.3) tulis(g, 'SERI LAMA?!', 0, 220, 64, '#e0202a', { garis: 10 });
    g.restore();
  },
  tagihan: (g, t) => {   // surat tagihan rentenir di meja, tangan Bu Wati memijat
    mejaKayu(g);
    g.save(); g.translate(540, 900); g.rotate(-0.04 + 0.01 * Math.sin(t));
    kotak(g, -380, -520, 760, 1000, 10, '#fff8e8', INK, 8);
    tulis(g, 'SURAT TAGIHAN', 0, -440, 60, '#b3121f'); g.fillStyle = '#c9c0ad'; for (let i = 0; i < 6; i++) g.fillRect(-300, -340 + i * 50, 600 - (i % 2) * 140, 14);
    tulis(g, 'Sisa utang:', -120, 40, 44, INK, { w: 800 }); tulis(g, 'Rp8.700.000', 0, 120, 72, '#b3121f');
    kotak(g, -250, 230, 500, 110, 14, 'rgba(0,0,0,0)', '#b3121f', 8); tulis(g, 'JATUH TEMPO', 0, 286, 54, '#b3121f');
    g.restore();
    const pj = Math.sin(t * 3) * 10;   // dua tangan lelah saling memijat
    g.fillStyle = '#e2bf9c'; g.strokeStyle = INK; g.lineWidth = 7;
    g.beginPath(); g.ellipse(330 + pj, 1560, 150, 90, -0.3, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(560 - pj, 1590, 160, 95, 0.4, 0, 7); g.fill(); g.stroke();
  },
  'toples-hari': (g, t, dur) => {   // toples makin penuh + kalender berganti
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#f1dfbd'); r.addColorStop(1, '#e2c99c'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    g.fillStyle = '#7a4a2a'; g.fillRect(0, 1380, W, 540); g.fillStyle = '#9a6a3a'; g.fillRect(0, 1360, W, 40);
    const k = ez(t / Math.max(1, dur - 0.6)), hari = Math.round(2 + k * 44);
    kotak(g, 600, 380, 380, 420, 14, '#fff', INK, 8); g.fillStyle = '#d9483b'; g.fillRect(604, 384, 372, 110); tulis(g, 'HARI KE', 790, 440, 44, '#fff');
    tulis(g, String(hari), 790, 650, 170, INK);
    const x = 160, y = 760, w = 400, h = 600; kotak(g, x, y, w, h, 30, 'rgba(225,245,250,0.9)', INK, 9); kotak(g, x - 12, y - 70, w + 24, 80, 16, '#d9483b', INK, 8);
    const n = Math.round(4 + k * 42); let rr = 3; const rnd = () => ((rr = (rr * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < n; i++) { const tx = x + 50 + rnd() * (w - 100), ty = y + h - 40 - (i / 46) * (h - 80) - rnd() * 30; g.fillStyle = ['#c9a274', '#b88f60', '#d8b88c'][i % 3]; g.beginPath(); g.moveTo(tx - 34, ty + 18); g.lineTo(tx + 34, ty + 18); g.lineTo(tx, ty - 22); g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    tulis(g, rp(n * 5000), 360, 1470, 80, '#fff', { garis: 12 });
  },
  jam: (g, t) => {   // jam dinding 16.59, jarum detik berdetak
    const r = g.createRadialGradient(540, 900, 100, 540, 900, 1100); r.addColorStop(0, '#f1dfbd'); r.addColorStop(1, '#b08a5a'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const cx = 540, cy = 930, R = 400; g.beginPath(); g.arc(cx, cy, R + 40, 0, 7); g.fillStyle = '#7a4a2a'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = '#fffdf6'; g.fill(); g.stroke();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 8 : 16; g.beginPath(); g.moveTo(cx + Math.sin(a) * R * 0.86, cy - Math.cos(a) * R * 0.86); g.lineTo(cx + Math.sin(a) * R * 0.96, cy - Math.cos(a) * R * 0.96); g.stroke(); }
    const jarum = (a, L, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * L, cy - Math.cos(a) * L); g.stroke(); };
    const det = 50 + Math.floor(t);   // berdetak per detik (tanpa meluncur)
    jarum((4 + 59 / 60) / 12 * Math.PI * 2, R * 0.5, 22, INK); jarum(59 / 60 * Math.PI * 2, R * 0.78, 14, INK); jarum(det / 60 * Math.PI * 2, R * 0.85, 6, '#d9283a');
    g.beginPath(); g.arc(cx, cy, 22, 0, 7); g.fillStyle = INK; g.fill();
  },

  // HP mati, ikon baterai kosong berkedip
  'hp-mati': (g, t) => hp(g, t, (g, x, y, w, h) => {
    g.fillStyle = '#000'; g.fillRect(x, y, w, h);
    if ((t % 1) < 0.6) { const bx = x + w / 2 - 110, by = y + h / 2 - 55; g.lineWidth = 12; g.strokeStyle = '#e8e8e8'; g.beginPath(); g.roundRect(bx, by, 220, 110, 16); g.stroke(); g.fillStyle = '#e8e8e8'; g.fillRect(bx + 220, by + 34, 18, 42); g.fillStyle = '#ff3b30'; g.fillRect(bx + 14, by + 14, 16, 82); }
    tulis(g, '0%', x + w / 2, y + h / 2 + 140, 84, '#ff3b30', { w: 900 });
  }),
  // HP menyala: 312 panggilan tak terjawab + notifikasi video viral
  'hp-nyala': (g, t) => hp(g, t, (g, x, y, w, h) => {
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#3a4a7a'); gr.addColorStop(1, '#1a1f33'); g.fillStyle = gr; g.fillRect(x, y, w, h);
    batangStatus(g, x, y + 20, w, 8);
    tulis(g, '17:00', x + w / 2, y + 190, 130, '#fff', { w: 300 });
    const notif = [['📞', 'Panggilan tak terjawab', '312 panggilan tak terjawab', '#ff3b30'], ['💬', 'WhatsApp', '1.204 pesan baru', '#25d366'], ['🔥', 'Video kamu viral!', 'Kucing bawa 5.000 · 10 jt ditonton', '#ff2a6a'], ['📰', 'Berita', 'Nomor seri uang kucing cocok dengan…', '#4a8cff']];
    notif.forEach(([ik, jud, isi, c], i) => {
      const a = ez((t - 0.2 - i * 0.35) / 0.25); if (a <= 0) return;
      const ny = y + 330 + i * 165 + (1 - a) * 40; g.globalAlpha = a;
      kotak(g, x + 24, ny, w - 48, 145, 28, 'rgba(255,255,255,0.93)', 'rgba(0,0,0,0)', 1);
      kotak(g, x + 44, ny + 30, 70, 70, 18, c, 'rgba(0,0,0,0)', 1); tulis(g, ik, x + 79, ny + 66, 40, '#fff');
      tulis(g, jud, x + 132, ny + 46, 26, '#666', { w: 700, align: 'left' });
      tulis(g, isi, x + 132, ny + 96, pas(g, isi, i === 0 ? 34 : 28, w - 175, 800), i === 0 ? '#d00' : '#111', { w: 800, align: 'left' });
      g.globalAlpha = 1;
    });
  }, { getar: (t % 0.8) < 0.25 }),
  // berita di HP: foto uang + nomor seri, potongan koran lama
  'hp-berita': (g, t) => hp(g, t, (g, x, y, w, h) => {
    g.fillStyle = '#f6f6f4'; g.fillRect(x, y, w, h); batangStatus(g, x, y + 20, w, 9, false);
    g.fillStyle = '#c81e28'; g.fillRect(x, y + 80, w, 90); tulis(g, 'BERITA TERKINI', x + w / 2, y + 126, 40, '#fff');
    tulis(g, 'Uang Kucing Viral', x + 34, y + 222, 40, '#111', { align: 'left' }); tulis(g, 'Ternyata Uang Rampokan!', x + 34, y + 272, 40, '#c81e28', { align: 'left' });
    // foto uang 5.000 + lingkaran nomor seri
    const fx = x + 40, fy = y + 320; kotak(g, fx, fy, w - 80, 300, 12, '#8a6a4a', '#333', 3);
    g.save(); g.translate(fx + (w - 80) / 2, fy + 150); g.rotate(-0.06); kotak(g, -200, -95, 400, 190, 10, '#d8c27a', '#5a4a2a', 4);
    tulis(g, '5000', -110, -40, 52, '#6a4a1a'); g.globalAlpha = 0.35; g.fillStyle = '#6a4a1a'; g.beginPath(); g.arc(90, 0, 60, 0, 7); g.fill(); g.globalAlpha = 1;
    tulis(g, 'BPX 041977', 0, 58, 34, '#3a2a10', { font: 'DejaVu Sans Mono, monospace' });
    const a = ez((t - 0.4) / 0.3); g.lineWidth = 8; g.strokeStyle = '#ff2a2a'; g.beginPath(); g.ellipse(0, 58, 140, 40, 0, 0, 6.29 * a); g.stroke(); g.restore();
    // koran lama
    const kx = x + 40, ky = y + 650, kw = w - 80; g.save(); g.translate(kx + kw / 2, ky + 210); g.rotate(0.03);
    g.fillStyle = '#e6d9b4'; g.fillRect(-kw / 2, -200, kw, 420); tulis(g, 'HARIAN KOTA · 2006', 0, -168, 24, '#5a4a30', { w: 700 });
    g.fillStyle = '#2a2218'; g.fillRect(-kw / 2 + 20, -146, kw - 40, 4);
    tulis(g, 'BANK PASAR', 0, -100, 56, '#1a140e'); tulis(g, 'DIRAMPOK Rp2 MILIAR', 0, -40, pas(g, 'DIRAMPOK Rp2 MILIAR', 50, kw - 40), '#1a140e');
    g.fillStyle = '#9a8a6a'; g.fillRect(-kw / 2 + 20, 0, 190, 150); for (let i = 0; i < 9; i++) g.fillRect(-kw / 2 + 230, 6 + i * 17, kw - 270 - (i % 3) * 30, 6);
    g.globalAlpha = 0.18; g.fillStyle = '#5a3a10'; g.fillRect(-kw / 2, -200, kw, 420); g.globalAlpha = 1; g.restore();
  }),
  // koran lama satpam ditangkap (layar penuh, kamera pelan mendekat)
  'koran-satpam': (g, t, dur) => {
    latarGelap(g); const s = 1 + 0.08 * t / Math.max(dur, 0.1);
    g.save(); g.translate(540, 960); g.scale(s, s); g.rotate(-0.04);
    g.fillStyle = '#e6d9b4'; g.fillRect(-440, -640, 880, 1280);
    tulis(g, 'HARIAN KOTA', 0, -570, 70, '#1a140e', { font: 'DejaVu Serif, serif' }); tulis(g, 'Selasa, 14 Maret 2006', 0, -505, 28, '#5a4a30', { w: 600 });
    g.fillStyle = '#2a2218'; g.fillRect(-400, -478, 800, 6);
    tulis(g, 'SATPAM BANK PASAR', 0, -400, 74, '#1a140e'); tulis(g, 'DITANGKAP', 0, -310, 110, '#8a1010');
    // foto hitam putih: satpam diborgol diapit dua petugas
    g.fillStyle = '#6e6658'; g.fillRect(-380, -230, 760, 520); g.fillStyle = '#3a352e';
    for (const dx of [-220, 0, 220]) { g.beginPath(); g.arc(dx, -60, 58, 0, 7); g.fill(); g.beginPath(); g.roundRect(dx - 95, 10, 190, 280, 40); g.fill(); }
    g.fillStyle = '#c8c0b0'; g.beginPath(); g.arc(0, -60, 48, 0, 7); g.fill(); g.fillRect(-12, 150, 24, 30);   // wajah satpam lebih terang
    g.lineWidth = 6; g.strokeStyle = '#d8d8d8'; for (const dx of [-22, 22]) { g.beginPath(); g.arc(dx, 165, 18, 0, 7); g.stroke(); }
    tulis(g, 'Karto (45), satpam, digiring petugas.', 0, 330, 30, '#3a3020', { w: 600 });
    g.fillStyle = '#7a6a50'; for (let i = 0; i < 9; i++) g.fillRect(-400, 380 + i * 26, 800 - (i % 4) * 60, 9);
    g.globalAlpha = 0.22; g.fillStyle = '#6a4a14'; g.fillRect(-440, -640, 880, 1280); g.globalAlpha = 1; g.restore();
  },

  // unggah video Oyen, lalu HP mati (baterai 1%)
  'hp-upload': (g, t, dur) => hp(g, t, (g, x, y, w, h) => {
    const mati = t > dur - 0.9;
    if (mati) { g.fillStyle = '#000'; g.fillRect(x, y, w, h); if (t < dur - 0.6) { g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x, y + h / 2 - 2, w, 4); } return; }
    g.fillStyle = '#111'; g.fillRect(x, y, w, h); batangStatus(g, x, y + 20, w, 1);
    // pratinjau video: Oyen membawa uang segitiga
    const vx = x + 40, vy = y + 110, vw = w - 80, vh = 560; const gr = g.createLinearGradient(0, vy, 0, vy + vh); gr.addColorStop(0, '#f2d6a8'); gr.addColorStop(1, '#c99a6a'); g.fillStyle = gr; g.fillRect(vx, vy, vw, vh);
    const cx = vx + vw / 2, cy = vy + 330;
    g.fillStyle = '#7a5a3a'; g.fillRect(vx, vy + 40, vw, 26); g.fillRect(vx, vy + 150, vw, 26); for (let i = 0; i < 6; i++) g.fillRect(vx + 20 + i * 86, vy + 20, 22, 190);   // pagar
    kotak(g, vx + vw - 170, vy + 70, 130, 84, 10, '#1f4fa0', '#fff', 5); tulis(g, 'No. 7', vx + vw - 105, vy + 113, 40, '#fff');   // nomor rumah kelihatan
    g.fillStyle = '#f0a040'; g.strokeStyle = INK; g.lineWidth = 6;
    g.beginPath(); g.ellipse(cx, cy + 90, 120, 100, 0, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.ellipse(cx, cy - 40, 110, 92, 0, 0, 7); g.fill(); g.stroke();
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 95, cy - 70); g.lineTo(cx + s * 80, cy - 150); g.lineTo(cx + s * 40, cy - 115); g.closePath(); g.fill(); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(cx + s * 40, cy - 50, 12, 0, 7); g.fill(); g.fillStyle = '#f0a040'; }
    g.fillStyle = '#d8c27a'; g.beginPath(); g.moveTo(cx - 50, cy + 5); g.lineTo(cx + 50, cy + 5); g.lineTo(cx, cy - 30); g.closePath(); g.fill(); g.stroke();
    tulis(g, '▶', cx, vy + vh - 60, 60, 'rgba(255,255,255,0.85)');
    tulis(g, 'Kucingku tiap sore pulang', x + 40, vy + vh + 50, 30, '#fff', { w: 800, align: 'left' });
    tulis(g, 'bawa 5rb 😂 #kucingoren #fyp', x + 40, vy + vh + 92, 30, '#fff', { w: 800, align: 'left' });
    const p = ez((t - 0.4) / Math.max(0.5, dur - 2.2));
    kotak(g, x + 40, vy + vh + 150, w - 80, 90, 45, p >= 1 ? '#25c26a' : '#fe2c55', 'rgba(0,0,0,0)', 1);
    tulis(g, p >= 1 ? '✓ Terunggah' : `Mengunggah… ${Math.round(p * 100)}%`, x + w / 2, vy + vh + 196, 38, '#fff');
    if (p >= 1) { const v = Math.round(120 + 3900 * ez((t - 0.4 - Math.max(0.5, dur - 2.2)) / 0.8)); tulis(g, `👁 ${v.toLocaleString('id-ID')} ditonton`, x + w / 2, vy + vh + 290, 38, '#fff'); }
    if (p >= 1) { kotak(g, x + 60, y + h / 2 - 90, w - 120, 180, 26, 'rgba(30,30,30,0.95)', '#ff3b30', 4); tulis(g, '🪫 Baterai 1%', x + w / 2, y + h / 2 - 30, 40, '#ff3b30'); tulis(g, 'HP akan mati…', x + w / 2, y + h / 2 + 35, 30, '#fff', { w: 700 }); }
  }),
  // kartu pilihan A/B (S.pilihan = { a: 'JUAL Rp1 MILIAR', b: 'IKUTIN OYEN' })
  pilihan: (g, t, dur, S) => {
    const P = S?.pilihan || { a: 'PILIHAN A', b: 'PILIHAN B' };
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#1b1030'); r.addColorStop(1, '#09060f'); g.fillStyle = r; g.fillRect(0, 0, W, H);
    const a1 = ez(t / 0.3), jd = P.judul || 'KAMU PILIH MANA?'; g.globalAlpha = a1; tulis(g, jd, 540, 330, pas(g, jd, 86, 900), '#fff', { garis: 14 }); g.globalAlpha = 1;
    [['A', P.a, '#ff4a5a', 0.25], ['B', P.b, '#3a8cff', 0.5]].forEach(([h, s, c, t0], i) => {
      const e = ez((t - t0) / 0.3); if (e <= 0) return; const y = 470 + i * 340, dx = (1 - e) * (i ? 700 : -700);
      g.save(); g.translate(dx, 0);
      kotak(g, 90, y, 900, 290, 46, c, INK, 10); kotak(g, 130, y + 55, 180, 180, 90, '#fff', INK, 8);
      tulis(g, h, 220, y + 150, 120, c); const ket = i ? P.kb : P.ka; tulis(g, s, 640, y + (ket ? 105 : 145), pas(g, s, 78, 600), '#fff', { garis: 12 }); if (ket) tulis(g, ket, 640, y + 200, pas(g, ket, 36, 600, 800), '#fff', { w: 800, garis: 6 });
      g.restore();
    });
    if (t > 0.8) { const p = 1 + 0.05 * Math.sin(t * 8); g.save(); g.translate(540, 1220); g.scale(p, p); kotak(g, -360, -70, 720, 140, 70, '#ffd34a', INK, 8); tulis(g, '💬 KOMEN A ATAU B!', 0, 4, 64, INK); g.restore(); }
    if (P.bawah && t > 1.4) { const e = ez((t - 1.4) / 0.3); g.globalAlpha = e; tulis(g, P.bawah, 540, 1360, pas(g, P.bawah, 44, 900), '#ffd34a', { garis: 10 });
      kotak(g, 300, 1420, 480, 100, 50, '#fe2c55', INK, 7); tulis(g, '➕ FOLLOW', 540, 1472, 56, '#fff'); g.globalAlpha = 1; }
  },
};
export { LAYAR };
