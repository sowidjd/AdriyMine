"""Rakit video akhir: klip gambar + subtitle kata per kata + teks layar + suara dialog + musik + efek suara.

Pakai (python venv /root/vox, butuh faster-whisper & soundfile):
  /root/vox/bin/python film/rakit.py <ep>
Membaca cerita/<ep>/timeline.json, shots.js (teks/sfx/diam), klip di cerita/<ep>/hasil/klip/.
Hasil: cerita/<ep>/hasil/<ep>.mp4 (+ subtitle.ass, suara.wav).
"""
import sys, os, json, re, subprocess
import numpy as np, soundfile as sf
from scipy.signal import resample_poly, butter, sosfilt

ep = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here); repo = os.path.dirname(os.path.dirname(root))
cer = f'{root}/cerita/{ep}'; hasil = f'{cer}/hasil'
TL = json.load(open(f'{cer}/timeline.json'))
SH = {s['id']: s for s in json.loads(subprocess.check_output(['node', '--input-type=module', '-e',
      f"import('{cer}/shots.js').then(m => console.log(JSON.stringify(m.SHOTS)))"]))}
dialog = {d['id']: d for d in json.load(open(f'{cer}/dialog.json'))}
cfg = json.load(open(f'{cer}/rakit.json'))          # teks layar, kata kunci, musik, efek: khusus per episode
shot_at = {s['id']: s for s in TL['shots']}
SR = 48000; total = TL['total']

# ---------------------------------------------------------------- subtitle
def tampil(t):   # ejaan untuk TTS -> ejaan tampilan
    for a, b in cfg.get('ejaan', {}).items(): t = t.replace(a, b)
    return t

def waktu_kata(L, words):
    """Waktu mulai tiap kata (detik, relatif ke awal kalimat) dari Whisper, dicocokkan lewat posisi huruf."""
    from faster_whisper import WhisperModel
    global asr
    if 'asr' not in globals(): asr = WhisperModel('small', device='cpu', compute_type='int8')
    a, sr = sf.read(L['file'], dtype='float32')
    segs, _ = asr.transcribe(a if sr == 16000 else resample_poly(a, 16000, sr).astype('float32'), language='id', word_timestamps=True)
    ww = [w for s in segs for w in s.words]
    dur = L['durasi']
    if not ww: return [dur * i / len(words) for i in range(len(words))], dur
    # posisi relatif (0..1) tiap kata naskah menurut jumlah huruf -> waktu menurut kata Whisper pada posisi yang sama
    def cum(xs): c = np.cumsum([0] + [max(len(re.sub(r'\W', '', x)), 1) for x in xs]); return c / c[-1]
    pw, pd = cum([w.word for w in ww]), cum(words)
    starts_w = np.array([w.start for w in ww] + [ww[-1].end])
    return [float(np.interp(p, pw, starts_w)) for p in pd[:-1]], float(ww[-1].end)

