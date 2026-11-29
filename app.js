const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
function closeMenu() { header.classList.remove('menu-open'); menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Открыть меню'); }
menuButton.addEventListener('click', () => { const open = !header.classList.contains('menu-open'); header.classList.toggle('menu-open', open); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); });
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
window.matchMedia('(min-width:981px)').addEventListener('change', closeMenu);

const bookingDialog = document.querySelector('.booking-dialog');
document.querySelectorAll('[data-book]').forEach(button => button.addEventListener('click', () => {
  const service = button.dataset.book;
  document.querySelector('#booking-title').textContent = service ? service : 'Давайте запишемся.';
  document.querySelector('#booking-description').textContent = service ? 'Позвоните, чтобы уточнить детали, стоимость и выбрать удобное время у мастера.' : 'Позвоните, чтобы выбрать удобное время и обсудить стрижку с мастером.';
  closeMenu();
  bookingDialog.showModal();
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { const r = dialog.getBoundingClientRect(); if(e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close(); });
});

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab) { tabs.forEach(t => { const selected = t === tab; t.setAttribute('aria-selected', String(selected)); t.tabIndex = selected ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !selected; }); }
tabs.forEach((tab,index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => { let next; if(e.key === 'ArrowRight') next = (index + 1) % tabs.length; if(e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length; if(e.key === 'Home') next = 0; if(e.key === 'End') next = tabs.length - 1; if(next !== undefined) { e.preventDefault(); selectTab(tabs[next]); tabs[next].focus(); } });
});

const photoDialog = document.querySelector('.photo-dialog');
document.querySelectorAll('.gallery-open').forEach(button => button.addEventListener('click', () => { const img = photoDialog.querySelector('img'); img.src = button.dataset.image; img.alt = button.querySelector('img').alt; photoDialog.querySelector('.lightbox-caption').textContent = button.dataset.caption; photoDialog.showModal(); }));

let toastTimer;
function notify(text) { const toast = document.querySelector('.toast'); toast.textContent = text; toast.classList.add('shown'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('shown'), 3500); }
async function copyText(text, button, success) {
  try { await navigator.clipboard.writeText(text); const old = button.textContent; button.textContent = 'Скопировано'; setTimeout(() => button.textContent = old, 2200); notify(success); }
  catch { notify(text); }
}
document.querySelector('.copy-address').addEventListener('click', e => copyText('Санкт-Петербург, улица Маршала Захарова, 39', e.currentTarget, 'Адрес скопирован'));
document.querySelector('.copy-phone').addEventListener('click', e => copyText('+7 (812) 923-75-76', e.currentTarget, 'Номер скопирован'));

// The page remains visible if the observer is unavailable or JavaScript is disabled.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), {threshold:.08});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
