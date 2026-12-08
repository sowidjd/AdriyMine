# Rocketbox (kandidat tokoh manusia)
Sumber: Hugging Face `codepawl/rocketbox-avatars-glb` (folder `objects/<id>/<id>.glb`), dari Microsoft Rocketbox Avatar Library, **MIT** (lihat LICENSES.md).
Isi: tulang Bip01 (jari lengkap, tulang wajah) + 175 bentuk wajah (visem AA_VI_*, ARKit AK_*, FACS AU_*).
File .glb kandidat belum di-commit (diunduh ulang dengan curl dari URL di atas). Uji: `node uji3d/rb.mjs <id> <dir> <jobs.json|info>`.

## Sumber tambahan (dicari 8 Des 2026)
- **Gerak:** HF `codepawl/rocketbox-motions-glb` (MIT): 326 klip mocap untuk tulang yang sama. Kelompoknya:
  - idle;
  - bicara/dengar/tertawa;
  - duduk di kursi/meja;
  - HP;
  - jongkok;
  - minum;
  - bawa tas;
  - payung;
  - koran;
  - melambai;
  - mengetuk pintu;
  - dll.
- **Jalan/lari:** HF `codepawl/100style-glb` (CC-BY 4.0, kredit Ian Mason): 810 klip jalan/lari 100 gaya. Tulangnya beda (UE), jadi perlu retarget.
- **Dicek dan tidak dipakai untuk tokoh utama:** Kenney & Quaternius (low-poly, gagal aturan A/T/W).
- **Katalog 115 manusia:** id seperti business-*, construction-*, delivery-male-01 (cocok untuk ojek), medical-*, police-*, female/male-adult-*, *-child-*.

## Dipakai di film (8 Des 2026)
- Mesin: `film/tokohrb.js` (CAST3D `rb: '<id>'`). Ep07 Part 1 versi baru: `cerita/07-rb-part1/`.
- Unduh ulang model: `curl -L -o aset3d/rocketbox/<id>.glb https://huggingface.co/datasets/codepawl/rocketbox-avatars-glb/resolve/main/objects/<id>/<id>.glb`
  (dipakai: male-adult-10, -01, -02, -09, female-adult-03, -06, business-male-02, -06, business-female-03).
- Klip gerak: `aset3d/rocketbox/gerak/<id>.glb` dari `codepawl/rocketbox-motions-glb/resolve/main/objects/<id>/<id>.glb` (daftar di `KLIP` dalam tokohrb.js).
- `gerak/jalan.json`, `gerak/lari.json`: dari 100STYLE Neutral_FW / Neutral_FR (**CC-BY 4.0, kredit: The 100STYLE Dataset - Ian Mason**), dipindah ke tulang Bip01 dengan `uji3d/retarget-jalan.js`. Cantumkan kredit ini di deskripsi video.
