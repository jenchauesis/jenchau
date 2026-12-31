import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const SITE = '/projects/';
/* One entry per box. tilt = resting pitch, yaw = resting turn, s = scale on stage. */
export const BOXES = [
  {file:'the-dress.glb', name:'The Dress That Contains Everything', kind:'Interactive fashion fable, Unreal Engine, in progress',
   line:'A couture atelier becomes a gateway to worlds shaped by paper, thread and porcelain.', url:SITE+'the-dress-that-contains-everything/',
   bg:'#150d12', glow:'#6b3440', key:'#fff1e4', rim:'#c05a78', ki:1.7, ei:.6, tilt:.05, yaw:-.16, s:1.0, bloom:.34},
  {file:'chromanoise.glb', name:'Chromanoise', kind:'Character design and game design document, 2026',
   line:'In a monochrome world where music is a crime, three rebels protect the last recorded sounds.', url:SITE+'chromanoise/artbook/',
   bg:'#050508', glow:'#1f2c4d', key:'#eaf2ff', rim:'#b388ff', ki:1.2, ei:.75, tilt:.06, yaw:-.30, s:.98, bloom:.26},
  {file:'unassigned.glb', name:'Unassigned', kind:'Third-person narrative chapter, Unreal Engine 5 and Blender, 2026',
   line:'An underwater dark fairy tale about a kingdom that gives every creature a purpose, and what happens to those who do not belong.', url:SITE+'the-unassigned/artbook/',
   bg:'#100b0b', glow:'#1f4a44', key:'#fff0df', rim:'#58c7b0', ki:2.1, ei:.6, tilt:.04, yaw:.12, s:1.0, bloom:.36},
  {file:'yema.glb', name:'Yema Moon Boutique', kind:'Playable watch boutique, Unreal Engine 5, 2026',
   line:'A playable watch boutique on the Moon, where the watch you wear changes what you can do.', url:SITE+'yema-moon-boutique/artbook/',
   bg:'#07080d', glow:'#1b2a55', key:'#ffe9d2', rim:'#ff8a3c', ki:1.7, ei:1.0, tilt:.40, yaw:-.20, s:.90, bloom:.10}
];
const N = BOXES.length, SETS = innerWidth < 800 ? 2 : 3, M = N*SETS, $ = id => document.getElementById('gb-'+id);
const canvas = $('view'), stage = $('stage'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;

const renderer = new THREE.WebGLRenderer({canvas, antialias:false, alpha:false, powerPreference:'high-performance'});
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = .92;
const scene = new THREE.Scene();
scene.background = new THREE.Color(BOXES[0].bg);
const camera = new THREE.PerspectiveCamera(24, 1, .1, 60);

/* Dark product studio: two tall strips and a soft top box, so metal and plastic get clean highlights. */
{
  const room = new THREE.Scene(); room.background = new THREE.Color('#0a0a0c');
  const card = (w,h,x,y,z,c,i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i), side:THREE.DoubleSide})); m.position.set(x,y,z); m.lookAt(0,0,0); room.add(m); };
  card(1.6,7,-5,1.2,2.5,'#fff1e0',4.2); card(1.1,7,5.2,.6,1.6,'#dfe9ff',3.4); card(7,2.4,0,5.5,1.5,'#ffffff',3); card(8,1.2,0,-4,3,'#5a4a42',1.4); card(3,3,0,1,6.5,'#ffffff',.7);
  const p = new THREE.PMREMGenerator(renderer); scene.environment = p.fromScene(room,.025).texture; p.dispose();
}
const key = new THREE.DirectionalLight('#fff',1.6); key.position.set(-2.6,3.4,4.6);
const rim = new THREE.DirectionalLight('#fff',1.0); rim.position.set(4,1.6,-1.2);
scene.add(key,rim,key.target,rim.target);

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4}));
composer.addPass(new RenderPass(scene,camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(256,256),.3,.5,1.05); composer.addPass(bloom);
composer.addPass(new OutputPass());

/* the four boxes repeat along the ribbon so it reads as one continuous collection; copies share geometry and textures */
const items = Array.from({length:M},(_,i) => { const g = new THREE.Group(), turn = new THREE.Group(); g.add(turn); scene.add(g); g.visible = false; return {b:BOXES[i%N],i,g,turn,born:0,near:0,parts:{}}; });

/* small living details, all driven by named parts inside each GLB */
function dress(it, root) {
  root.traverse(o => { if (!o.isMesh) return; const n = o.name; it.parts[n] = o;
    for (const t of ['map','emissiveMap','normalMap']) if (o.material[t]) o.material[t].anisotropy = 8; });
  const spin = o => { o.geometry.computeBoundingBox(); const c = o.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(o.matrix); const h = new THREE.Group(); h.position.copy(c); o.parent.add(h); h.attach(o); return h; };
  root.updateMatrixWorld(true);
  if (it.parts.Disc) it.disc = spin(it.parts.Disc);
  const hinge = (re,x,y,z) => { const l = Object.keys(it.parts).filter(k => k.startsWith(re)); if (!l.length) return null; const h = new THREE.Group(); h.position.set(x,y,z); root.add(h); h.updateMatrixWorld(true); l.forEach(k => h.attach(it.parts[k])); return h; };
  it.lid = hinge('Lid_',0,-.5291,-.7514); it.watch = hinge('Watch_',0,-.195,-.1938);
  if (it.parts.Water) it.water = it.parts.Water.material;
  if (it.parts.Lights) it.lights = it.parts.Lights.material, it.li = it.lights.emissiveIntensity;
}

let seen = false, centred = false;
let pos = 0, goal = 0, active = -1, mode = 0, modeT = 0, open = 0, openT = 0, ry = 0, rx = 0, vry = 0, px = 0, py = 0, mx = 0, my = 0;
const mod = (a,n) => ((a%n)+n)%n, wrapN = d => mod(d+N/2,N)-N/2, wrap = d => mod(d+M/2,M)-M/2, ease = (a,b,k,dt) => a+(b-a)*(1-Math.exp(-k*dt)), smooth = (a,b,x) => { x = Math.min(1,Math.max(0,(x-a)/(b-a))); return x*x*(3-2*x); };

/* rail + copy */
const tabs = $('tabs');
BOXES.forEach((b,i) => { const li = document.createElement('li'), bt = document.createElement('button'); bt.textContent = b.name; bt.setAttribute('aria-label',b.name); bt.onclick = () => to(i); li.append(bt); tabs.append(li); });
function to(i) { goal = Math.round(goal) + Math.round(wrapN(i-mod(Math.round(goal),N))); setOpen(0); }
const step = d => { goal = Math.round(goal)+d; setOpen(0); };
function setOpen(v) { openT = v; stage.classList.toggle('open',!!v); $('open').textContent = v ? 'Put it back' : 'Turn it around'; if (!v) { ry = Math.atan2(Math.sin(ry),Math.cos(ry)); vry = 0; } }
let timer;
function show(i) {
  active = i; const b = BOXES[i]; stage.style.setProperty('--gb-glow',b.glow);
  [...tabs.querySelectorAll('button')].forEach((t,k) => t.setAttribute('aria-current',k===i));
  const s = stage.querySelectorAll('.gb-swap'); s.forEach(e => e.classList.add('off')); clearTimeout(timer);
  timer = setTimeout(() => { $('name').textContent = b.name; $('kind').textContent = b.kind; $('line').textContent = b.line; $('go').href = b.url; $('go').textContent = b.url.endsWith('/artbook/') ? 'Open the artbook' : 'View project'; s.forEach(e => e.classList.remove('off')); }, still||!$('name').textContent ? 0 : 260);
}
show(0);
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1); $('open').onclick = () => setOpen(openT?0:1);
const setMode = m => { modeT = m; $('mWave').setAttribute('aria-pressed',!m); $('mShelf').setAttribute('aria-pressed',!!m); setOpen(0); };
$('mWave').onclick = () => setMode(0); $('mShelf').onclick = () => setMode(1);
addEventListener('keydown', e => { if (!seen || e.altKey || e.ctrlKey || e.metaKey || !(stage.contains(document.activeElement) || (centred && document.activeElement===document.body))) return; if (e.key==='ArrowRight') step(1); else if (e.key==='ArrowLeft') step(-1); else if (e.key==='Escape') setOpen(0); else if (e.key==='Enter' && document.activeElement===canvas) setOpen(openT?0:1); });

