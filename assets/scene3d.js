/* Minables Awards — scène 3D du site (logo M-bouteille en or poli + lumière atmosphérique).
   Module indépendant : s'il échoue, la page affiche l'affiche classique et le formulaire reste intact. */
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { toCreasedNormals, mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const LOGO_D = "M 721.390625 592.78125 L 630.699219 753.296875 C 630.699219 751.730469 630.628906 750.09375 630.628906 748.519531 C 630.058594 698.292969 630.628906 640.582031 630.914062 600.761719 C 631.269531 560.929688 631.269531 538.917969 630.058594 525.59375 C 628.839844 512.199219 626.492188 507.429688 621.429688 498.234375 C 616.378906 489.046875 608.683594 475.292969 604.550781 467.03125 C 600.414062 458.765625 599.699219 454.488281 598.847656 439.671875 C 597.921875 424.78125 596.785156 398.632812 594.648438 377.257812 C 592.574219 355.8125 589.589844 339.214844 586.671875 320.472656 C 583.671875 301.742188 580.683594 280.9375 579.757812 269.460938 C 579.476562 266.261719 579.402344 265.902344 579.476562 263.910156 L 580.542969 254.570312 C 580.828125 254.003906 581.039062 253.503906 581.324219 253.007812 C 582.464844 250.589844 583.671875 248.230469 582.605469 244.03125 C 581.539062 239.753906 577.757812 232.769531 575.621094 227.710938 C 573.488281 222.730469 572.988281 220.300781 567.003906 219.089844 C 566.507812 218.949219 565.867188 218.878906 565.226562 218.878906 C 564.648438 218.878906 564.007812 219.019531 563.367188 219.234375 L 516.207031 219.234375 C 514.996094 218.878906 513.851562 218.949219 512.925781 219.164062 C 506.9375 220.371094 506.511719 222.800781 504.378906 227.851562 C 502.242188 232.84375 498.390625 239.894531 497.324219 244.101562 C 496.257812 248.300781 497.464844 250.730469 498.675781 253.078125 C 498.890625 253.578125 499.101562 254.074219 499.316406 254.570312 L 500.523438 263.910156 C 500.523438 265.976562 500.453125 266.261719 500.171875 269.535156 C 499.242188 281.007812 496.257812 301.8125 493.328125 320.542969 C 490.339844 339.285156 487.351562 355.953125 485.28125 377.328125 C 483.214844 398.703125 482.007812 424.851562 481.152344 439.742188 C 480.226562 454.632812 479.515625 458.839844 475.378906 467.171875 C 471.316406 475.4375 463.550781 489.117188 458.496094 498.304688 C 453.4375 507.570312 451.089844 512.269531 449.871094 525.664062 C 448.730469 539.058594 448.730469 561.003906 449.015625 600.832031 C 449.300781 640.726562 449.871094 698.363281 449.300781 748.589844 C 449.300781 750.164062 449.230469 751.730469 449.230469 753.226562 L 358.609375 592.78125 L 147.363281 218.878906 L 147.363281 1004.152344 L 932.636719 1004.152344 L 932.636719 218.878906 Z M 560.734375 857.746094 C 560.449219 852.683594 560.234375 847.410156 560.09375 839.71875 C 559.453125 800.394531 560.164062 724.371094 560.449219 654.691406 C 560.734375 585.019531 560.734375 521.679688 560.09375 470.375 C 559.453125 419.078125 558.242188 379.757812 558.242188 346.195312 C 558.242188 312.636719 559.523438 284.707031 560.734375 275.519531 C 561.089844 273.242188 561.375 272.105469 561.730469 272.03125 C 562.65625 271.675781 563.652344 280.4375 564.859375 294.261719 C 566.433594 312.636719 568.355469 339.855469 570.5625 367.714844 C 572.777344 395.640625 575.339844 424.140625 577.1875 445.371094 C 578.894531 464.253906 580.1875 477.429688 582.675781 491.464844 L 610.675781 540.839844 L 608.613281 792.34375 L 570.847656 859.242188 C 567.644531 858.671875 564.21875 858.171875 560.734375 857.746094 M 480.585938 808.65625 C 480.585938 755.144531 480.585938 665.59375 480.300781 613.363281 C 480.085938 556.519531 479.660156 543.976562 482.574219 530.726562 C 485.492188 517.542969 491.765625 503.648438 496.042969 486.839844 C 500.242188 470.019531 502.527344 450.363281 503.382812 452.140625 C 504.304688 453.917969 503.878906 477.214844 501.816406 495.316406 C 499.8125 513.488281 496.257812 526.445312 494.902344 590.355469 C 493.550781 654.191406 494.40625 768.828125 493.550781 827.03125 C 493.550781 828.535156 493.472656 830.03125 493.472656 831.453125 Z M 480.585938 808.65625";
const slot = document.getElementById('logo3d');
const QS0 = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = Math.min(innerWidth, innerHeight) < 700;

const NOISE = `
  float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }`;

/* ---------- rendu ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
renderer.setSize(innerWidth, innerHeight, false);
renderer.toneMapping = QS0.get("tm") === "agx" ? THREE.AgXToneMapping : THREE.NeutralToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.domElement.className = 'scene3d';
renderer.domElement.setAttribute('aria-hidden', 'true');
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x040302);
const camera = new THREE.PerspectiveCamera(28, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 10);

/* ---------- studio (identique au prototype « Or poli ») ---------- */
function softTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  if (kind === 'round') {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, '#fff'); gr.addColorStop(0.35, '#e8e8e8'); gr.addColorStop(0.75, '#3a3a3a'); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  } else {                                   // strip: soft across, fading at ends
    const gx = g.createLinearGradient(0, 0, 256, 0);
    gx.addColorStop(0, '#000'); gx.addColorStop(0.3, '#bbb'); gx.addColorStop(0.5, '#fff'); gx.addColorStop(0.7, '#bbb'); gx.addColorStop(1, '#000');
    g.fillStyle = gx; g.fillRect(0, 0, 256, 256);
    g.globalCompositeOperation = 'multiply';
    const gy = g.createLinearGradient(0, 0, 0, 256);
    gy.addColorStop(0, '#000'); gy.addColorStop(0.25, '#fff'); gy.addColorStop(0.75, '#fff'); gy.addColorStop(1, '#000');
    g.fillStyle = gy; g.fillRect(0, 0, 256, 256);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function buildStudioEnv() {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x000000);
  const round = softTex('round'), strip = softTex('strip');
  const box = (tex, w, h, x, y, z, k, tint = 0xffffff, rz = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
      map: tex, color: new THREE.Color(tint).multiplyScalar(k), side: THREE.DoubleSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); m.rotateZ(rz); env.add(m);
  };
  box(round, 22, 22, 0, 9, 2, 2.2, 0xfff1dc);            // big overhead softbox
  box(strip, 3.0, 18, -8, 0, 3, 5.0, 0xfff4e6);          // key strip, left
  box(strip, 2.0, 18, 8, 1, 1, 3.2, 0xffe3bd);           // fill strip, right
  box(strip, 1.4, 22, 2.5, 0, 9, 4.0, 0xffe9cc, 0.55);   // diagonal strip in front -> sweeps across faces
  box(strip, 1.0, 22, -3, 0, 9, 1.6, 0xffe0b0, -0.35);
  box(round, 18, 8, 0, 1, -9, 1.3, 0xff9d45);            // warm back glow (rim)
  box(round, 30, 30, -5, 4, 10, 0.4, 0xfff0dc);          // grande source frontale -> dégradé sur les faces
  box(round, 60, 60, 0, 0, 12, 0.16, 0xffe6c8);          // fill large : le logo ne s'éteint jamais
  box(round, 30, 30, 0, -10, 0, 0.18, 0xb07a3c);         // floor bounce
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(env, 0.02); pm.dispose();
  return rt.texture;
}
scene.environment = buildStudioEnv();           // studio de secours, le temps de charger l'HDRI

