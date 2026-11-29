"""Draf data ADEGAN otomatis dari naskah.json (hemat token: AI cukup memperbaiki, tidak menulis dari nol).

  python3 projects/_bersama/rancang_adegan.py projects/<nama>            tulis draf ke index.html (antara ADEGAN-MULAI/SELESAI)
  python3 projects/_bersama/rancang_adegan.py projects/<nama> --lihat    hanya tampilkan ringkasan

Aturan sederhana: kalimat dikelompokkan per 2–3 (tidak melewati batas bagian h/m/d/p/s/r/c), lalu templat dipilih dari isi:
angka → angka · persen → persen · "mitos/katanya" → mitos-fakta · "A atau B?" → banding · daftar "a, b, dan c" → daftar ·
"pertama/kedua…" di solusi → langkah · nama hewan/benda di katalog → gambar (objek) · kata tubuh → tubuh · pertanyaan → tanya ·
a1 → nama-akun · CTA → pilihan · lainnya → ikon (dari kata kunci) atau kata-kunci. Latar dari kata tempat, muka ADRIY dari "style",
efek dari tanda seru / "tiba-tiba" / "tapi". HASILNYA DRAF: periksa dengan render.mjs --lembar dan perbaiki seperlunya.
"""
import json, os, re, sys
D = os.path.abspath(sys.argv[1]); R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
N = json.load(open(os.path.join(D, 'naskah.json'))); L = [l for l in N['lines'] if not l.get('lewati')]
s = open(os.path.join(R, 'projects/_bersama/objek_peta.js')).read(); OBJ = json.loads(s[s.index('OBJEK_PETA = ') + 13:s.rindex(']') + 1])
KATA_OBJ = sorted(((k, o[0]) for o in OBJ for k in o[4] if len(k) > 3), key=lambda x: -len(x[0]))
IKON = [('hp|ponsel|handphone|layar|notifikasi', 'hp'), ('tidur|ngantuk|kasur|begadang', 'tidur'), ('otak|pikir|ingat|lupa', 'otak'), ('uang|rupiah|harga|bayar|belanja|ongkir', 'uang'),
  ('air|minum|haus', 'tetes'), ('jantung|cinta|sayang', 'hati'), ('jam|waktu|menit|detik|telat', 'jam'), ('panas|suhu|demam', 'termometer'), ('api|bakar', 'api'), ('listrik|baterai|energi|cas', 'baterai'),
  ('internet|wifi|sinyal|online', 'wifi'), ('mata|lihat', 'mata'), ('makan|lapar|nasi', 'mangkuk'), ('kopi', 'kopi'), ('virus|kuman|bakteri|sakit', 'virus'), ('obat|pil', 'pil'), ('buku|belajar|baca', 'buku'),
  ('sekolah|kelas|guru', 'sekolah'), ('bumi|dunia|planet', 'bumi'), ('bulan|malam', 'bulan'), ('matahari|siang|pagi', 'matahari'), ('hujan|awan|cuaca', 'hujan'), ('musik|lagu|nada', 'musik'),
  ('ide|tahu|ternyata', 'lampu'), ('rahasia|kunci', 'kunci'), ('menang|juara|rekor', 'piala'), ('mobil|jalan raya|macet', 'mobil'), ('pesawat|terbang', 'pesawat'), ('kamera|foto', 'kamera'), ('bahaya|awas|hati-hati', 'seru')]
LATAR = [('kelas|sekolah|ujian|guru', 'kelas'), ('kamar|kasur|tidur', 'kamar'), ('dapur|masak|kulkas', 'dapur'), ('kota|jalan raya|macet|gedung', 'kota'), ('hutan|pohon', 'hutan'), ('pantai|pasir', 'pantai'),
  ('laut|ikan|paus|gurita|menyelam', 'bawah-laut'), ('angkasa|planet|bintang|galaksi|astronot', 'angkasa'), ('peneliti|penelitian|ilmuwan|laborator', 'lab'), ('kantor|kerja|rapat', 'kantor'),
  ('taman|main', 'taman'), ('pasar|belanja|toko', 'pasar'), ('dokter|rumah sakit|pasien', 'rumah-sakit'), ('sawah|petani|desa', 'sawah'), ('gunung|mendaki', 'gunung'), ('perpustakaan|buku', 'perpustakaan'),
  ('kamar mandi|mandi|toilet', 'kamar-mandi'), ('panggung|konser', 'panggung'), ('malam|gelap', 'malam'), ('rumah|keluarga|sofa', 'rumah')]
