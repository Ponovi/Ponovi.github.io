// Prijava za testere: šalje Gmail (i, ako ih ima, telefon i vozilo) u bazu preko RPC tester_signup.
{
  const f = document.querySelector('.prijava');
  if (f) {
    // Traka "Prijavljeno X od 12": broj iz baze (RPC tester_count) plus ručno dodati testeri.
    const bar = document.querySelector('.tbar');
    let broj = 0;
    const crtaj = () => {
      const n = broj + Number(bar.dataset.extra || 0);
      bar.querySelector('b').textContent = (n >= 12 ? bar.dataset.done : bar.dataset.txt).replace('{n}', n);
      bar.querySelector('i').style.width = Math.min(100, Math.max(4, n / 12 * 100)) + '%';
      bar.hidden = false;
    };
    if (bar) fetch(f.dataset.url + '/rest/v1/rpc/tester_count', {
      method: 'POST', headers: { 'Content-Type': 'application/json', apikey: f.dataset.key, Authorization: 'Bearer ' + f.dataset.key }, body: '{}',
    }).then((r) => r.ok ? r.json() : Promise.reject()).then((n) => { broj = Number(n) || 0; crtaj(); }, () => {});
    const msg = f.querySelector('.f-msg'), btn = f.querySelector('button'), txt = btn.querySelector('span');
    const label = txt.textContent;
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = new FormData(f);
      btn.disabled = true; txt.textContent = f.dataset.sending; msg.textContent = ''; msg.className = 'f-msg';
      try {
        const r = await fetch(f.dataset.url + '/rest/v1/rpc/tester_signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: f.dataset.key, Authorization: 'Bearer ' + f.dataset.key },
          body: JSON.stringify({ p_email: d.get('email'), p_phone: d.get('phone') || '', p_vehicle: d.get('vehicle') || '', p_lang: f.dataset.lang }),
        });
        if (!r.ok) throw new Error(r.status);
        msg.textContent = f.dataset.ok; msg.classList.add('ok');
        if (bar && !bar.hidden) { broj++; crtaj(); }
        f.reset();
      } catch {
        msg.textContent = f.dataset.err; msg.classList.add('err');
      } finally {
        btn.disabled = false; txt.textContent = label;
      }
    });
  }
}

// „Pošalji drugaru”: telefon otvara svoj meni za deljenje; računar kopira link.
for (const b of document.querySelectorAll('[data-share]')) {
  b.addEventListener('click', async () => {
    const { url, text, ok } = b.dataset;
    if (navigator.share) { try { await navigator.share({ text, url }); } catch { /* korisnik je odustao */ } return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); b.lastChild.textContent = ok; } catch { location.href = 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url); }
  });
}
