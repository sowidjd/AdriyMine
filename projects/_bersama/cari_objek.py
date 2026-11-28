"""Cari gambar hewan/benda di katalog aset ADRIY (hemat token: 1 baris per hasil).
  python3 projects/_bersama/cari_objek.py kucing          → nama untuk { pakai: 'gambar', objek: '<nama>' }
  python3 projects/_bersama/cari_objek.py laut --semua    (semua hasil, bawaan 12)
"""
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(D, 'objek_peta.js')).read(); rows = json.loads(s[s.index('OBJEK_PETA = ') + 13:s.rindex(']') + 1])
kata = [a.lower() for a in sys.argv[1:] if not a.startswith('--')]; n = 10**9 if '--semua' in sys.argv else 12
hasil = []
for nama, f, w, h, kk in rows:
    teks = ' '.join([nama.replace('_', ' '), f.replace('_', ' '), *kk]).lower()
    if all(k in teks for k in kata): hasil.append((0 if any(k in kk for k in kata) or nama in kata else 1, nama, f.split('/')[0], kk))
hasil.sort()
for _, nama, kat, kk in hasil[:n]: print(f"{nama}  [{kat}]  kata: {', '.join(kk[:4])}")
print(f'— {min(n, len(hasil))} dari {len(hasil)}', file=sys.stderr)
