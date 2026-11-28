"""Rencana video berikutnya dalam ±30 baris (hemat token: tidak perlu membaca VARIASI.md & tabel tema aturan.md).

  python3 projects/_bersama/rencana.py

Membaca: aturan.md (Riwayat + daftar 12 tema §1), projects/VARIASI.md (bank + catatan pemakaian, §16),
projects/SUDAH-DIBUAT.md. Hasil: tema berikutnya, kode hook/nama channel/CTA yang BOLEH dipakai (urut dari yang
paling lama tidak dipakai), gaya yang disarankan (beda dari video sebelumnya, §9), outfit ADRIY (§15), latar, objek.
Isi kalimatnya tetap ditulis ulang sesuai tema (jangan menyalin pola contoh).
"""
import os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
baca = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
aturan, variasi = baca('aturan.md'), baca('projects/VARIASI.md')

def tabel(teks, judul):   # baris tabel markdown di bawah judul bagian
    i = teks.index(judul); blok = teks[i:].split('\n## ')[0]
    return [[c.strip() for c in l.strip().strip('|').split('|')] for l in blok.split('\n') if l.startswith('|') and not l.startswith('|---')][1:]

TEMA = [r for r in tabel(aturan, '### Daftar 12 tema') if r[0].isdigit()]
RIW = [r for r in tabel(aturan, '## Riwayat video') if r[0].isdigit()]
akhir = RIW[-1]; no_akhir = int(re.match(r'\d+', akhir[2]).group())
lanjut = TEMA[no_akhir % len(TEMA)]
print(f'Video ke-{int(akhir[0]) + 1}. Tema terakhir: {akhir[2]} → tema berikutnya (§1): {lanjut[0]}. {lanjut[1]} [{lanjut[2]}]  SFX {lanjut[4]}')
if lanjut[2] == RIW[-1][2]: print('  (jenis sama dengan video sebelumnya: cek §1)')

# ---- variasi §16 ----
CAT = tabel(variasi, '## Catatan pemakaian')
def kode(s): return re.findall(r'[HNQRC]\d+', s)
def boleh(bank_judul, kol, jarak):
    bank = [r for r in tabel(variasi, bank_judul) if re.match(r'[HNQRC]\d+', r[0])]
    terakhir = {}
    for i, r in enumerate(CAT):
        for k in kode(r[kol]): terakhir[k] = i
    larang = {k for r in CAT[-jarak:] for k in kode(r[kol])}
    ok = [r for r in bank if r[0] not in larang and 'istirahatkan' not in ' '.join(r)]
    ok.sort(key=lambda r: terakhir.get(r[0], -1))
    return ok, larang
def tulis(label, bank, kol, jarak, n=6):
    ok, larang = boleh(bank, kol, jarak)
    print(f'{label} (bukan {", ".join(sorted(larang)) or "-"}): ' + ' · '.join(f'{r[0]} {r[1]}' for r in ok[:n]))
print('\nVARIASI §16 (pilih satu, urut dari paling lama tidak dipakai):')
tulis('  Hook', '## Bank 1', 2, 2)
print(f'  Kata pertama hook bukan: "{CAT[-1][3]}"')
tulis('  Nama channel', '## Bank 2', 4, 3)
print(f'  Kata kerja sesudah nama bukan: {", ".join(r[5] for r in CAT[-3:])}')
tulis('  Pertanyaan CTA', '## Bank 3', 6, 2)
tulis('  Alasan menjawab', '## Bank 4', 7, 3, 8)
tulis('  CTA kedua', '## Bank 5', 8, 1)

