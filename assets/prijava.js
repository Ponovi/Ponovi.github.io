// Prijava za testere: šalje Gmail (i, ako ih ima, telefon i vozilo) u bazu preko RPC tester_signup.
{
  const f = document.querySelector('.prijava');
  if (f) {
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
        f.reset();
      } catch {
        msg.textContent = f.dataset.err; msg.classList.add('err');
      } finally {
        btn.disabled = false; txt.textContent = label;
      }
    });
  }
}
