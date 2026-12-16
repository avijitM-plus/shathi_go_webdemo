/* Explore Kushtia: places, getting around, plan your trip, and the tours */
(function () {
  const { D, clock, t, num, money, icon, go, hero } = Site, E = D.explore;
  const T = {
    title: { en: 'Explore Kushtia', bn: 'কুষ্টিয়া ঘুরুন' }, places: { en: 'Places', bn: 'দেখার জায়গা' }, all: { en: 'All', bn: 'সব' }, around: { en: 'Getting around', bn: 'যাতায়াত' }, plan: { en: 'Plan your trip', bn: 'ভ্রমণ সাজান' }, packages: { en: 'Packages', bn: 'প্যাকেজ' },
    aroundLine: { en: 'Shathi is a good place to start from.', bn: 'সাথী থেকে যাত্রা শুরু করা সহজ।' }, planLine: { en: 'Answer three questions. You see the plan that fits best.', bn: 'তিনটি প্রশ্নের উত্তর দিন। আপনার জন্য মানানসই প্ল্যান দেখবেন।' },
    packLine: { en: 'Meals, transport and sights together. Pick any day.', bn: 'খাবার, গাড়ি ও দেখার জায়গা একসাথে। যেকোনো দিন বাছুন।' }, phone: { en: 'You pay nothing now. We phone you to confirm.', bn: 'এখন কোনো টাকা লাগবে না। আমরা ফোনে নিশ্চিত করব।' },
    days: { en: 'How many days?', bn: 'কত দিন?' }, with: { en: 'Who is coming?', bn: 'কার সাথে?' }, like: { en: 'What do you like?', bn: 'কী ভালো লাগে?' }, more: { en: 'choose one or more', bn: 'এক বা একাধিক' },
    best: { en: 'Our plan for you', bn: 'আপনার জন্য প্ল্যান' }, book: { en: 'Book this as a package', bn: 'প্যাকেজ হিসেবে বুক করুন' }, ask: { en: 'Ask us about this plan', bn: 'এই প্ল্যান নিয়ে জিজ্ঞেস করুন' },
  };
  const tt = (k) => t(T[k]);
  let only = '';
  const want = { days: 2, with: 'family', likes: [] };

  const chip = (on, act, text, i) => `<button class="chip" data-trip="${act}" aria-pressed="${on}">${i ? icon(i) : ''}${text}</button>`;
  // The special trip of this region, between the near and the far places
  const bridges = () => `<div class="band"><div class="band-pic"><div>${Art.place('hardinge')}</div><div>${Art.place('lalonshah')}</div></div><div class="band-text"><h3>${t({ en: 'One trip, two bridges', bn: 'এক ভ্রমণে দুই সেতু' })}</h3><p>${t({ en: 'The railway bridge and the road bridge stand side by side over the Padma. Come in the afternoon and stay for the sunset.', bn: 'পদ্মার ওপর রেলসেতু আর সড়ক সেতু পাশাপাশি। বিকেলে আসুন, সূর্যাস্ত দেখে ফিরুন।' })}</p><a class="btn light" ${Trip.ask('tour', 't1')}>${t({ en: 'Book this trip', bn: 'এই ভ্রমণ বুক করুন' })}</a></div></div>`;
  const places = () => `<div class="chips" role="group" aria-label="${tt('like')}">${chip(!only, 'only:', tt('all'))}${Object.entries(E.likes).map(([k, x]) => chip(only === k, 'only:' + k, t(x), x.icon)).join('')}</div>
    ${E.areas.map((a) => { const list = D.places.filter((p) => p.area === a.id && (!only || p.likes.includes(only))); return list.length ? `<div class="area"><h3>${t(a)}</h3><p>${t(a.line)}</p><div class="spots">${list.map(Trip.card).join('')}</div></div>` : ''; }).join(only ? '' : bridges())}`;

  const rides = () => `<div class="rides">${E.rides.map((r) => `<div class="ride"><h3>${t(r)}</h3><p>${t(r.line)}</p><ul>${r.kinds.map((k) => `<li><span>${t(k)}</span><b>${k.price ? t({ en: `from ${money(k.price)}`, bn: `${money(k.price)} থেকে` }) : t({ en: 'ask for the price', bn: 'দাম জেনে নিন' })}</b></li>`).join('')}</ul></div>`).join('')}</div>`;

  // The number of days must fit. Then the company counts, then each thing the visitor likes.
  const score = (p) => (p.with.includes(want.with) ? 2 : 0) + want.likes.filter((k) => p.likes.includes(k)).length * 1.5 - p.with.length * 0.1;
  const best = () => D.plans.filter((p) => p.days === want.days).sort((a, b) => score(b) - score(a))[0];
  function planner() {
    const p = best(), x = p.tour && Trip.tour(p.tour);
    return `<div class="planner"><div>
      <fieldset><legend>${tt('days')}</legend><div class="chips">${[1, 2, 3].map((n) => chip(want.days === n, 'days:' + n, t({ en: `${n} ${n === 1 ? 'day' : 'days'}`, bn: `${num(n)} দিন` }))).join('')}</div></fieldset>
      <fieldset><legend>${tt('with')}</legend><div class="chips">${E.with.map((w) => chip(want.with === w.id, 'with:' + w.id, t(w))).join('')}</div></fieldset>
      <fieldset><legend>${tt('like')} <small>${tt('more')}</small></legend><div class="chips">${Object.entries(E.likes).map(([k, l]) => chip(want.likes.includes(k), 'like:' + k, t(l), l.icon)).join('')}</div></fieldset></div>
      <div class="result"><p class="soft" role="status">${tt('best')}</p><h3>${t(p)}</h3>
        ${p.list.map((d, i) => `<section class="day"><h4>${p.days > 1 ? `${t({ en: `Day ${i + 1}`, bn: `দিন ${num(i + 1)}` })}: ` : ''}${t(d)}</h4><ol>${d.stops.map(([at, text, where]) => `<li><time>${clock(at)}</time><div>${t(text)}${where ? `<a ${go('place', where)}>${t(Trip.place(where))}</a>` : ''}</div></li>`).join('')}</ol></section>`).join('')}
        <div class="room-go">${x ? `<a class="btn" ${Trip.ask('tour', x.id)}>${tt('book')}</a>` : ''}<a class="btn ${x ? 'line' : ''}" ${Trip.ask('plan', p.id)}>${tt('ask')}</a></div>${x ? `<p class="soft small">${t({ en: 'Package:', bn: 'প্যাকেজ:' })} ${t(x)}, ${Trip.range(x)} ${t({ en: 'per person', bn: 'জনপ্রতি' })}</p>` : ''}</div></div>`;
  }
  const group = (id, line, inner) => `<section class="group" id="${id}"><h2>${tt(id)}</h2>${line ? `<p class="under-title">${tt(line)}</p>` : ''}${inner}</section>`;
  const make = () => `${hero(D.hero.explore, false)}<div class="wrap"><div class="menu-title"><h1>${tt('title')}</h1><ul class="facts"><li>${icon('phone')}${tt('phone')}</li></ul></div></div>
    ${Groups.nav(['places', 'around', 'plan', 'packages'].map((id) => ({ id, ...T[id] })))}
    <div class="wrap explore-page">${group('places', '', `<div id="spots">${places()}</div>`)}${group('around', 'aroundLine', rides())}${group('plan', 'planLine', `<div id="planner">${planner()}</div>`)}${group('packages', 'packLine', `<div class="packs">${D.tours.map(Trip.pack).join('')}</div>`)}<div class="band help"><div class="band-text"><h2>${t({ en: 'Not sure where to start?', bn: 'কোথা থেকে শুরু করবেন ভাবছেন?' })}</h2><p>${t({ en: 'Tell us your dates and how many you are. We help you plan.', bn: 'কবে আসবেন আর কত জন, আমাদের বলুন। আমরা সাজাতে সাহায্য করব।' })}</p></div><a class="btn light" ${go('contact')}>${t({ en: 'Get help with your trip', bn: 'ভ্রমণে সাহায্য নিন' })}</a></div></div>`;

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-trip]'); if (!b) return;
    const [k, v] = b.dataset.trip.split(':');
    if (k === 'only') { only = v; document.getElementById('spots').innerHTML = places(); }
    if (k === 'days') want.days = +v;
    if (k === 'with') want.with = v;
    if (k === 'like') want.likes = want.likes.includes(v) ? want.likes.filter((x) => x !== v) : [...want.likes, v];
    if (k !== 'only') document.getElementById('planner').innerHTML = planner();
    document.querySelector(`[data-trip="${b.dataset.trip}"]`).focus({ preventScroll: true });
  });
  Site.start({ id: 'explore', make, after: Groups.start });
})();
