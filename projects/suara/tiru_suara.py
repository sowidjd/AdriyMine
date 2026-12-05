"""Tiru suara dengan VoxCPM2 (hanya suara pemilik & orang yang sudah setuju).

Pakai:
  python tiru_suara.py <rekaman.wav> "<teks rekaman>" "<kalimat baru>" <keluaran.wav>
  (teks rekaman boleh "-" kalau tidak ada; hasilnya kurang mirip)
  Tambahkan --naik N di akhir untuk menggeser nada N semiton (boleh minus; suara anak: Fira + --naik 3)
  Tambahkan --tempo X untuk mengubah kecepatan bicara tanpa mengubah nada (0.9 = lebih pelan, 1.1 = lebih cepat)

File rekaman asli dan hasil tiruan TIDAK diunggah ke GitHub (lihat .gitignore).
"""
import sys, time, subprocess, soundfile as sf, torch
from voxcpm import VoxCPM

torch.set_num_threads(4)
ref, ref_text, text, out = sys.argv[1:5]
opt = lambda k, d: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
naik, tempo = opt("--naik", 0), opt("--tempo", 1)
t0 = time.time()
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
print("model siap", round(time.time() - t0), "dtk", flush=True)
kw = dict(reference_wav_path=ref)
if ref_text != "-":
    kw.update(prompt_wav_path=ref, prompt_text=ref_text)
t0 = time.time()
wav = model.generate(text=text, cfg_value=2.0, inference_timesteps=10, **kw)
sr = model.tts_model.sample_rate
if naik or tempo != 1:
    # geser nada ikut warna suara (naik = terdengar lebih kecil); suara anak juga dibuat sedikit lebih cepat
    tmp = out + ".asli.wav"; sf.write(tmp, wav, sr); f = 2 ** (naik / 12)
    at = tempo * (1.05 if naik >= 2 else 1) / f   # >= 2 semiton dianggap suara anak
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"asetrate={sr}*{f},aresample={sr},atempo={at}", out], check=True)
    import os; os.remove(tmp)
else:
    sf.write(out, wav, sr)
print("selesai", round(time.time() - t0), "dtk, audio", round(len(wav) / model.tts_model.sample_rate, 1), "dtk")
