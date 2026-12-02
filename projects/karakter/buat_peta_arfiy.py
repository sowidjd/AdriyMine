"""Peta pose tokoh ARFIY (outfit santai, jaket hijau zaitun + celana kargo krem) -> aset/arfiy/peta.json + tokoh_peta.js.
   python3 projects/karakter/potong_lembar.py projects/karakter/aset/arfiy   # sekali: potong lembar jadi pose/
   python3 projects/karakter/buat_peta_arfiy.py
Badan penuh memakai potongan pose/lembar-NN-K.png. Close-up (dekat) memakai lembar-10 (setengah badan asli) dan potongan
bagian atas pose badan penuh (disimpan sebagai pose/dekat-*.png). Bentuk mulut (bicara) & kedip belum ada fotonya: kosong."""
import json, os, re
from PIL import Image
SINI = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(SINI, 'aset', 'arfiy'); P = os.path.join(D, 'pose')
TINGGI = {os.path.basename(f)[:9]: Image.open(os.path.join(D, 'lembar', f)).height for f in os.listdir(os.path.join(D, 'lembar')) if f.startswith('lembar-')}
# pose -> potongan badan penuh (urutan = varian; hanya varian pertama dipakai kecuali 'jalan')
PENUH = {
    'netral': ['01-1', '16-3', '75-1', '75-4'], 'sapa': ['11-1', '22-4', '28-2'], 'jelaskan': ['48-1', '13-1', '14-2', '22-1'], 'tunjuk': ['46-1', '47-1', '01-3', '16-4', '26-1'],
    'angkat': ['13-3', '17-1'], 'jalan': ['34-1', '35-1', '37-1'], 'kaget': ['18-1', '24-2', '45-3'], 'pikir': ['01-2', '13-2', '30-3', '39-2', '75-3'],
    'pegang': ['18-2', '12-3', '26-3'], 'sentuh': ['14-1', '18-4'], 'lihat': ['15-3', '04-1'], 'ajak': ['05-4', '12-2', '33-4'],
    'senang': ['21-3', '09-2', '02-1', '23-2'], 'tanya': ['17-3', '09-1', '22-2'], 'banding': ['05-3'], 'rayakan': ['23-1', '24-3', '25-1', '01-4'],
    'simpulkan': ['15-1', '19-3', '22-3'], 'tunjukkan': ['46-4', '11-3', '17-2'],
    # pose tambahan khusus ARFIY (panggil langsung: adriy(x, y, u, {pose: 'hormat'}))
    'hormat': ['20-3'], 'jempol': ['21-3'], 'oke': ['21-4'], 'loncat': ['23-1', '24-4', '25-2'], 'cinta': ['25-3'], 'telepon': ['28-3'],
    'hp': ['26-3'], 'kopi': ['26-4'], 'kamera': ['28-1'], 'laptop': ['31-3'], 'buku': ['32-3'], 'ransel': ['20-4'], 'dengar': ['27-2'],
    'jam': ['27-4'], 'silang': ['22-3'], 'pede': ['31-4'], 'jalan-sapa': ['34-4'], 'jalan-jempol': ['34-2'],
    'ide': ['37-2'], 'rahasia': ['38-2', '40-3'], 'pamit': ['40-4'], 'balik-jempol': ['40-1'], 'balik-tunjuk': ['41-1'], 'damai': ['41-2'],
    'cinta-jari': ['41-3'], 'kuda-kuda': ['42-1', '43-1'], 'pukul': ['42-3', '43-2'], 'tendang': ['43-3'], 'lutut': ['42-2'],
    'semangat': ['43-4', '42-4'], 'tahan': ['45-1', '44-1'], 'takut': ['45-2', '44-2'], 'lindung': ['44-3', '45-3'], 'meringkuk': ['44-4'],
    'dingin': ['45-4'],
    # menunjuk ke arah tertentu (arah = sisi gambar; dicerminkan otomatis bila ARFIY di sisi lain, lihat ARAH)
    'tunjuk-kiri': ['46-1', '46-2', '47-1', '48-2'], 'tunjuk-kanan': ['49-2', '51-2', '52-1', '50-2'], 'tunjuk-atas': ['53-2', '54-2', '55-1', '53-4'],
    'tunjuk-atas-kiri': ['58-2', '60-2', '58-1'], 'tunjuk-bawah': ['61-1', '62-1', '63-1', '64-1', '65-1'], 'tunjuk-kaget': ['47-1', '50-1'],
    'tunjuk-pikir': ['46-3', '48-3'], 'tunjuk-semangat': ['49-4', '51-4'], 'duduk-bersila': ['48-4'],
    'tunjuk-bawah-kanan': ['66-1', '66-3', '66-2', '66-4'], 'hitung-1': ['67-1'], 'hitung-2': ['67-2'], 'hitung-3': ['67-3'], 'hitung-4': ['67-4'], 'hitung-5': ['68-1'], 'hitung-3-pikir': ['68-2'], 'hitung-3-senang': ['68-3'], 'hitung-2-kaget': ['68-4'],
    # emosi sedih / susah
    'sedih': ['69-1', '70-1', '71-1'], 'pasrah': ['69-2', '71-3'], 'kecewa': ['71-4', '69-3', '87-2'], 'stres': ['69-4', '71-2'], 'galau': ['70-2'],
    'memohon': ['70-3'], 'lesu': ['70-4'], 'pusing': ['71-1'],
    # senang & netral tambahan
    'semangat-2': ['72-1', '74-1'], 'jempol-2': ['72-2'], 'oke-santai': ['72-3'], 'kamu': ['72-4'], 'salaman': ['73-1'], 'ide-2': ['73-2'],
    'girang': ['73-3'], 'cinta-tangan': ['73-4'], 'ngantuk': ['74-2'], 'pikir-senang': ['74-3'], 'sambut': ['74-4'],
    'diam': ['75-1', '77-1'], 'serius': ['75-2'], 'merenung': ['75-3'], 'santai': ['75-4', '77-4'], 'cek-jam': ['76-1'], 'main-hp': ['76-2'],
    'rileks': ['76-3'], 'peregangan': ['76-4'], 'betulkan-kacamata': ['77-2'], 'angkat-bahu': ['77-3'],
    # jatuh / sakit
    'terpeleset': ['78-1'], 'jatuh': ['78-3', '79-3'], 'jatuh-depan': ['79-1'], 'merangkak': ['79-2'], 'sakit-lutut': ['78-2', '79-4'],
    'sakit-kepala-baring': ['78-4'],
    # memanjat & bergerak
    'siap-lari': ['80-1'], 'mau-manjat': ['80-2'], 'muncul-tepi': ['80-3'], 'mencari': ['80-4'], 'manjat-tali': ['81-1'],
    'manjat-tangga': ['81-2'], 'manjat-tebing': ['81-3'], 'manjat-tembok': ['81-4'],
    # mendorong (ke kanan pada foto; dicerminkan otomatis ke arah tengah layar)
    'dorong': ['82-1', '82-3'], 'dorong-kuat': ['82-4', '82-2'], 'tinju-dorong': ['82-2'],
    # bentuk mulut A I U E O (badan penuh; tiap foto badannya beda, jadi untuk ganti pose, bukan gerak bibir)
    'mulut-a': ['83-1', '84-1'], 'mulut-i': ['83-2', '84-2'], 'mulut-u': ['83-3', '84-5'], 'mulut-e': ['83-4', '84-4'], 'mulut-o': ['83-5', '84-3'],
    # kesal / marah
    'kesal': ['85-2', '86-1'], 'marah': ['85-3', '86-3'], 'kesal-pinggang': ['86-1', '86-4'], 'sombong': ['86-2'], 'jengkel': ['85-4'],
    'frustrasi': ['85-1'], 'tepuk-jidat': ['87-1', '87-2', '87-3'], 'lupa': ['87-4'],
    # tertawa, malu, lega
    'tertawa': ['88-3', '88-1', '88-2', '88-4'], 'tertawa-tunjuk': ['88-1'], 'tertawa-bungkuk': ['88-2'], 'tertawa-girang': ['88-4'],
    'malu': ['89-1', '89-2', '89-3', '89-4'], 'malu-tutup': ['89-2'], 'malu-tunduk': ['89-3'], 'malu-jari': ['89-4'],
    'lega': ['90-1'], 'santai-2': ['90-2'], 'bahagia': ['90-3'], 'peregangan-2': ['90-4']}