/* HDRI de vrai studio photo (Poly Haven « studio_small_09 », CC0, réduite en 1K) */
const QS = new URLSearchParams(location.search);
const ENV = { rotY: +(QS.get('rot') ?? 2.0), intensity: +(QS.get('env') ?? 0.55) };
let envBaseRot = ENV.rotY;
new RGBELoader().load('assets/studio.hdr', tex => {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromEquirectangular(tex).texture;
  scene.environmentIntensity = ENV.intensity;
  tex.dispose(); pm.dispose();
  if (typeof redraw === 'function') redraw();
}, undefined, () => { envBaseRot = 0; });   // en cas d'échec : on garde le studio de secours

/* ---------- logo : tracé exact de minable.ai ---------- */
const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${LOGO_D}"/></svg>`);
let geo = new THREE.ExtrudeGeometry(SVGLoader.createShapes(svg.paths[0]), {
  depth: 70, curveSegments: 48, bevelEnabled: true, bevelThickness: 6, bevelSize: 3.2, bevelOffset: 0, bevelSegments: 6
});
geo.scale(1, -1, -1); geo.center();
const W0 = 3.2, S = W0 / 785; geo.scale(S, S, S);
function part(g, grp) {
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(g.attributes.position.array.slice(grp.start * 3, (grp.start + grp.count) * 3), 3));
  return out;
}
const caps = part(geo, geo.groups[0]); caps.computeVertexNormals();
const sides = toCreasedNormals(mergeVertices(part(geo, geo.groups[1]), 1e-6), Math.PI / 5);
geo = mergeGeometries([caps, sides], true);
{
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) * 0.35 + p.getZ(i) * 0.35; uv[i * 2 + 1] = p.getY(i) * 0.35; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
function surfaceTex(type) {
  const N = 1024, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, N, N);
  if (type === 'polish') {
    for (let i = 0; i < 160; i++) {                       // soft smudges
      const x = Math.random() * N, y = Math.random() * N, r = 30 + Math.random() * 160;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); const v = Math.random() < .5 ? 150 : 100;
      gr.addColorStop(0, `rgba(${v},${v},${v},.22)`); gr.addColorStop(1, 'rgba(128,128,128,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    g.lineCap = 'round';
    for (let i = 0; i < 900; i++) {                       // polishing hairlines, arcs
      const v = 150 + Math.random() * 70 | 0; g.strokeStyle = `rgba(${v},${v},${v},${0.05 + Math.random() * .12})`;
      g.lineWidth = Math.random() * 0.9 + 0.2; const cx = Math.random() * N, cy = Math.random() * N, r = 80 + Math.random() * 600, a = Math.random() * 6.28;
      g.beginPath(); g.arc(cx, cy, r, a, a + 0.05 + Math.random() * 0.25); g.stroke();
    }
  } else {                                                // brushed
    for (let i = 0; i < 14000; i++) {
      const y = Math.random() * N, v = 90 + Math.random() * 90 | 0;
      g.strokeStyle = `rgba(${v},${v},${v},${0.06 + Math.random() * .2})`; g.lineWidth = Math.random() * 1.2 + .2;
      const x = Math.random() * N, L = 100 + Math.random() * 700;
      g.beginPath(); g.moveTo(x - L, y); g.lineTo(x + L, y + (Math.random() - .5) * 1.5); g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
}

const polishMap = surfaceTex('polish');
const gold = new THREE.Color().setRGB(1.0, 0.72, 0.36, THREE.LinearSRGBColorSpace);
const goldMat = new THREE.MeshPhysicalMaterial({ color: gold, metalness: 1, roughness: 0.2, roughnessMap: polishMap, envMapIntensity: 1.25 });
const logo = new THREE.Mesh(geo, goldMat);
const pivot = new THREE.Group(); pivot.add(logo); scene.add(pivot);

/* ---------- atmosphère ---------- */
const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const vs = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `;
const atmo = new THREE.Group(); scene.add(atmo);
const fx = [];
const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.ShaderMaterial({ ...add,
  uniforms: { uTime: { value: 0 }, uFade: { value: 0 } }, vertexShader: vs,
  fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uFade;
    void main(){ vec2 p=(vUv-vec2(0.5,0.52))*vec2(1.67,1.0);
      float glow=exp(-dot(p,p)*16.0);
      float smoke=fbm(vUv*vec2(3.0,2.0)+vec2(uTime*0.015,-uTime*0.01));
      gl_FragColor=vec4(vec3(0.62,0.34,0.11)*glow*(0.55+0.7*smoke)*0.045*uFade,1.0); }` }));
