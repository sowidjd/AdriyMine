"""Cari kalimat yang SUDAH direkam di pustaka suara (§17), 1 baris per hasil (hemat token).
  python3 projects/suara/pustaka/cari.py tidur                → id + teks (pakai di naskah.json: "pustaka": "<id>" atau salin teksnya persis)
  python3 projects/suara/pustaka/cari.py "kamu pernah" --suara amy -n 30
"""
import json, os, re, sys
P = os.path.dirname(os.path.abspath(__file__)); a = sys.argv[1:]
suara = a[a.index('--suara') + 1] if '--suara' in a else 'hasan'; n = int(a[a.index('-n') + 1]) if '-n' in a else 15
kata = [x.lower() for i, x in enumerate(a) if not x.startswith('-') and (i == 0 or a[i - 1] not in ('--suara', '-n'))]
F = [e for e in json.load(open(os.path.join(P, 'indeks.json')))['frasa'] if e['suara'] == suara]
bersih = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t)
H = [e for e in F if all(k in bersih(e['teks']).lower() for k in kata)]
for e in H[:n]: print(f"{e['id']}: {bersih(e['teks'])}")
print(f'— {min(n, len(H))} dari {len(H)} ({suara})', file=sys.stderr)