# ---- gaya §9 & outfit §15 (pustaka _bersama/gaya.js) ----
GAYA = {  # nomor tema §1 -> gaya pustaka yang cocok (lihat ADEGAN.md)
  1: ['neon', 'kaca', 'stiker', 'manga', 'gradien', 'vaporwave'], 2: ['cat-air', 'papercut-laut', 'es', 'kosmik'], 3: ['sketchbook', 'papan-tulis', 'krayon', 'kartun', 'pastel'],
  4: ['line-art', 'clay', 'studio-gelap', 'blueprint', 'pastel'], 5: ['microgame', 'pop-art', 'pixel', 'flat-cerah', 'emas'], 6: ['cat-air', 'cukil-kayu', 'tropis', 'papercut-hutan'],
  7: ['papercut-malam', 'pastel', 'cat-air', 'kolase-kraft', 'krayon'], 8: ['terminal', 'hologram', 'neon', 'blueprint', 'minimal-hitam'], 9: ['flat-cerah', 'minimal-hitam', 'infografis-terang', 'gradien'],
  10: ['kosmik', 'blueprint', 'peta-bintang', 'retro-80an'], 11: ['flat-cerah', 'flat-malam', 'kartun', 'pixel'], 12: ['dokumenter-arsip', 'wayang', 'batik', 'noir', 'peta-bintang'] }
OUTFIT = {1: 'santai', 2: 'penyelam', 3: 'santai', 4: 'lab', 5: 'formal', 6: 'travel', 7: 'santai', 8: 'lab', 9: 'formal', 10: 'angkasa', 11: 'travel', 12: 'arkeolog'}
LATAR = {1: 'kamar, kelas', 2: 'bawah-laut, pantai', 3: 'kamar, rumah, kamar-mandi', 4: 'rumah-sakit, lab', 5: 'pasar, kota', 6: 'hutan, sawah, gunung',
  7: 'kamar, malam', 8: 'kantor, kamar', 9: 'kelas, kantor', 10: 'angkasa, malam', 11: 'kota, taman', 12: 'perpustakaan, panggung'}
n = int(lanjut[0]); gaya_akhir = akhir[4].lower()
saran = [g for g in GAYA[n] if g.split('-')[0] not in gaya_akhir]
print(f'\nGAYA §9 (bukan gaya video sebelumnya: {akhir[4]}): {", ".join(saran)}   · tetap jalankan 6 langkah §9')
print(f'OUTFIT ADRIY §15: {OUTFIT[n]}   · LATAR §6 (min. 3): {LATAR[n]}')
print('Objek hewan/benda: python3 projects/_bersama/cari_objek.py <kata> · SFX: projects/sfx/ANDALAN.md')
sudah = [re.sub(r'^\d+\.\s*', '', l).strip() for l in baca('projects/SUDAH-DIBUAT.md').split('\n') if re.match(r'\d+\.\s', l.strip())]
import sys, difflib
if '--cek' in sys.argv:   # python3 rencana.py --cek "judul usulan": cari yang mirip di SUDAH-DIBUAT + Riwayat
    UMUM = set('kenapa mengapa bisa yang dan dengan tidak saat itu ini kamu kita kok jadi lebih makin terasa ternyata bukan karena cuma sama padahal apa'.split())
    inti = lambda t: [w for w in re.findall(r'\w+', t.lower()) if w not in UMUM and len(w) > 1]
    q = sys.argv[sys.argv.index('--cek') + 1]; kq = inti(q); semua = sudah + [r[1] for r in RIW]
    skor = sorted(((difflib.SequenceMatcher(None, ' '.join(kq), ' '.join(inti(j))).ratio() + .3 * len(set(kq) & set(inti(j))), j) for j in semua), reverse=True)[:5]
    print(f'\nMirip dengan "{q}" (kata inti: {" ".join(kq)}):'); [print(f'  {s_:.2f}  {j}') for s_, j in skor]; print('  (skor ≥ 0.6 atau ada kata inti yang sama → periksa, kemungkinan topik sudah dibuat)'); raise SystemExit
print(f'\nJangan pakai {len(sudah)} topik di SUDAH-DIBUAT.md + {len(RIW)} di Riwayat. Cek judul: python3 projects/_bersama/rencana.py --cek "<judul>"')
print('Berikutnya: python3 projects/_bersama/naskah_baru.py <nama-folder> "<judul>"')