backdrop.position.z = -9; atmo.add(backdrop); fx.push(backdrop);
[[-2.8, -0.38, 1.0, 0.55], [-1.6, -0.36, 0.55, 0.35], [3.2, 0.45, 0.8, 0.28]].forEach(([x, rz, w, a], i) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 5, 20), new THREE.ShaderMaterial({ ...add,
    uniforms: { uTime: { value: 0 }, uFade: { value: 0 } }, vertexShader: vs,
    fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uFade;
      void main(){ float x=abs(vUv.x-0.5)*2.0;
        float beam=pow(1.0-smoothstep(0.0,1.0,x),2.2);
        float n=fbm(vec2(vUv.x*3.0+${i}.0*7.0, vUv.y*1.2-uTime*0.04));
        float v=smoothstep(0.05,0.55,vUv.y)*smoothstep(1.0,0.7,vUv.y);
        gl_FragColor=vec4(vec3(1.0,0.76,0.44)*beam*v*(0.35+0.9*n)*${a.toFixed(2)}*0.07*uFade,1.0); }` }));
  m.position.set(x, 1.5, -6 + i * 0.4); m.rotation.z = rz; atmo.add(m); fx.push(m);
});
const haze = new THREE.Mesh(new THREE.PlaneGeometry(30, 6), new THREE.ShaderMaterial({ ...add,
  uniforms: { uTime: { value: 0 }, uFade: { value: 0 } }, vertexShader: vs,
  fragmentShader: `${NOISE} varying vec2 vUv; uniform float uTime, uFade;
    void main(){ float n=fbm(vec2(vUv.x*4.0+uTime*0.03, vUv.y*3.0));
      float v=smoothstep(0.0,0.5,vUv.y)*smoothstep(1.0,0.35,vUv.y);
      float c=exp(-pow((vUv.x-0.5)*2.4,2.0));
      gl_FragColor=vec4(vec3(0.75,0.5,0.26)*n*v*c*0.06*uFade,1.0); }` }));
haze.position.set(0, -2.6, -1.5); atmo.add(haze); fx.push(haze);

// poussière d'or : plein écran, reste visible derrière le formulaire
const N = small ? 1200 : 2200, dustGeo = new THREE.BufferGeometry();
const pos = new Float32Array(N * 3), seed = new Float32Array(N), size = new Float32Array(N);
for (let i = 0; i < N; i++) {
  pos[i * 3] = (Math.random() - .5) * 16; pos[i * 3 + 1] = (Math.random() - .5) * 10; pos[i * 3 + 2] = -6 + Math.random() * 9.5;
  seed[i] = Math.random(); size[i] = Math.pow(Math.random(), 4) * 2.2 + 0.5;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
dustGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
dustGeo.setAttribute('size', new THREE.BufferAttribute(size, 1));
const dustMat = new THREE.ShaderMaterial({ ...add,
  uniforms: { uTime: { value: 0 }, uPR: { value: renderer.getPixelRatio() }, uFade: { value: 0 }, uAspect: { value: 1 } },
  vertexShader: `attribute float seed; attribute float size; uniform float uTime, uPR, uAspect;
    varying float vTw; varying float vDepth;
    void main(){ vec3 p=position; p.x*=max(uAspect,0.6);
      p.y=mod(p.y-uTime*(0.06+seed*0.12)+5.0,10.0)-5.0; p.x+=sin(uTime*0.3+seed*40.0)*0.12;
      vec4 mv=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv;
      vTw=0.35+0.65*pow(0.5+0.5*sin(uTime*(1.2+seed*3.0)+seed*60.0),6.0);
      vDepth=clamp((-mv.z-3.0)/12.0,0.0,1.0); gl_PointSize=size*uPR*(26.0/-mv.z); }`,
  fragmentShader: `varying float vTw; varying float vDepth; uniform float uFade;
    void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d); a*=a;
      vec3 c=mix(vec3(1.0,0.86,0.58),vec3(0.85,0.55,0.22),vDepth);
      gl_FragColor=vec4(c*1.2,a*vTw*(1.0-vDepth*0.7)*uFade*0.8); }`
});
const dust = new THREE.Points(dustGeo, dustMat); dust.frustumCulled = false; scene.add(dust);

/* ---------- post-traitement (le grain reste celui du site, en CSS) ---------- */
const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: small ? 4 : 8 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.3, 0.55, 0.92));
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null } }, vertexShader: vs,
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c=texture2D(tDiffuse,vUv); vec2 q=vUv-0.5;
      c.rgb*=mix(0.3,1.0,smoothstep(0.85,0.12,length(q*vec2(1.0,1.3)))); gl_FragColor=c; }`
}));
composer.addPass(new OutputPass());

