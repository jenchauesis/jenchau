/* Each project is a small collage of three paper layers (back, main, front) hung on a wide semicircle.
   Drag, swipe, use the arrows or click a cut-out. The one in the middle opens up like a pop-up book. */
const P = '/projects/';
export const WORKS = [
  {id:'macarthur', w:1012,h:1292, name:'MacArthur', kind:'Fashion design', line:'The strange beauty of insects meets the haunting vibe of science fiction. Every outfit is a character.', url:'macarthur'},
  {id:'requiem', w:1352,h:1232, name:'Requiem', kind:'Cinematic 3D art and digital fashion', line:'A headphone-haired statue, flooded Renaissance architecture and sculptural fashion collide.', url:'requiem'},
  {id:'frey', w:1392,h:1192, name:'Grey Frey', kind:'Creature and digital fashion', line:'An imaginary T-Rex, cat and bird hybrid turned into a creature-driven costume.', url:'grey-frey'},
  {id:'overgrown', w:1072,h:1412, name:'Overgrown', kind:'3D art', line:'What if beetles had gardens growing out of their backs?', url:'overgrown'},
  {id:'bride', w:1212,h:1272, name:'Die my bride', kind:'Fashion design', line:'Stage costumes for heavy metal performance: dark romance as a wearable stage identity.', url:'die-my-bride'},
  {id:'puppet', w:1172,h:1342, name:'Puppet&Musicbox', kind:'Game and fashion', line:'Inspired by Scarlett from Caraval, somewhere between puppet and performer.', url:'puppet-clown-music'},
  {id:'nomad', w:1352,h:1272, name:'Nomad in the Desert', kind:'Fashion design', line:'MacArthur collection version 2. A moment of stillness before transformation.', url:'nomad-in-the-desert'},
  {id:'wolfie', w:1352,h:1192, name:'Wolfie', kind:'Fashion and character art', line:'The wolf’s noble spirit in a blend of refinement and wild charm.', url:'wolfie'},
  {id:'goldfish', w:1232,h:1332, name:'Bewildered Goldfish', kind:'Fashion design', line:'Goldfish morphology translated into fashion language.', url:'bewildered-goldfish'},
  {id:'protocol', w:1152,h:1352, name:'Protocol: Birth', kind:'Game art', line:'Hero garments for CGI, game cinematics and performance capture.', url:'protocol-birth'},
  {id:'aelindra', w:1192,h:1352, name:'Aelindra, The Mote Grasshopper', kind:'Game and character', line:'From sketchbook grasshopper to sculpted character.', url:'aelindra-the-mote-grasshopper'},
  {id:'velith', w:1192,h:1332, name:'Velith, The Iron Moth', kind:'Game and character', line:'Fur, metal and insect hands, from sketchbook to 3D.', url:'velith-the-iron-moth'}
];
const $ = id => document.getElementById('pc-'+id), stage = $('stage'), arc = $('arc'), N = WORKS.length;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mod = (a,n) => ((a%n)+n)%n, wrap = d => mod(d+N/2,N)-N/2, smooth = x => { x = Math.min(1,Math.max(0,x)); return x*x*(3-2*x); };
const items = WORKS.map((w,i) => { const el = document.createElement('a'); el.className = 'pc-item'; el.href = P+w.url+'/'; el.setAttribute('aria-label',w.name); el.draggable = false;
  const im = ['back','main','front'].map(n => { const m = new Image(); m.alt = ''; m.decoding = 'async'; m.draggable = false; m.dataset.src = `/assets/papercut/${w.id}-${n}.webp`; el.append(m); return m; }); arc.append(el); return {w,i,el,im,open:0}; });
const load = it => it.im.forEach(m => { if (m.dataset.src) { m.src = m.dataset.src; delete m.dataset.src; } });
let pos = 0, goal = 0, active = -1, W = 0, H = 0, px = 0, py = 0, mx = 0, my = 0, seen = false, centred = false, last = 0, T = 0, vel = 0, tm;
function show(i) { active = i; const w = WORKS[i], c = stage.querySelector('.pc-cap'); c.classList.add('off'); clearTimeout(tm);
  tm = setTimeout(() => { $('kind').textContent = w.kind; $('name').textContent = w.name; $('line').textContent = w.line; $('go').href = P+w.url+'/'; c.classList.remove('off'); }, $('name').textContent && !still ? 200 : 0);
  items.forEach(it => { const near = Math.abs(wrap(it.i-i)); if (near<=3) load(it); it.el.tabIndex = near<=2 ? 0 : -1; it.el.toggleAttribute('aria-current',it.i===i); }); }