# ekspresi muka -> pose khusus outfit ini (menimpa TOKOH_ORANG.MUKA)
MUKA = {'sad': 'sedih', 'worried': 'pasrah', 'sleepy': 'ngantuk', 'angry': 'kesal-pinggang', 'shock': 'stres', 'laugh': 'tertawa'}
# arah tunjuk pose (pada foto aslinya). tokoh.js mencerminkan foto bila arahnya menjauhi tengah layar (boleh: baju ARFIY tanpa tulisan)
ARAH = {'tunjuk': 'kiri', 'tunjukkan': 'kiri', 'jelaskan': 'kiri', 'tunjuk-kiri': 'kiri', 'tunjuk-kaget': 'kiri', 'tunjuk-pikir': 'kiri',
        'tunjuk-kanan': 'kanan', 'tunjuk-atas': 'kanan', 'tunjuk-atas-kiri': 'kiri', 'tunjuk-semangat': 'kanan', 'duduk-bersila': 'kiri', 'tunjuk-bawah-kanan': 'kanan', 'dorong': 'kanan', 'dorong-kuat': 'kanan', 'tinju-dorong': 'kanan'}
# catatan: 20-2 (bantal logo merek) sengaja tidak dipakai
# close-up: lembar-10 asli setengah badan, sisanya dipotong dari badan penuh (bagian atas)
DEKAT_ASLI = {'sapa': '10-1', 'tunjuk': '10-2', 'tunjukkan': '10-3', 'angkat': '10-4', 'kaget': '10-4'}
DEKAT_POTONG = {'jelaskan': '13-1', 'pikir': '13-2', 'tanya': '17-3', 'rayakan': '11-4', 'senang': '09-2', 'simpulkan': '19-3', 'ajak': '05-4',
                'lihat': '15-3', 'banding': '05-3', 'pegang': '18-2', 'sentuh': '14-1', 'jalan': '11-1', 'netral': '01-1'}