SITUASI = [('kasur|rebahan|scroll|begadang', 'kasur-malam'), ('alarm|weker|bangun telat|kesiangan', 'alarm-pagi'), ('ujian|ulangan|kelas', 'kelas-ujian'), ('belanja online|checkout|keranjang|ongkir|diskon', 'belanja-online'),
  ('laptop|lembur|kerja', 'kerja-laptop'), ('makan|lapar|masak|nasi', 'makan'), ('macet|jalan raya|kendaraan|klakson', 'macet'), ('hujan|basah|payung', 'hujan'), ('olahraga|lari|jogging', 'olahraga'),
  ('tidur|ngantuk|mimpi', 'tidur'), ('belajar|tugas|pr\\b|baca buku', 'belajar'), ('sakit|demam|flu|pusing', 'sakit'), ('liburan|pantai|jalan-jalan', 'liburan'), ('kucing|anjing|peliharaan', 'peliharaan'),
  ('nonton|televisi|tv\\b', 'nonton-tv'), ('lagu|musik|nyanyi', 'musik'), ('chat|pesan|balas', 'chat-malam'), ('notifikasi|notif', 'notif-banyak'), ('game|main hp', 'main-game'),
  ('foto|selfie|kamera', 'foto-selfie'), ('menyelam|bawah laut|terumbu', 'menyelam'), ('kapal|perahu|lumba', 'pantai-kapal'), ('harimau|orangutan|hutan', 'hewan-hutan'), ('sapi|kambing|ternak', 'peternakan'),
  ('galau|sedih|kesepian', 'galau-hujan'), ('teman|sahabat|ulang tahun', 'senang-teman'), ('malu|salah tingkah', 'malu-merah'), ('robot|\\bai\\b|kecerdasan buatan', 'robot-ai'),
  ('lemot|sinyal|wifi|internet', 'internet-lemot'), ('deadline|tenggat|lembur', 'deadline'), ('telat sekolah|terlambat', 'telat-sekolah'), ('astronot|roket|antariksa', 'astronot'),
  ('bintang|teleskop|langit malam', 'lihat-bintang'), ('motor|ojek', 'naik-motor'), ('kereta|stasiun|krl', 'naik-kereta'), ('pesawat|bandara|terbang', 'naik-pesawat'), ('museum|kuno|purba', 'museum'),
  ('zaman dulu|sejarah|nenek moyang', 'zaman-dulu'), ('nabung|tabungan|celengan', 'nabung-uang'), ('jajan|warung|bakso|sate', 'jajan-warung'), ('masak|goreng|wajan', 'masak-dapur'),
  ('dokter|periksa|klinik', 'periksa-dokter'), ('sepak bola|bola|pertandingan', 'olahraga-bola'), ('bioskop|film', 'nonton-bioskop'), ('kebun|tanaman|menanam', 'berkebun'), ('obeng|bengkel|perbaiki', 'bengkel-alat'),
  ('antre|kasir|minimarket', 'antre-kasir'), ('kantin|istirahat sekolah', 'makan-kantin'), ('halte|nunggu bus|menunggu bus', 'tunggu-bus'), ('angkot', 'naik-angkot'), ('kos|anak kos', 'kos-berantakan'),
  ('gang|main di luar', 'main-gang'), ('mancing|memancing', 'mancing'), ('air terjun', 'wisata-air'), ('gurun|unta', 'gurun-panas'), ('kutub|es batu|beruang', 'kutub-dingin'), ('gua', 'jelajah-gua'),
  ('atap|rooftop', 'malam-atap'), ('ulang tahun|kado', 'ulang-tahun'), ('kelas online|zoom|daring', 'kelas-online'), ('mati lampu|listrik padam', 'mati-lampu'), ('gosok gigi|sikat gigi', 'gosok-gigi'),
  ('minum air|haus|dehidrasi', 'minum-air'), ('berat badan|timbang|gemuk|diet', 'timbang-badan'), ('gajian|gaji', 'gajian'), ('boros|checkout|keranjang', 'boros-belanja'), ('kemah|camping|tenda', 'kemah'),
  ('petir|badai|geledek', 'hujan-petir'), ('panas|gerah|kepanasan', 'kepanasan'), ('mudik|pulang kampung', 'mudik'), ('taksi', 'naik-taksi'), ('rekam|podcast|mikrofon', 'rekam-suara'),
  ('jadwal|sibuk|agenda', 'jadwal-padat'), ('cuci tangan|kuman', 'cuci-tangan'), ('kelapa|liburan pantai', 'santai-kelapa'), ('paket|kurir|kiriman', 'buka-paket'),
  ('kelompok|diskusi', 'kerja-kelompok'), ('presentasi', 'presentasi'), ('piket|menyapu', 'piket-kelas'), ('lomba|juara', 'lomba-lari'), ('banjir', 'kebanjiran'), ('sarapan', 'pagi-sarapan'),
  ('mie instan|masak mie', 'masak-mie'), ('begadang|tugas numpuk', 'begadang-tugas'), ('konser', 'nonton-konser'), ('pasar', 'belanja-pasar'), ('perpustakaan|hening', 'perpus-tenang'),
  ('cek kesehatan|tensi', 'cek-kesehatan'), ('ilmuwan|eksperimen|percobaan', 'ilmuwan-lab'), ('gempa', 'gempa'), ('nelayan|melaut', 'nelayan'), ('akuarium|ikan hias', 'akuarium'),
  ('kebun binatang|jerapah', 'kebun-binatang'), ('bulan purnama|langit malam', 'langit-malam'), ('peluncuran|meluncur', 'peluncuran'), ('arus mudik', 'macet-mudik'), ('bersepeda|sepeda', 'sepeda-sore'),
  ('surat|zaman kakek', 'surat-lama'), ('tabungan naik|menabung', 'tabungan-naik'), ('utang|cicilan|pinjol', 'utang-numpuk')]
