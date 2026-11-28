"""Jalankan semua langkah video dengan 1 perintah (hemat token & panggilan alat). Berhenti di langkah yang butuh tindakan.

  python3 projects/_bersama/buat_video.py projects/<nama>              narasi → timeline → lembar → render → campur → cek
  python3 projects/_bersama/buat_video.py projects/<nama> --lembar     berhenti setelah lembar.jpg (cek tampilan dulu)
  python3 projects/_bersama/buat_video.py projects/<nama> --uji        render cepat 540p (uji.mp4) alih-alih final
  opsi: --target 170 (detik, untuk susun_per_kalimat) · --tanpa-narasi (pakai timeline perkiraan, untuk cek visual sebelum rekam)

Urutan: (1) cocokkan.py --salin: salin kalimat dari pustaka suara ke narasi/ (2) cek kalimat yang belum punya rekaman →
berhenti & tampilkan daftar untuk direkam (3) susun_per_kalimat.py → narasi.wav + timeline.json (4) render.mjs --lembar
(5) render.mjs (6) campur.py → video final (7) cek_video.py.
"""
import json, os, subprocess, sys, time
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); a = sys.argv[1:]
D = os.path.abspath(a[0]); rel = os.path.relpath(D, R); opsi = lambda k: a[a.index(k) + 1] if k in a else None
N = json.load(open(os.path.join(D, 'naskah.json'))); L = [l for l in N['lines'] if not l.get('lewati')]; suara = N.get('suara', 'hasan')
def jalan(judul, cmd, wajib=True):
    t = time.time(); print(f'▶ {judul}', flush=True); r = subprocess.run(cmd, cwd=R, capture_output=True, text=True)
    keluar = (r.stdout + r.stderr).strip().split('\n'); print('   ' + '\n   '.join([x for x in keluar if x.strip()][-4:]) + f'   ({time.time() - t:.0f} s)')
    if wajib and r.returncode: print(f'✗ berhenti: {judul} gagal'); sys.exit(1)
if '--tanpa-narasi' in a:
    jalan('timeline perkiraan (tanpa suara)', ['python3', 'projects/_bersama/perkiraan.py', rel, L[0]['id']])
else:
    jalan('pustaka suara → narasi/', ['python3', 'projects/suara/pustaka/cocokkan.py', rel, '--salin', '--suara', suara], wajib=False)
    kurang = [l for l in L if not os.path.exists(os.path.join(D, 'narasi', l['id'] + '.mp3'))]
    if kurang:
        print(f'✗ {len(kurang)} kalimat belum punya rekaman (narasi/<id>.mp3). Rekam dulu (ElevenLabs, suara {suara}), lalu jalankan lagi:')
        for l in kurang: print(f"   {l['id']}: [{l.get('style', '')}] {l['text']}")
        print('   (untuk cek tampilan sebelum rekam: tambah --tanpa-narasi)'); sys.exit(2)
    jalan('susun narasi + timeline', ['python3', 'projects/suara/susun_per_kalimat.py', rel] + ([opsi('--target')] if opsi('--target') else []))
jalan('lembar cuplikan', ['node', 'projects/_bersama/render.mjs', rel, '--lembar'])
if '--lembar' in a: print(f'→ lihat {rel}/lembar.jpg, perbaiki adegan, lalu jalankan lagi tanpa --lembar'); sys.exit(0)
jalan('render video' + (' (uji 540p)' if '--uji' in a else ''), ['node', 'projects/_bersama/render.mjs', rel] + (['--cepat'] if '--uji' in a else []))
if '--uji' not in a and '--tanpa-narasi' not in a: jalan('campur audio → video final', ['python3', 'projects/_bersama/campur.py', rel])
print('▶ cek checklist'); subprocess.run(['python3', 'projects/_bersama/cek_video.py', rel], cwd=R)
