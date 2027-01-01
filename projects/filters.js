const filterBar = document.querySelector('.category-nav');
const header = document.querySelector('body > nav');
const collection = document.getElementById('projects');
const buttons = [...filterBar.querySelectorAll('.category-btn')];
const sectionIDs = Object.fromEntries(Object.entries({
  fashion: 'visual-fragments',
  game: 'game-work',
  art: 'art-work',
  vm: 'vm-work',
  creature: 'creature-work',
  packshot: 'packshot-work',
}).filter(([, id]) => document.getElementById(id)));

function selectCategory(category) {
  for (const [key, id] of Object.entries(sectionIDs)) {
    document.getElementById(id).hidden = category !== 'all' && category !== key;
  }
  for (const button of buttons) {
    const selected = button.dataset.cat === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
}

function syncHeaderHeight() {
  document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  collection.style.setProperty('--filter-height', filterBar.offsetHeight + 'px');
}

function showHashCategory(section) {
  const category = Object.keys(sectionIDs).find(key => sectionIDs[key] === section);
  if (category) selectCategory(category);
  if (section === 'projects') selectCategory('all');
}

for (const button of buttons) {
  button.setAttribute('aria-controls', sectionIDs[button.dataset.cat] || 'projects');
  button.addEventListener('click', () => {
    const wasPastBar = filterBar.parentElement.getBoundingClientRect().top < header.offsetHeight;
    selectCategory(button.dataset.cat);
    if (wasPastBar) {
      window.scrollTo({
        top: Math.max(0, window.scrollY + filterBar.parentElement.getBoundingClientRect().top - header.offsetHeight),
        behavior: 'instant',
      });
    }
  });
}

header.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) showHashCategory(link.hash.slice(1));
});
window.addEventListener('hashchange', () => showHashCategory(window.location.hash.slice(1)));
const resizeObserver = new ResizeObserver(syncHeaderHeight);
resizeObserver.observe(header);
resizeObserver.observe(filterBar);
syncHeaderHeight();
selectCategory('all');
showHashCategory(window.location.hash.slice(1));
