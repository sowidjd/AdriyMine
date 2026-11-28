"""Buat folder video baru + kerangka naskah sesuai alur §12, CTA §11/§13, nama channel §10 (hemat token).

  python3 projects/_bersama/naskah_baru.py <nama-folder> "<Judul>" [--gaya neon] [--tokoh lab] --nama N4 [--suara hasan]
  (tanpa --gaya/--tokoh: otomatis dari saran rencana.py)

Hasil di projects/<nama-folder>/:
  naskah.json   kerangka 45 kalimat (id, bagian, petunjuk). Isi "text" & "cap" yang masih "…"; hapus/tambah baris sesuai kebutuhan.
                a1 (nama channel) & z (penutup) sudah tertaut ke pustaka suara.
  index.html    halaman video siap pakai (pustaka adegan + gaya + tokoh), ADEGAN masih kosong → isi dengan rancang_adegan.py
  musik.json    kerangka musik
Pakai rencana.py dulu untuk memilih gaya/kode yang boleh dipakai.
"""
import json, os, sys, shutil
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
a = sys.argv[1:]; opsi = lambda k, d=None: a[a.index(k) + 1] if k in a else d
if len(a) < 2: print(__doc__); sys.exit(1)
nama, judul = a[0], a[1]; gaya, tokoh, kodeN, suara = opsi('--gaya'), opsi('--tokoh'), opsi('--nama', 'N4'), opsi('--suara', 'hasan')
if not gaya or not tokoh:   # bawaan: saran rencana.py untuk tema berikutnya (gaya pertama yang beda dari video sebelumnya)
    import subprocess, re as _re
    out = subprocess.run(['python3', os.path.join(R, 'projects/_bersama/rencana.py')], capture_output=True, text=True).stdout
    mg = _re.search(r'GAYA §9 \(.*?\): ([\w-]+)', out); mt = _re.search(r'OUTFIT ADRIY §15: ([\w-]+)', out)
    gaya = gaya or (mg.group(1) if mg else 'cat-air'); tokoh = tokoh or (mt.group(1) if mt else 'santai')
D = os.path.join(R, 'projects', nama)
if os.path.exists(os.path.join(D, 'naskah.json')) and '--timpa' not in a: print(f'✗ {D}/naskah.json sudah ada (pakai --timpa)'); sys.exit(1)
os.makedirs(D, exist_ok=True)
idx = json.load(open(os.path.join(R, 'projects/suara/pustaka/indeks.json')))['frasa']
frasa = {e['id']: e for e in idx if e['suara'] == suara}
pnama = frasa.get('nama-' + kodeN.lower())
BAGIAN = [  # (awalan, jumlah, bagian, petunjuk, gaya suara)
  ('h', 3, 'Hook ±5% (0–8 s, §3)', 'Rumus hook dari rencana.py. Detik 0 sudah bergerak & bersuara; twist di detik 2–3. Kalimat ≤ 12 kata (§14).', 'intriguing, punchy'),
  ('m', 9, 'Masalah ±25%', 'Contoh nyata sehari-hari (min. 2 situasi berbeda), rasa "kok gini ya?", kenapa mengganggu. Penonton mengangguk "gue banget".', 'clear storyteller, friendly'),
  ('d', 4, 'Dugaan umum ±10%', 'Yang biasanya orang kira/lakukan, dan kenapa itu tidak berhasil.', 'curious, slightly skeptical'),
  ('p', 11, 'Penyebab ±30%', 'Penjelasan ilmiah langkah demi langkah, 1 ide per kalimat, perumpamaan sehari-hari, sebut bukti/penelitian. a1 (nama channel) di tengah bagian ini.', 'clear explainer, curious'),
  ('s', 8, 'Solusi ±20% (mulai ≥ 55% durasi)', 'Cara melakukannya (langkah 1-2-3) + contoh penerapan.', 'warm, encouraging'),
  ('r', 2, 'Rangkuman', 'Inti dalam 1 kalimat, kaitkan ke hidup penonton.', 'warm, reflective'),
]
L = []
for awal, n, bag, pet, gs in BAGIAN:
    for i in range(1, n + 1):
        L.append({'id': f'{awal}{i}', 'gap': .3, 'style': gs, 'text': '…', 'cap': '…', 'kunci': [], '_bagian': bag if i == 1 else None, '_petunjuk': pet if i == 1 else None})
    if awal == 'p':   # nama channel di tengah penyebab (30–70% durasi)
        j = next(k for k, l in enumerate(L) if l['id'] == 'p6')
        L.insert(j, {'id': 'a1', 'gap': .7, 'style': 'warm, proud', 'text': (pnama['teks'].split('] ')[-1] if pnama else '… Arfiy World …'), 'cap': '', 'kunci': [], 'pustaka': pnama['id'] if pnama else None,
                     '_bagian': f'Nama channel §10 ({kodeN})', '_petunjuk': 'Jeda 0,5–0,9 s sesudah nama (gap). Kalimat sesudahnya (a1b) menyambung sesuai tema; kata kerja beda dari 3 video terakhir.'})
        L.insert(j + 1, {'id': 'a1b', 'gap': .4, 'style': 'excited', 'text': '…', 'cap': '…', 'kunci': [], '_bagian': None, '_petunjuk': None})
