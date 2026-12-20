// Efekti samo za računar (miš) i samo kad sistem ne traži manje pokreta:
// 1) cilibar svetlo prati kursor preko kartica,
// 2) zimsko izdanje: blagi sneg u prvom ekranu i na kraju, od 1. decembra do kraja februara.
{
  const mis = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mirno = matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (mis && !mirno) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest?.('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  const m = new Date().getMonth(); // 0 = januar
  const zima = m === 11 || m === 0 || m === 1;
  if (zima) document.documentElement.classList.add('zima');

  if (zima && mis && !mirno && innerWidth > 900) {
    for (const sec of document.querySelectorAll('.hero, .final')) {
      const c = document.createElement('canvas');
      c.className = 'sneg'; c.setAttribute('aria-hidden', 'true');
      sec.prepend(c);
      const g = c.getContext('2d');
      let w, h, pahulje = [], vidi = false;
      const mera = () => {
        const d = devicePixelRatio || 1;
        w = sec.clientWidth; h = sec.clientHeight;
        c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0);
        pahulje = Array.from({ length: Math.round(w * h / 18000) }, () => ({
          x: Math.random() * w, y: Math.random() * h, r: 0.6 + Math.random() * 1.8,
          v: 0.25 + Math.random() * 0.55, f: Math.random() * 6.28, a: 0.25 + Math.random() * 0.5,
        }));
      };
      mera(); addEventListener('resize', mera);
      new IntersectionObserver(([u]) => { vidi = u.isIntersecting; }).observe(sec);
      const korak = () => {
        if (vidi && !document.hidden) {
          g.clearRect(0, 0, w, h);
          for (const p of pahulje) {
            p.y += p.v; p.f += 0.01; p.x += Math.sin(p.f) * 0.3;
            if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w; }
            g.globalAlpha = p.a; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.28); g.fillStyle = '#fff'; g.fill();
          }
        }
        requestAnimationFrame(korak);
      };
      requestAnimationFrame(korak);
    }
  }
}
