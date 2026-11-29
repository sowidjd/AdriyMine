"""Pilih musik CC0 otomatis per bagian video (aturan §5: suasana berganti) → musik.json (hemat token).

  python3 projects/_bersama/pilih_musik.py projects/<nama>             tulis musik.json + unduh lagunya
  python3 projects/_bersama/pilih_musik.py projects/<nama> --lihat     hanya tampilkan pilihan
  opsi: --suasana "masalah=tense,solusi=happy"  (ganti suasana bagian tertentu)

Bagian diambil dari id kalimat naskah.json: h/m/d = masalah, p = penyebab, s = solusi, r/c/z = penutup.
Lagu dipilih dari katalog CC0 (repos/video-background-music) yang cocok suasananya, bisa di-loop,
dan BELUM dipakai video lain (dilihat dari projects/*/musik.json), diurutkan agar tiap video berbeda.
"""
import json, os, re, sys, subprocess, hashlib
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); D = os.path.abspath(sys.argv[1]); a = sys.argv[1:]
N = json.load(open(os.path.join(D, 'naskah.json'))); L = [l for l in N['lines'] if not l.get('lewati')]
TR = [t for t in json.load(open(os.path.join(R, 'repos/video-background-music/manifest.json')))['tracks'] if t.get('license') == 'CC0-1.0']
SUASANA = {'masalah': ['mysterious', 'tense', 'calm'], 'penyebab': ['playful', 'dreamy', 'calm'], 'solusi': ['uplifting', 'happy', 'energetic'], 'penutup': ['happy', 'dreamy', 'uplifting']}
if '--suasana' in a:
    for kv in a[a.index('--suasana') + 1].split(','): k, v = kv.split('='); SUASANA[k.strip()] = [v.strip()]
BAG = {'h': 'masalah', 'm': 'masalah', 'd': 'masalah', 'p': 'penyebab', 'a': 'penyebab', 's': 'solusi', 'r': 'penutup', 'c': 'penutup', 'z': 'penutup'}
dipakai = set()
for f in os.listdir(os.path.join(R, 'projects')):
    p = os.path.join(R, 'projects', f, 'musik.json')
    if os.path.exists(p) and os.path.abspath(os.path.dirname(p)) != D:
        try: dipakai |= {m['file'] for m in json.load(open(p)).get('musik', [])}
        except Exception: pass
# kelompokkan kalimat berurutan per bagian
seg = []
for l in L:
    b = BAG.get(re.match(r'[a-z]+', l['id']).group()[0], 'penyebab')
    if seg and seg[-1][0] == b: seg[-1][2] = l['id']
    else: seg.append([b, l['id'], l['id']])
garam = int(hashlib.md5(N.get('judul', D).encode()).hexdigest(), 16)   # urutan berbeda tiap video, tetap sama bila dijalankan ulang
pilih, musik = {}, []
for b, dari, sampai in seg:
    if b not in pilih:
        cocok = [t for t in TR if t.get('loopable') and t['file'] not in dipakai and t['file'] not in {x['file'] for x in pilih.values()} and set(t.get('moods') or [t.get('mood')]) & set(SUASANA[b])]
        cocok.sort(key=lambda t: (SUASANA[b].index(next(m for m in SUASANA[b] if m in (t.get('moods') or [t.get('mood')]))), (int(hashlib.md5(t['id'].encode()).hexdigest(), 16) ^ garam) % 997))
        if not cocok: print(f'✗ tidak ada lagu untuk {b}'); continue
        pilih[b] = cocok[0]
    t = pilih[b]; musik.append({'file': t['file'], 'dari': dari, 'sampai': sampai, 'gain': .75 if b == 'masalah' else .85})
for b, t in pilih.items(): print(f"{b:9} {t['id'][:60]:60} {t.get('tempo')} {t.get('energy')} {','.join(t.get('moods') or [])}")
if '--lihat' in a: sys.exit()
for t in pilih.values(): subprocess.run(['python3', os.path.join(R, 'projects/musik/ambil_musik.py'), 'ambil', t['id']], capture_output=True)
ada = [t['file'] for t in pilih.values() if os.path.exists(os.path.join(R, 'projects/musik/cache', t['file']))]
p = os.path.join(D, 'musik.json'); cfg = json.load(open(p)) if os.path.exists(p) else {'nama': os.path.basename(D) + '-tiktok'}
cfg['musik'] = musik; cfg['_sumber_musik'] = {t['file']: f"{t['title']} (CC0-1.0, {t.get('source')})" for t in pilih.values()}
json.dump(cfg, open(p, 'w'), ensure_ascii=False, indent=1)
print(f'✓ {p}: {len(musik)} bagian, {len(pilih)} lagu ({len(ada)} sudah terunduh). Catat judul & lisensi di naskah (§5).')
