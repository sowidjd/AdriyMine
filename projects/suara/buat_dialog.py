"""Buat semua kalimat dialog sekaligus (model dimuat sekali), cek Whisper, atur tempo, seragamkan keras suara.

Pakai: python buat_dialog.py <dialog.json> <folder-keluaran>
dialog.json: [{"id", "suara" (ID di DAFTAR-SUARA.md), "teks", "tempo", "gain" (dB), "takes"}]
Hasil: <folder>/<id>.wav (48 kHz mono, -16 LUFS) + <folder>/hasil.json (durasi, skor Whisper, teks terbaca).
Folder keluaran harus di dalam hasil-tiruan/ (tidak diunggah ke GitHub).
"""
import sys, os, json, re, difflib, subprocess, time
import numpy as np, soundfile as sf, scipy.signal as ss, torch
from voxcpm import VoxCPM
from faster_whisper import WhisperModel

torch.set_num_threads(os.cpu_count() or 4)
here = os.path.dirname(os.path.abspath(__file__))
lines = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False); sr = model.tts_model.sample_rate
asr = WhisperModel("small", device="cpu", compute_type="int8")
ANGKA = {"satu": "1", "dua": "2", "tiga": "3", "empat": "4", "lima": "5", "enam": "6", "tujuh": "7", "delapan": "8", "sembilan": "9", "sepuluh": "10", "sebelas": "11"}
SAMA = {"gak": "nggak", "ga": "nggak", "enggak": "nggak", "kalo": "kalau", "tv": "tivi"}
def norm(s):
    w = re.sub(r"[^a-z0-9 ]", " ", s.lower().replace("erte", "rt").replace("-", " ")).split()
    return [SAMA.get(ANGKA.get(x, x), ANGKA.get(x, x)) for x in w]
def score(wav, teks):
    a = ss.resample_poly(wav, 16000, sr).astype("float32")
    got = " ".join(x.text for x in asr.transcribe(a, language="id")[0])
    return difflib.SequenceMatcher(None, norm(teks), norm(got)).ratio(), got.strip()

hasil = json.load(open(f"{out}/hasil.json")) if os.path.exists(f"{out}/hasil.json") else {}
for L in lines:
    if L["id"] in hasil: continue
    ref = f"{here}/rekaman/{L['suara']}.wav"; reftxt = open(f"{here}/rekaman/{L['suara']}.txt").read().strip()
    best = None; t0 = time.time()
    for k in range(max(L.get("takes", 1), 1) + 2):          # takes yang diminta + 2 cadangan kalau ada kata salah
        wav = model.generate(text=L["teks"], reference_wav_path=ref, prompt_wav_path=ref, prompt_text=reftxt, cfg_value=2.0, inference_timesteps=10)
        s, got = score(wav, L["teks"])
        if best is None or s > best[0]: best = (s, got, wav)
        if k + 1 >= L.get("takes", 1) and best[0] >= 0.85: break
    raw = f"{out}/{L['id']}.mentah.wav"; sf.write(raw, best[2], sr)
    naik = L.get("naik", 0); f = 2 ** (naik / 12)   # geser nada (suara anak: fira + naik 3, sedikit lebih cepat)
    pitch = f"asetrate={sr}*{f},aresample={sr}," if naik else ""
    af = pitch + f"atempo={L.get('tempo', 1) * (1.05 if naik >= 2 else 1) / f},volume={L.get('gain', 0)}dB,loudnorm=I=-16:TP=-1.5:LRA=11,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", af, "-ar", "48000", "-ac", "1", f"{out}/{L['id']}.wav"], check=True)
    os.remove(raw)
    dur = sf.info(f"{out}/{L['id']}.wav").duration
    hasil[L["id"]] = {"durasi": round(dur, 2), "skor": round(best[0], 2), "terbaca": best[1]}
    json.dump(hasil, open(f"{out}/hasil.json", "w"), indent=1, ensure_ascii=False)
    print(L["id"], f"{dur:.1f}s skor {best[0]:.2f} ({time.time() - t0:.0f}s):", best[1], flush=True)
print("SELESAI")
