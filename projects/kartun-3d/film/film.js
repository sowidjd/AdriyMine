// Merender satu frame film: tokoh 2D (mulut bergerak mengikuti suara, kedip, berjalan) di lingkungan 3D + fokus kamera.
import * as THREE from 'three';
import { buildWorld } from './world.js';
import { draw as drawSisipan } from './sisipan.js';
import { drawHUD, hudState } from './hud.js';
import { makeCharacter, clearTextureCache, UMUR, tinggiPapan, setGaya, GAYA } from '../pustaka/tokoh2d.js';
import { KARAKTER } from '../pustaka/karakter.js';

const W = 1080, H = 1920;
const q = new URLSearchParams(location.search);
const EP = q.get('ep'), WAKTU = q.get('waktu') || 'sore', TEMPAT = q.get('tempat') || 'gang';
const DALAM = ['rumah', 'kamar', 'dalam13'].includes(TEMPAT);
await document.fonts.load('40px "Patrick Hand"'); await document.fonts.load('900 40px Inter');
const { SHOTS, CAST, POS, SET } = await import(`../cerita/${EP}/shots.js`);
if (SET?.gaya) setGaya(SET.gaya);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
const { sun, exposure } = buildWorld(scene, { waktu: WAKTU, tempat: TEMPAT, opsi: SET || {} });
renderer.toneMappingExposure = exposure;

// ---------- tokoh ----------
const tokoh = {};
for (const [k, id] of Object.entries(CAST)) { tokoh[k] = makeCharacter(scene, id, { expr: 'gugup' }, { x: 0, z: -2 }); tokoh[k].visible(false); }
const TINT = DALAM ? { sore: '#fff0e0', pagi: '#fffaf3', malam: '#f0d6b8' }[WAKTU] : { sore: '#fff3e6', pagi: '#fffaf3', malam: '#aab3d8' }[WAKTU];   // dalam rumah malam: hangat (lampu bohlam)   // tokoh ikut suasana cahaya (malam kebiruan)
for (const k in tokoh) tokoh[k].mesh.material.color.set(TINT);
function headY(k) {   // tinggi pusat kepala tokoh di dunia 3D
  const K = KARAKTER[CAST[k]], h = tinggiPapan(K), sh = UMUR[K.umur || 'dewasa'].top - 560;
  const yc = (K.gaya || GAYA) === 2 && K.jenis !== 'kucing' ? 232 : (K.penutup?.jenis === 'jilbab' ? 345 : 352) + sh;   // gaya 2: pusat wajah di y 232
  return 0.2 + h * (1 - 10 / 1200) - h * (yc / 1200);
}

// ---------- kamera ----------
const camera = new THREE.PerspectiveCamera(36, W / H, 0.05, 120);
function camFor(S, at) {
  const [tipe, a, b] = S.kamera;
  if (tipe === 'bebas') { const c = S.cam; return { pos: new THREE.Vector3(c[0], c[1], c[2]), look: new THREE.Vector3(c[3], c[4], c[5]), fov: c[6], blur: c[7] ?? 0.8 }; }   // kamera bebas: [x,y,z, lihatX,lihatY,lihatZ, fov, blur]
  const A = at[a], hy = headY(a);
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  switch (tipe) {
    case 'closeup':  return { pos: v(A[0] + 0.22, hy + 0.02, A[1] + 2.2), look: v(A[0], hy - 0.16, A[1]), fov: 34, blur: 1.2 };
    case 'reaction': return { pos: v(A[0] - 0.32, hy + 0.0, A[1] + 2.35), look: v(A[0], hy - 0.2, A[1]), fov: 36, blur: 1.2 };
    case 'medium':   return { pos: v(A[0] + 0.5, hy - 0.08, A[1] + 3.6), look: v(A[0] - 0.08, hy - 0.3, A[1]), fov: 36, blur: 0.6 };
    case 'mw': {
      const B = at[b], mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2, d = Math.max(4.6, Math.abs(A[0] - B[0]) * 2.2 + 3.2);
      return { pos: v(mx + 0.5, 1.5, mz + d), look: v(mx, 1.2, mz), fov: 36, blur: 0.3 };
    }
    case 'ots': {
      const B = at[b], hb = headY(b);
      return { pos: v(A[0] - 0.85, hy + 0.08, A[1] + 2.55), look: v(B[0] - 0.1, hb - 0.32, B[1]), fov: 33, blur: 0.9 };
    }
    default: {   // wide
      const xs = Object.keys(S.tokoh || {}).map((k) => POS[S.pos][k][0]); const cx = S.pusat ?? (xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0);
      if (DALAM) return { pos: v(cx + 0.5, 1.75, 4.0), look: v(cx, 1.3, -3.0), fov: 50, blur: 0.12 };   // di dalam rumah kamera tetap di dalam ruangan
      return { pos: v(cx + 1.2, 1.95, 6.9), look: v(cx, 1.5, -2.6), fov: 46, blur: 0.12 };
    }
  }
}

