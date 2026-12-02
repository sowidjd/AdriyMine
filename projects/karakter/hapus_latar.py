"""Hapus latar putih / kotak-kotak abu tercetak dari lembar foto tokoh (tanpa unduh model, cukup numpy+scipy).
   python3 projects/karakter/hapus_latar.py projects/karakter/aset/arfiy/lembar/lembar-24.png [lembar-31.png ...]
Cara kerja: piksel terang & netral (abu muda/putih, selisih warna kecil) yang tersambung ke tepi gambar dianggap latar.
Kaus putih di dalam jaket aman karena tidak tersambung ke tepi. File asli disimpan sebagai <nama>.asli.png (sekali)."""
import sys, os, shutil
import numpy as np
from PIL import Image
from scipy import ndimage

TERANG = int(os.environ.get('TERANG', 234))
LUBANG = os.environ.get('LUBANG', '1') != '0'   # LUBANG=0: jangan hapus area terang yang terkurung (bila kaus putih ikut terhapus)   # batas bawah kecerahan latar
for f in sys.argv[1:]:
    asli = f.replace('.png', '.asli.png')
    if not os.path.exists(asli): shutil.copy(f, asli)
    a = np.array(Image.open(asli).convert('RGBA')); rgb = a[..., :3].astype(int)
    netral = (rgb.max(-1) - rgb.min(-1) < 10) & (rgb.min(-1) >= TERANG)
    netral |= a[..., 3] < 200                         # latar setengah transparan (cahaya putih)
    lab, n = ndimage.label(netral)
    tepi = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    latar = np.isin(lab, list(tepi))
    # lubang latar yang terkurung (mis. di antara lengan & kepala): kotak-kotak (campuran ~240 & ~254) atau setengah transparan.
    # Kaus putih halus tidak kena karena tidak punya pola kotak-kotak dan alpha-nya penuh.
    terang = rgb.min(-1)
    # nilai abu khas latar ini (mis. 240 & 254): lubang harus hampir seluruhnya bernilai itu
    hist = np.bincount(terang[latar], minlength=256); khas = np.argsort(hist)[-6:]
    dekatKhas = np.isin(terang, [k + d for k in khas for d in (-1, 0, 1)])
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if i in tepi or sl is None: continue
        m = lab[sl] == i
        if m.sum() < 200: continue
        t = terang[sl][m]; al = a[..., 3][sl][m]
        if al.mean() < 220 or (LUBANG and dekatKhas[sl][m].mean() > .7): latar[sl] |= m
    # SEPATU=n: kembalikan bagian putih sepatu yang ikut terhapus (latar dan sol sama-sama putih):
    # badan ditutup (closing n px) hanya di 14% bawah gambar, lubang kecil di dalamnya dikembalikan
    n_s = int(os.environ.get('SEPATU', 0))
    if n_s:
        y0 = int(latar.shape[0] * .86); badan = ~latar[y0:]
        tutup = ndimage.binary_fill_holes(ndimage.binary_closing(badan, iterations=n_s, border_value=0))
        latar[y0:] &= ~tutup
    # pinggiran 1 px di sekitar latar yang masih terang ikut dibuang (sisa anti-alias abu)
    pinggir = ndimage.binary_dilation(latar, iterations=1) & ~latar & (rgb.min(-1) >= TERANG - 20) & (rgb.max(-1) - rgb.min(-1) < 16)
    # PINGGIR=n: piksel putih/abu muda sampai n px dari latar ikut dibuang (titik sisa kotak-kotak yang menempel di tepi badan)
    n_p = int(os.environ.get('PINGGIR', 0))
    if n_p:
        dekat = ndimage.binary_dilation(latar | pinggir, iterations=n_p)
        pinggir |= dekat & (rgb.min(-1) >= TERANG - 30) & (rgb.max(-1) - rgb.min(-1) < 20)
    a[..., 3] = np.where(latar | pinggir, 0, np.maximum(a[..., 3], 255 * (a[..., 3] >= 200)))
    Image.fromarray(a).save(f, optimize=True)
    print(f'  {os.path.basename(f)}: latar {latar.mean():.0%} dihapus')
