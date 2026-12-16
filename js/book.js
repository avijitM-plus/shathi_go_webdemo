/* The request for a booking, and the page of the booking after it was sent.
   book.html?for=room, ?for=parlor, ?for=tour&tour=t1, ?for=tour&plan=p1, and book.html?sent=1 */
(function () {
  const { D, W, t, num, money, icon, go, url, keep } = Site, { esc, words } = Form;
  const account = () => keep('account') === true;
  const F = { guests: 2, adults: 2, children: 0, day: '', name: '', phone: '', email: '', notes: '' };
  let errors = {}, b = Mine.booking(url.get('id')) || (url.get('sent') ? keep('booking') : null);
  const fill = () => Object.assign(F, account() ? { name: t(D.customer.name), phone: D.customer.phone } : { name: '', phone: '' });
  const field = (name, label, o) => Form.field(F, errors, name, label, o);
  const row = (a, c, k = '') => `<div class="row ${k}"><span>${a}</span><span>${c}</span></div>`;
  const stepper = (key = 'guests', name = { en: 'Guests', bn: 'অতিথি' }) => `<div class="stepper big" role="group" aria-label="${t(name)}"><button type="button" data-many-of="${key}:-1" aria-label="${t(W.less)}">${icon('minus')}</button><span>${num(F[key])}</span><button type="button" data-many-of="${key}:1" aria-label="${t(W.add)}">${icon('plus')}</button></div>`;
  // The field for one day, with the calendar
  const dayField = (day, label) => `<div class="field ${errors.day ? 'wrong' : ''}"><label id="l-day" for="f-day">${t(label)}</label><button type="button" class="pick" id="f-day" data-pick-day aria-labelledby="l-day f-day" ${errors.day ? 'aria-invalid="true" aria-describedby="e-day"' : ''}>${icon('clock')}${day ? Days.show(day) : t(Stay.W.pick)}</button>${errors.day ? `<p class="error" id="e-day">${t(errors.day)}</p>` : ''}</div>`;
  const noDay = { en: 'Please choose a day.', bn: 'একটি দিন বাছুন।' };
  const box = (small, big, under) => `<div><small>${small}</small><b>${big}</b><span>${under}</span></div>`;

  /* ---------- A tour, or a plan of the trip planner without a price ---------- */
  const from = b && b.kind === 'tour' ? b : { tour: url.get('tour'), plan: url.get('plan') };
  const planned = from.plan && Trip.plan(from.plan);
  const trip = Trip.tour(from.tour) || (planned && { ...planned, time: { en: `${planned.days} ${planned.days === 1 ? 'day' : 'days'}`, bn: `${num(planned.days)} দিন` } });
  const longer = trip && (trip.nights || trip.days > 1);
  const tooFew = (n) => trip.least && n < trip.least, tooMany = (n) => trip.most && n > trip.most;
  function tripLines(x, adults, children) {
    const line = (n, name, price) => `<li><div><b>${t(name)}</b><p>${num(n)} × ${money(price)}</p></div><span>${money(n * price)}</span></li>`;
    if (!x.steps) return `<ul><li><div><b>${t(x)}</b><p>${t({ en: `${adults} ${adults === 1 ? 'person' : 'people'}`, bn: `${num(adults)} জন` })}</p></div></li></ul><div class="rows-sum"><div class="row"><span>${t({ en: 'We tell you the price by phone.', bn: 'দাম ফোনে জানাব।' })}</span></div></div>`;
    const m = Trip.sum(x, adults, children);
    return `<p><b>${t(x)}</b></p><ul>${line(adults, { en: 'Adults', bn: 'বড়' }, m.price)}${children ? line(children, { en: 'Children', bn: 'শিশু' }, x.child) : ''}</ul><div class="rows-sum">${m.vat ? row(`${t(Stay.W.vat)} ${num(D.rules.vat.tours)}%`, money(m.vat)) : ''}${row(t(Stay.W.total), money(m.total), 'all')}</div>`;
  }
  // Tells how many people make it cheaper
  function cheaper(n) {
    const next = trip.steps && trip.steps.find(([from]) => from > n);
    return next ? `<p class="tip">${icon('people')}${t({ en: `From ${next[0]} people, each adult pays ${money(next[1])}.`, bn: `${num(next[0])} জন হলে বড়দের জনপ্রতি ${money(next[1])}।` })}</p>` : '';
  }

  /* ---------- What is different for each kind of booking ---------- */
  const kinds = {
    room: {
      page: 'resort', all: { en: 'Rooms', bn: 'রুম' }, yours: { en: 'Your stay', bn: 'আপনার থাকা' }, phone: Stay.W.phone,
      none: { en: 'No room chosen yet', bn: 'এখনো কোনো রুম বাছা হয়নি' }, see: { en: 'See the rooms', bn: 'রুম দেখুন' }, hint: { en: 'For example: we arrive late in the evening', bn: 'যেমন: আমরা রাতে পৌঁছাব' },
      ready: () => Stay.get().from && Stay.sum().rooms.length,
      first() { const m = Stay.sum(); return `<section class="step"><h2>${t({ en: 'How many guests?', bn: 'কত জন অতিথি?' })}</h2>${stepper()}${F.guests > m.guests ? `<p class="tip">${icon('phone')}${t({ en: `These rooms are made for ${m.guests} guests. We talk about the others on the phone.`, bn: `এই রুমগুলো ${num(m.guests)} জনের জন্য। বাকিদের কথা ফোনে বলে নেব।` })}</p>` : ''}</section>`; },
      side() { const s = Stay.get(), m = Stay.sum(); return `<p>${Days.show(s.from)} – ${Days.show(s.to)}, ${Days.nights(m.n)}</p>${Stay.lines(m)}`; },
      check: () => ({}),
      save() { const s = Stay.get(), m = Stay.sum(); Stay.clear(); return { from: s.from, to: s.to, n: m.n, rooms: s.rooms, vat: m.vat, total: m.total, guests: F.guests }; },
      sent: { en: 'We phone you to confirm. The rooms are yours after that.', bn: 'আমরা ফোনে নিশ্চিত করব। এরপর রুম আপনার।' }, done: { en: 'Thank you for staying', bn: 'থাকার জন্য ধন্যবাদ' },
      when: () => `${box(t(Stay.W.arrive), Days.show(b.from), t({ en: 'at any time', bn: 'যেকোনো সময়' }))}${icon('next')}${box(t(Stay.W.leave), Days.show(b.to), t({ en: 'until 11:59 am', bn: 'সকাল ১১:৫৯ পর্যন্ত' }))}`,
      list: () => `<ul>${b.rooms.map(Stay.room).map((r) => `<li><div><b>${t(r)}</b><p>${money(r.price)} × ${Days.nights(b.n)}</p></div><span>${money(r.price * b.n)}</span></li>`).join('')}</ul><div class="rows-sum">${b.vat ? row(t(Stay.W.vat), money(b.vat)) : ''}${row(t(Stay.W.total), money(b.total), 'all')}</div>`,
      who: () => `<p>${t({ en: `${b.guests} ${b.guests === 1 ? 'guest' : 'guests'}`, bn: `${num(b.guests)} জন অতিথি` })}</p>`,
    },
    parlor: {
      page: 'parlor', all: { en: 'Parlor', bn: 'পার্লার' }, yours: { en: 'Your visit', bn: 'আপনার ভিজিট' }, phone: Visit.W.phone,
      none: { en: 'No service chosen yet', bn: 'এখনো কোনো সার্ভিস বাছা হয়নি' }, see: { en: 'See the services', bn: 'সার্ভিস দেখুন' }, hint: { en: 'For example: my sister comes along', bn: 'যেমন: আমার বোনও আসবে' },
      ready: () => Visit.sum().n,
      first() {
        const s = Visit.get(), bad = (k) => (errors[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : ''), error = (k) => (errors[k] ? `<p class="error" id="e-${k}">${t(errors[k])}</p>` : '');
        return `<section class="step"><h2>${t({ en: 'When would you like to come?', bn: 'কবে আসতে চান?' })}</h2><div class="two">
          ${dayField(s.day, { en: 'Day', bn: 'দিন' })}
          <div class="field ${errors.time ? 'wrong' : ''}"><label for="f-time">${t({ en: 'Time you prefer', bn: 'পছন্দের সময়' })}</label><select id="f-time" name="time" ${bad('time')}><option value="">${t({ en: 'Choose a time', bn: 'সময় বাছুন' })}</option>${Visit.times(s.day).map((x) => `<option value="${x}" ${x === s.time ? 'selected' : ''}>${Visit.clock(x)}</option>`).join('')}</select>${error('time')}</div></div>
          <p class="soft small under">${t({ en: 'We agree on the final time by phone.', bn: 'চূড়ান্ত সময় ফোনে ঠিক হবে।' })} ${t(D.parlor.closed)}</p></section>`;
      },
      side() { const m = Visit.sum(); return `<p>${Visit.long(m.minutes)}</p>${Visit.lines(m)}`; },
      check() { const s = Visit.get(), e = {}; if (!s.day) e.day = noDay; if (!s.time) e.time = { en: 'Please choose a time.', bn: 'একটি সময় বাছুন।' }; return e; },
      save() { const s = Visit.get(), m = Visit.sum(); Visit.clear(); return { pack: s.pack, left: s.left, services: s.services, day: s.day, time: s.time, total: m.total }; },
      pickDay: () => Days.open({ from: Visit.get().day, closed: Visit.closed, hint: D.parlor.closed, max: Days.plus(Days.today(), D.rules.ahead), done(day) {
        const s = Visit.get(); s.day = day; if (!Visit.times(day).includes(s.time)) s.time = ''; Visit.save(); delete errors.day; draw(); document.getElementById('f-time').focus();
      } }),
      sent: { en: 'We phone you to agree on the time.', bn: 'ফোনে সময় ঠিক করব।' }, done: { en: 'Thank you for coming', bn: 'আসার জন্য ধন্যবাদ' },
      when: () => box(t(b.status === 'pending' ? { en: 'You asked for', bn: 'আপনি চেয়েছেন' } : { en: 'Your appointment', bn: 'আপনার সময়' }), `${Days.show(b.day)}, ${Visit.clock(b.time)}`, Visit.long(Visit.of(b).minutes)),
      list: () => Visit.lines(Visit.of(b)),
      who: () => '',
    },
    tour: {
      page: 'explore', at: 'packages', all: { en: 'Explore Kushtia', bn: 'কুষ্টিয়া ঘুরুন' }, yours: { en: 'Your trip', bn: 'আপনার ভ্রমণ' }, phone: Stay.W.phone,
      none: { en: 'No trip chosen yet', bn: 'এখনো কোনো ভ্রমণ বাছা হয়নি' }, see: { en: 'See the packages', bn: 'প্যাকেজ দেখুন' }, hint: { en: 'For example: my mother cannot walk far', bn: 'যেমন: আমার মা বেশি হাঁটতে পারেন না' },
      ready: () => trip,
      first() {
        const n = F.adults + F.children, few = tooFew(n), many = tooMany(n);
        const who = (k, name, small) => `<div class="count-row"><span><b>${t(name)}</b>${small ? `<small>${small}</small>` : ''}</span>${stepper(k, name)}</div>`;
        return `<section class="step"><h2>${t({ en: 'How many people?', bn: 'কত জন?' })}</h2>${who('adults', trip.child ? { en: 'Adults', bn: 'বড়' } : { en: 'People', bn: 'জন' })}${trip.child ? who('children', { en: 'Children', bn: 'শিশু' }, t({ en: `up to ${trip.childAge} years`, bn: `${num(trip.childAge)} বছর পর্যন্ত` })) : ''}
          ${few || many ? `<p class="error" role="alert">${t(few ? { en: `This tour starts from ${trip.least} people.`, bn: `এই ট্যুরে কমপক্ষে ${num(trip.least)} জন লাগে।` } : { en: `This tour is for up to ${trip.most} people. For more, please phone us.`, bn: `এই ট্যুর সর্বোচ্চ ${num(trip.most)} জনের জন্য। বেশি হলে ফোন করুন।` })}</p>` : cheaper(n)}</section>
          <section class="step"><h2>${t({ en: 'When do you want to go?', bn: 'কবে যেতে চান?' })}</h2>${dayField(F.day, longer ? { en: 'First day', bn: 'প্রথম দিন' } : { en: 'Day', bn: 'দিন' })}</section>`;
      },
      side: () => `<p>${[t(trip.time), F.day && Days.show(F.day)].filter(Boolean).join(', ')}</p>${tripLines(trip, F.adults, F.children)}`,
      check() { const n = F.adults + F.children, e = {}; if (tooFew(n) || tooMany(n)) e.people = true; if (!F.day) e.day = noDay; return e; },
      pickDay: () => Days.open({ from: F.day, max: Days.plus(Days.today(), D.rules.ahead), done(day) { F.day = day; delete errors.day; draw(); document.getElementById('f-day').focus(); } }),
      save: () => ({ tour: url.get('tour'), plan: url.get('plan'), day: F.day, adults: F.adults, children: F.children, total: trip.steps ? Trip.sum(trip, F.adults, F.children).total : 0 }),
      sent: { en: 'We phone you to confirm the day.', bn: 'ফোনে দিন নিশ্চিত করব।' }, done: { en: 'Thank you for travelling with us', bn: 'আমাদের সাথে ভ্রমণের জন্য ধন্যবাদ' },
      when: () => box(t(longer ? { en: 'First day', bn: 'প্রথম দিন' } : { en: 'Day', bn: 'দিন' }), Days.show(b.day), t(trip.time)),
      list: () => tripLines(trip, b.adults, b.children), who: () => '',
    },
  };
  const asked = (b && b.kind) || url.get('for'), kind = kinds[asked] ? asked : 'room', K = kinds[kind];
  if (trip && trip.least) F.adults = Math.max(F.adults, trip.least);

  /* ---------- The request ---------- */
  function form() {
    if (!K.ready()) return `<div class="nothing"><b>${t(K.none)}</b><p><a class="btn" ${go(K.page, K.at)}>${t(K.see)}</a></p></div>`;
    return `<a class="back" ${go(K.page, K.at)}>${icon('back')}${t(K.all)}</a><h1>${t({ en: 'Send your request', bn: 'অনুরোধ পাঠান' })}</h1>
      <form class="checkout" novalidate><div class="steps">${K.first()}
        <section class="step"><h2>${t({ en: 'Who do we phone?', bn: 'কাকে ফোন করব?' })}</h2>${account() ? '' : `<div class="signin"><span>${t({ en: 'Have an account? Then you see this booking there later.', bn: 'অ্যাকাউন্ট আছে? তাহলে বুকিংটি পরে সেখানে দেখতে পাবেন।' })}</span><a class="btn line small" href="account.html?next=${encodeURIComponent(location.pathname.split('/').pop() + location.search)}">${t(words.signin)}</a></div>`}
          <div class="two">${field('name', t(words.name), { auto: 'name' })}${field('phone', t(words.phone), { type: 'tel', mode: 'tel', auto: 'tel', hint: '01XXXXXXXXX' })}</div>
          ${account() ? '' : field('email', t(words.email), { type: 'email', auto: 'email', more: t(words.opt) }) + `<p class="soft small under">${t({ en: 'We send you news about the booking.', bn: 'বুকিংয়ের খবর পাঠাব।' })}</p>`}
          ${field('notes', t({ en: 'Anything we should know?', bn: 'আর কিছু জানাতে চান?' }), { big: true, more: t(words.opt), hint: t(K.hint) })}</section>
      </div>
      <aside class="summary"><div class="summary-head"><h2>${t(K.yours)}</h2><a class="change" ${go(K.page, K.at)}>${t({ en: 'Change', bn: 'বদলান' })}</a></div>${K.side()}
        <div class="place"><button class="btn"><span>${t({ en: 'Send request', bn: 'অনুরোধ পাঠান' })}</span></button></div><p class="soft small">${t(K.phone)}</p></aside></form>`;
  }

  /* ---------- The booking ---------- */
  const states = {
    pending: { tag: 'Waiting for our call', title: { en: 'We have your request', bn: 'আপনার অনুরোধ পেয়েছি' }, line: K.sent },
    confirmed: { tag: 'Confirmed', title: { en: 'Your booking is confirmed', bn: 'আপনার বুকিং নিশ্চিত' }, line: { en: 'We look forward to seeing you.', bn: 'আপনার অপেক্ষায় থাকলাম।' } },
    completed: { tag: 'Finished', title: K.done, line: { en: 'We hope to see you again.', bn: 'আবার আসবেন।' } },
    cancelled: { tag: 'Cancelled', title: { en: 'This booking is cancelled', bn: 'এই বুকিং বাতিল হয়েছে' }, line: { en: 'Reason: here stands what staff wrote.', bn: 'কারণ: এখানে স্টাফের লেখা থাকবে।' } },
  };
  function sent() {
    const st = states[b.status], live = b.status === 'pending' || b.status === 'confirmed';
    const paid = b.status === 'completed' ? b.total : b.status === 'confirmed' ? Math.min(500, b.total) : 0;
    return `${account() ? `<a class="back" ${go('account', 'bookings')}>${icon('back')}${t({ en: 'All bookings', bn: 'সব বুকিং' })}</a>` : ''}<div class="order-page"><div class="order-main"><p class="soft">${t({ en: 'Booking', bn: 'বুকিং' })} ${Mine.number(b.no || 1001)}</p><h1>${t(st.title)}</h1><p class="lead">${t(st.line)}</p>
      <div class="when">${K.when()}</div>
      ${live ? `<div class="pay-box">${icon('phone')}<div><b>${t({ en: 'Change or cancel?', bn: 'বদলাতে বা বাতিল করতে চান?' })}</b><span>${t({ en: 'Please phone us:', bn: 'আমাদের ফোন করুন:' })} ${t(D.business.phone)}</span></div></div>` : ''}
      <p class="soft small">${t({ en: 'Keep the link of this page to see your booking again.', bn: 'বুকিং আবার দেখতে এই পেজের লিংক রেখে দিন।' })}${b.email ? ' ' + t({ en: 'We also sent it by email.', bn: 'ইমেইলেও পাঠানো হয়েছে।' }) : ''}</p></div>
      <aside class="summary"><h2>${t(K.yours)}</h2>${K.list()}
        ${paid ? `<div class="rows-sum">${row(t({ en: 'Paid', bn: 'দেওয়া হয়েছে' }), money(paid))}${row(t({ en: 'Left to pay', bn: 'বাকি' }), money(b.total - paid))}</div>` : ''}
        <div class="to">${K.who()}<p>${esc(b.name)}, ${esc(b.phone)}</p>${b.notes ? `<p>“${esc(b.notes)}”</p>` : ''}</div></aside></div>`;
  }
  const inner = () => (b ? sent() : form());
  const draw = () => Form.redraw(document.getElementById('checkout'), inner);

  document.addEventListener('input', (e) => { if (!e.target.closest('.checkout')) return; if (e.target.name in F) F[e.target.name] = e.target.value; Form.ok(errors, e.target); });
  document.addEventListener('change', (e) => { if (e.target.id === 'f-time') { Visit.get().time = e.target.value; Visit.save(); } });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-many-of]');
    if (g) { const [k, by] = g.dataset.manyOf.split(':'); F[k] = Math.max(k === 'children' ? 0 : 1, Math.min(99, F[k] + +by)); draw(); document.querySelector(`[data-many-of="${g.dataset.manyOf}"]`).focus(); }
    if (e.target.closest('[data-pick-day]')) K.pickDay();
  });
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('.checkout')) return;
    e.preventDefault(); errors = { ...K.check(), ...Form.contact(F) }; draw();
    if (Object.keys(errors).length) return (errors.people ? document.querySelector('[data-many-of]') : document.querySelector('#checkout [aria-invalid]')).focus();
    keep('booking', { kind, status: 'pending', ...K.save(), name: F.name, phone: F.phone, notes: F.notes, email: !!(account() || F.email), mine: account() });
    location.href = 'book.html?sent=1';
  });
  fill(); F.guests = Stay.sum().guests || 2;
  Site.start({
    id: 'book', section: K.page, make: () => `<div class="wrap" id="checkout">${inner()}</div>`,
    demo: (x) => (b ? `<fieldset><legend>State of the booking</legend>${Object.entries(states).map(([k, v]) => x(b.status === k, 'booking:' + k, v.tag)).join('')}</fieldset>` : `<fieldset><legend>Customer</legend>${x(!account(), 'account:no', 'Guest')}${x(account(), 'account:yes', 'Signed in')}</fieldset>`),
    onDemo(k, v) { if (k === 'booking') { b.status = v; if (!b.id) keep('booking', b); } if (k === 'account') { keep('account', v === 'yes'); fill(); errors = {}; } },
  });
})();
