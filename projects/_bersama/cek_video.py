"""Cek otomatis checklist aturan.md untuk satu video (hemat token: ✓/✗ per butir, tanpa membaca ulang aturan).

  python3 projects/_bersama/cek_video.py projects/<nama>

Membaca naskah.json, timeline.json, cues.json, index.html, aturan.md (Riwayat), SUDAH-DIBUAT.md, pustaka suara.
Butir yang tidak bisa dicek mesin (fakta, rasa hook, kualitas gambar) dicantumkan di bagian "cek manual".
"""
import json, os, re, sys, difflib
D = os.path.abspath(sys.argv[1]); R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ada = lambda f: os.path.exists(os.path.join(D, f)); baca = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
N = json.load(open(os.path.join(D, 'naskah.json'))); L = [l for l in N['lines'] if not l.get('lewati')]
TL = json.load(open(os.path.join(D, 'timeline.json'))) if ada('timeline.json') else None
H = baca('index.html') if ada('index.html') else ''
hasil = []
def cek(ok, teks, saran=''): hasil.append(('✓' if ok else '✗') + ' ' + teks + ('' if ok or not saran else f'  → {saran}'))
def info(teks): hasil.append('· ' + teks)
bersih = lambda t: re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]', '', t)).strip()
# ---- judul & topik ----
j = N.get('judul', ''); nk = len(j.split())
cek(nk <= 10 and not re.match(r'(tips|cara)\b', j.lower()), f'Judul ≤ 10 kata & bukan "Tips/Cara…" ({nk} kata)', 'perpendek / ganti pembuka')
UMUM = set('kenapa mengapa bisa yang dan dengan tidak saat itu ini kamu kita kok jadi lebih makin terasa ternyata bukan karena cuma sama padahal apa'.split())
inti = lambda t: [w for w in re.findall(r'\w+', t.lower()) if w not in UMUM and len(w) > 1]
sudah = [re.sub(r'^\d+\.\s*', '', l).strip() for l in open(os.path.join(R, 'projects/SUDAH-DIBUAT.md')).read().split('\n') if re.match(r'\d+\.\s', l.strip())]
mirip = max(((difflib.SequenceMatcher(None, ' '.join(inti(j)), ' '.join(inti(x))).ratio() + .3 * len(set(inti(j)) & set(inti(x))), x) for x in sudah), default=(0, ''))
cek(mirip[0] < .8, f'Topik tidak ada di SUDAH-DIBUAT.md (paling mirip: "{mirip[1]}", {mirip[0]:.2f})', 'periksa apakah topiknya sama')
# ---- durasi & alur §12 ----
if TL:
    dur = TL['duration']; LN = {l['id']: l for l in TL['lines']}
    cek(163 <= dur <= 177, f'Durasi {int(dur // 60)}:{dur % 60:04.1f} (2:43–2:57)', 'perpanjang/perpendek naskah atau skala_jeda/tempo')
    if TL.get('perkiraan'): info('timeline masih PERKIRAAN (narasi belum disusun)')
    s0 = min((l['t0'] for l in TL['lines'] if re.match(r's\d', l['id'])), default=None)
    if s0: cek(s0 / dur >= .55, f'Solusi mulai di {s0 / dur:.0%} durasi (≥ 55%)', 'tambah masalah/penyebab atau geser solusi')
    cek(TL['lines'][0]['t0'] <= .5, f'Detik 0 sudah bersuara (kalimat pertama di {TL["lines"][0]["t0"]} s)')
    if 'a1' in LN: p = LN['a1']['t0'] / dur; cek(.3 <= p <= .7, f'"Arfiy World" di {p:.0%} durasi (30–70%)', 'pindahkan a1 ke tengah bagian penyebab')