TRANS = ['geser-kiri', 'zoom', 'lingkaran', 'tirai', 'geser-atas', 'putar', 'larut']
TUBUH = ['otak', 'mata', 'telinga', 'mulut', 'leher', 'jantung', 'paru', 'perut', 'usus', 'hati', 'ginjal', 'tangan', 'kaki', 'lutut', 'tulang', 'kulit']
ANGKA_KATA = {'satu': 1, 'dua': 2, 'tiga': 3, 'empat': 4, 'lima': 5, 'enam': 6, 'tujuh': 7, 'delapan': 8, 'sembilan': 9, 'sepuluh': 10, 'sebelas': 11, 'dua belas': 12, 'dua puluh': 20, 'tiga puluh': 30, 'lima puluh': 50, 'seratus': 100, 'seribu': 1000}
def cari(pola, t): return next((v for p, v in pola if re.search(r'\b(' + p + r')', t)), None)
def muka(style, teks):
    s = (style or '').lower()
    for k, v in [('panic', 'shock!'), ('shock', 'shock!'), ('surpris', 'surprised!'), ('scared', 'worried;'), ('tense', 'worried'), ('suspense', 'curious?'), ('sad', 'sad'), ('worr', 'worried'),
                 ('excit', 'happy*'), ('proud', 'rayakan'), ('playful', 'laugh'), ('comedic', 'laugh'), ('skeptic', 'tanya'), ('curious', 'curious?' if '?' in teks else 'pikir'), ('explain', 'jelaskan'),
                 ('encourag', 'tunjukkan'), ('warm', 'happy'), ('friendly', 'happy'), ('calm', 'netral'), ('reflect', 'pikir')]:
        if k in s: return v
    return 'curious'
def angka(t):
    m = re.search(r'(\d+(?:[.,]\d+)?)\s*(%|persen|[a-zA-Z]+)?', t)
    if m: v = float(m.group(1).replace('.', '').replace(',', '.')) if re.match(r'\d{1,3}(\.\d{3})+$', m.group(1)) else float(m.group(1).replace(',', '.')); return v, (m.group(2) or '')
    for k in sorted(ANGKA_KATA, key=len, reverse=True):
        m = re.search(r'\b' + k + r'\b\s*(%|persen|[a-z]+)?', t)
        if m and (m.group(1) or '') not in ('', 'yang', 'dan', 'atau', 'orang') or (m and k in ('seratus', 'seribu')): return float(ANGKA_KATA[k]), (m.group(1) or '')
    return None
