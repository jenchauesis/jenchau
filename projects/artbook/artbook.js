const fit = () => { const p = matchMedia('(max-width:1000px),(max-width:1100px) and (orientation:portrait)').matches; document.documentElement.style.setProperty('--z', p ? 1 : document.documentElement.clientWidth/1600); };
fit(); addEventListener('resize', fit);
document.querySelectorAll('.group').forEach((g,n) => { const s = [...g.children], bar = document.createElement('div'); bar.className = 'tabs'; bar.setAttribute('role','tablist'); bar.setAttribute('aria-label',g.dataset.label||'Pages');
  const pick = (i,focus) => s.forEach((x,k) => { x.classList.toggle('on',k===i); const b = bar.children[k]; b.setAttribute('aria-selected',k===i); b.tabIndex = k===i?0:-1; if (k===i) { bar.style.setProperty('--tabink',x.dataset.ink||''); bar.style.setProperty('--paper',x.dataset.paper||''); if (focus) b.focus(); } });
  s.forEach((x,i) => { const b = document.createElement('button'); x.id ||= `g${n}-${i}`; b.type = 'button'; b.textContent = x.dataset.tab; b.setAttribute('role','tab'); b.setAttribute('aria-controls',x.id); x.setAttribute('role','tabpanel'); b.onclick = () => pick(i); bar.append(b); });
  bar.addEventListener('keydown', e => { const d = {ArrowRight:1,ArrowLeft:-1}[e.key]; if (!d) return; e.preventDefault(); const c = s.findIndex(x => x.classList.contains('on')); pick((c+d+s.length)%s.length,true); });
  g.append(bar); pick(0); });
document.querySelectorAll('[data-toggle]').forEach(b => b.onclick = () => { const s = b.closest('.s'), on = s.classList.toggle(b.dataset.toggle); b.setAttribute('aria-pressed',on); });
// Videos and heavy 3D scenes start on click, so the book stays light and the page keeps scrolling past them.
document.querySelectorAll('[data-embed]').forEach(b => b.onclick = () => { const f = document.createElement('iframe'), s = b.closest('.screen') || b.closest('.s'); f.src = b.dataset.embed; f.title = b.dataset.title; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; s.append(f); s.classList.add('playing'); f.focus(); });
