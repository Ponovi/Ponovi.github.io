// Scena na vrhu: pinovi stoje na ruti, a tabla broji u ritmu CSS animacije.
{
  const sc = document.querySelector('[data-scene]');
  const line = sc && sc.querySelector('.sc-line');
  if (sc && line) {
    const path = line;
    const len = path.getTotalLength();
    for (const pin of sc.querySelectorAll('.sc-pin')) {
      const at = parseFloat(getComputedStyle(pin).getPropertyValue('--at')) || 0;
      // pathLength="1" ne utiče na getPointAtLength, koji radi u pravim jedinicama
      const p = path.getPointAtLength(len * at);
      pin.style.left = p.x + 'px';
      pin.style.top = p.y + 'px';
    }
    const v = {};
    for (const el of sc.querySelectorAll('[data-v]')) v[el.dataset.v] = el;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = (p, t) => {
      const ride = Math.min(p / 0.86, 1);
      const min = ride * 13.3;
      v.dist.textContent = (ride * 7.96).toFixed(2);
      v.time.textContent = String(Math.floor(min)).padStart(2, '0') + ':' + String(Math.floor((min % 1) * 60)).padStart(2, '0');
      v.alt.textContent = Math.round(412 + ride * 250 + Math.sin(ride * 9) * 14);
      v.speed.textContent = ride >= 1 ? 0 : Math.round(36 + Math.sin(t / 900) * 7 + Math.sin(t / 340) * 3);
    };
    if (still) show(0.6, 0);
    else {
      const anim = () => line.getAnimations()[0];
      let vidi = false;
      const tick = (t) => {
        if (!vidi) return;
        const a = anim();
        if (a && a.effect) {
          const d = a.effect.getComputedTiming();
          show(d.progress ?? 0, t);
        }
        requestAnimationFrame(tick);
      };
      // van ekrana scena stoji, da ne troši bateriju
      new IntersectionObserver((l) => {
        const sad = l.at(-1).isIntersecting;
        sc.classList.toggle('stoji', !sad);
        if (sad && !vidi) requestAnimationFrame(tick);
        vidi = sad;
      }).observe(sc);
    }
  }
}
