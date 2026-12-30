// Prijava za testere: šalje Gmail (i, ako ih ima, telefon i vozilo) u bazu preko RPC tester_signup.
{
  const f = document.querySelector('.prijava');
  if (f) {
    const msg = f.querySelector('.f-msg'), btn = f.querySelector('button'), txt = btn.querySelector('span');
    const label = txt.textContent;
    const state = (cls, text) => { btn.classList.remove('radi', 'gotovo'); if (cls) btn.classList.add(cls); txt.textContent = text; btn.disabled = !!cls; };
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = new FormData(f);
      btn.style.minWidth = btn.offsetWidth + 'px'; // kraći natpis ne sme da pomeri polja
      state('radi', f.dataset.sending); msg.textContent = ''; msg.className = 'f-msg';
      try {
        const r = await fetch(f.dataset.url + '/rest/v1/rpc/tester_signup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: f.dataset.key, Authorization: 'Bearer ' + f.dataset.key },
          body: JSON.stringify({ p_email: d.get('email'), p_phone: d.get('phone') || '', p_vehicle: d.get('vehicle') || '', p_lang: f.dataset.lang }),
        });
        if (!r.ok) throw new Error(r.status);
        msg.textContent = f.dataset.ok; msg.classList.add('ok');
        f.reset(); f.querySelector('.f-get').hidden = false;
        state('gotovo', f.dataset.sent); setTimeout(state, 2500, '', label);
      } catch {
        msg.textContent = f.dataset.err; msg.classList.add('err');
        state('', label);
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
