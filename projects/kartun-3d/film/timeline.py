"""Susun timeline film dari daftar shot + panjang suara: durasi tiap shot, waktu mulai tiap kalimat, gerak mulut.

Pakai: python3 timeline.py <ep> <folder-suara> [--target 175]
Hasil: cerita/<ep>/timeline.json
Durasi shot = pre + panjang suara + post (shot tanpa suara memakai 'dur'). Jeda bawaan disesuaikan supaya total = target.
"""
import sys, os, json, re, subprocess
import numpy as np, soundfile as sf
ep, vdir = sys.argv[1], sys.argv[2]
target = float(sys.argv[sys.argv.index('--target') + 1]) if '--target' in sys.argv else None
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
FPS = 24
SUARA_KE_TOKOH = {'abas': 'pakrt', 'ririn': 'ani', 'gading': 'riko', 'lastri': 'sri', 'kakek-steven': 'kakek'}
# baca SHOTS dari shots.js lewat node (sumber data satu-satunya)
shots = json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
    f"import('{root}/cerita/{ep}/shots.js').then(m => console.log(JSON.stringify({{S: m.SHOTS, P: m.POKOKNYA || {{}}}})))"]))
S, POK = shots['S'], shots['P']
dialog = {d['id']: d for d in json.load(open(f'{root}/cerita/{ep}/dialog.json'))}

def env(path):   # tingkat buka mulut per frame: 0 tutup, 1 setengah, 2 lebar
    a, sr = sf.read(path, dtype='float32'); hop = sr // FPS
    r = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)])
    r = r / (np.percentile(r, 95) + 1e-9)
    lv = np.where(r < 0.18, 0, np.where(r < 0.55, 1, 2))
    for i in range(1, len(lv) - 1):          # mulut terbuka-tutup bergantian supaya tidak kaku
        if lv[i] == 2 and lv[i - 1] == 2 and i % 3 == 0: lv[i] = 1
    return lv.tolist()

DEF_PRE, DEF_POST = 0.2, 0.35
def build(scale):
    t, out, lines = 0.0, [], []
    for s in S:
        if s.get('line'):
            f = f'{vdir}/{s["line"]}.wav'; dur_a = sf.info(f).duration if os.path.exists(f) else 2.0
            pre = s.get('pre', DEF_PRE * scale); post = s.get('post', DEF_POST * scale)
            d = pre + dur_a + post
            spk = SUARA_KE_TOKOH[dialog[s['line']]['suara']]
            lines.append({'id': s['line'], 'shot': s['id'], 'char': spk, 'start': round(t + pre, 3), 'file': f, 'durasi': dur_a})
        else: d, spk = s['dur'], None
        d = max(d, 0.9)
        out.append({'id': s['id'], 'waktu': s['waktu'], 'start': round(t, 3), 'dur': round(round(d * FPS) / FPS, 4), 'speaker': spk})
        t += out[-1]['dur']
    return out, lines, t
scale = 1.0
out, lines, total = build(scale)
if target:   # sesuaikan jeda bawaan supaya total mendekati target
    for _ in range(30):
        scale *= 1 + (target - total) / max(total, 1) * 3; scale = max(0.2, min(scale, 6)); out, lines, total = build(scale)
for L in lines:
    L['env'] = env(L['file']) if os.path.exists(L['file']) else [1, 2, 1, 0] * 12
tl = {'fps': FPS, 'total': round(total, 2), 'jeda_skala': round(scale, 3), 'shots': out, 'lines': lines, 'pokoknya': POK}
json.dump(tl, open(f'{root}/cerita/{ep}/timeline.json', 'w'))
print(f'total {total:.1f} dtk, {len(out)} shot, {len(lines)} kalimat, skala jeda {scale:.2f}')
