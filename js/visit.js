/* The visit to the parlor a customer puts together: one package, single services, or both.
   Shared by the parlor and the request form. The real website asks the server: POST /parlor-appointments/quote. */
(function () {
  const { D, clock, t, num, money, go, keep } = Site, P = D.parlor;
  const service = (id) => P.services.find((s) => s.id === id), pack = (id) => P.packages.find((p) => p.id === id);
  // left: services of the package that the customer does not want
  let s = keep('visit') || { pack: '', left: [], services: [], day: '', time: '' };
  const add = (list) => list.reduce((n, x) => n + x.price, 0);
  const minutes = (list) => list.reduce((n, x) => n + x.minutes, 0);
  const kept = (p) => p.services.filter((id) => !s.left.includes(id)).map(service);
  // All services: the price of the package. Some left out: the sum of the others, but never more than the package.
  const priceOf = (p) => { const k = kept(p); return k.length === p.services.length ? p.price : Math.min(add(k), p.price); };

  function sum() {
    const p = pack(s.pack), one = s.services.map(service), net = (p ? priceOf(p) : 0) + add(one), vat = Math.round(net * D.rules.vat.parlor) / 100;
    return { pack: p, kept: p ? kept(p) : [], one, net, vat, total: net + vat, n: (p ? kept(p).length : 0) + one.length, minutes: minutes([...(p ? kept(p) : []), ...one]) };
  }
  const has = (id) => s.services.includes(id);
  const swap = (list, id) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  function change(what, id) {
    if (what === 'pack') { const on = s.pack !== id; s.pack = on ? id : ''; s.left = []; if (on) s.services = s.services.filter((x) => !pack(id).services.includes(x)); }
    if (what === 'keep') { s.left = swap(s.left, id); if (s.left.length === pack(s.pack).services.length) { s.pack = ''; s.left = []; } }
    if (what === 'one') s.services = swap(s.services, id);
    save();
  }
  const save = () => keep('visit', s);

  // About how long it takes
  const long = (n) => { const h = Math.floor(n / 60), m = n % 60; return t({ en: ['about', h && `${h} h`, m && `${m} min`].filter(Boolean).join(' '), bn: ['প্রায়', h && `${num(h)} ঘণ্টা`, m && `${num(m)} মিনিট`].filter(Boolean).join(' ') }); };
  const W = { total: { en: 'Total', bn: 'সর্বমোট' }, vat: { en: 'VAT', bn: 'ভ্যাট' }, phone: { en: 'You pay nothing now. We phone you to agree on the time.', bn: 'এখন কোনো টাকা লাগবে না। ফোনে সময় ঠিক করব।' } };
  // The same list is in the request and, later, on the page of the booking
  function lines(m) {
    const row = (a, b, c = '') => `<div class="row ${c}"><span>${a}</span><span>${b}</span></div>`;
    const p = m.pack ? `<li><div><b>${t(m.pack)}</b><p>${m.pack.services.map((id) => { const x = service(id); return m.kept.includes(x) ? t(x) : `<s>${t(x)}</s>`; }).join(', ')}</p></div><span>${money(m.net - add(m.one))}</span></li>` : '';
    return `<ul>${p}${m.one.map((x) => `<li><div><b>${t(x)}</b></div><span>${money(x.price)}</span></li>`).join('')}</ul><div class="rows-sum">${m.vat ? row(`${t(W.vat)} ${num(D.rules.vat.parlor)}%`, money(m.vat)) : ''}${row(t(W.total), money(m.total), 'all')}</div>`;
  }
  // A booking is saved with ids, and drawn again from them
  const of = (b) => { const now = s; s = b; const m = sum(); s = now; return m; };

  // Times a customer can ask for: every half hour while the parlor is open. Today only the hours that are left.
  function times(day) {
    const list = []; for (let h = P.open; h <= P.close; h++) list.push(`${String(h).padStart(2, '0')}:00`, `${String(h).padStart(2, '0')}:30`);
    const now = new Date().toTimeString().slice(0, 5);
    return day && day === Days.today() ? list.filter((x) => x > now) : list;
  }
  const closed = (d) => P.off.includes(new Date(d + 'T12:00:00').getDay()) || (d === Days.today() && !times(d).length);

  window.Visit = { get: () => s, sum, of, service, pack, kept, priceOf, has, change, save, lines, long, times, clock, closed, W, add, minutes,
    clear() { s = { pack: '', left: [], services: [], day: '', time: '' }; save(); }, next: () => go('book', 'parlor') };
})();
