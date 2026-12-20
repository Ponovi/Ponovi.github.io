// Snimci ekrana se polako vrte u krug. Prst, miš ili tastatura ih zaustave, posle 1,5 s nastave.
// Prevlače se prstom ili mišem u oba smera, bez kraja.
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
    // mišem se slike vuku levo-desno, kao prstom na telefonu
    let vuce = null;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      vuce = { x: e.clientX, s: el.scrollLeft, pomak: 0 };
      el.setPointerCapture(e.pointerId); el.classList.add('vuce');
    });
    el.addEventListener('pointermove', e => {
      if (!vuce) return;
      vuce.pomak = Math.abs(e.clientX - vuce.x);
      el.scrollLeft = vuce.s - (e.clientX - vuce.x);
    });
    const pusti = () => { if (vuce) { vuce = null; el.classList.remove('vuce'); kreni(); } };
    el.addEventListener('pointerup', pusti);
    el.addEventListener('pointercancel', pusti);
    el.addEventListener('dragstart', e => e.preventDefault());
    let pre = 0;
    const korak = t => {
      const dt = pre ? Math.min(t - pre, 50) : 0; pre = t;
      const pola = krug();
      if (!stoji && !document.hidden) {
        x += dt * 0.04; // oko 40 px u sekundi
        if (x >= pola) x -= pola;
        el.scrollLeft = x;
      } else if (el.scrollLeft >= pola) { el.scrollLeft -= pola; x = el.scrollLeft; if (vuce) vuce.s -= pola; }
      else if (el.scrollLeft < 1 && stoji) { el.scrollLeft += pola; x = el.scrollLeft; if (vuce) vuce.s += pola; }
      requestAnimationFrame(korak);
    };
    requestAnimationFrame(korak);
  }
}