/* ---------- le logo suit l'emplacement réservé dans l'en-tête ----------
   Le logo reste au centre de la scène, vu de face (mêmes reflets que le prototype) ;
   c'est le cadrage de la caméra (setViewOffset) qui le déplace à l'endroit de l'emplacement. */
const fovK = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
// Taille du canvas = sa taille CSS (100lvh) : sur iPhone, la barre d'adresse qui apparaît/disparaît
// au défilement ne change pas cette hauteur, donc pas de redimensionnement (ni de saut) en plein scroll.
let CW = 0, CH = 0;
function place() {
  const r = slot.getBoundingClientRect();
  const ppu = CH / (fovK * camera.position.z);                   // pixels par unité au plan z=0
  const ox = r.left + r.width / 2 - CW / 2, oy = r.top + r.height / 2 - CH / 2;
  camera.setViewOffset(CW, CH, -ox, -oy, CW, CH);
  return { dx: ox / ppu, dy: -oy / ppu, k: r.width / (W0 * ppu), vis: Math.max(0, Math.min(1, r.bottom / (innerHeight * 0.6))), off: r.bottom < -40 };
}

function resize() {
  const w = renderer.domElement.clientWidth || innerWidth, h = renderer.domElement.clientHeight || innerHeight;
  if (w === CW && h === CH) return;
  CW = w; CH = h;
  camera.aspect = CW / CH; camera.updateProjectionMatrix();
  renderer.setSize(CW, CH, false); composer.setSize(CW, CH);
  dustMat.uniforms.uAspect.value = camera.aspect / 1.6;
}
addEventListener('resize', resize); resize();

