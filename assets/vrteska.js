// Snimci ekrana se polako vrte u krug. Prst, miš ili tastatura ih zaustave, posle 1,5 s nastave.
{
  const el = document.querySelector('.shots');
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // kopija slika iza originala, da krug nema prekid
    for (const f of [...el.children]) {
      const c = f.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelector('img').alt = '';
      el.appendChild(c);
    }
    const n = el.children.length / 2;
    const krug = () => el.children[n].offsetLeft - el.children[0].offsetLeft;
    el.style.scrollSnapType = 'none';
    let stoji = false, tajmer, x = el.scrollLeft;
    const stani = () => { stoji = true; clearTimeout(tajmer); };
    const kreni = () => { clearTimeout(tajmer); tajmer = setTimeout(() => { x = el.scrollLeft; stoji = false; }, 1500); };
    for (const e of ['pointerenter', 'pointerdown', 'touchstart', 'focusin', 'wheel']) el.addEventListener(e, stani, { passive: true });
    for (const e of ['pointerleave', 'touchend', 'focusout']) el.addEventListener(e, kreni, { passive: true });
    let pre = 0;
    const korak = t => {
      const dt = pre ? Math.min(t - pre, 50) : 0; pre = t;
      const pola = krug();
      if (!stoji && !document.hidden) {
        x += dt * 0.04; // oko 40 px u sekundi
        if (x >= pola) x -= pola;
        el.scrollLeft = x;
      } else if (el.scrollLeft >= pola) { el.scrollLeft -= pola; x = el.scrollLeft; }
      requestAnimationFrame(korak);
    };
    requestAnimationFrame(korak);
  }
}
