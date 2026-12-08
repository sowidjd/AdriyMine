# Render dasar manusia (Human Base Meshes CC0) 4 arah + foto dekat + ukuran. Pakai:
# /root/alat/blender-4.2.9-linux-x64/blender -b human_base_meshes_bundle.blend -P render-dasar.py -- male_realistic|female_realistic <folder_keluar>
import bpy, sys, math, mathutils, json
argv = sys.argv[sys.argv.index('--') + 1:]; NAMA, OUT = argv[0], argv[1]
sc = bpy.context.scene
body = bpy.data.objects['GEO-body_%s' % NAMA]
eyes = [bpy.data.objects['GEO-body_%s.eye.%s' % (NAMA, s)] for s in 'LR']
keep = {body.name} | {e.name for e in eyes}
for o in list(bpy.data.objects):
    if o.name not in keep: bpy.data.objects.remove(o, do_unlink=True)
for o in [body] + eyes:
    for c in list(o.users_collection):
        if c != sc.collection: c.objects.unlink(o)
    if o.name not in sc.collection.objects: sc.collection.objects.link(o)
body.animation_data_clear() if body.animation_data else None
for m in list(body.modifiers):
    if m.type == 'MASK': body.modifiers.remove(m); continue
    if m.type == 'MULTIRES': m.render_levels = m.total_levels; m.levels = m.total_levels
