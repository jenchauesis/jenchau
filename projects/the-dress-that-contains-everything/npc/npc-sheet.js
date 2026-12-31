/* NPC design sheet: one roster per world, switched by the world tabs (window.npcSheet.setWorld(id)). */
(function () {
  const BASE = './npc/';
  const WORLDS = {
    origami: {
      eyebrow: 'Origami Gothic · NPC design sheet',
      title: 'Citizens of the <em>paper city.</em>',
      lede: 'Nine papercraft townsfolk turn the Origami Gothic streets into a living city. Each one is a real-time 3D character with three seamless loops: a walk matched to its speed in Unreal, an idle, and a gesture of its own.',
      tags: 'Character design · Blender · Unreal Engine AI',
      foot: ['9 citizens · 44 walking the city in Unreal', 'Real-time GLB · drag to orbit'],
      cast: [
        { id: 'aristocrat', name: 'Aristocrat', role: 'Old money · the boulevard',
          bio: 'Top hat, swallow-tail coat, white cravat and gloves, a silver-knobbed cane. He walks the main street as if he owns it.',
          props: 'Top hat · cane · calling card', act: 'Looks over the street, taps the cane twice, gives a small nod.',
          speed: 109, walk: 34, idle: 90, actf: 150, tris: 9272, h: '≈ 1.80 m' },
        { id: 'lady', name: 'Lady', role: 'Promenade · the plaza',
          bio: 'Deep bonnet, puff sleeves, a pointed bodice and a bustle gown in pleated paper layers. Her parasol is the brightest shape in the square.',
          props: 'Bonnet · parasol · gloves', act: 'Rolls the parasol on its shaft, tilts her head, sways.',
          speed: 60, walk: 30, idle: 90, actf: 150, tris: 6934, h: '≈ 1.55 m' },
        { id: 'sentinel', name: 'Sentinel', role: 'City guard · gates & stairs',
          bio: 'Beaked great helm with a fan crest, fluted pauldrons, layered tassets and a crescent halberd. Some patrol fixed routes; others stand watch.',
          props: 'Halberd · cape · gauntlets', act: 'Shifts his weight, scans left and right, re-grips the halberd.',
          speed: 137, walk: 32, idle: 90, actf: 180, tris: 11360, h: '≈ 1.80 m' },
        { id: 'merchant', name: 'Merchant', role: 'Market · lower streets',
          bio: 'Baker’s cap, open vest over a white shirt, knickers and tall boots. A crate of goods in his arms, a bedroll and a lantern on his back.',
          props: 'Crate · bedroll · lantern · satchel', act: 'Turns to call customers, offers the crate forward.',
          speed: 76, walk: 32, idle: 90, actf: 150, tris: 10284, h: '≈ 1.78 m' },
        { id: 'scholar', name: 'Scholar', role: 'Archive · upper terrace',
          bio: 'A hooded black robe with bell sleeves, a grey paper beard and round spectacles. Never without his armillary sphere and a scroll.',
          props: 'Armillary sphere · scroll · satchel', act: 'Reads, turns the armillary, glances up over his spectacles.',
          speed: 71, walk: 34, idle: 90, actf: 180, tris: 6360, h: '≈ 1.78 m' },
        { id: 'cleric', name: 'Cleric', role: 'Temple · the winged steps',
          bio: 'Mitre, a folded chasuble with a Y orphrey over a flared alb, and a lantern staff. The slowest walker in town, on purpose.',
          props: 'Mitre · lantern staff · chain', act: 'Bows, raises the free hand, looks over the crowd.',
          speed: 51, walk: 40, idle: 90, actf: 180, tris: 6680, h: '≈ 1.82 m' },
        { id: 'performer', name: 'Performer', role: 'Street music · squares',
          bio: 'Fedora with an upturned brim, frock coat, curls spilling from the hat. Mostly he stands and plays while the city walks around him.',
          props: 'Violin · bow · fedora', act: 'Plays four bow strokes per loop and sways with the music.',
          speed: 98, walk: 34, idle: 90, actf: 96, tris: 8784, h: '≈ 1.78 m' },
        { id: 'artisan', name: 'Artisan', role: 'Workshops · side lanes',
          bio: 'Flat cap, rolled sleeves, a dark apron with a tool pocket and a waist belt. A toolbox in one hand, a wicker basket in the other.',
          props: 'Toolbox · hammer & saw · basket', act: 'Weighs the toolbox, looks into the basket, rolls a shoulder.',
          speed: 103, walk: 34, idle: 90, actf: 150, tris: 9680, h: '≈ 1.78 m' },
        { id: 'messenger', name: 'Messenger', role: 'Couriers · everywhere',
          bio: 'Newsboy cap, short jacket over a waistcoat, a satchel at the hip and a letter held high. The fastest feet in the paper city.',
          props: 'Letter · satchel', act: 'Waves the letter, bounces on his toes, looks around.',
          speed: 157, walk: 26, idle: 90, actf: 120, tris: 6744, h: '≈ 1.78 m' },
      ],
    },
    atelier: { eyebrow: 'Paris Atelier · NPC design sheet', title: 'The house <em>staff.</em>',
      soon: 'Held back for the reveal', soonText: 'The atelier’s people are designed together with its interior, which stays closed until the full experience.' },
    weave: { eyebrow: 'Woven Realm · NPC design sheet', title: 'Folk of the <em>woven realm.</em>',
      soon: 'In production', soonText: 'Townsfolk, loom-tenders and camels spun from yarn. Their sheet opens here once the thread characters are finished.' },
    porcelain: { eyebrow: 'Vietnam Porcelain · NPC design sheet', title: 'Figures in <em>glaze.</em>',
      soon: 'In production', soonText: 'Potters, merchants and animals in blue-and-white porcelain. Their sheet opens here once the ceramic characters are finished.' },
  };
  const LOOPS = [
    { k: 'Walk', label: 'Walk', f: c => c.walk },
    { k: 'Idle', label: 'Idle', f: c => c.idle },
    { k: 'Act', label: 'Signature', f: c => c.actf },
  ];
  const root = document.getElementById('npcs');
  if (!root) return;
  if (!customElements.get('model-viewer')) {
    self.ModelViewerElement = Object.assign(self.ModelViewerElement || {}, { meshoptDecoderLocation: new URL('./vendor/meshopt-decoder.js', document.baseURI).href });
    const s = document.createElement('script');
    s.type = 'module';
    s.src = new URL('./vendor/model-viewer.min.js', document.baseURI).href;
    document.head.appendChild(s);
  }
  let world = null, cur = 0, loop = 'Act', mv = null;

  const sheetHTML = () => `
    <div class="npcs__sheet">
      <div class="npcs__stage">
        <div class="npcs__grid" aria-hidden="true"></div>
        <span class="npcs__badge"></span><span class="npcs__index"></span>
        <model-viewer camera-controls touch-action="pan-y" interaction-prompt="none" autoplay
          camera-target="0m 0.95m 0m" camera-orbit="25deg 82deg 4.8m" min-camera-orbit="auto 40deg 2.4m" max-camera-orbit="auto 100deg 9m"
          field-of-view="28deg" shadow-intensity="1" shadow-softness="0.9" exposure="1.05" tone-mapping="neutral"
          environment-image="neutral" alt=""></model-viewer>
        <p class="npcs__hint">Drag to turn · scroll to zoom</p>
        <div class="npcs__loops">${LOOPS.map(l => `<button data-loop="${l.k}" aria-pressed="false">${l.label}</button>`).join('')}
          <button data-turn aria-pressed="false">Turntable</button></div>
      </div>
      <div class="npcs__data"><p class="npcs__role"></p><h3 class="npcs__name"></h3><p class="npcs__bio"></p><dl class="npcs__dl"></dl><p class="npcs__now"></p></div>
    </div>
    <div class="npcs__roster" role="tablist" aria-label="Choose a character"></div>`;

  const q = sel => root.querySelector(sel);

  function playLoop() {
    const W = WORLDS[world], c = W.cast[cur], l = LOOPS.find(x => x.k === loop);
    mv.animationName = `${c.name}_${loop}`;
    mv.play();
    q('.npcs__now').innerHTML = `<strong>${l.label} loop</strong> · ${l.f(c)} frames at 30 fps, seamless. ` +
      (loop === 'Act' ? c.act : loop === 'Walk' ? `Matched to ${c.speed} cm/s in Unreal so the feet don’t slide.` : 'Breathing and small weight shifts between walks.');
    root.querySelectorAll('[data-loop]').forEach(b => b.setAttribute('aria-pressed', b.dataset.loop === loop));
  }

  function show(i) {
    const W = WORLDS[world];
    cur = (i + W.cast.length) % W.cast.length;
    const c = W.cast[cur];
    mv.src = `${BASE}${world}/${c.id}.glb`;
    mv.alt = `${c.name}, animated papercraft NPC`;
    q('.npcs__badge').textContent = c.name;
    q('.npcs__index').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(W.cast.length).padStart(2, '0')}`;
    q('.npcs__role').textContent = c.role;
    q('.npcs__name').textContent = c.name;
    q('.npcs__bio').textContent = c.bio;
    q('.npcs__dl').innerHTML = `<dt>Props</dt><dd>${c.props}</dd><dt>Height</dt><dd>${c.h} in game</dd>` +
      `<dt>Walk</dt><dd>${c.speed} cm/s · ${c.walk}-frame cycle</dd><dt>Mesh</dt><dd>${c.tris.toLocaleString('en')} tris · paper-thick folds</dd>`;
    root.querySelectorAll('.npcs__card').forEach(b => b.setAttribute('aria-selected', +b.dataset.i === cur));
  }

  function setWorld(id) {
    if (id === world || !WORLDS[id]) return;
    world = id;
    const W = WORLDS[id];
    q('.npcs__eyebrow').textContent = W.eyebrow;
    q('.npcs__title').innerHTML = W.title;
    const body = q('.npcs__body');
    if (!W.cast) {
      mv = null;
      q('.npcs__intro').classList.add('hidden');
      body.innerHTML = `<div class="npcs__soon"><div><p class="npcs__role">${W.soon}</p><h3>Characters<br>coming soon.</h3><p>${W.soonText}</p></div></div>`;
      return;
    }
    q('.npcs__intro').classList.remove('hidden');
    q('.npcs__lede').textContent = W.lede;
    q('.npcs__tags').textContent = W.tags;
    body.innerHTML = sheetHTML() + `<div class="npcs__foot"><span>${W.foot[0]}</span><span>${W.foot[1]}</span></div>`;
    mv = q('model-viewer');
    const roster = q('.npcs__roster');
    roster.style.setProperty('--npc-count', W.cast.length);
    roster.innerHTML = W.cast.map((c, i) => `<button class="npcs__card" role="tab" aria-selected="${i === 0}" data-i="${i}">` +
      `<img src="${BASE}${id}/${c.id}.webp" alt="${c.name}" loading="lazy" width="300" height="678"><span>${c.name}</span></button>`).join('');
    mv.addEventListener('load', playLoop);
    roster.addEventListener('click', e => { const b = e.target.closest('.npcs__card'); if (b) show(+b.dataset.i); });
    roster.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      show(cur + (e.key === 'ArrowRight' ? 1 : -1));
      roster.querySelector(`[data-i="${cur}"]`).focus();
    });
    q('.npcs__loops').addEventListener('click', e => {
      const b = e.target.closest('[data-loop]');
      if (b) { loop = b.dataset.loop; playLoop(); }
      const t = e.target.closest('[data-turn]');
      if (t) { const on = !mv.hasAttribute('auto-rotate'); mv.toggleAttribute('auto-rotate', on); t.setAttribute('aria-pressed', on); }
    });
    show(0);
    fit();
  }
  function fit() {
    if (!mv) return;
    const narrow = root.clientWidth < 700;
    mv.cameraOrbit = narrow ? '25deg 82deg 6.4m' : '25deg 82deg 4.8m';
  }
  addEventListener('resize', fit);
  window.npcSheet = { setWorld };
})();
