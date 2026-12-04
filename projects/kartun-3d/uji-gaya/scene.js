import * as THREE from 'three';

const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('wrap').prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f2cfae', 16, 42);

// ---------- helper tekstur canvas ----------
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

// langit: biru lembut ke peach di cakrawala
scene.background = canvasTex(8, 512, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, '#7fb0e0'); gr.addColorStop(0.55, '#cfe0ee'); gr.addColorStop(1, '#f6d2b0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});

const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...extra });
function box(w, h, d, mat, x, y, z, parent = scene) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
}

// ---------- jalan, trotoar ----------
const asphalt = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#6d6a6a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { const v = 80 + rnd() * 60; g.fillStyle = `rgb(${v},${v - 3},${v - 4})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
}, [6, 4]);
const road = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), std('#ffffff', { map: asphalt, roughness: 0.95 }));
road.rotation.x = -Math.PI / 2; road.position.set(0, 0, 10); road.receiveShadow = true; scene.add(road);
// garis putih tepi jalan
for (let x = -30; x < 30; x += 3.2) box(2.2, 0.01, 0.12, std('#eeeae0'), x, 0.005, 2.2);

const tiles = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#d9cbb4'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#b9a88e'; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
  for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(120,100,80,${rnd() * 0.12})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
}, [30, 1.6]);
box(60, 0.2, 3.2, std('#ffffff', { map: tiles }), 0, 0.1, -1.6);       // trotoar
box(60, 0.22, 0.25, std('#cfc6b8'), 0, 0.11, 0.05);                   // kanstin

// ---------- rumah ----------
const roofTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#d4582c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 32) {
    g.fillStyle = 'rgba(90,20,0,0.35)'; g.fillRect(0, y + 26, w, 6);
    for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(255,170,120,0.18)'; g.fillRect(x + 4, y + 4, 10, 20); }
  }
}, [6, 4]);

function house(cx, wall, lower) {
  const grp = new THREE.Group(); grp.position.x = cx; scene.add(grp);
  const zF = -5.2;                         // muka rumah
  box(6.2, 3.3, 5, std(wall), 0, 1.85, zF - 2.5, grp);                  // badan
  box(6.25, 0.9, 0.05, std(lower), 0, 0.65, zF + 0.03, grp);            // keramik bawah
  // teras & tiang
  box(6.4, 0.2, 1.6, std('#cdbfa8'), 0, 0.3, zF + 0.8, grp);
  for (const x of [-2.9, 2.9, 0.2]) box(0.28, 3.1, 0.28, std('#f4efe6'), x, 1.85, zF + 1.4, grp);
  box(6.6, 0.25, 1.9, std('#f4efe6'), 0, 3.45, zF + 0.7, grp);          // lis/plafon teras
  // pintu
  box(1.05, 2.1, 0.08, std('#7a4128'), -1.4, 1.45, zF + 0.05, grp);
  box(0.06, 0.06, 0.06, std('#e2c27a', { metalness: 0.6, roughness: 0.3 }), -1.0, 1.4, zF + 0.12, grp);
  // jendela + teralis
  for (const x of [1.2, 2.3]) {
    box(0.95, 1.25, 0.06, std('#f7f3ea'), x, 2.0, zF + 0.05, grp);
    box(0.8, 1.1, 0.08, std('#36475a', { roughness: 0.2, metalness: 0.3 }), x, 2.0, zF + 0.07, grp);
    for (let k = -3; k <= 3; k++) box(0.025, 1.1, 0.03, std('#2f3a44'), x + k * 0.11, 2.0, zF + 0.13, grp);
  }
  // AC
  box(0.95, 0.6, 0.28, std('#f3f1ec'), 1.75, 3.0, zF + 0.16, grp);
  const fan = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), std('#2c3138'));
  fan.position.set(1.95, 3.0, zF + 0.31); grp.add(fan);
  // atap pelana (dilihat dari depan: segitiga di samping)
  const shape = new THREE.Shape(); shape.moveTo(-3.6, 0); shape.lineTo(3.6, 0); shape.lineTo(0, 1.9); shape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(shape, { depth: 6.6, bevelEnabled: false });
  const roof = new THREE.Mesh(roofGeo, [std('#fff', { map: roofTex }), std('#fff', { map: roofTex })]);
  // putar supaya bubungan sejajar jalan (kemiringan menghadap kamera)
  roof.rotation.y = Math.PI / 2; roof.position.set(-3.3, 3.55, zF - 2.5);
  roof.castShadow = roof.receiveShadow = true; grp.add(roof);
  box(6.7, 0.18, 0.18, std('#f4efe6'), 0, 3.6, zF + 1.2, grp);          // lisplang
  // pagar besi di atas tembok rendah
  const zP = -3.25;
  box(6.4, 0.55, 0.22, std('#e9e2d4'), 0, 0.47, zP, grp);
  const iron = std('#3c4b5a', { roughness: 0.5, metalness: 0.4 });
  box(6.4, 0.06, 0.06, iron, 0, 0.85, zP, grp);
  box(6.4, 0.06, 0.06, iron, 0, 1.55, zP, grp);
  for (let x = -3.1; x <= 3.1; x += 0.2) box(0.04, 0.85, 0.04, iron, x, 1.2, zP, grp);
  for (const x of [-3.2, 3.2]) box(0.3, 1.5, 0.3, std('#e9e2d4'), x, 0.95, zP, grp);
  return grp;
}
house(-6.6, '#e9d2a6', '#c9705a');
house(0, '#f1dfbf', '#d3836a');
house(6.6, '#e7c9a0', '#b9654f');

