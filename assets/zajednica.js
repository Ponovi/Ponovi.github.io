// Deo o zajednici na početnoj: vidi se tek kad ima bar 10 javnih tura. Baza vraća samo broj.
(() => {
  const s = document.querySelector('[data-zajednica]');
  if (!s) return;
  fetch(s.dataset.url + '/rest/v1/rpc/public_route_count', { method: 'POST', headers: { apikey: s.dataset.key, 'Content-Type': 'application/json' }, body: '{}' })
    .then((r) => (r.ok ? r.json() : 0))
    .then((n) => { if (n >= 10) { s.querySelector('[data-broj]').textContent = n; s.hidden = false; } })
    .catch(() => {});
})();