def ass_time(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'

KUNING, PUTIH = '&H002EDCFF&', '&H00FFFFFF&'   # kuning #FFDC2E (urutan BGR)
kunci = [k.lower() for k in cfg.get('kunci', [])]
def warnai(words):   # tandai kata yang termasuk frasa kunci
    low = [re.sub(r'[^\w-]', '', w.lower()) for w in words]; hit = [False] * len(words)
    for k in kunci:
        kw = [re.sub(r'[^\w-]', '', x) for x in k.split()]
        for i in range(len(words) - len(kw) + 1):
            if low[i:i + len(kw)] == kw: hit[i:i + len(kw)] = [True] * len(kw)
    return hit

ev = []   # (layer, start, end, style, text)
cache_f = f'{hasil}/kata.json'; cache = json.load(open(cache_f)) if os.path.exists(cache_f) else {}
for L in TL['lines']:
    teks = tampil(dialog[L['id']]['teks']); words = teks.split()
    key = f"{L['id']}|{L['durasi']:.3f}"
    if key not in cache: cache[key] = waktu_kata(L, words)
    st, end_rel = cache[key]
    st = [L['start'] + x for x in st]; hit = warnai(words)
    shot = shot_at[L['shot']]; shot_end = shot['start'] + shot['dur']
    # potong jadi frasa pendek (maks 3 kata, putus setelah tanda baca)
    groups, g = [], []
    for i, w in enumerate(words):
        g.append(i)
        sisa = next((j - i for j in range(i, len(words)) if re.search(r'[.,!?…]$', words[j])), len(words) - 1 - i)  # kata tersisa sampai tanda baca
        if re.search(r'[.,!?…]$', w) and (len(g) >= 2 or w.endswith(('!', '?', '.', '…'))) or len(g) >= 3 and sisa != 1 or len(g) >= 4:
            groups.append(g); g = []
    if g: groups.append(g)
    for gi, g in enumerate(groups):
        g_end = st[groups[gi + 1][0]] if gi + 1 < len(groups) else min(L['start'] + end_rel + 0.35, shot_end)
        for j, i in enumerate(g):   # tiap kata muncul pada waktunya; kata berikut disiapkan transparan supaya posisi tidak bergeser
            t0 = st[i]; t1 = st[g[j + 1]] if j + 1 < len(g) else g_end
            if t1 - t0 < 0.02: continue
            parts = []
            for k in g:
                col = KUNING if hit[k] else PUTIH
                a = '&H00&' if k <= i else '&HFF&'
                parts.append(f'{{\\alpha{a}\\1c{col}}}{words[k]}')
            subY = SH[L['shot']].get('subY')   # posisi subtitle per shot (supaya tidak menutupi wajah/benda penting)
            ev.append((1, t0, t1, 'Sub', (r'{\an8\pos(540,%d)}' % subY if subY else '') + ' '.join(parts)))
json.dump(cache, open(cache_f, 'w'))

if cfg.get('pojok'): ev.append((2, 0, total, 'Pojok', (r'{\an7\pos(%d,%d)}' % tuple(cfg['pojok_pos']) if cfg.get('pojok_pos') else '') + cfg['pojok']))   # pojok_pos [x, y]: geser bila bertabrakan dengan tampilan layar   # label tetap di pojok kiri atas, mis. PART 1

# penghitung "Pokoknya ×n"
for sid, n in TL['pokoknya'].items():
    L = next(l for l in TL['lines'] if l['shot'] == sid); s = shot_at[sid]
    t0 = L['start'] + 0.05; t1 = s['start'] + s['dur'] + 1.2
    ev.append((3, t0, t1, 'Hitung', r'{\fscx40\fscy40\t(0,120,\fscx118\fscy118)\t(120,220,\fscx100\fscy100)\fad(0,200)}' + f'POKOKNYA ×{n}'))

# teks layar dari rakit.json: {shot, mulai, sampai(opsional), teks, gaya, kilat}
for T in cfg.get('teks', []):
    s = shot_at[T['shot']]; t0 = s['start'] + T.get('mulai', 0); t1 = s['start'] + T['sampai'] if 'sampai' in T else s['start'] + s['dur']
    if T.get('kilat'):   # layar putih sekejap
        ev.append((5, t0, t0 + 0.45, 'Kilat', r'{\an7\pos(0,0)\fad(0,380)\p1}m 0 0 l 1080 0 1080 1920 0 1920{\p0}'))
        continue
    fx = r'{\fad(150,150)\fscx80\fscy80\t(0,160,\fscx100\fscy100)}' if T.get('gaya', 'Atas') != 'Kaget' else r'{\fscx30\fscy30\t(0,140,\fscx115\fscy115)\t(140,260,\fscx100\fscy100)\frz-6\fad(0,200)}'
    ev.append((4, t0, t1, T.get('gaya', 'Atas'), fx + T['teks'].replace('\n', r'\N')))

ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter ExtraBold,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,7,2,8,90,150,1370,1
Style: Atas,Inter ExtraBold,78,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,8,3,8,90,150,250,1
Style: Kaget,Inter Black,120,&H002EDCFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,10,4,8,60,120,330,1
Style: Hitung,Inter ExtraBold,50,&H00000000,&H00FFFFFF,&H002EDCFF,&H64000000,0,0,0,0,100,100,0,0,3,14,0,9,0,170,150,1
Style: Pojok,Inter ExtraBold,46,&H00FFFFFF,&H00FFFFFF,&H003030E0,&H64000000,0,0,0,0,100,100,0,0,3,12,0,7,70,0,200,1
Style: Kilat,Inter,20,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ass += ''.join(f'Dialogue: {l},{ass_time(a)},{ass_time(b)},{st},,0,0,0,,{tx}\n' for l, a, b, st, tx in sorted(ev, key=lambda e: e[1]))
open(f'{hasil}/subtitle.ass', 'w').write(ass)

# ---------------------------------------------------------------- suara
N = int((total + 0.5) * SR); mix = np.zeros((N, 2), 'float32')
def muat(f, gain_db=0):
    a, sr = sf.read(f, dtype='float32', always_2d=True)
    if a.shape[1] == 1: a = np.repeat(a, 2, 1)
    a = a[:, :2]
    if sr != SR: a = resample_poly(a, SR, sr, axis=0).astype('float32')
    return a * 10 ** (gain_db / 20)
def taruh(a, t, sampai=None):
    i = int(t * SR)
    if i >= N: return
    a = a[:min(len(a), N - i)]
    if sampai is not None: a = a[:max(0, int((sampai - t) * SR))]
    mix[i:i + len(a)] += a

# dialog
bicara = np.zeros(N, 'float32')
for L in TL['lines']:
    a = muat(L['file']); taruh(a, L['start']); i = int(L['start'] * SR); bicara[i:i + len(a)] = 1

# musik per bagian, berhenti pada shot hening
SFXDIR = f'{repo}/repos/sfx-kit/sounds'; MUSDIR = f'{repo}/projects/musik/cache'
idx = {s['id']: i for i, s in enumerate(TL['shots'])}
music = np.zeros((N, 2), 'float32')
for B in cfg['musik']:
    a, b = shot_at[B['dari']], shot_at[B['sampai']]
    t0, t1 = a['start'], b['start'] + b['dur']
    m = muat(f'{MUSDIR}/{B["file"]}', B.get('gain', 0)); m = m[int(B.get('offset', 0) * SR):]
    n = int((t1 - t0) * SR); reps = int(np.ceil(n / len(m))) if len(m) else 1
    m = np.concatenate([m] * reps)[:n]
    f = int(0.4 * SR); m[:f] *= np.linspace(0, 1, f)[:, None]; m[-f:] *= np.linspace(1, 0, f)[:, None]
    i = int(t0 * SR); music[i:i + len(m)] += m[:N - i]
env = np.ones(N, 'float32')
for sid in cfg.get('hening', []):
    s = shot_at[sid]; i0, i1 = int(s['start'] * SR), int((s['start'] + s['dur']) * SR); env[i0:i1] = 0
# turunkan musik saat ada yang bicara (ducking halus), lalu haluskan semua perubahan
env = env * np.where(bicara > 0, 0.55, 1.0)
k = int(0.12 * SR); env = np.convolve(env, np.ones(k) / k, mode='same').astype('float32')
mix += music * env[:, None]

# jangkrik (sintesis) di adegan malam
rng = np.random.default_rng(7)
def jangkrik(dur):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n, 'float32')
    for f0, rate, ph in [(4400, 2.6, 0.0), (4950, 3.1, 0.4), (4100, 2.2, 0.8)]:
        car = np.sin(2 * np.pi * f0 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 30 * t))
        burst = (np.sin(2 * np.pi * rate * t + ph * 6) > 0.35).astype('float32')
        burst = np.convolve(burst, np.ones(400) / 400, 'same')
        out += car * burst * rng.uniform(0.6, 1.0)
    return np.stack([out * 0.9, out], 1) * 0.012
