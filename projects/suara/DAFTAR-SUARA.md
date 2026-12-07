# Daftar suara (VoxCPM2)

Semua suara milik pemilik akun dan teman-teman yang sudah setuju suaranya dipakai.
File rekaman ada di `rekaman/` dan hasil di `hasil-tiruan/`; **keduanya tidak diunggah ke GitHub**.
Untuk setiap suara: `rekaman/<id>.wav` + teks rekaman `rekaman/<id>.txt`.

| ID | Nama | Jenis | Rekaman | Cocok untuk |
|---|---|---|---|---|
| `bima` | Bima | laki-laki | 25 dtk (`bima-25s.wav`/`.txt`, kalimat terakhir dipotong) | nada rendah (±88 Hz) & pelan: terdengar dewasa/tua; **jangan untuk narator** (masukan pemilik) |
| `dimas` | Dimas | laki-laki | 11 dtk | kurir, karyawan, mas-mas |
| `gading` | Gading | laki-laki | 14 dtk | pemuda, remaja, teman nongkrong; **narator muda yang enak didengar** (±132 Hz, cepat) |
| `abas` | Abas | laki-laki | 11 dtk | bapak, Pak RT (nada kesal/menegur) |
| `emran` | Emran | laki-laki | 14 dtk | penengah yang tenang, ustadz, bapak bijak |
| `kakek-steven` | Kakek Steven | laki-laki, lansia | 27 dtk | kakek, tetua kampung |
| `lastri` | Lastri | perempuan | 17 dtk (kalimat terakhir terpotong) | ibu-ibu, tetangga |
| `fira` | Fira | perempuan | 15 dtk | mbak, remaja putri |
| `ririn` | Ririn | perempuan | 18 dtk | ibu, tante, tetangga |
| `nenek-ulfa` | Nenek Ulfa | perempuan, lansia | 16 dtk | nenek |
| `anak` | Suara anak | dari Fira, nada **+3 semiton** | (pakai rekaman Fira) | anak ±10 th, balita (disetujui pemilik) |

## Cara membuat suara

```bash
# python di /root/vox (VoxCPM2 + faster-whisper)
/root/vox/bin/python tiru_suara.py rekaman/abas.wav "$(cat rekaman/abas.txt)" "Kalimat baru." hasil-tiruan/keluaran.wav
# suara anak:
/root/vox/bin/python tiru_suara.py rekaman/fira.wav "$(cat rekaman/fira.txt)" "Kalimat anak." hasil-tiruan/anak.wav --naik 3
```

Setelah membuat, cek hasilnya dengan Whisper (semua kata harus terbaca benar). Kalau ada kata yang salah, buat ulang (hasil tiap pembuatan sedikit berbeda).
Pilihan tambahan: `--naik N` (geser nada N semiton, boleh minus, misalnya `--naik -1`) dan `--tempo X` (misalnya `--tempo 0.93` untuk sedih, `1.08` untuk marah).
Aturan memilih dan memutar suara: `projects/kartun-3d/ATURAN-GAYA.md` §12.

Teks rekaman ditulis otomatis dengan Whisper; kalau pemilik memberi teks yang benar, ganti isi `.txt`-nya.

## Riwayat pemakaian suara

Isi setiap kali video selesai. Cek sebelum memilih pemeran: satu suara tidak boleh jadi peran utama lebih dari 2 video berturut-turut.

| # | Tanggal | Video | Pemeran (tokoh → suara, geser nada/tempo) | Peran utama |
|---|---|---|---|---|
| 1 | 5 Des 2026 | kartun-3d 01 "Iuran yang Tak Pernah Dibayar" | Pak RT → abas (0,90–1,10); Bu Ani → ririn (0,92–1,05); Riko → gading (1,0–1,08); Mbak Sri → lastri (1,0–1,08); Kakek → kakek-steven (0,92–0,95); ayam → emran (nada +30 %) | abas (Pak RT) |
| 2 | 5 Des 2026 | kartun-3d 02 "Uang Jajan Adik Gue Hilang Tiap Hari" | Bayu + narator → dimas; Dinda → fira (nada +3); Ibu → ririn; Reza → gading; Mbak apotek → lastri | dimas (Bayu/narator) |
| 3 | 6 Des 2026 | kartun-3d 03 "Nenek Gue Tiap Hari Nunggu di Halte" (2 part) | Arya + narator → dimas; Nenek → nenek-ulfa; Bu Siti → ririn; Kakek → kakek-steven; Udin tanpa suara | dimas (Arya/narator), **episode 04 wajib ganti** |
| 4 | 7 Des 2026 | kartun-3d 04 "Kucingmu Ditawar 1 Miliar" (Part 1 v4) | Narator → gading (1,02–1,05; v3 pakai bima, kata pemilik "terlalu tua"); Nisa → fira; Oyen meong → fira (nada +6); Bu Wati → lastri; Mbak Warung → ririn; Orang asing → dimas; Pemburu → abas; Pak Bram → emran (0,9–1,08). **Part 2–3** (7 Des): sama, ditambah Polisi → bima, Pak Karto → kakek-steven (0,92–0,95) | gading (narator) |
| 5 | 7 Des 2026 | kartun-3d 05 "Semua Orang Mengenal Saya, Kecuali Saya Sendiri" (3 part) | Aril + narator "aku" → dimas (0,95–1,06); Mbah Sri → nenek-ulfa (0,95); Bu Narti → ririn; Pak Darto → abas; Tetangga → lastri; Lala → anak (fira +3) | dimas (Aril/narator) |
| 6 | 7 Des 2026 | kartun-3d 06 "Setiap Malam, Rumah Ini Bertambah Satu Ruangan!" (3 part) | Raka + narator "gue" → gading (0,97–1,06); Ayah → abas (0,98); Ibu → lastri; Nayla → anak (fira +3); Arka → gading **+4 semiton** (percobaan suara kakak) | gading (Raka/narator) |
