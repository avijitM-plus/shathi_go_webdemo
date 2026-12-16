/* The resort: days, free rooms, and what the resort has */
(function () {
  const { D, t, num, money, icon, go, hero } = Site;
  const T = {
    title: { en: 'Rooms', bn: 'রুম' }, night: { en: 'per night', bn: 'প্রতি রাত' }, choose: { en: 'Choose', bn: 'বাছুন' }, chosen: { en: 'Chosen', bn: 'বাছা হয়েছে' }, see: { en: 'See the room', bn: 'রুম দেখুন' },
    stay: { en: 'Your stay', bn: 'আপনার থাকা' }, next: { en: 'Continue', bn: 'এগিয়ে যান' }, none: { en: 'Choose one room or more.', bn: 'এক বা একাধিক রুম বাছুন।' }, start: { en: 'Choose your days to see which rooms are free.', bn: 'কোন রুম খালি তা দেখতে দিন বাছুন।' },
    full: { en: 'No room is free on these days', bn: 'এই দিনগুলোতে কোনো রুম খালি নেই' }, fullLine: { en: 'Please try other days, or phone us:', bn: 'অন্য দিন দেখুন, বা ফোন করুন:' },
    with: { en: 'Included:', bn: 'দামের মধ্যে:' }, here: { en: 'What the resort has', bn: 'রিসোর্টে যা আছে' }, know: { en: 'Good to know', bn: 'জেনে রাখুন' },
  };
  const tt = (k) => t(T[k]);
  const card = (r) => {
    const on = Stay.has(r.id);
    return `<article class="room ${on ? 'on' : ''}"><a class="pic" ${go('room', r.id)} tabindex="-1" aria-hidden="true">${Art.room(r.n)}</a><div class="room-text"><h3><a ${go('room', r.id)}>${t(r)}</a></h3>${Stay.facts(r)}<p class="with">${tt('with')} ${r.included.map((f) => t(D.facilities[f])).join(', ')}</p>
      <div class="room-foot"><div class="price">${money(r.price)} <small>${tt('night')}</small></div><button class="btn small ${on ? 'line' : ''}" data-stay="${r.id}" aria-pressed="${on}" aria-label="${tt(on ? 'chosen' : 'choose')}: ${t(r)}">${on ? icon('check') : ''}${tt(on ? 'chosen' : 'choose')}</button></div>${on ? `<a class="btn on-phone" ${Stay.next()}>${tt('next')}</a>` : ''}</div></article>`;
  };
  const make = () => {
    const s = Stay.get(), m = Stay.sum(), list = D.rooms.filter(Stay.free), taken = D.rooms.length - list.length;
    const total = m.rooms.length ? Stay.lines(m) : `<p class="soft">${tt(s.from ? 'none' : 'start')}</p>`;
    const next = `<a class="btn" ${Stay.next()}>${tt('next')}</a>`;
    return `${hero(D.hero.resort, false)}<div class="wrap"><div class="menu-title"><h1>${tt('title')}</h1><ul class="facts"><li>${icon('phone')}${t(Stay.W.phone)}</li></ul></div></div>
      <div class="wrap stay-page"><div>${Stay.days()}
        ${s.from ? `<p class="found">${t({ en: `${list.length} ${list.length === 1 ? 'room is' : 'rooms are'} free for ${Days.nights(m.n)}.`, bn: `${Days.nights(m.n)}ের জন্য ${num(list.length)}টি রুম খালি।` })}${taken ? ' ' + t({ en: `${taken} taken.`, bn: `${num(taken)}টি বুক হয়ে গেছে।` }) : ''}</p>` : `<p class="found">${t({ en: `${D.rooms.length} rooms`, bn: `${num(D.rooms.length)}টি রুম` })}</p>`}
        ${list.length ? `<div class="rooms">${list.map(card).join('')}</div>` : `<div class="nothing"><b>${tt('full')}</b>${tt('fullLine')} ${t(D.business.phone)}</div>`}</div>
        <aside class="summary stay-side ${m.rooms.length ? 'some' : ''}"><h2>${tt('stay')}</h2>${s.from ? `<p>${Days.show(s.from)} – ${Days.show(s.to)}, ${Days.nights(m.n)}</p>` : ''}${total}${m.rooms.length ? `<div class="place">${next}</div><p class="soft small">${t(Stay.W.phone)}</p>` : ''}</aside></div>
      <section class="section wrap"><div class="section-head"><h2>${tt('here')}</h2></div><ul class="has">${D.resort.has.map((f) => `<li>${icon(f.icon)}<span><b>${t(f)}</b>${t(f.line)}</span></li>`).join('')}</ul></section>
      <section class="section wrap"><div class="section-head"><h2>${tt('know')}</h2></div><ul class="know">${D.resort.know.map((k) => `<li>${t(k)}</li>`).join('')}</ul></section>`;
  };
  Site.start({ id: 'resort', make });
})();
