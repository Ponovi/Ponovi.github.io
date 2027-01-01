// Efekti samo za računar (miš) i samo kad sistem ne traži manje pokreta:
// 1) cilibar svetlo prati kursor preko kartica,
// 2) zimsko izdanje: kapa snega na logotipu, od 1. decembra do kraja februara.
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
}