// tiang listrik + kabel
box(0.22, 8.5, 0.22, std('#a9a49b'), -2.6, 4.25, -0.6);
box(1.4, 0.12, 0.12, std('#8c877e'), -2.6, 7.6, -0.6);
function wire(y, z, sag) {
  const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; const x = -30 + 60 * t; const f = (((x + 2.6) / 14) % 1 + 1) % 1; pts.push(new THREE.Vector3(x, y - sag * Math.sin(Math.PI * f), z)); }
  const l = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.015, 4), std('#222'));
  scene.add(l);
}
wire(7.55, -0.55, 0.6); wire(7.3, -0.7, 0.7);

// pohon di halaman kanan
function tree(x, z, s) {
  box(0.25 * s, 2.4 * s, 0.25 * s, std('#6a4a33'), x, 1.2 * s, z);
  const leaf = std('#4f7d3a', { flatShading: true });
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry((0.8 + rnd() * 0.5) * s, 1), leaf);
    m.position.set(x + (rnd() - 0.5) * 1.6 * s, (2.6 + rnd() * 1.2) * s, z + (rnd() - 0.5) * 1.2);
    m.castShadow = true; scene.add(m);
  }
}
tree(3.4, -4.3, 1.1);
tree(-9, -4.3, 1.0);

// ---------- tokoh ----------
const toonGrad = (() => { const d = new Uint8Array([200, 235, 255]); const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, map) => new THREE.MeshToonMaterial({ color, gradientMap: toonGrad, ...(map ? { map } : {}) });
const inkMat = new THREE.MeshBasicMaterial({ color: '#141414', side: THREE.BackSide });
function inked(geo, mat, ink = 0.025) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat); m.castShadow = true; g.add(m);
  const o = new THREE.Mesh(geo, inkMat);
  geo.computeBoundingSphere(); const r = geo.boundingSphere.radius;
  o.scale.setScalar(1 + ink / r); g.add(o);
  return g;
}

function faceTex(kind) {
  return canvasTex(512, 512, (g) => {
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#151515'; g.fillStyle = '#151515';
    const eye = (x, y, px, py) => {
      g.fillStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, 30, 34, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#151515'; g.beginPath(); g.arc(x + px, y + py, 11, 0, 7); g.fill();
    };
    if (kind === 'cemas') {
      eye(200, 250, 4, 4); eye(312, 250, 4, 4);
      g.lineWidth = 14;
      g.beginPath(); g.moveTo(160, 195); g.quadraticCurveTo(195, 190, 230, 172); g.stroke();
      g.beginPath(); g.moveTo(352, 195); g.quadraticCurveTo(317, 190, 282, 172); g.stroke();
      g.lineWidth = 8; g.beginPath(); g.moveTo(232, 335);
      for (let i = 1; i <= 6; i++) g.lineTo(232 + i * 8, 335 + (i % 2 ? -8 : 0));
      g.stroke();
    } else {
      // kesal: kelopak setengah turun, alis menukik, kumis
      for (const x of [200, 312]) {
        g.fillStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, 255, 32, 28, 0, 0, 7); g.fill(); g.stroke();
        g.fillStyle = '#151515'; g.beginPath(); g.arc(x - 6, 262, 10, 0, 7); g.fill();
        g.fillStyle = '#f4eee4'; g.beginPath(); g.ellipse(x, 240, 36, 20, 0, Math.PI, 0); g.fill();
        g.lineWidth = 9; g.beginPath(); g.moveTo(x - 32, 248); g.lineTo(x + 32, 248); g.stroke();
      }
      g.lineWidth = 16;
      g.beginPath(); g.moveTo(158, 196); g.lineTo(236, 222); g.stroke();
      g.beginPath(); g.moveTo(354, 196); g.lineTo(276, 222); g.stroke();
      g.fillStyle = '#3b2a20'; g.beginPath();
      g.moveTo(256, 318); g.quadraticCurveTo(210, 300, 196, 336); g.quadraticCurveTo(230, 328, 256, 334);
      g.quadraticCurveTo(282, 328, 316, 336); g.quadraticCurveTo(302, 300, 256, 318); g.fill();
      g.lineWidth = 8; g.beginPath(); g.moveTo(238, 362); g.lineTo(274, 358); g.stroke();
    }
  });
}

