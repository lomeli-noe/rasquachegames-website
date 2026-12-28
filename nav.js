/* Mobile menu: the ☰ button opens and closes the nav on phones. Desktop never shows the button. */
(() => {
  const nav = document.querySelector('.site-nav');
  const btn = nav && nav.querySelector('.nav-toggle');
  if (!btn) return;
  const set = (open) => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.querySelectorAll('ul a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); }
  });
})();