for s in TL['shots']:
    if s['waktu'] == 'malam': taruh(jangkrik(s['dur']), s['start'])

# ---- suara sintesis (pustaka efek tidak punya): desis & dengkur kucing, suasana kampung sore, riuh kerumunan
def _bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def _lp(x, hi): return sosfilt(butter(2, hi, 'lowpass', fs=SR, output='sos'), x)
def sintesis(nama, dur=None):
    r = np.random.default_rng(abs(hash(nama)) % 999)
    if nama == 'desis':
        n = int(1.0 * SR); t = np.arange(n) / SR; x = _bp(r.standard_normal(n), 2500, 9000) * np.minimum(1, t / 0.04) * np.exp(-t * 2.2); a = x * 0.35
    elif nama == 'dengkur':
        n = int(2.4 * SR); t = np.arange(n) / SR; x = _lp(r.standard_normal(n), 260) * (0.55 + 0.45 * np.sin(2 * np.pi * 26 * t)) * (0.4 + 0.6 * np.abs(np.sin(np.pi * t / 1.2))); a = x * 0.9
    elif nama == 'kampung':   # kicau burung acak + desir angin pelan
        n = int(dur * SR); a = _lp(r.standard_normal(n), 400) * 0.02
        tt = 0.3
        while tt < dur - 0.3:
            m = int(r.uniform(0.06, 0.12) * SR); t = np.arange(m) / SR; f0 = r.uniform(2600, 4200); f = f0 + r.uniform(-900, 900) * t / t[-1]
            ch = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / t[-1]) * r.uniform(0.02, 0.05)
            for k in range(r.integers(1, 4)): i = int((tt + k * 0.13) * SR); a[i:i + m] += ch[:max(0, min(m, n - i))]
            tt += r.uniform(0.5, 1.6)
    elif nama == 'riuh':      # gumam kerumunan
        n = int(dur * SR); t = np.arange(n) / SR; a = _bp(r.standard_normal(n), 250, 1400) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t) * np.sin(2 * np.pi * 1.9 * t + 1)) * 0.12
    elif nama == 'sirene':    # sirene polisi dua nada dari kejauhan, makin dekat
        n = int(3.2 * SR); t = np.arange(n) / SR; f = np.where((t * 1.6) % 1 < 0.5, 660, 880); ph = 2 * np.pi * np.cumsum(f) / SR
        a = _bp(np.sign(np.sin(ph)) * 0.5 + np.sin(ph), 400, 2500) * np.minimum(1, t / 1.8) * np.minimum(1, (3.2 - t) / 0.4) * 0.22
    elif nama == 'angin':     # desir angin sepi (rumah kosong)
        n = int(dur * SR); t = np.arange(n) / SR; a = _bp(r.standard_normal(n), 180, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * t) ** 2) * 0.06
    elif nama == 'dengung':   # dengung rendah yang janggal (kampung singgah)
        n = int((dur or 3.0) * SR); t = np.arange(n) / SR; a = (np.sin(2 * np.pi * 55 * t) * 0.5 + np.sin(2 * np.pi * 82.4 * t + np.sin(t * 0.7)) * 0.3 + _lp(r.standard_normal(n), 300) * 0.4) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.2 * t)) * 0.05
    elif nama in ('langkah1', 'langkah2'):   # satu langkah kaki: hentakan tumit rendah + gesekan sol
        n = int(0.22 * SR); t = np.arange(n) / SR; berat = 1.0 if nama == 'langkah1' else 0.8
        a = _lp(r.standard_normal(n), 700) * np.exp(-t * 55) * 0.9 * berat + _bp(r.standard_normal(n), 1500, 5000) * np.exp(-((t - 0.035) * 60) ** 2) * 0.12 + np.sin(2 * np.pi * 85 * t) * np.exp(-t * 40) * 0.35 * berat
    elif nama == 'statis':    # desis TV tabung / kaset
        n = int((dur or 1.0) * SR); t = np.arange(n) / SR; a = _bp(r.standard_normal(n), 1500, 7000) * 0.05 * (1 + 0.3 * np.sin(2 * np.pi * 60 * t))
    else: raise KeyError(nama)
    return np.stack([a, a], 1).astype('float32')