L += [{'id': 'c1', 'gap': .3, 'style': 'curious, playful', 'text': '…', 'cap': '…', 'kunci': [], '_bagian': 'CTA §11/§13', '_petunjuk': 'c1 jembatan ("Nah, sekarang giliran kamu.") · c2 pertanyaan gampang + contoh jawaban (kode Q dari rencana.py) · c3 alasan menjawab (kode R) · c4 CTA kedua tanpa nama akun (kode C)'},
      {'id': 'c2', 'gap': .3, 'style': 'playful, inviting', 'text': '…', 'cap': '…', 'kunci': []}, {'id': 'c3', 'gap': .3, 'style': 'warm', 'text': '…', 'cap': '…', 'kunci': []},
      {'id': 'c4', 'gap': .5, 'style': 'friendly', 'text': '…', 'cap': '…', 'kunci': []},
      {'id': 'z', 'gap': 0, 'style': 'warm, confident, gentle smile in the voice, medium tempo', 'text': 'Stay Curious, World!', 'cap': '', 'kunci': [], 'pustaka': 'penutup' if 'penutup' in frasa else None, '_bagian': 'Penutup §11 (jangan diubah)'}]
for l in L:
    for k in ('_bagian', '_petunjuk', 'pustaka'):
        if l.get(k) is None: l.pop(k, None)
json.dump({'judul': judul, 'lead': .3, 'gaya': gaya, 'tokoh': tokoh, 'suara': suara, 'lines': L}, open(os.path.join(D, 'naskah.json'), 'w'), ensure_ascii=False, indent=1)
# halaman video dari templat contoh-pustaka (tanpa adegan contoh)
src = open(os.path.join(R, 'projects/contoh-pustaka/index.html')).read()
kepala = src[:src.index('<script>\n')]
kepala = kepala.replace('<title>Contoh pustaka adegan</title>', f'<title>{judul}</title>')
isi = f"""<script>
// {judul}: video dari data adegan (projects/_bersama/ADEGAN.md). Isi ADEGAN: python3 projects/_bersama/rancang_adegan.py projects/{nama}
const Q = new URLSearchParams(location.search), GAYA = pakaiGaya(Q.get('gaya') || '{gaya}');
pakaiTokoh(Q.get('tokoh') || '{tokoh}');
ADEGAN([
  // ADEGAN-MULAI
  // ADEGAN-SELESAI
]);
</script></body></html>
"""
open(os.path.join(D, 'index.html'), 'w').write(kepala + isi)
if not os.path.exists(os.path.join(D, 'musik.json')): json.dump({'nama': nama + '-tiktok', 'musik': []}, open(os.path.join(D, 'musik.json'), 'w'), indent=1)
print(f'✓ projects/{nama}/: naskah.json ({len(L)} kalimat), index.html (gaya {gaya}, tokoh {tokoh}), musik.json')
print(f'  a1 → pustaka {pnama["id"] if pnama else "(kode " + kodeN + " belum ada di pustaka)"} · z → pustaka penutup')
print('  Isi "text"/"cap" yang "…" (cari kalimat siap rekam: python3 projects/suara/pustaka/cari.py <kata>), lalu: python3 projects/_bersama/rancang_adegan.py projects/' + nama)
