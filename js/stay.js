/* The stay a guest puts together: days and rooms. Shared by the resort, the page of a room and the request form.
   The real website asks the server: GET /available-rooms and POST /room-bookings/quote. */
(function () {
  const { D, t, num, money, icon, go, keep, toast } = Site;
  const R = D.rules, room = (id) => D.rooms.find((r) => r.id === id);
  let s = keep('stay') || { from: '', to: '', rooms: [] };
  if (s.from && s.from < Days.today()) s = { from: '', to: '', rooms: s.rooms };

  // "taken" in data.js counts days from today, so that the demo always has free and taken rooms
  const free = (r) => !s.from || !(r.taken || []).some(([a, b]) => s.from < Days.plus(Days.today(), b) && s.to > Days.plus(Days.today(), a));
  const save = () => { keep('stay', s); Site.render(); };
  function choose(then) {
    Days.open({ range: true, from: s.from, to: s.to, least: R.nights, max: Days.plus(Days.today(), R.ahead), done(from, to) {
      s.from = from; s.to = to;
      const gone = s.rooms.filter((id) => !free(room(id))); s.rooms = s.rooms.filter((id) => !gone.includes(id));
      if (then) then(); save();
      if (gone.length) toast({ en: `${room(gone[0]).en} is taken on these days`, bn: `${room(gone[0]).bn} এই দিনগুলোতে খালি নেই` });
    } });
  }
  function pick(id) {
    if (!s.from) return choose(() => { if (free(room(id))) s.rooms = [...new Set([...s.rooms, id])]; else setTimeout(() => toast({ en: 'This room is taken on these days', bn: 'এই দিনগুলোতে রুমটি খালি নেই' })); });
    s.rooms = s.rooms.includes(id) ? s.rooms.filter((x) => x !== id) : [...s.rooms, id]; save();
  }
  function sum() {
    const n = s.from ? Days.between(s.from, s.to) : 0, rooms = s.rooms.map(room), net = rooms.reduce((k, r) => k + r.price, 0) * n, vat = Math.round(net * R.vat.resort) / 100;
    return { n, rooms, net, vat, total: net + vat, guests: rooms.reduce((k, r) => k + r.guests, 0) };
  }
  const W = { arrive: { en: 'Arrival', bn: 'আসা' }, leave: { en: 'Departure', bn: 'যাওয়া' }, pick: { en: 'Choose a day', bn: 'দিন বাছুন' }, total: { en: 'Total', bn: 'সর্বমোট' }, vat: { en: 'VAT', bn: 'ভ্যাট' }, phone: { en: 'You pay nothing now. We phone you to confirm.', bn: 'এখন কোনো টাকা লাগবে না। আমরা ফোনে নিশ্চিত করব।' } };
  const days = () => `<button type="button" class="dates" data-stay="days"><span><small>${t(W.arrive)}</small><b>${s.from ? Days.show(s.from) : t(W.pick)}</b></span>${icon('next')}<span><small>${t(W.leave)}</small><b>${s.to ? Days.show(s.to) : t(W.pick)}</b></span></button>`;
  const lines = (m) => {
    const row = (a, b, c = '') => `<div class="row ${c}"><span>${a}</span><span>${b}</span></div>`;
    return `<ul>${m.rooms.map((r) => `<li><div><b>${t(r)}</b><p>${money(r.price)} × ${Days.nights(m.n)}</p></div><span>${money(r.price * m.n)}</span></li>`).join('')}</ul><div class="rows-sum">${m.vat ? row(`${t(W.vat)} ${num(R.vat.resort)}%`, money(m.vat)) : ''}${row(t(W.total), money(m.total), 'all')}</div>`;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-stay]'); if (!b) return;
    if (b.dataset.stay === 'days') choose(); else pick(b.dataset.stay);
  });
  window.Stay = { get: () => s, room, free, sum, days, lines, W, clear() { s = { from: '', to: '', rooms: [] }; keep('stay', s); }, has: (id) => s.rooms.includes(id),
    facts: (r) => `<ul class="facts"><li>${icon('people')}${t({ en: `${r.guests} guests`, bn: `${num(r.guests)} জন` })}</li><li>${icon('bed')}${t(r.beds)}</li>${r.has.slice(0, 2).map((f) => `<li>${icon(D.facilities[f].icon)}${t(D.facilities[f])}</li>`).join('')}</ul>`,
    next: () => go('book', 'room') };
})();
