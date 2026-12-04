"""Tiru suara dengan VoxCPM2 (hanya suara pemilik & orang yang sudah setuju).

Pakai:
  python tiru_suara.py <rekaman.wav> "<teks rekaman>" "<kalimat baru>" <keluaran.wav>
  (teks rekaman boleh "-" kalau tidak ada; hasilnya kurang mirip)

File rekaman asli dan hasil tiruan TIDAK diunggah ke GitHub (lihat .gitignore).
"""
import sys, time, soundfile as sf, torch
from voxcpm import VoxCPM

torch.set_num_threads(4)
ref, ref_text, text, out = sys.argv[1:5]
t0 = time.time()
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
print("model siap", round(time.time() - t0), "dtk", flush=True)
kw = dict(reference_wav_path=ref)
if ref_text != "-":
    kw.update(prompt_wav_path=ref, prompt_text=ref_text)
t0 = time.time()
wav = model.generate(text=text, cfg_value=2.0, inference_timesteps=10, **kw)
sf.write(out, wav, model.tts_model.sample_rate)
print("selesai", round(time.time() - t0), "dtk, audio", round(len(wav) / model.tts_model.sample_rate, 1), "dtk")
