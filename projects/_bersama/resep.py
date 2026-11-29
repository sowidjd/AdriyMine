"""Resep video: buat folder video lengkap dari 1 resep (format) — naskah §12 + kalimat pustaka suara terisi + 16 adegan siap tinjau.

  python3 projects/_bersama/resep.py                                  daftar resep
  python3 projects/_bersama/resep.py <resep> <nama-folder> "<Judul>" [--gaya g] [--tokoh t] [--nama N4] [--suara hasan] [--timpa]

Hasil (lewat naskah_baru.py, lalu diisi resep):
  naskah.json  kalimat penghubung/transisi/CTA sudah diambil dari pustaka suara (belum pernah dipakai video lain), sisanya "…" untuk fakta topik
  index.html   ADEGAN berisi 16 adegan sesuai resep (teks "…" diisi sesuai naskah); nama-akun & pilihan CTA otomatis
Sesudah itu: isi "…" di naskah & adegan → buat_video.py --tanpa-narasi --lembar → buat_video.py
Daftar resep & penjelasan: projects/_bersama/resep/RESEP.md
"""
import json, os, re, sys, subprocess, hashlib, glob
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RESEP = json.load(open(os.path.join(R, 'projects/_bersama/resep/resep.json')))['resep']
a = sys.argv[1:]; opsi = lambda k, d=None: a[a.index(k) + 1] if k in a else d
if len(a) < 3:
    print(__doc__)
    for k, v in RESEP.items(): print(f'  {k:18s} {v["nama"]} — {v["cocok"]} · gaya: {", ".join(v["gaya"])}')
    sys.exit(0)
rid, nama, judul = a[0], a[1], a[2]
if rid not in RESEP: sys.exit(f'✗ resep "{rid}" tidak ada. Pilihan: {", ".join(RESEP)}')
rs, suara = RESEP[rid], opsi('--suara', 'hasan')
D = os.path.join(R, 'projects', nama)

# --- gaya: kalau tidak ditentukan, pakai gaya resep yang belum dipakai 3 video terakhir (§9) ---
def naskah_lain():
    F = [f for f in glob.glob(os.path.join(R, 'projects/*/naskah.json')) if os.path.dirname(f) != D]
    return [json.load(open(f)) | {'_mtime': os.path.getmtime(f)} for f in F]
lain = sorted(naskah_lain(), key=lambda n: -n['_mtime'])
gaya = opsi('--gaya') or next((g for g in rs['gaya'] if g not in [n.get('gaya') for n in lain[:3]]), rs['gaya'][0])
cmd = ['python3', os.path.join(R, 'projects/_bersama/naskah_baru.py'), nama, judul, '--gaya', gaya, '--nama', opsi('--nama', 'N4'), '--suara', suara]
if opsi('--tokoh'): cmd += ['--tokoh', opsi('--tokoh')]
if '--timpa' in a: cmd.append('--timpa')
r = subprocess.run(cmd, capture_output=True, text=True); print(r.stdout.strip())
if r.returncode: sys.exit(r.stderr or '✗ naskah_baru.py gagal')

# --- kalimat pustaka suara per slot (kategori = awalan id, mis. 'ua' → ua01..; '#id' = id persis) ---
SLOT = {'m1': 'ua', 'd1': 'uf01|uf02|uf03|uf09|uf17|uf22|uf29', 'p1': 'ub01|ub03|ub06|ub07|ub12|ub16|ub23', 'p5': 'uc01|uc03|uc06|uc07|uc09|uc10|uc12|uc13|uc17|uc26|uc27',
        'p7': 'ub05|ub13|ub15|ub17|ub19|ub21|ub25|ub27', 'p11': 'vy01|vy03|vy04|vp31|vp32|ub28', 's1': 'ug01|ug02|ug03|ug09|ug10|ug28',
        's5': 'ug04|ug05|ug06|ug07|ug08|ug11|ug14|ug18|ug19|ug21|ug23|ug26|ug29', 'r1': 'uh01|uh03|uh04|uh06|uh07|uh12|uh17|uh18|uh20|uh24|uh26|uh27',
        'c1': '#cta-giliran', 'c3': 'uj01|uj03|uj04|uj06|uj08|uj09|uj10|uj12|uj14|uj15', 'c4': 'uk01|uk02|uk03|uk05|uk06|uk09|uk11|uk12|uk14|uk15'}