// ---------- fokus kamera (DOF) ----------
const rtColor = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType });
const rtDepth = new THREE.WebGLRenderTarget(W, H, { depthTexture: new THREE.DepthTexture(W, H) });
const dof = new THREE.ShaderMaterial({
  uniforms: { tColor: { value: rtColor.texture }, tDepth: { value: rtDepth.depthTexture }, near: { value: 0.05 }, far: { value: 120 }, focus: { value: 5 }, k: { value: 10 }, maxR: { value: 8 }, res: { value: new THREE.Vector2(W, H) }, dark: { value: WAKTU === 'malam' ? (DALAM ? 0.6 : 0.55) : 0.72 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  fragmentShader: `
    #include <packing>
    uniform sampler2D tColor, tDepth; uniform float near, far, focus, k, maxR, dark; uniform vec2 res; varying vec2 vUv;
    float dist(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, near, far); }
    float coc(float z){ return clamp(abs(z - focus) / z * k, 0., maxR); }
    void main(){
      float z0 = dist(vUv); float c0 = coc(z0);
      vec3 acc = texture2D(tColor, vUv).rgb; float wsum = 1.;
      const int N = 48; float ga = 2.39996;
      for (int i = 1; i < N; i++) {
        float fi = float(i); float r = sqrt(fi / float(N)) * maxR; float a = fi * ga;
        vec2 uv = vUv + vec2(cos(a), sin(a)) * r / res;
        float zs = dist(uv); float cs = coc(zs);
        if (zs > z0) cs = min(cs, c0);
        float w = smoothstep(r - 1.5, r + 0.5, cs);
        acc += texture2D(tColor, uv).rgb * w; wsum += w;
      }
      vec3 col = acc / wsum;
      vec2 d = vUv - vec2(0.5, 0.52); float v = smoothstep(0.85, 0.25, length(d * vec2(1.0, 0.75)));
      col *= mix(dark, 1.0, v); col *= vec3(1.03, 1.0, 0.96);
      gl_FragColor = vec4(col, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  depthTest: false, depthWrite: false,
});
const qs = new THREE.Scene(); qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), dof)); const qc = new THREE.Camera();

// ---------- timeline ----------
let TL = null, curShot = null;
window.setTimeline = (tl) => { TL = tl; };
const seedOf = (k) => [...k].reduce((a, c) => a + c.charCodeAt(0), 0);
function mouthAt(k, T) {
  for (const L of TL.lines) if (L.char === k && T >= L.start && T < L.start + L.env.length / TL.fps) return L.env[Math.floor((T - L.start) * TL.fps)] || 0;
  return 0;
}
const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);

const kanvas2d = document.createElement('canvas'); kanvas2d.width = W; kanvas2d.height = H;
window.renderFrame = (idx, t) => {
  const S = SHOTS[idx], info = TL.shots[idx], T = info.start + t;
  if (S.sisipan) { drawSisipan(S.sisipan, kanvas2d.getContext('2d'), t, info.dur, S); return kanvas2d.toDataURL('image/jpeg', 0.93); }
  if (curShot !== idx) { clearTextureCache(); curShot = idx; }
  const base = POS[S.pos];
  // posisi tokoh (dengan gerakan masuk/keluar/lari)
  const at = {}, hop = {}, wob = {};
  for (const k of Object.keys(CAST)) {
    if (!S.tokoh?.[k]) { tokoh[k].visible(false); continue; }
    let [x, z] = base[k]; let h = 0, w = 0; const g = S.gerak?.[k];
    if (g) {
      const [t0, t1] = g.t, e = ease((t - t0) / Math.max(0.01, Math.min(t1, info.dur) - t0));
      const moving = t >= t0 && t <= Math.min(t1, info.dur) && !g.bolak;
      if (g.dari) { x = g.dari[0] + (x - g.dari[0]) * e; z = g.dari[1] + (z - g.dari[1]) * e; }
      if (g.ke) { x = x + (g.ke[0] - x) * e; z = z + (g.ke[1] - z) * e; }
      if (g.bolak) { x = g.bolak[0] + (g.bolak[1] - g.bolak[0]) * (0.5 - 0.5 * Math.cos(t * 2.2)); }
      if (moving || g.bolak) { const f = g.lari ? 9 : 6; h = Math.abs(Math.sin(t * f)) * (g.lari ? 0.09 : 0.04); w = Math.sin(t * f) * (g.lari ? 0.07 : 0.04); }
    }
    at[k] = [x, z]; hop[k] = h; wob[k] = w;
  }
  // kamera (+ dorong pelan, goyang, zoom kaget)
  const posForCam = { ...base, ...at };
  const c = camFor(S, posForCam);
  const push = 0.045 * (t / Math.max(info.dur, 0.1));
  const p = c.pos.clone().lerp(c.look, push);
  let fov = c.fov;
  if (S.fx?.includes('goyang')) { const s = 0.012 * Math.max(0, 1 - t / 0.9); p.x += Math.sin(t * 61) * s; p.y += Math.cos(t * 53) * s; }
  if (S.fx?.includes('zoom')) fov = c.fov - 9 * ease(t / 0.22);
  camera.fov = fov; camera.updateProjectionMatrix(); camera.position.copy(p); camera.lookAt(c.look);
  // bus kota lewat (shot.bus = { dari, ke, t: [mulai, selesai] }, posisi x), selain itu disembunyikan jauh
  const bus = scene.getObjectByName('bus');
  if (bus) {   // shot.bus boleh satu atau daftar (beberapa bus lewat bergantian)
    const B = [].concat(S.bus || []).find((b) => t >= b.t[0] && t <= b.t[1]);
    if (B) { const e = (t - B.t[0]) / (B.t[1] - B.t[0]); bus.position.x = B.dari + (B.ke - B.dari) * e; bus.position.y = Math.sin(t * 9) * 0.015; } else bus.position.x = 60;
  }
  // gambar tokoh: ekspresi + mulut + kedip
  for (const k of Object.keys(at)) {
    const st = S.tokoh[k]; const ch = tokoh[k]; ch.visible(true);
    let look = st.look; if (look === undefined) { const spk = info.speaker, sp = spk && spk !== k && at[spk] ? at[spk] : null; look = sp ? Math.sign(sp[0] - at[k][0]) * 0.6 : 0.3; }
    const m = S.diam ? 0 : mouthAt(k, T);
    const sd = seedOf(k), blink = !st.kedip && ((T + sd * 0.37) % 3.4) < 0.13;
    ch.set({ expr: st.expr || 'gugup', pose: st.pose || 'diam', look, lookY: st.lookY || 0, tilt: st.tilt || 0, back: !!st.back, mulut: m, kedip: st.kedip || blink, ...(st.pegang ? { pegang: st.pegang } : {}), ...(st.duduk ? { duduk: true } : {}) });
    const breathe = Math.sin(T * 2.1 + sd) * 0.006 + (m ? 0.008 : 0);
    ch.place(at[k][0], at[k][1], hop[k] + breathe);
    ch.face(camera); ch.faceSun(sun); ch.mesh.rotation.z = wob[k];
  }
  // render: bayangan sekali, warna, kedalaman, lalu fokus kamera
  const D = camera.position.distanceTo(c.look);
  dof.uniforms.focus.value = D; dof.uniforms.k.value = 26 * c.blur; dof.uniforms.maxR.value = 14 * c.blur;
  renderer.shadowMap.needsUpdate = true;
  renderer.setRenderTarget(rtColor); renderer.render(scene, camera);
  renderer.setRenderTarget(rtDepth); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.render(qs, qc);
  const hs = hudState(SHOTS, TL, idx, t);
  if (S.fx?.includes('kenang')) return kenang(renderer.domElement, t);   // kilas balik: sepia + bingkai gelap + bintik film
  if (hs) { kx.drawImage(renderer.domElement, 0, 0); drawHUD(kx, hs); return kc.toDataURL('image/jpeg', 0.93); }   // tampilan layar (tawaran, jam, cap)
  return renderer.domElement.toDataURL('image/jpeg', 0.93);
};
const kc = document.createElement('canvas'); kc.width = W; kc.height = H; const kx = kc.getContext('2d');
function kenang(src, t) {
  kx.filter = 'sepia(0.85) saturate(0.9) contrast(1.06) brightness(1.03)'; kx.drawImage(src, 0, 0); kx.filter = 'none';
  const v = kx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.62);
  v.addColorStop(0, 'rgba(40,22,8,0)'); v.addColorStop(1, 'rgba(40,22,8,0.72)'); kx.fillStyle = v; kx.fillRect(0, 0, W, H);
  let r = Math.floor(t * 24) * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 70; i++) { kx.fillStyle = `rgba(${rnd() < 0.5 ? '255,240,210' : '30,18,6'},${0.08 + rnd() * 0.14})`; kx.fillRect(rnd() * W, rnd() * H, 1.5 + rnd() * 2.5, 1.5 + rnd() * 2.5); }
  if (rnd() < 0.5) { kx.fillStyle = 'rgba(255,240,210,0.07)'; kx.fillRect(rnd() * W, 0, 2, H); }
  return kc.toDataURL('image/jpeg', 0.93);
}
window.__ready = true;