/* drag: browse, or turn the open box. tap: bring a box forward / open it */
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let drag = null;
canvas.addEventListener('pointerdown', e => { drag = {x:e.clientX,y:e.clientY,g:goal,m:0,lx:e.clientX,ly:e.clientY}; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect(); px = (e.clientX-r.left)/r.width*2-1; py = (e.clientY-r.top)/r.height*2-1;
  if (!drag) return; const dx = e.clientX-drag.x; drag.m = Math.max(drag.m,Math.hypot(dx,e.clientY-drag.y));
  if (openT) { vry = (e.clientX-drag.lx)*.009; ry += vry; rx = Math.max(-.7,Math.min(.8,rx+(e.clientY-drag.ly)*.005)); } else goal = drag.g-dx/Math.max(260,r.width*.32);
  drag.lx = e.clientX; drag.ly = e.clientY; });
const up = e => { if (!drag) return; const d = drag; drag = null; if (openT && d.m>=6) return;
  if (d.m<6 && e.type==='pointerup') { const r = canvas.getBoundingClientRect(); v2.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2); ray.setFromCamera(v2,camera); let hit = -1, z = 1e9;
    items.forEach(it => { if (!it.g.visible) return; const bx = new THREE.Box3().setFromObject(it.turn), p = ray.ray.intersectBox(bx,new THREE.Vector3()); if (p) { const q = p.distanceTo(camera.position); if (q<z) z = q, hit = it.i; } });
    if (hit<0) return setOpen(0); const go = Math.round(wrap(hit-mod(Math.round(goal),M))); if (!go) setOpen(openT?0:1); else { goal = Math.round(goal)+go; setOpen(0); } return; }
  const mv = goal-d.g; goal = Math.abs(mv)>.12 && Math.round(goal)===d.g ? d.g+Math.sign(mv) : Math.round(goal); };
