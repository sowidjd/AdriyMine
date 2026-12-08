# Model 3D

Model manusia 3D bertulang + animasi dari **Quaternius** (quaternius.com), lisensi **CC0** (bebas, termasuk komersial, tanpa kredit).
Diambil dari dataset Hugging Face `codepawl/quaternius-glb` (folder `objects/`).

| File | Isi | Animasi |
|---|---|---|
| `animatedmen__Smooth_Male_Casual.glb` | pria kaos + celana pendek (tanpa jenggot) | Man_Idle, Walk, Run, Sitting, Standing, Clapping, ... |
| `animatedmen__Smooth_Male_LongSleeve.glb` | pria kaos lengan panjang + celana panjang (Ep07: Bima, ojek, diri kedua) | sama |
| `animatedmen__Smooth_Male_Shirt.glb` | pria kemeja/overshirt terbuka + kaos dalam + celana panjang, rambut quiff modern (Ep07: Raka) | sama |
| `animatedmen__Smooth_Male_Suit.glb` | pria jas + celana panjang + jenggot | sama |
| `animatedwomen__Smooth_Female_Casual.glb` | perempuan kaos | Female_Idle, Walk, Run, Sitting, ... |
| `animatedman__Animated-Human.glb`, `animatedwoman__Animated-Woman_smooth.glb` | manusia dasar | Idle, Walk, Run, Sitting, ... |
| `animatedwomen__Smooth_Female_TankTop.glb` / `_Alternative.glb` / `_Dress.glb` | perempuan: tanktop + rambut panjang / jaket + celana / gaun | Female_Idle, Walk, Sitting, ... |

Catatan: file dikompres meshopt (pakai `MeshoptDecoder`). Warna diganti lewat nama material (Skin, Hair, Shirt, Pants, ...). Uji gaya: `uji3d/`.

## Benda & lingkungan (Quaternius, CC0, dataset yang sama)
| Awalan file | Isi |
|---|---|
| `furniture__*` | Bed, BookCaseBooks, ChairCushioned, Closet, CoffeeTable, Lamp, Lamp2, Plant, Sofa, SofaLong, Table, Vase |
| `cars__*` | NormalCar1, NormalCar2, SUV, Taxi (moncong menghadap +z; `mobilAset` memutar ke +x) |
| `publictransport__*` | Bus, Bicycle, TrafficCone |
| `modularstreets__Streetlight_Single` | lampu jalan |

Cara pakai: `aset(G, 'furniture__Plant', { x, z, ry, tinggi: 1.1, warna: { NamaMaterial: '#hex' } })` di `film/dunia3d.js`. Semua dimuat async (`MUATAN`) sebelum render.