const dots = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#e8762c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff4e6';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.beginPath(); g.arc(x * 32 + (y % 2) * 16 + 8, y * 32 + 16, 6, 0, 7); g.fill(); }
}, [2, 1]);
const shirt = canvasTex(64, 256, (g, w, h) => {
  g.fillStyle = '#2f6fd0'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0a321'; g.fillRect(0, 70, w, 22);
});

function egg(h, r) {  // profil badan lonjong
  const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector2(r * Math.sin(Math.PI * t) ** 0.7 + 0.001, h * t - h / 2)); }
  return new THREE.LatheGeometry(pts, 40);
}

function person({ x, z, rotY, body, face, gear }) {
  const P = new THREE.Group(); P.position.set(x, 0.2, z); P.rotation.y = rotY; scene.add(P);
  const legMat = toon('#2b2622');
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), legMat);
    leg.position.set(s * 0.1, 0.25, 0); leg.castShadow = true; P.add(leg);
    const shoe = inked(new THREE.SphereGeometry(0.07, 12, 8), toon('#2b2622'), 0.012);
    shoe.scale.set(1, 0.6, 1.5); shoe.position.set(s * 0.1, 0.03, 0.04); P.add(shoe);
  }
  const torso = inked(egg(0.72, 0.27), toon('#ffffff', body), 0.03);
  torso.position.y = 0.45 + 0.36; P.add(torso);
  // tangan kecil
  for (const s of [-1, 1]) {
    const arm = inked(new THREE.CapsuleGeometry(0.045, 0.22, 4, 8), toon('#2b2622'), 0.012);
    arm.position.set(s * 0.28, 0.78, 0.04); arm.rotation.z = s * 0.35; P.add(arm);
  }
  // kepala: bola agak pipih + wajah 2D
  const head = new THREE.Group(); head.position.y = 1.55; P.add(head);
  const skull = inked(new THREE.SphereGeometry(0.36, 40, 30), toon('#f7f3ec'), 0.03);
  skull.scale.set(1, 1.04, 0.62); head.add(skull);
  const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: faceTex(face), transparent: true, toneMapped: false }));
  fp.position.z = 0.235; head.add(fp);
  gear(head, P);
  return P;
}

// ibu berkerudung tosca
person({
  x: -0.62, z: -1.5, rotY: 0.3, body: dots, face: 'cemas',
  gear(head, P) {
    const teal = toon('#1f9e8f');
    const hood = inked(new THREE.SphereGeometry(0.44, 40, 30), teal, 0.03);
    hood.scale.set(1, 1.08, 0.6); hood.position.z = -0.06; head.add(hood);
    const capePts = []; for (let i = 0; i <= 12; i++) { const t = i / 12; capePts.push(new THREE.Vector2(0.42 - 0.12 * t, -0.7 + 0.55 * t)); }
    const cape = inked(new THREE.LatheGeometry(capePts, 40), teal, 0.025);
    cape.scale.set(1, 1, 0.7); head.add(cape);
    head.children[0].position.z = 0.03; head.children[1].position.z = 0.27;
  },
});

// bapak bertopi biru
person({
  x: 0.62, z: -1.4, rotY: -0.3, body: shirt, face: 'kesal',
  gear(head) {
    const blue = toon('#2b55b5');
    const hair = inked(new THREE.SphereGeometry(0.37, 30, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), toon('#4a3326'), 0.02);
    hair.scale.set(1.02, 1.05, 0.66); hair.position.z = -0.03; head.add(hair);
    const cap = inked(new THREE.SphereGeometry(0.39, 30, 16, 0, Math.PI * 2, 0, Math.PI * 0.42), blue, 0.025);
    cap.scale.set(1.05, 0.9, 0.75); cap.position.y = 0.08; head.add(cap);
    const brim = inked(new THREE.CylinderGeometry(0.3, 0.3, 0.035, 30), blue, 0.018);
    brim.scale.set(1.25, 1, 0.75); brim.position.set(0, 0.25, 0.25); brim.rotation.x = 0.18; head.add(brim);
  },
});

// ---------- cahaya sore ----------
scene.add(new THREE.HemisphereLight('#ffe6cc', '#c98a5c', 1.7));
const sun = new THREE.DirectionalLight('#ffcf98', 3.2);
sun.position.set(-8, 11, 9); sun.target.position.set(0, 0, -2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 });
scene.add(sun, sun.target);

// ---------- kamera ----------
const camera = new THREE.PerspectiveCamera(36, W / H, 0.1, 100);
camera.position.set(0.4, 1.3, 7.0);
camera.lookAt(0, 1.95, -2.0);

renderer.render(scene, camera);
window.__done = true;