else: info('timeline.json belum ada: durasi & posisi belum bisa dicek')
# ---- nama channel §10 & penutup §11 ----
teks_all = ' '.join(bersih(l['text']) for l in L); n_nama = len(re.findall(r'arfiy world', teks_all.lower()))
cek(n_nama == 1 or (n_nama == 2 and TL and TL['duration'] > 120), f'"Arfiy World" disebut {n_nama}× (1×, maks. 2)')
a1 = next((l for l in L if l['id'] == 'a1'), None)
if a1: cek(.5 <= a1.get('gap', 0) <= .9, f'Jeda sesudah nama {a1.get("gap", 0)} s (0,5–0,9)', 'atur "gap" a1')
else: cek(False, 'Ada kalimat a1 (nama channel)', 'tambahkan baris id "a1"')
z = L[-1]; cek(z['id'] == 'z' and re.sub(r'\W', '', bersih(z['text']).lower()) == 'staycuriousworld', 'Kalimat terakhir = "Stay Curious, World!" (z)', 'kalimat z harus terakhir & persis')
cs = [l for l in L if re.match(r'c\d', l['id'])]; cek(len(cs) >= 3, f'CTA ada {len(cs)} kalimat (jembatan, pertanyaan, alasan, CTA kedua)')
if cs: cek(any('?' in l['text'] for l in cs), 'Pertanyaan CTA memakai "?" (memancing jawaban)')
# ---- ejaan suara §14 ----
panjang = [l['id'] for l in L if len(bersih(l['text']).split()) > 12 and l['id'] != 'z']
cek(not panjang, 'Kalimat ≤ 12 kata (§14)', 'pecah: ' + ', '.join(panjang[:8]) + (' …' if len(panjang) > 8 else ''))
# "HP" dibaca per huruf berlogat Inggris oleh ElevenLabs (terdengar "eks-ge-pe"): kolom text (ucapan) harus "hape", kolom cap boleh "HP"
_ind = {e['id']: e['teks'] for e in json.load(open(os.path.join(R, 'projects/suara/pustaka/indeks.json')))['frasa']}
hp = [l['id'] for l in L if re.search(r'\bHP\b', l.get('text', '')) or re.search(r'\bHP\b', _ind.get(l.get('pustaka') or '', ''))]
cek(not hp, 'Ucapan "HP" ditulis "hape" (§14)', 'ganti text jadi "hape" (cap tetap HP) & rekam ulang: ' + ', '.join(hp))
gaul = [l['id'] for l in L if re.search(r'\b(wkwk\w*|otw|btw|gpp|bgt|yg|dgn)\b', l['text'].lower())]
cek(not gaul, 'Tanpa singkatan/bahasa ketik di narasi (§14)', 'tulis bentuk ucapannya: ' + ', '.join(gaul))
# ---- pustaka suara §17 ----
idx = json.load(open(os.path.join(R, 'projects/suara/pustaka/indeks.json')))['frasa']; norm = lambda t: re.sub(r'[^a-z0-9 ]', '', bersih(t).lower()).strip()
teks_p = {norm(e['teks']) for e in idx if e['suara'] == N.get('suara', 'hasan')}
dari_p = [l for l in L if l.get('pustaka') or norm(l['text']) in teks_p]
cek(len(dari_p) / max(1, len(L)) >= .3, f'Kalimat dari pustaka suara {len(dari_p)}/{len(L)} = {len(dari_p) / max(1, len(L)):.0%} (≥ 30%)', 'cari kalimat siap rekam: python3 projects/suara/pustaka/cari.py <kata>')
kosong = [l['id'] for l in L if bersih(l['text']) in ('…', '...', '')]
cek(not kosong, 'Semua kalimat terisi', 'masih "…": ' + ', '.join(kosong[:10]))
# ---- visual: gaya §9, tokoh §15, latar §6, emosi §4 ----
if H:
    g = re.search(r"pakaiGaya\(([^;]*?)\)\s*[;,\n]", H); g = (re.findall(r"['\"]([\w-]+)['\"]", g.group(1)) or ['?'])[-1] if g else '?'
    riw = [r for r in open(os.path.join(R, 'aturan.md')).read().split('## Riwayat video')[1].split('\n') if re.match(r'\|\s*\d+', r)]
    akhir = riw[-1].split('|')[5].strip().lower() if riw else ''
    cek(g.split('-')[0] not in akhir, f'Gaya "{g}" beda dari video sebelumnya ("{akhir}")', 'pilih gaya lain (rencana.py)')
    cek('tokoh.js' in H, 'Tokoh ADRIY versi orang dimuat (tokoh.js, §15)')
    latar = set(re.findall(r"['\"]?latar['\"]?:\s*['\"]([\w-]+)['\"]", H)); cek(len(latar) >= 3, f'Latar berbeda: {len(latar)} ({", ".join(sorted(latar)) or "-"}) (≥ 3, §6)', 'tambah kolom latar di adegan')
    MUKA = 'neutral curious happy laugh worried sad surprised shock sleepy squint star netral sapa jelaskan tunjuk angkat jalan kaget pikir pegang sentuh lihat ajak senang tanya banding rayakan simpulkan tunjukkan'.split()
    ad = ' '.join(re.findall(r'[\'"]?adriy[\'"]?:\s*(\{[^}]*\}|[\'"][^\'"]+[\'"])', H)); emosi = {m for m in re.findall(r"['\"]([a-z]+)[!?*~;]*['\"]", ad) if m in MUKA}
    cek(len(emosi) >= 5, f'Emosi/pose ADRIY berbeda: {len(emosi)} (≥ 5, §4)', 'variasikan kolom adriy')
    cek('ADEGAN-MULAI (draf otomatis' not in H, 'Draf adegan sudah diperiksa (tanda "draf otomatis" dihapus)', 'periksa lembar, lalu hapus tulisan "draf otomatis"')
if ada('cues.json'):
    C = json.load(open(os.path.join(D, 'cues.json'))); f = ' '.join(c[1] for c in C)
    cek('sting-bright-short' in f, 'Bunyi khas nama channel sting-bright-short ada (§10)'); cek('sting-warm-long' in f, 'Bunyi khas penutup ada (§11)')
else: info('cues.json belum ada (render dulu): bunyi khas belum dicek')
ok = sum(h.startswith('✓') for h in hasil); salah = sum(h.startswith('✗') for h in hasil)
print('\n'.join(hasil)); print(f'— {ok} lolos, {salah} perlu diperbaiki')
print('Cek manual: fakta & angka bersumber (tema umum) · 3 versi hook & twist detik 2–3 · variasi §16 sesuai rencana.py lalu catat di VARIASI.md · '
      'suasana & cahaya berganti (§5, §7) · teks di kotak aman (lihat --lembar) · ucapan lolos cek_ucapan.py · tambah baris Riwayat aturan.md')