/* ---------- interaction : faire tourner le logo sur lui-même ----------
   Glisser horizontalement (souris ou doigt) ; inertie au lâcher, puis retour en douceur face au public.
   touch-action: pan-y sur l'emplacement → le défilement vertical reste possible sur mobile. */
const spin = { angle: 0, vel: 0, dragging: false, lastX: 0, lastT: 0, idle: 0 };
slot.addEventListener('pointerdown', e => {
  spin.dragging = true; spin.lastX = e.clientX; spin.lastT = performance.now(); spin.vel = 0;
  slot.setPointerCapture(e.pointerId); slot.classList.add('grabbing');
  document.getElementById('spin-hint')?.classList.add('gone');
});
slot.addEventListener('pointermove', e => {
  if (!spin.dragging) return;
  const now = performance.now(), dx = e.clientX - spin.lastX, dt = Math.max(now - spin.lastT, 1);
  const d = dx / slot.clientWidth * Math.PI * 1.6;               // une largeur de logo ≈ 290°
  spin.angle += d; spin.vel = d / dt * 16.7;                      // rad par image
  spin.lastX = e.clientX; spin.lastT = now;
  redraw();
});
const release = e => { if (!spin.dragging) return; spin.dragging = false; spin.idle = 0; slot.classList.remove('grabbing'); if (performance.now() - spin.lastT > 80) spin.vel = 0; if (reduced) { spin.angle = 0; spin.vel = 0; redraw(); } };
slot.addEventListener('pointerup', release); slot.addEventListener('pointercancel', release);