piv = mathutils.Vector((body.location.x, body.location.y, 0))
body.location = body.location - piv
root = bpy.data.objects.new('akar', None); sc.collection.objects.link(root)
body.parent = root
bpy.context.view_layer.update()
# bahan
def mat(n, col, rough=0.55, ss=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    return m
kulit = mat('kulit', (0.62, 0.42, 0.30) if 'male' in NAMA else (0.66, 0.46, 0.34))
body.data.materials.clear(); body.data.materials.append(kulit)
bpy.context.view_layer.update()
def mataMat(e):
    m = bpy.data.materials.new('mata_' + e.name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links
    b = N['Principled BSDF']; b.inputs['Roughness'].default_value = 0.08
    tc = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeVectorMath'); nz.operation = 'NORMALIZE'; L.new(tc.outputs['Object'], nz.inputs[0])
    ax = e.matrix_world.to_3x3().inverted() @ mathutils.Vector((0, -1, 0)); ax.normalize()
    dp = N.new('ShaderNodeVectorMath'); dp.operation = 'DOT_PRODUCT'; L.new(nz.outputs[0], dp.inputs[0]); dp.inputs[1].default_value = ax
    cr = N.new('ShaderNodeValToRGB'); r = cr.color_ramp; r.interpolation = 'EASE'
    r.elements[0].position = 0.84; r.elements[0].color = (0.93, 0.91, 0.88, 1); r.elements[1].position = 0.87; r.elements[1].color = (0.06, 0.035, 0.02, 1)
    e2 = r.elements.new(0.90); e2.color = (0.22, 0.12, 0.05, 1); e3 = r.elements.new(0.975); e3.color = (0.30, 0.17, 0.07, 1); e4 = r.elements.new(0.985); e4.color = (0.01, 0.01, 0.01, 1)
    L.new(dp.outputs['Value'], cr.inputs[0]); L.new(cr.outputs[0], b.inputs['Base Color']); return m
for e in eyes: e.data.materials.clear(); e.data.materials.append(mataMat(e))
# ukur dari mesh (evaluasi)
dg = bpy.context.evaluated_depsgraph_get(); be = body.evaluated_get(dg); me = be.to_mesh()
V = [body.matrix_world @ v.co for v in me.vertices]
zt = max(v.z for v in V); zb = min(v.z for v in V); H = zt - zb
ez = sum((e.matrix_world.translation.z) for e in eyes) / 2
head = 2 * (zt - ez)
def lebar(z0, d=0.006, sisi=None):
    xs = [v.x for v in V if abs(v.z - z0) < d and (sisi is None or (v.x > 0) == (sisi > 0)) and abs(v.x) < 0.3]
    return (max(xs) - min(xs)) if xs else 0
def tebal(z0, d=0.006, sisi=1):
    ys = [v.y for v in V if abs(v.z - z0) < d and (v.x > 0) == (sisi > 0) and 0.02 < abs(v.x) < 0.3]
    return (max(ys) - min(ys)) if ys else 0
# selangkangan: z tertinggi di mana irisan tengah (x~0) kosong di bawah panggul
cr = None
for i in range(400):
    z = zb + H * 0.35 + i * H * 0.0006
    if not any(abs(v.x) < 0.012 and abs(v.z - z) < 0.004 for v in V): cr = z
ukur = {'tinggi_m': round(H, 3), 'kepala_m': round(head, 3), 'tinggi_dalam_kepala': round(H / head, 2), 'selangkangan_frac': round((cr - zb) / H, 3) if cr else None}
# lebar kaki (satu sisi) di beberapa tinggi
prof = []
for f in [0.47, 0.42, 0.37, 0.32, 0.29, 0.26, 0.22, 0.18, 0.12, 0.07]:
    z = zb + f * H; prof.append((f, round(lebar(z, sisi=1) * 100, 1), round(tebal(z, sisi=1) * 100, 1)))
ukur['kaki_kanan_[frac_tinggi, lebar_cm, tebal_cm]'] = prof
# bahu & pinggul (lebar total tanpa lengan sulit di pose A; pakai lebar maksimum badan di tinggi itu dengan |x|<0.25)
ukur['lebar_bahu_cm'] = round(max(lebar(zb + f * H, sisi=None) for f in [0.80, 0.81, 0.82]) * 100, 1)
ukur['lebar_pinggul_cm'] = round(max(lebar(zb + f * H, 0.006, None) for f in [0.50, 0.52, 0.54]) * 100, 1)
ukur['lebar_kepala_cm'] = round(lebar(ez, 0.005, None) * 100, 1)
xm = max(V, key=lambda v: v.x); ukur['ujung_tangan_frac'] = round((min(v.z for v in V if v.x > 0.17) - zb) / H, 3); ukur['modifier'] = [m.type for m in body.modifiers]
body.to_mesh_clear() if hasattr(body, 'to_mesh_clear') else None
json.dump(ukur, open(OUT + '/ukur-%s.json' % NAMA, 'w'), indent=1)
# panggung
w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.18, 0.19, 0.22, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
def lampu(n, rot, e):
    l = bpy.data.lights.new(n, 'SUN'); l.energy = e; l.angle = 0.3; o = bpy.data.objects.new(n, l); sc.collection.objects.link(o); o.rotation_euler = [math.radians(a) for a in rot]
lampu('kunci', (55, 0, -35), 3.2); lampu('isi', (70, 0, 140), 1.0); lampu('belakang', (60, 0, 180), 1.5)
cd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 48; sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'Standard'
sc.render.image_settings.file_format = 'PNG'
def jepret(nama, rz, pos, tgt, ortho=None, lens=50, res=(700, 1300)):
    root.rotation_euler = (0, 0, math.radians(rz)); bpy.context.view_layer.update()
    sc.render.resolution_x, sc.render.resolution_y = res
    cam.location = pos; d = mathutils.Vector(tgt) - mathutils.Vector(pos); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    if ortho: cd.type = 'ORTHO'; cd.ortho_scale = ortho
    else: cd.type = 'PERSP'; cd.lens = lens
    sc.render.filepath = OUT + '/%s-%s.png' % (NAMA, nama); bpy.ops.render.render(write_still=True)
mid = zb + H / 2
for nm, rz in [('depan', 0), ('34', 45), ('samping', 90), ('belakang', 180)]:
    jepret(nm, rz, (0, -10, mid), (0, 0, mid), ortho=H * 1.08)
json.dump({'zb': zb, 'zt': zt, 'H': H, 'head': head, 'ortho': H * 1.08, 'res': [700, 1300]}, open(OUT + '/geo-%s.json' % NAMA, 'w'))
# dekat: wajah 3/4, tangan kanan, lutut samping & depan
jepret('wajah', 25, (0, -0.75, ez - 0.02), (0, 0, ez - 0.03), lens=85, res=(800, 800))
HV = [v for v in V if v.x > xm.x - 0.13]; hc = sum(HV, mathutils.Vector()) / len(HV)
jepret('tangan', 0, (hc.x + 0.15, hc.y - 0.55, hc.z + 0.02), tuple(hc), lens=85, res=(800, 800))
jepret('telapak', 180, (-hc.x - 0.15, hc.y - 0.55, hc.z + 0.02), (-hc.x, -hc.y, hc.z), lens=85, res=(800, 800))
kz = zb + 0.28 * H
jepret('lutut', 30, (0.0, -1.5, kz), (0.0, 0, kz), lens=70, res=(800, 800))
jepret('lutut2', 90, (0.0, -1.5, kz), (0.0, 0, kz), lens=70, res=(800, 800))
