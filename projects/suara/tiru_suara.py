"""Tiru suara dengan VoxCPM2 (hanya suara pemilik & orang yang sudah setuju).

Pakai:
  python tiru_suara.py <rekaman.wav> "<teks rekaman>" "<kalimat baru>" <keluaran.wav>
  (teks rekaman boleh "-" kalau tidak ada; hasilnya kurang mirip)
  Tambahkan --naik N di akhir untuk menaikkan nada N semiton (suara anak: Fira + --naik 3)

File rekaman asli dan hasil tiruan TIDAK diunggah ke GitHub (lihat .gitignore).
"""
import sys, time, subprocess, soundfile as sf, torch
from voxcpm import VoxCPM

torch.set_num_threads(4)
ref, ref_text, text, out = sys.argv[1:5]
naik = float(sys.argv[sys.argv.index("--naik") + 1]) if "--naik" in sys.argv else 0
t0 = time.time()
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
print("model siap", round(time.time() - t0), "dtk", flush=True)
kw = dict(reference_wav_path=ref)
if ref_text != "-":
    kw.update(prompt_wav_path=ref, prompt_text=ref_text)
t0 = time.time()
wav = model.generate(text=text, cfg_value=2.0, inference_timesteps=10, **kw)
sr = model.tts_model.sample_rate
if naik:   # naikkan nada (ikut warna suara, jadi terdengar lebih kecil), tempo sedikit lebih cepat
    tmp = out + ".asli.wav"; sf.write(tmp, wav, sr); f = 2 ** (naik / 12)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", f"asetrate={sr}*{f},aresample={sr},atempo={1.05 / f}", out], check=True)
else:
    sf.write(out, wav, sr)
print("selesai", round(time.time() - t0), "dtk, audio", round(len(wav) / model.tts_model.sample_rate, 1), "dtk")