const mouse = new THREE.Vector2(), mouseT = new THREE.Vector2();
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mouseT.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); }, { passive: true });

/* ---------- boucle ---------- */
const ease = t => 1 - Math.pow(1 - t, 4);
const t0 = performance.now();
document.documentElement.classList.add('hero3d', 'has3d');     // (ré)active l'en-tête 3D même si le module a mis du temps à charger

// Si le navigateur retire le contexte WebGL (mémoire, onglet en veille longue) : retour propre à l'affiche
let lost = false;
renderer.domElement.addEventListener('webglcontextlost', e => {
  e.preventDefault(); lost = true;
  document.documentElement.classList.remove('hero3d', 'has3d');
  renderer.domElement.style.display = 'none';
});
let lastNow = performance.now();
let skip = false;
function frame(now) {
  if (lost) return;
  const p = place();
  // logo hors écran : on divise la cadence par deux (batterie), la poussière reste fluide à l'œil
  if (p.off && !reduced) { skip = !skip; if (skip) { requestAnimationFrame(frame); return; } }
  const dt = Math.min((now - lastNow) / 1000, 0.1); lastNow = now; const f60 = dt * 60;
  const t = reduced ? 0 : (now - t0) / 1000;
  const intro = reduced ? 1 : Math.min(t / 2.8, 1), e = ease(intro);
  pivot.position.set(0, THREE.MathUtils.lerp(-0.35, 0, e) * p.k + Math.sin(t * 0.6) * 0.02 * p.k, 0);
  pivot.scale.setScalar(p.k);
  if (!spin.dragging) {
    spin.angle += spin.vel * f60; spin.vel *= Math.pow(0.95, f60);   // inertie
    if (Math.abs(spin.vel) < 0.002) {                             // puis retour au tour le plus proche, face visible
      spin.idle += dt;
      if (spin.idle > 1.2) { const home = Math.round(spin.angle / (Math.PI * 2)) * Math.PI * 2; spin.angle += (home - spin.angle) * (1 - Math.pow(0.96, f60)); }
    }
  }
  const sway = Math.sin(t * 0.33) * 0.2 * Math.max(0, 1 - Math.abs(spin.vel) * 20);
  pivot.rotation.y = THREE.MathUtils.lerp(-0.8, 0, e) + sway + spin.angle;
  pivot.rotation.x = Math.sin(t * 0.25) * 0.05;
  dust.position.set(p.dx, p.dy, 0);                              // la poussière reste plein écran
  renderer.toneMappingExposure = THREE.MathUtils.lerp(0.02, 1, ease(Math.min(intro * 1.3, 1)));

  mouse.lerp(mouseT, 0.05);
  scene.environmentRotation.y = envBaseRot + Math.sin(t * 0.18) * 0.32 + mouse.x * 0.35;
  scene.environmentRotation.x = -mouse.y * 0.25;

  const f = e * (0.35 + 0.65 * p.vis);
  fx.forEach(m => { m.material.uniforms.uTime.value = t; m.material.uniforms.uFade.value = f; });
  dustMat.uniforms.uTime.value = t; dustMat.uniforms.uFade.value = e;
  composer.render();
  if (!reduced) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// mouvement réduit : image fixe, redessinée seulement quand il le faut (défilement, taille, HDRI chargée, glisser)
let pending = false;
function redraw() { if (!reduced || pending) return; pending = true; requestAnimationFrame(n => { pending = false; frame(n); }); }
if (reduced) { addEventListener('scroll', redraw, { passive: true }); addEventListener('resize', redraw); }
window.__m3d = true;