for B in cfg.get('suasana', []):   # {dari, sampai, jenis: kampung|riuh, gain}
    a0, b0 = shot_at[B['dari']], shot_at[B['sampai']]; t0, t1 = a0['start'], b0['start'] + b0['dur']
    x = sintesis(B['jenis'], t1 - t0) * 10 ** (B.get('gain', 0) / 20); f = int(0.5 * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None]; taruh(x, t0)

# efek suara: rakit.json "efek": {nama: {file, gain, ulang, jarak}} ; dipasang dari shots.js sfx + daftar tambahan
EF = cfg['efek']
def efek(nama, t):
    E = EF[nama]; f = E['file']
    if f.startswith('sintesis:'):
        a = sintesis(f[9:], E.get('maks', 3.0)) * 10 ** (E.get('gain', 0) / 20); taruh(a, t); return
    a = muat(f if f.startswith('/') else (f'{repo}/projects/sfx-saya/mixkit/normal/{f[7:]}.wav' if f.startswith('mixkit:') else f'{SFXDIR}/{f}' if not f.startswith('suara:') else f'{hasil}/{f[6:]}'), E.get('gain', 0))
    if E.get('maks'):   # potong efek panjang (suasana) dan pudarkan ujungnya
        a = a[:int(E['maks'] * SR)].copy(); f = min(len(a), int(0.6 * SR)); a[-f:] *= np.linspace(1, 0, f)[:, None]
    for r in range(E.get('ulang', 1)): taruh(a * (1 - 0.15 * r if E.get('turun') else 1), t + r * E.get('jarak', 0))
