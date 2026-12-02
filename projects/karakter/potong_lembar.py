"""Potong lembar foto tokoh (latar transparan, beberapa pose berjajar) menjadi satu PNG per pose.
   python3 projects/karakter/potong_lembar.py projects/karakter/aset/arfiy
Membaca <outfit>/lembar/lembar-*.png, menulis <outfit>/pose/lembar-NN-K.png (K = urutan kiri ke kanan) dan
<outfit>/pose/daftar.jpg (ringkasan bernomor untuk memberi nama pose di peta.json).
Pembersihan:
  - hanya komponen piksel terbesar tiap pose yang dipakai (bintik sisa penghapusan latar dibuang);
  - pinggiran merah/kuning tipis sisa penghapusan latar dikikis 2 px dan dihaluskan.
Lembar yang latarnya tidak transparan dilewati (perlu dihapus latarnya dulu)."""
import sys, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

D = os.path.abspath(sys.argv[1]); OUT = os.path.join(D, 'pose'); os.makedirs(OUT, exist_ok=True)
hasil = []
import json
J = os.path.join(D, 'lembar', 'jumlah.json'); JUMLAH = json.load(open(J)) if os.path.exists(J) else {}
for f in sorted(g for g in glob.glob(os.path.join(D, 'lembar', 'lembar-*.png')) if '.asli' not in g):
    nama = os.path.splitext(os.path.basename(f))[0]; im = Image.open(f).convert('RGBA'); a = np.array(im)
    alpha = a[..., 3]
    if (alpha > 250).mean() > .9: print(f'  lewati {nama}: latar tidak transparan'); continue
    m = alpha > 60
    lab, n = ndimage.label(ndimage.binary_closing(m, iterations=3))
    if not n: continue
    ukuran = ndimage.sum(m, lab, range(1, n + 1)); besar = [i + 1 for i, s in enumerate(ukuran) if s > m.sum() * .04]
    # pose yang bersentuhan (satu komponen berisi 2-3 orang) dipisah di lembah profil kolom, sampai jumlah pose = 4
    # jumlah pose per lembar: bawaan 4, kecuali diatur di lembar/jumlah.json (mis. {"lembar-83": 5})
    PER = JUMLAH.get(nama, int(os.environ.get('POSE_PER_LEMBAR', 4)))
    while len(besar) < PER:
        lebar = {i: ndimage.find_objects((lab == i).astype(int))[0][1] for i in besar}; i = max(besar, key=lambda k: lebar[k].stop - lebar[k].start)
        xs = lebar[i]; prof = ndimage.uniform_filter1d((lab[:, xs] == i).sum(0).astype(float), 25); w = xs.stop - xs.start
        tengah = prof[int(w * .2):int(w * .8)]
        if not len(tengah): break
        cut = xs.start + int(w * .2) + int(np.argmin(tengah)); baru = lab.max() + 1
        kanan = (lab == i) & (np.arange(lab.shape[1])[None, :] >= cut); lab[kanan] = baru; besar.append(baru)
    kotak = sorted([(ndimage.find_objects((lab == i).astype(int))[0], i) for i in besar], key=lambda x: x[0][1].start)
    for k, (sl, i) in enumerate(kotak, 1):
        ys, xs = sl; pad = 6
        y0, y1 = max(0, ys.start - pad), min(a.shape[0], ys.stop + pad); x0, x1 = max(0, xs.start - pad), min(a.shape[1], xs.stop + pad)
        bagian = a[y0:y1, x0:x1].copy(); t0 = ndimage.binary_opening(lab[y0:y1, x0:x1] == i, iterations=2); l2, n2 = ndimage.label(t0)
        topeng = ndimage.binary_fill_holes(l2 == (1 + int(np.argmax(ndimage.sum(t0, l2, range(1, n2 + 1))))) if n2 else t0)
        # kikis pinggiran berwarna sisa latar: alpha dikali topeng yang dikikis 2 px lalu dihaluskan
        kikis = ndimage.binary_erosion(topeng, iterations=2).astype(np.float32)
        halus = ndimage.gaussian_filter(kikis, 1.0)
        bagian[..., 3] = (bagian[..., 3].astype(np.float32) * np.clip(halus * 1.15, 0, 1)).astype(np.uint8)
        # piksel tepi yang masih kemerahan/kekuningan: turunkan alpha
        asli_a = a[y0:y1, x0:x1, 3]   # alpha asli: sisa latar biasanya setengah transparan, kulit (jari) tidak
        r, g, b = [bagian[..., c].astype(int) for c in range(3)]
        tepi = (kikis > 0) & ~ndimage.binary_erosion(kikis > 0, iterations=3)
        warna = ((r - g > 60) & (r - b > 60)) | ((r > 200) & (g > 170) & (b < 90))
        bagian[..., 3][tepi & warna & (asli_a < 245)] = 0
        p = Image.fromarray(bagian); bb = p.getbbox(); p = p.crop(bb) if bb else p
        fn = f'{nama}-{k}.png'; p.save(os.path.join(OUT, fn), optimize=True); hasil.append((fn, p, im.height))
    print(f'  {nama}: {len(kotak)} pose')

# ringkasan bernomor
if hasil:
    tw, th, kol = 220, 300, 8; rows = (len(hasil) + kol - 1) // kol; sh = Image.new('RGB', (tw * kol, th * rows), (40, 44, 52)); dr = ImageDraw.Draw(sh)
    for j, (fn, p, _) in enumerate(hasil):
        q = p.copy(); q.thumbnail((tw - 10, th - 36)); x, y = (j % kol) * tw, (j // kol) * th
        bg = Image.new('RGB', q.size, (230, 232, 236)); bg.paste(q, (0, 0), q); sh.paste(bg, (x + (tw - q.width) // 2, y + 4))
        dr.text((x + 6, y + th - 28), fn.replace('lembar-', '').replace('.png', ''), fill=(255, 255, 255))
    sh.save(os.path.join(OUT, 'daftar.jpg'), quality=85)
print(f'✓ {len(hasil)} pose di {OUT} (ringkasan: daftar.jpg)')