def pendek(cap, kunci):   # judul atas: kalimat pendek apa adanya; kalau panjang, klausa pertama (≤ 7 kata); kalau tetap panjang, kata kuncinya
    c = cap.strip(); kata = lambda x: len(x.replace('*', '').split())
    if kata(c) <= 7: return c
    for kl in re.split(r'(?<=[,.?!:;])\s+', c):
        kl = kl.strip(' ,'); 
        if 2 <= kata(kl) <= 7: return kl
    k = re.findall(r'\*([^*]+)\*', c) or kunci[:1]; return ('*' + k[0] + '*') if k else ' '.join(c.replace('*', '').split()[:6]) + '…'
js = lambda v: json.dumps(v, ensure_ascii=False)
# ---- kelompokkan kalimat ----
grup, cur = [], []
for l in L:
    b = re.match(r'[a-z]+', l['id']).group()
    if l['id'] in ('a1', 'z') or (cur and (re.match(r'[a-z]+', cur[0]['id']).group() != b or len(cur) >= (3 if b in 'mps' else 9 if b == 'c' else 2) or cur[0]['id'] == 'a1')) and not l['id'] == 'a1b':
        if cur: grup.append(cur)
        cur = []
    cur.append(l)
if cur: grup.append(cur)
grup = [g for g in grup if g[0]['id'] != 'z']
out, ringkas, latar_ = [], [], None
for g in grup:
    ids = [l['id'] for l in g]; teks = ' '.join(l['text'] for l in g); t = teks.lower(); b = re.match(r'[a-z]+', ids[0]).group()
    sp = {'pakai': None, 'baris': ids[0] if len(ids) == 1 else f'{ids[0]}-{ids[-1]}'}
    la = cari(LATAR, t); latar_ = la or (latar_ if b == re.match(r'[a-z]+', (out[-1][1] if out else 'x')).group() else None)
    obj = next((o for k, o in KATA_OBJ if re.search(r'\b' + re.escape(k) + r'\b', t)), None)
    ang = angka(t); tub = [x for x in TUBUH if re.search(r'\b' + x + r'\b', t)]
    pil = re.search(r'([\w ]{2,25}?),\s*([\w ]{2,25}?),?\s*atau\s+([\w ]{2,25}?)\s*[?.!]', teks) or re.search(r'\b([\w]{2,20}(?: [\w]{2,20})?)\s+atau\s+([\w]{2,20}(?: [\w]{2,20})?)\s*\?', teks)
    sit = cari(SITUASI, t) if b in 'hm' else None
    if 'a1' in ids: sp['pakai'] = 'nama-akun'
    elif sit and sit not in [o_[2] for o_ in out]: sp.update(pakai='situasi', jenis=sit)
    elif b == 'c':
        sp['pakai'] = 'pilihan'; opsi = [x.strip().upper() for x in pil.groups()] if pil else ['A', 'B', 'C']; sp['pilihan'] = [o for o in opsi if o][:3]; sp['ajakan'] = '*' + (g[1]['text'] if len(g) > 1 else 'Tulis di komentar!').split('?')[-1].strip()[:28] + '*'
    elif (sj := cari([('siklus air|penguapan|uap air', 'siklus-air'), ('tata surya|planet', 'tata-surya'), ('fotosintesis|daun membuat makanan', 'fotosintesis'), ('fase bulan|bulan sabit|purnama', 'fase-bulan'),
        ('gerhana', 'gerhana'), ('peredaran darah|pembuluh|darah', 'peredaran-darah'), ('pencernaan|usus|lambung', 'pencernaan'), ('gelombang suara|getaran suara|bunyi merambat', 'gelombang-suara'),
        ('listrik|arus|rangkaian', 'listrik'), ('gravitasi|gaya tarik', 'gravitasi'), ('muson|musim hujan|musim kemarau', 'muson'), ('inti bumi|lapisan bumi|kerak bumi', 'lapisan-bumi'),
        ('siang dan malam|rotasi bumi|bumi berputar', 'siang-malam'), ('empat musim|musim panas|musim dingin|revolusi bumi', 'musim'), ('gunung api|gunung berapi|meletus|magma|lava', 'gunung-api'),
        ('lempeng|gempa', 'lempeng'), ('pelangi|prisma', 'pelangi'), ('sel tubuh|mitokondria|membran sel', 'sel'), ('atom|elektron|proton', 'atom'), ('bernapas|pernapasan|paru-paru|diafragma', 'pernapasan'),
        ('saraf|refleks|sinyal otak', 'saraf'), ('efek rumah kaca|pemanasan global|gas rumah kaca', 'rumah-kaca'), ('magnet|kutub utara magnet', 'magnet'), ('wujud zat|benda padat|benda cair|mencair|membeku', 'wujud-zat')], t)) and b in 'pd': sp.update(pakai='sains', jenis=sj)
    elif (kota := [k for k in ['banda aceh', 'medan', 'padang', 'palembang', 'jakarta', 'bandung', 'yogyakarta', 'surabaya', 'denpasar', 'pontianak', 'balikpapan', 'makassar', 'manado', 'kupang', 'ambon', 'jayapura'] if k in t]): sp.update(pakai='peta', wilayah='indonesia', pin=[k.title() for k in kota[:5]], rute=len(kota) > 1)
    elif (neg := [k for k in ['jepang', 'cina', 'india', 'arab', 'rusia', 'inggris', 'mesir', 'afrika selatan', 'amerika', 'brasil', 'australia'] if re.search(r'\b' + k + r'\b', t)]): sp.update(pakai='peta', wilayah='dunia', pin=['Indonesia'] + [k.title() for k in neg[:4]], rute=True)
    elif (pend := cari([('guru|pak guru|bu guru', 'guru'), ('ibu|mama|emak', 'ibu'), ('bapak|ayah|papa', 'bapak'), ('nenek|kakek', 'nenek'), ('dokter', 'dokter'), ('teman|temanmu|sahabat', 'teman-a')], t)) and b in 'hmc' and len(g) > 1:
        sp.update(pakai='ngobrol', teman={'jenis': pend, 'muka': 'senang'}, bicara=[{'siapa': 'teman' if i % 2 else 'adriy', 'teks': pendek(l['cap'], l.get('kunci', []))} for i, l in enumerate(g)])
    elif re.search(r'\b(berubah jadi|berubah menjadi|menjadi)\b', t) and len(g) > 1 and obj: sp.update(pakai='transformasi', dari={'ikon': cari(IKON, g[0]['text'].lower()) or 'tanya'}, ke=obj, pada=ids[-1])
    elif re.search(r'\b(rantai makanan|dimakan oleh|memakan)\b', t): sp.update(pakai='peta-pikiran', pusat=pendek(g[0]['cap'], g[0].get('kunci', [])), cabang=[w for w in (g[0].get('kunci') or [])][:5] or ['…'])
    elif re.search(r'\b(naik terus|terus naik|meningkat|tren|tiap tahun)\b', t): sp.update(pakai='grafik-garis', data=[1, 2, 2.5, 4, 5.5, 8], label=None)
    elif re.search(r'\b(menumpuk|numpuk|bertumpuk|sendok gula)\b', t): sp.update(pakai='tumpukan', benda=obj or 'koin', jumlah=int(ang[0]) if ang and ang[0] <= 14 else 8)
    elif re.search(r'\b(tebak|coba tebak)\b', t) and len(g) > 1: sp.update(pakai='kartu-balik', depan=g[0]['text'][:60], belakang=g[-1]['text'][:60], pada=ids[-1])
    elif re.search(r'\b(mitos|katanya|kata orang|banyak yang (kira|percaya))\b', t) and len(g) > 1: sp.update(pakai='mitos-fakta', mitos=g[0]['text'][:70], fakta=g[-1]['text'][:70], pada=ids[-1])
    elif ang and re.search(r'%|persen', t): sp.update(pakai='persen', nilai=min(100, ang[0]), label=pendek(g[0]['cap'], g[0].get('kunci', [])))
    elif ang and b in 'hmdp': sp.update(pakai='angka', angka=ang[0], satuan=ang[1] if ang[1] not in ('kali', 'dan') else ang[1], label=pendek(g[-1]['cap'], g[-1].get('kunci', [])))
    elif pil and len(pil.groups()) == 2: sp.update(pakai='banding', kiri={'judul': pil.group(1).strip().capitalize()}, kanan={'judul': pil.group(2).strip().capitalize()})
    elif b == 's' and re.search(r'\b(pertama|kedua|ketiga|keempat|langkah|caranya)\b', t):
        no = {'pertama': 1, 'kedua': 2, 'ketiga': 3, 'keempat': 4}; n_ = next((v for k, v in no.items() if k in t), None); sp.update(pakai='langkah', no=n_, teks=pendek(g[0]['cap'], g[0].get('kunci', [])), ikon=cari(IKON, t) or 'centang')
    elif m := re.search(r'(\w+(?: \w+)?), (\w+(?: \w+)?),? (?:dan|sampai) (\w+(?: \w+)?)', teks): sp.update(pakai='daftar', item=[x for x in m.groups()])
    elif len(tub) >= 1 and b in 'pd': sp.update(pakai='tubuh', sorot=tub[:2], label=tub[:2])
    elif obj and b in 'hmdp': sp.update(pakai='gambar' if b != 'p' else 'zoom', objek=obj, label=pendek(g[0]['cap'], g[0].get('kunci', [])) if b != 'p' else None)
    elif '?' in teks and b in 'hdms': sp.update(pakai='tanya', ikon=cari(IKON, t))
    elif cari(IKON, t): sp.update(pakai='ikon', ikon=cari(IKON, t))
    else: k = (re.findall(r'\*([^*]+)\*', g[0]['cap']) or g[0].get('kunci') or [g[0]['text'].split()[0]])[0]; sp.update(pakai='kata-kunci', teks=k.upper())
    if sp['pakai'] not in ('nama-akun', 'kata-kunci'): sp['judul'] = {l['id']: pendek(l['cap'], l.get('kunci', [])) for l in g if l.get('cap')} or None
    if sp.get('judul') and len(sp['judul']) == 1: sp['judul'] = list(sp['judul'].values())[0]
    if sp['pakai'] != 'nama-akun': sp['adriy'] = {l['id']: muka(l.get('style'), l['text']) for l in g}
    if latar_ and b in 'hmsr': sp['latar'] = latar_
    ef = {}
    for l in g:
        if re.search(r'\btiba-tiba\b', l['text'].lower()): ef[l['id']] = 'kilat'
        elif l['text'].strip().endswith('!') and b in 'hm': ef[l['id']] = 'getar'
        elif re.match(r'(tapi|padahal|tunggu)\b', l['text'].lower()) and b in 'dp': ef[l['id']] = 'freeze'
    if b == 'r': ef[ids[-1]] = 'bintang'
    if ef: sp['efek'] = ef
    kata = {l['id'] + '+0.3': w for l in g for w in re.findall(r'\b([A-Z]{4,}!*)', l['text'])}
    if kata: sp['kata'] = kata
    if out and b != re.match(r'[a-z]+', out[-1][1]).group(): sp['transisi'] = TRANS[len(out) % len(TRANS)]
    if sp['pakai'] != 'situasi':
        if b == 'h': sp['kamera'] = 'tangan'
        if b == 'p' and sp.get('kata'): sp['kamera'] = 'dorong'
        if b == 's' and ids[0] == next((l['id'] for l in L if l['id'].startswith('s')), None): sp['cahaya'] = 'pagi'; sp.setdefault('partikel', 'debu')
        if b == 'm' and re.search(r'\b(malam|gelap|tengah malam|jam (satu|dua|tiga) pagi)\b', t): sp['cahaya'] = 'malam'
        if b == 'r': sp['cahaya'] = 'senja'
    sp = {k: v for k, v in sp.items() if v not in (None, {}, [])}
    out.append(('  ' + js(sp).replace('"pakai"', 'pakai').replace('"baris"', 'baris'), ids[0], sp.get('jenis')))
    ringkas.append(f"{sp['baris']:10} {sp['pakai']:12} {sp.get('latar', ''):10} {(sp.get('jenis') or sp.get('objek') or sp.get('ikon') or '')} {sp.get('cahaya', '')}")
# kunci JSON → gaya JS (tanpa tanda kutip pada nama kolom)
baris = [re.sub(r'"([a-zA-Z_]+)":', r'\1: ', o) for o, _, _ in out]
print('\n'.join(ringkas)); print(f'— {len(baris)} adegan dari {len(L)} kalimat (+ penutup z otomatis)')
if '--lihat' not in sys.argv:
    p = os.path.join(D, 'index.html'); h = open(p).read(); a, z = h.index('// ADEGAN-MULAI'), h.index('// ADEGAN-SELESAI')
    h = h[:a] + '// ADEGAN-MULAI (draf otomatis rancang_adegan.py: periksa & perbaiki)\n' + ',\n'.join(baris) + ',\n  ' + h[z:]
    open(p, 'w').write(h); print(f'✓ ditulis ke {p}. Cek: node projects/_bersama/render.mjs {os.path.relpath(D, R)} --lembar')
