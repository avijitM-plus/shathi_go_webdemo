/* Places, tours and plans: cards and prices. Shared by Explore Kushtia, the page of a place and the request form.
   The real website asks the server: GET /explore, /tours, /trip-plans/suggest, and POST /tour-bookings/quote. */
(function () {
  const { D, t, num, money, icon, go } = Site;
  const place = (id) => D.places.find((p) => p.id === id), tour = (id) => D.tours.find((x) => x.id === id), plan = (id) => D.plans.find((p) => p.id === id);
  const time = (n) => (n < 60 ? t({ en: `${n} min`, bn: `${num(n)} মিনিট` }) : t({ en: `${n / 60} h`, bn: `${num(n / 60)} ঘণ্টা` }));
  const away = (p) => t({ en: `${p.km} km from Shathi`, bn: `সাথী থেকে ${num(p.km)} কিমি` });
  const likes = (p) => p.likes.map((k) => t(D.explore.likes[k])).join(', ');
  // For book.html: which tour or plan the request is about
  const ask = (kind, id) => go('book', `tour&${kind}=${id}`);

  const card = (p) => `<article class="spot"><div class="pic">${Art.place(p.art)}</div><div class="spot-text"><h3><a ${go('place', p.id)}>${t(p)}</a></h3><p>${t(p.line)}</p><ul class="facts"><li>${icon('pin')}${away(p)}</li><li>${icon('clock')}${t({ en: 'about', bn: 'প্রায়' })} ${time(p.minutes)}</li></ul></div></article>`;

  // What one person pays in a group of this size
  const each = (x, people) => x.steps.filter(([n]) => n <= people).pop()[1];
  const range = (x) => { const all = x.steps.map((s) => s[1]), lo = Math.min(...all), hi = Math.max(...all); return lo === hi ? money(lo) : `${money(lo)} – ${money(hi)}`; };
  const groupText = (x) => (x.most ? t({ en: `${x.least} to ${x.most} people`, bn: `${num(x.least)} থেকে ${num(x.most)} জন` }) : t({ en: `from ${x.least} people`, bn: `কমপক্ষে ${num(x.least)} জন` }));
  function sum(x, adults, children) {
    const price = each(x, adults + children), net = adults * price + children * x.child, vat = Math.round(net * D.rules.vat.tours) / 100;
    return { price, net, vat, total: net + vat };
  }

  const pack = (x) => `<article class="room tour"><div class="pic" aria-hidden="true">${x.badge ? `<span class="label pre">${t(x.badge)}</span>` : ''}${Art.place(x.art)}</div><div class="room-text"><h3>${t(x)}</h3><ul class="facts"><li>${icon('clock')}${t(x.time)}</li><li>${icon('people')}${groupText(x)}</li></ul>
    <ul class="inside">${x.included.map((i) => `<li>${icon('check')}${t(i)}</li>`).join('')}</ul>${x.places.length ? `<p class="with">${t({ en: 'Places:', bn: 'জায়গা:' })} ${x.places.map((id) => `<a ${go('place', id)}>${t(place(id))}</a>`).join(', ')}</p>` : ''}
    <div class="room-foot"><div class="price">${x.steps ? `${range(x)} <small>${t({ en: 'per person', bn: 'জনপ্রতি' })}</small>` : t({ en: 'Price by phone', bn: 'দাম ফোনে ঠিক হবে' })}</div><a class="btn small" ${ask('tour', x.id)}>${t(x.steps ? { en: 'Book', bn: 'বুক করুন' } : { en: 'Ask us', bn: 'জিজ্ঞেস করুন' })}</a></div></div></article>`;

  window.Trip = { place, tour, plan, time, away, likes, card, pack, sum, range, ask };
})();