SLOT.update(rs.get('pustaka', {}))
# resep 3 poin: satu keluarga penanda poin per video (mis. Yang pertama/kedua/ketiga), dipilih tetap dari nama folder
for slots, kel in rs.get('poin', {}).items():
    pilih = kel[int(hashlib.md5((nama + slots).encode()).hexdigest(), 16) % len(kel)]
    SLOT.update({s: '#' + i for s, i in zip(slots.split(), pilih)})
frasa = [e for e in json.load(open(os.path.join(R, 'projects/suara/pustaka/indeks.json')))['frasa'] if e['suara'] == suara]
bersih = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t).strip()
terpakai = {l.get('pustaka') for n in lain for l in n.get('lines', [])} | {bersih(l.get('text', '')) for n in lain for l in n.get('lines', [])}
nk = json.load(open(os.path.join(D, 'naskah.json'))); dipakai, isi = set(), 0
for l in nk['lines']:
    kat = SLOT.get(l['id'])
    if not kat: continue
    if kat.startswith('#'): calon = [e for e in frasa if e['id'] == kat[1:]]
    elif '|' in kat: calon = [e for e in frasa if e['id'] in kat.split('|')]
    else: calon = [e for e in frasa if re.fullmatch(kat + r'\d+', e['id'])]
    segar = [e for e in calon if e['id'] not in terpakai and bersih(e['teks']) not in terpakai and e['id'] not in dipakai] or [e for e in calon if e['id'] not in dipakai]
    if not segar: continue
    e = segar[int(hashlib.md5((nama + l['id']).encode()).hexdigest(), 16) % len(segar)]; dipakai.add(e['id'])
    l.update(text=bersih(e['teks']), cap=bersih(e['teks']), pustaka=e['id'], _resep=f'pustaka kategori {kat} (boleh diganti kalimat lain dari kategori sama: cari.py)')
nk['resep'] = rid; json.dump(nk, open(os.path.join(D, 'naskah.json'), 'w'), ensure_ascii=False, indent=1)
dariP = sum(1 for l in nk['lines'] if l.get('pustaka'))

# --- adegan ---
KEL = ['h1-h3', 'm1-m3', 'm4-m6', 'm7-m9', 'd1-d2', 'd3-d4', 'p1-p3', 'p4-p5', 'p6-p8', 'p9-p11', 's1-s3', 's4-s6', 's7-s8', 'r1-r2']
ids = [l['id'] for l in nk['lines']]
def ada(b): x, y = b.split('-'); return x in ids and y in ids
ADG = []
for (pakai, f), b in zip(rs['adegan'], KEL):
    if not ada(b): continue
    sp = {'pakai': pakai, 'baris': b}; sp.update(f)
    if pakai not in ('khas', 'situasi', 'nama-akun') and 'judul' not in sp: sp['judul'] = '…'
    if pakai == 'khas' and 'versi' not in sp: sp['versi'] = 1 + int(hashlib.md5((nama + 'khas').encode()).hexdigest(), 16) % 3   # adegan khas versi 1 / 2 / 3 bergantian antar-video
    ADG.append(sp)
    if b == 'p4-p5': ADG.append({'pakai': 'nama-akun', 'baris': 'a1-a1b'})
ADG.append({'pakai': 'pilihan', 'baris': 'c1-c4', 'judul': '…', 'pilihan': ['…', '…', '…'], 'ajakan': '*Tulis di komentar!*'})
html = open(os.path.join(D, 'index.html')).read()
baris = ',\n'.join('  ' + json.dumps(s, ensure_ascii=False) for s in ADG)
html = re.sub(r'  // ADEGAN-MULAI\n.*?  // ADEGAN-SELESAI', lambda m: f'  // ADEGAN-MULAI (resep: {rid})\n{baris},\n  // ADEGAN-SELESAI', html, flags=re.S)
open(os.path.join(D, 'index.html'), 'w').write(html)
print(f'✓ resep "{rid}" ({rs["nama"]}) · gaya {gaya} · {len(ADG)} adegan · {dariP}/{len(nk["lines"])} kalimat dari pustaka ({round(100 * dariP / len(nk["lines"]))}%, §17 minimal 30%)')
print(f'  pola judul: {rs["pola_judul"]}')
print('  Isi "…" (fakta topik: projects/_bersama/fakta/), lalu: python3 projects/_bersama/buat_video.py projects/' + nama + ' --tanpa-narasi --lembar')
