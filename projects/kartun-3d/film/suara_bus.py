"""Buat suara bus lewat (deru mesin + gesekan jalan, nada turun saat lewat): python film/suara_bus.py <keluaran.wav>"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, lfilter
SR = 48000; T = 2.6; t = np.arange(int(SR * T)) / SR
n = np.random.default_rng(3).standard_normal(len(t))
b, a = butter(2, [60 / (SR / 2), 900 / (SR / 2)], 'band'); road = lfilter(b, a, n)
f = 70 * (1 + 0.06 * np.tanh((1.3 - t) * 3))
eng = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(2 * np.pi * 2 * np.cumsum(f) / SR)
x = (road / np.abs(road).max() * 0.8 + eng * 0.35) * np.exp(-((t - 1.3) / 0.55) ** 2)
x = x / np.abs(x).max() * 0.7
sf.write(sys.argv[1], np.stack([x, x], 1).astype('float32'), SR)