canvas.addEventListener('pointerup',up); canvas.addEventListener('pointercancel',up);
let lock = 0; stage.addEventListener('wheel', e => { if (Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp<lock) return; if (Math.abs(e.deltaX)>8) { lock = e.timeStamp+520; step(Math.sign(e.deltaX)); } }, {passive:false});

let W = 0, H = 0, portrait = 0;
function size() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h || (w===W && h===H)) return; W = w; H = h; const d = Math.min(devicePixelRatio||1, w<800?1.5:1.75);
  renderer.setPixelRatio(d); renderer.setSize(w,h,false); composer.setPixelRatio(d); composer.setSize(w,h); camera.aspect = w/h; portrait = w/h<.85 ? 1 : 0; camera.updateProjectionMatrix(); }

const A = new THREE.Color(), B = new THREE.Color(); let last = performance.now(), T = 0;
function lay(d, o) { // wave: a long twisting ribbon running from the near upper left to the far lower right. shelf: a diagonal file, the chosen box slides out
  const a = Math.abs(d), g = Math.sign(d)*smooth(0,1,a), f = 1-smooth(0,1,a), t = Math.max(-5,Math.min(5,d));
  const wx = d*.70+g*(d<0?.80:.92), wy = -t*.20+Math.sin(t*.85)*.26-g*.02, wz = -t*.62-g*.75+(d<0?t*.10:0), wr = (d<0 ? .98+t*.035 : .92-t*.20)*(1-f), wq = (-.16-.05*Math.sin(t*.9))*(1-f);
  const sx = d*.74+f*.62+(d>0?.12:-.1)*(1-f), sy = d*.36-.02-f*.04, sz = -d*.98+f*.30, sr = .62-f*.20;
  const m = mode; o.x = wx+(sx-wx)*m; o.y = wy+(sy-wy)*m; o.z = wz+(sz-wz)*m; o.r = wr+(sr-wr)*m; o.q = wq*(1-m); o.k = (.80+.20*f)*(1-m)+(.66+.14*f)*m; return o; }