for s in TL['shots']:
    for nama, dt in SH[s['id']].get('sfx', []): efek(nama, s['start'] + dt)
# langkah kaki otomatis dari 'gerak' di shots.js (Walk/Run), selang-seling kiri/kanan, sedikit acak
rl = np.random.default_rng(11)
for s in TL['shots']:
    for k, G in (SH[s['id']].get('gerak') or {}).items():
        anim = G.get('anim', 'Walk')
        if anim not in ('Walk', 'Run') or G.get('senyap'): continue
        jarak = 0.3 if anim == 'Run' else 0.5; tt = G['t'][0] + 0.12; i = 0
        while tt < G['t'][1] - 0.05:
            a = sintesis('langkah1' if i % 2 == 0 else 'langkah2') * 10 ** ((cfg.get('langkah_gain', -6) + rl.uniform(-2, 1) + (2 if anim == 'Run' else 0)) / 20); taruh(a, s['start'] + tt)
            tt += jarak * rl.uniform(0.94, 1.06); i += 1
# suara latar tempat: rakit.json "latar": [{dari, sampai, efek}] — efek diulang sepanjang rentang, ujung dipudarkan
for B in cfg.get('latar', []):
    a0, b0 = shot_at[B['dari']], shot_at[B['sampai']]; t0, t1 = a0['start'], b0['start'] + b0['dur']; E = EF[B['efek']]; f = E['file']
    a = muat(f'{repo}/projects/sfx-saya/mixkit/normal/{f[7:]}.wav' if f.startswith('mixkit:') else f'{SFXDIR}/{f}', E.get('gain', 0)) if not f.startswith('sintesis:') else sintesis(f[9:], t1 - t0) * 10 ** (E.get('gain', 0) / 20)
    n = int((t1 - t0) * SR); a = np.concatenate([a] * int(np.ceil(n / len(a))))[:n].copy(); fd = min(n // 2, int(0.6 * SR)); a[:fd] *= np.linspace(0, 1, fd)[:, None]; a[-fd:] *= np.linspace(1, 0, fd)[:, None]; taruh(a, t0)
for nama, sid, dt in cfg.get('efek_tambahan', []): efek(nama, shot_at[sid]['start'] + dt)
for sid in TL['pokoknya']:
    L = next(l for l in TL['lines'] if l['shot'] == sid); efek('ting', L['start'] + 0.08)

peak = np.abs(mix).max(); mix = np.tanh(mix / max(peak, 1) * 1.1) * 0.95 if peak > 0.95 else mix
sf.write(f'{hasil}/suara.wav', mix[:int(total * SR)], SR)

# ---------------------------------------------------------------- gabung
if '--tanpa-video' in sys.argv: sys.exit(print('subtitle & suara siap'))
klip = sorted(f for f in os.listdir(f'{hasil}/klip') if f.endswith('.mp4') and not f.endswith('.tmp.mp4'))
assert len(klip) == len(TL['shots']), f'klip {len(klip)} dari {len(TL["shots"])}'
open(f'{hasil}/daftar.txt', 'w').write(''.join(f"file 'klip/{f}'\n" for f in klip))
out = f'{hasil}/{ep}.mp4'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{hasil}/daftar.txt', '-i', f'{hasil}/suara.wav',
                '-vf', f'ass={hasil}/subtitle.ass', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', out], check=True)
print('selesai:', out, f'{total:.1f} dtk')