def info(fn, rowH=None):
    im = Image.open(os.path.join(P, fn)); return [f'arfiy/pose/{fn}', im.width, im.height, rowH or im.height + 10]

def dekat_dari(kode):
    sumber = os.path.join(P, f'lembar-{kode}.png'); fn = f'dekat-{kode}.png'; im = Image.open(sumber)
    atas = im.crop((0, 0, im.width, int(im.height * .52))); bb = atas.getbbox(); atas = atas.crop(bb) if bb else atas
    atas.save(os.path.join(P, fn), optimize=True); return info(fn)

peta = {'penuh': {k: [info(f'lembar-{c}.png', TINGGI['lembar-' + c[:2]]) for c in v] for k, v in PENUH.items()}, 'dekat': {}, 'bicara': [], 'kedip': None, 'bolehCermin': True, 'arah': ARAH, 'muka': MUKA}
for k, c in DEKAT_ASLI.items(): peta['dekat'][k] = [info(f'lembar-{c}.png', TINGGI['lembar-10'] * .72)]
for k, c in DEKAT_POTONG.items(): peta['dekat'][k] = [dekat_dari(c)]
json.dump(peta, open(os.path.join(D, 'peta.json'), 'w'), ensure_ascii=False, indent=1)

# sisipkan / perbarui outfit "arfiy" di tokoh_peta.js
JS = os.path.join(SINI, '..', '_bersama', 'tokoh_peta.js'); s = open(JS).read(); i = s.index('{'); j = s.rindex('}') + 1
semua = json.loads(s[i:j]); semua['arfiy'] = peta
open(JS, 'w').write(s[:i] + json.dumps(semua, ensure_ascii=False, separators=(',', ':')) + s[j:])
print(f'✓ outfit arfiy: {len(peta["penuh"])} pose penuh, {len(peta["dekat"])} close-up -> {os.path.relpath(JS)}')