const title = stage.querySelector('.pc-title'), TALL = Math.max(...WORKS.map(w => w.h));
function draw(now) { requestAnimationFrame(draw); const dt = Math.min(.05,(now-last)/1000); last = now; if (!seen) return;
  W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return; T += still?0:dt; const k = still?1:1-Math.exp(-5.5*dt), was = pos; pos += (goal-pos)*k; vel += ((pos-was)/Math.max(dt,.001)-vel)*.15; mx += (px-mx)*k*.8; my += (py-my)*k*.8;
  const cur = mod(Math.round(goal),N); if (cur!==active) show(cur);
  const small = W<760, R = Math.max(W*.86,small?620:900), step = small?.31:Math.min(.225,H*.31/R), top = title.offsetTop+title.offsetHeight+6, room = H-(small?150:200)-top, base = Math.min(H*(small?.47:.48),W*(small?.86:W<H?.60:.40),room*1300/(TALL*1.14)), cx = W/2, cy = top+room/2+R; // the chosen piece always sits between the title and the caption
  for (const it of items) { const d = wrap(it.i-pos), a = Math.abs(d); it.el.style.visibility = a>4.6 ? 'hidden' : 'visible'; if (a>4.6) continue;
    const f = 1-smooth(a), th = d*step+Math.sign(d)*smooth(a)*step*.16, s = base*(.80+.34*f)/1300, w = it.w.w*s, h = it.w.h*s, r = R+f*H*.02;
    const sway = still?0:Math.sin(T*.8+it.i*1.7)*.012*(1-f*.5)-Math.max(-.06,Math.min(.06,vel*.012));
    it.el.style.width = w+'px'; it.el.style.height = h+'px'; it.el.style.zIndex = 100-Math.round(a*10);
    it.el.style.transform = `translate(${cx+Math.sin(th)*r-w/2}px,${cy-Math.cos(th)*r-h/2}px) rotate(${th*.92+sway}rad)`;
    const g = .25+.75*f, X = mx*f, Y = my*f; // layers drift apart on the chosen piece
    it.im[0].style.transform = `translate(${-X*13-vel*3}px,${-Y*8}px) rotate(${-1.6*f}deg) scale(${1+.025*f})`;
    it.im[1].style.transform = `translate(${X*7}px,${Y*5-6*f}px)`;
    it.im[2].style.transform = `translate(${X*22+vel*5}px,${Y*13+4*g}px) rotate(${1.4*f}deg) scale(${1+.045*f})`; } }
const go = d => { goal = Math.round(goal)+d; };
$('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
let drag = null, moved = 0;
stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); px = (e.clientX-r.left)/r.width*2-1; py = (e.clientY-r.top)/r.height*2-1; if (!drag) return; const dx = e.clientX-drag.x; moved = Math.max(moved,Math.abs(dx)); if (moved>6 && !drag.cap) { drag.cap = 1; stage.setPointerCapture(e.pointerId); } goal = drag.g-dx/Math.max(190,W*.17); });
stage.addEventListener('pointerdown', e => { moved = 0; if (e.button || e.target.closest('.pc-arrow,.pc-cap a')) return; drag = {x:e.clientX,g:goal}; });
const end = () => { if (!drag) return; const m = goal-drag.g; goal = Math.abs(m)>.12 && Math.round(goal)===Math.round(drag.g) ? Math.round(drag.g)+Math.sign(m) : Math.round(goal); drag = null; };
addEventListener('pointerup',end); addEventListener('pointercancel',end);
arc.addEventListener('click', e => { const a = e.target.closest('.pc-item'); if (!a) return; const it = items.find(x => x.el===a), d = Math.round(wrap(it.i-mod(Math.round(goal),N))); if (moved>6) return e.preventDefault(); if (d) { e.preventDefault(); go(d); } });
arc.addEventListener('focusin', e => { const it = items.find(x => x.el===e.target); if (it && e.target.matches(':focus-visible')) go(Math.round(wrap(it.i-mod(Math.round(goal),N)))); });
addEventListener('keydown', e => { if (!seen || e.altKey || e.ctrlKey || e.metaKey || !(stage.contains(document.activeElement) || (centred && document.activeElement===document.body))) return; if (e.key==='ArrowRight') go(1); if (e.key==='ArrowLeft') go(-1); });
let lock = 0; stage.addEventListener('wheel', e => { if (Math.abs(e.deltaX)<=Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp>lock && Math.abs(e.deltaX)>8) { lock = e.timeStamp+420; go(Math.sign(e.deltaX)); } }, {passive:false});
new IntersectionObserver(e => { const x = e[e.length-1]; seen = x.isIntersecting; centred = x.intersectionRatio>.6; last = performance.now(); }, {threshold:[0,.6]}).observe(stage);
const soon = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { soon.disconnect(); show(0); (window.requestIdleCallback||setTimeout)(() => items.forEach(load)); } }, {rootMargin:'700px'}); soon.observe(stage);
requestAnimationFrame(draw);