const L = {};
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05,(now-last)/1000); last = now; if (!seen) return; size(); if (!W) return; T += still?0:dt;
  const S = still?60:1; pos = ease(pos,goal,5*S,dt); mode = ease(mode,modeT,4*S,dt); open = ease(open,openT,5*S,dt); mx = ease(mx,px,4,dt); my = ease(my,py,4,dt);
  if (openT && !drag) { ry += vry; vry *= .94; if (Math.abs(vry)<.0006 && !still) ry += dt*.12; } if (!openT) { ry = ease(ry,0,5*S,dt); rx = ease(rx,0,5*S,dt); }
  const cur = mod(Math.round(goal),N); if (cur!==active) show(cur);
  const b = BOXES[cur], k = 1-Math.exp(-3.2*S*dt);
  scene.background.lerp(A.set(b.glow).lerp(B.set(b.bg),.90),k); key.color.lerp(A.set(b.key),k); rim.color.lerp(A.set(b.rim),k);
  key.intensity += (b.ki-key.intensity)*k; rim.intensity += (.9-rim.intensity)*k; scene.environmentIntensity += (b.ei-scene.environmentIntensity)*k; bloom.strength += (b.bloom-bloom.strength)*k;
  const back = portrait ? 9.7/Math.min(1,camera.aspect/.62) : 7.9; camera.position.set(mx*.22*(1-open),.12-my*.12*(1-open),back-open*.55); camera.lookAt(0,portrait?(W<760?-.93:-.79):-.34+open*.08,0);
  for (const it of items) {
    if (!it.root) continue; it.born = Math.min(1,it.born+dt/(still?.01:1.1)); const d = wrap(it.i-pos), a = Math.abs(d), near = 1-smooth(0,1,a), edge = 1-smooth(M/2-1.1,M/2-.35,a), e = 1-Math.pow(1-it.born,3);
    lay(d,L); const away = open*(1-near); it.g.visible = edge>.01 && away<.985; it.near = near;
    it.g.position.set(L.x*(portrait?.92:1)+Math.sign(d)*away*3.4, L.y+(1-e)*-.7, L.z-away*1.2+near*open*.15);
    it.g.scale.setScalar(it.b.s*L.k*(.001+edge*.999)*(.86+.14*e));
    const sway = still?0:Math.sin(T*.55+it.i)*.045*(1-open);
    it.turn.rotation.set(it.b.tilt*near*(1-open*.25)+near*open*rx-my*.05*near, L.r+it.b.yaw*near*(1-mode)*(1-open)+near*ry+sway+mx*.16*near*(1-open), L.q);
    if (it.disc) { it.disc.rotation.z -= dt*(still?0:(.10+near*.55)); }
    if (it.lid) { const c = 1-smooth(.35,1,near), w = smooth(0,.75,c); it.lid.rotation.x = 1.606*c; it.watch.rotation.x = -1.274*w; it.watch.position.y = -.195-.43*w; it.watch.scale.setScalar(1-.13*w); it.watch.position.z = -.1938+.17*w; it.root.position.y = .42*c; }
    if (it.water && it.water.map && !still) it.water.map.offset.x = it.water.emissiveMap.offset.x = (T*.045)%1;
    if (it.lights) it.lights.emissiveIntensity = it.li*(1+(still?0:.16*Math.sin(T*2.1+it.i)+.07*Math.sin(T*7.3)));
  }
  composer.render(dt);
}
new IntersectionObserver(e => { const x = e[e.length-1]; seen = x.isIntersecting; centred = x.intersectionRatio>.6; last = performance.now(); }, {threshold:[0,.6]}).observe(stage);

/* the first box appears as soon as it is ready; the others follow */
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), got = BOXES.map(() => 0); let ready = 0;
const bar = () => { const p = got.reduce((s,x) => s+x,0)/N*100; $('load').style.setProperty('--p',p+'%'); };
async function bring(n) {
  try { const g = await loader.loadAsync('/assets/gamebox/'+BOXES[n].file, e => { if (e.total) { got[n] = Math.min(.95,e.loaded/e.total); bar(); } });
    for (let k = 0; k<SETS; k++) { const it = items[n+k*N], root = k ? g.scene.clone(true) : g.scene; it.raw = root; }
    for (let k = SETS-1; k>=0; k--) { const it = items[n+k*N]; dress(it,it.raw); it.turn.add(it.raw); it.root = it.raw; }
    got[n] = 1; bar(); await renderer.compileAsync(items[n].g,camera,scene).catch(() => {}); if (++ready===1) $('load').classList.add('done');
  } catch (err) { console.error(err); if (!ready) $('pct').textContent = 'A box failed to load. Reload the page to try again.'; } }
requestAnimationFrame(frame);
/* models are only fetched when the visitor gets close to the section */
const start = async () => {
  /* some hosts block fetch() on blob: urls; three then has to load textures through <img> */
  try { const u = URL.createObjectURL(new Blob(['x'])); await fetch(u); URL.revokeObjectURL(u); } catch { self.createImageBitmap = undefined; }
  await bring(0); await Promise.all([bring(1),bring(3)]); await bring(2); window.boxesReady = true; };
const soon = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { soon.disconnect(); start(); } }, {rootMargin:'900px'}); soon.observe(stage);
window.gamebox = {to,step,setOpen,setMode,get pos(){return pos},jump(i){goal=pos=i},turn(y,x=0){ry=y;rx=x}};
