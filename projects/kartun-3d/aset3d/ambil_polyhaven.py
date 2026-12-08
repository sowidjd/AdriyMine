"""Unduh model Poly Haven (CC0) format glTF 1k ke aset3d/polyhaven/<id>/ (tidak di-commit; jalankan ulang bila hilang).
Pakai: python3 aset3d/ambil_polyhaven.py id1 id2 ...   (tanpa argumen: daftar bawaan di bawah)"""
import json, os, sys, urllib.request
DAFTAR = """alarm_clock_01 ArmChair_01 cardboard_box_01 ceramic_vase_01 classic_laptop ClassicNightstand_01 coffee_table_round_01 concrete_road_barrier
desk_lamp_arm_01 drawer_cabinet metal_trash_can office_notepads binder_notebook painted_wooden_cabinet plastic_bottle_gallon plastic_crate_01
plastic_monobloc_chair_01 potted_plant_01 potted_plant_02 potted_plant_04 small_lpg_tank Sofa_01 steel_frame_shelves_01 throw_pillows_01
wall_clock wooden_bookshelf_worn shrub_01 plastic_broom wicker_basket_01 Television_01""".split()
UA = {'User-Agent': 'Mozilla/5.0 (aset kartun-3d)'}
akar = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'polyhaven')
def ambil(url, ke):
    if os.path.exists(ke): return
    os.makedirs(os.path.dirname(ke), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r, open(ke + '.tmp', 'wb') as f: f.write(r.read())
    os.rename(ke + '.tmp', ke)
for i in sys.argv[1:] or DAFTAR:
    info = json.load(urllib.request.urlopen(urllib.request.Request(f'https://api.polyhaven.com/files/{i}', headers=UA), timeout=60))
    g = info['gltf']['1k']['gltf']; d = os.path.join(akar, i)
    ambil(g['url'], os.path.join(d, os.path.basename(g['url'])))
    for rel, f in g.get('include', {}).items(): ambil(f['url'], os.path.join(d, rel))
    print('ok', i)
