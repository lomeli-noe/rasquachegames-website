/* Screenshot lightbox: click a screenshot to view it full-size; arrows or ← → to flip, Esc to close. */
(() => {
  const all = [...document.querySelectorAll('.shot-link')];
  const dlg = document.querySelector('.lightbox');
  if (!all.length || !dlg || !dlg.showModal) return;
  let links = all; /* flips within the clicked gallery only (screenshots vs. expo photos) */
  const img = dlg.querySelector('.lb-img'), cap = dlg.querySelector('.lb-cap'), count = dlg.querySelector('.lb-count');
  let i = 0;
  const show = (n) => {
    i = (n + links.length) % links.length;
    const a = links[i];
    img.src = a.href;
    img.alt = a.querySelector('img').alt;
    cap.textContent = a.closest('figure').querySelector('figcaption').textContent;
    count.textContent = `${i + 1} / ${links.length}`;
    img.classList.remove('hit'); void img.offsetWidth; img.classList.add('hit');
  };
  all.forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    links = [...a.closest('.shots, .expo-photos').querySelectorAll('.shot-link')];
    show(links.indexOf(a)); dlg.showModal();
  }));
  dlg.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
  dlg.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
  dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
