"""Susun preview 3D 10 detik (adegan pintu Ep07 Part 1: a34, a35) → plan.json (frame) + audio.wav (suara+sfx).
Jalankan: /root/vox/bin/python susun.py <folder-suara> <folder-keluar>"""
import sys, json, math, numpy as np, soundfile as sf
from scipy.signal import resample_poly
SR, FPS = 48000, 30
suara, out = sys.argv[1], sys.argv[2]
MIX = '/home/user/AdriyMine/projects/sfx-saya/mixkit/normal/'
def baca(f):
    x, sr = sf.read(f, always_2d=True); x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR, sr)
    return x
a34, a35 = baca(f'{suara}/a34-lambat.wav'), baca(f'{suara}/a35.wav')
d34, d35 = len(a34) / SR, len(a35) / SR
S1 = 3.0; t34 = S1 + 0.3; S2e = t34 + d34 + 0.5; t35 = S2e + 1.0; END = max(10.0, t35 + d35 + 0.9)
N = int(round(END * FPS))
def env(x):   # bukaan mulut per frame dari energi suara
    hop = SR // FPS; r = np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop]**2)) if i*hop < len(x) else 0 for i in range(int(len(x)/hop)+1)])
    r = r / (np.percentile(r, 95) + 1e-9); r = np.clip((r - 0.12) * 1.25, 0, 1)
    return np.convolve(r, [0.25, 0.5, 0.25], 'same')
e34, e35 = env(a34), env(a35)
def buka(e, t0, t):
    i = int(round((t - t0) * FPS)); return float(e[i]) if 0 <= i < len(e) else 0.0
def kedip(t, fase):
    u = (t + fase) % 3.1; return max(0.0, 1 - abs(u - 0.1) / 0.1) if u < 0.2 else 0.0
ease = lambda u: 0.5 - 0.5 * math.cos(math.pi * max(0, min(1, u)))
lerp = lambda a, b, u: [x + (y - x) * u for x, y in zip(a, b)]
R, T = [0.55, -1.75, 2.94], [0.9, -3.5, -0.2]
plan = []
for f in range(N):
    t = f / FPS
    pintu = -1.42 * ease((t - 0.4) / 1.8)
    rk = {'pos': R, 'e': {'ekspresi': 'takut', 'buka': round(buka(e34, t34, t), 2), 'kedip': round(kedip(t, 0.4), 2)}}
    tu = {'pos': T, 'e': {'ekspresi': 'sedih', 'buka': round(buka(e35, t35, t), 2), 'kedip': round(kedip(t, 1.7), 2), 'lihat': [0, 0.1]}}
    if t < S1:     # pintu dibuka: dari balik bahu Raka, maju pelan
        u = t / S1; cam = [lerp([1.6, 1.6, -0.3], [1.45, 1.58, -0.95], u), [0.85, 1.35, -3.5], 40]
    elif t < S2e:  # Raka: "Siapa kamu?"
        u = (t - S1) / (S2e - S1); cam = [lerp([0.8, 1.62, -2.62], [0.76, 1.62, -2.5], u), [0.55, 1.58, -1.75], 26]
    else:          # Raka tua menjawab, kamera maju pelan
        u = (t - S2e) / (END - S2e); cam = [lerp([0.68, 1.62, -2.5], [0.74, 1.61, -2.85], ease(u)), [0.9, 1.57, -3.5], 26]
    plan.append({'t': round(t, 4), 'pintu': round(pintu, 4), 'cam': cam, 'raka': rk, 'tua': tu})
json.dump(plan, open(f'{out}/plan.json', 'w'))
# ---- audio ----
A = np.zeros(int(END * SR) + SR)
def taruh(x, t, g=1.0, maks=None, pudar=0.6):
    if maks: x = x[:int(maks * SR)].copy(); n = int(pudar * SR); x[-n:] *= np.linspace(1, 0, n)
    i = int(t * SR); A[i:i + len(x)] += g * x[:len(A) - i]
db = lambda d: 10 ** (d / 20)
ruang = baca(MIX + 'cinematic-room-tone-loop.wav')
while len(ruang) < len(A): ruang = np.concatenate([ruang, ruang])
taruh(ruang[:len(A)] * np.minimum(1, np.arange(len(A)) / SR / 0.8), 0, db(-14))
taruh(baca(MIX + 'creaking-public-toilet-door.wav'), 0.35, db(-8), maks=2.2, pudar=0.6)
taruh(baca(MIX + 'hard-horror-hit-drum.wav'), 1.9, db(-6))
taruh(baca(MIX + 'bass-rumble-hum.wav'), S2e - 0.2, db(-12), maks=END - S2e + 0.2, pudar=1.0)
taruh(a34, t34, 1.0); taruh(a35, t35, 1.0)
A = A[:int(END * SR)]; pk = np.max(np.abs(A)); A = A / pk * db(-1.5) if pk > db(-1.5) else A
sf.write(f'{out}/audio.wav', A, SR)
print(f'durasi {END:.2f} dtk, frame {N}, a34 {t34:.2f}+{d34:.2f}, a35 {t35:.2f}+{d35:.2f}')
