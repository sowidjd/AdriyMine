# Model 3D

Model manusia 3D bertulang + animasi dari **Quaternius** (quaternius.com), lisensi **CC0** (bebas, termasuk komersial, tanpa kredit).
Diambil dari dataset Hugging Face `codepawl/quaternius-glb` (folder `objects/`).

| File | Isi | Animasi |
|---|---|---|
| `animatedmen__Smooth_Male_Casual.glb` | pria kaos + celana pendek (tanpa jenggot) | Man_Idle, Walk, Run, Sitting, Standing, Clapping, ... |
| `animatedmen__Smooth_Male_LongSleeve.glb` | pria kaos lengan panjang + celana panjang (dipakai Raka Ep07: lengan/kaki tidak terlihat seperti pipa) | sama |
| `animatedmen__Smooth_Male_Shirt.glb` | pria kemeja terbuka + kaos dalam + celana panjang | sama |
| `animatedmen__Smooth_Male_Suit.glb` | pria jas + celana panjang + jenggot | sama |
| `animatedwomen__Smooth_Female_Casual.glb` | perempuan kaos | Female_Idle, Walk, Run, Sitting, ... |
| `animatedman__Animated-Human.glb`, `animatedwoman__Animated-Woman_smooth.glb` | manusia dasar | Idle, Walk, Run, Sitting, ... |

Catatan: file dikompres meshopt (pakai `MeshoptDecoder`). Warna diganti lewat nama material (Skin, Hair, Shirt, Pants, ...). Uji gaya: `uji3d/`.
