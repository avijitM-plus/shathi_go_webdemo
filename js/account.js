/* Sign in, and the account of a customer.
   account.html#orders, #bookings, #addresses, #credit, #details, #delete. Without an account: #signin, #register, #forgot, #reset.
   ?next=checkout.html?part=food leads back to the page the customer came from. */
(function () {
  const { D, t, num, money, icon, go, keep, toast, url, S } = Site, { esc, words } = Form, C = D.customer;
  const T = {
    signin: { en: 'Sign in', bn: 'সাইন ইন' }, register: { en: 'Create an account', bn: 'অ্যাকাউন্ট খুলুন' }, forgot: { en: 'Forgot your password?', bn: 'পাসওয়ার্ড ভুলে গেছেন?' }, reset: { en: 'New password', bn: 'নতুন পাসওয়ার্ড' },
    login: { en: 'Mobile number or email', bn: 'মোবাইল নম্বর বা ইমেইল' }, password: { en: 'Password', bn: 'পাসওয়ার্ড' }, eight: { en: 'at least 8 letters or numbers', bn: 'কমপক্ষে ৮টি অক্ষর বা সংখ্যা' }, stay: { en: 'Stay signed in on this device', bn: 'এই ডিভাইসে সাইন ইন থাকুক' },
    newHere: { en: 'New here?', bn: 'নতুন এসেছেন?' }, have: { en: 'Already have an account?', bn: 'অ্যাকাউন্ট আছে?' }, show: { en: 'Show the password', bn: 'পাসওয়ার্ড দেখান' }, guest: { en: 'You can also order and book without an account.', bn: 'অ্যাকাউন্ট ছাড়াও অর্ডার ও বুকিং করা যায়।' },
    why: { en: 'With an account', bn: 'অ্যাকাউন্ট থাকলে' }, demo: { en: 'Design demo: any text works here. Please do not type a real password.', bn: 'ডিজাইন ডেমো: যেকোনো লেখা চলবে। আসল পাসওয়ার্ড লিখবেন না।' },
    forgotLine: { en: 'Write your email. We send you a link to choose a new password.', bn: 'আপনার ইমেইল লিখুন। নতুন পাসওয়ার্ড দেওয়ার লিংক পাঠাব।' }, sendLink: { en: 'Send the link', bn: 'লিংক পাঠান' }, back: { en: 'Back to sign in', bn: 'সাইন ইনে ফিরে যান' },
    sent: { en: 'Please look at your emails', bn: 'আপনার ইমেইল দেখুন' }, sentLine: { en: 'If there is an account with this email, the link is on its way.', bn: 'এই ইমেইলে অ্যাকাউন্ট থাকলে লিংক চলে গেছে।' }, fromMail: { en: 'Demo: open the link of the email', bn: 'ডেমো: ইমেইলের লিংক খুলুন' },
    orders: { en: 'Orders', bn: 'অর্ডার' }, bookings: { en: 'Bookings', bn: 'বুকিং' }, addresses: { en: 'Addresses', bn: 'ঠিকানা' }, credit: { en: 'Credit', bn: 'ক্রেডিট' }, details: { en: 'My details', bn: 'আমার তথ্য' }, delete: { en: 'Delete my account', bn: 'অ্যাকাউন্ট মুছুন' },
    out: { en: 'Sign out', bn: 'সাইন আউট' }, save: { en: 'Save', bn: 'সেভ করুন' }, saved: { en: 'Saved', bn: 'সেভ হয়েছে' }, cancel: { en: 'Cancel', bn: 'থাক' },
    none: { en: 'Please fill this in.', bn: 'এটি পূরণ করুন।' }, short: { en: 'Please use at least 8 letters or numbers.', bn: 'কমপক্ষে ৮টি অক্ষর বা সংখ্যা দিন।' }, wrong: { en: 'The number, the email or the password is not right.', bn: 'নম্বর, ইমেইল বা পাসওয়ার্ড ঠিক নয়।' },
  };
  const tt = (k) => t(T[k]), account = () => keep('account') === true;
  const areas = ['orders', 'bookings', 'addresses', 'credit', 'details', 'delete'], doors = ['signin', 'register', 'forgot', 'reset'];
  const icons = { orders: 'bag', bookings: 'bed', addresses: 'pin', credit: 'cash', details: 'user' };
  const at = () => { const h = location.hash.slice(1), list = account() ? areas : doors; return list.includes(h) ? h : list[0]; };
  const next = /^(checkout|book|order|food|product)\.html(\?[\w=&-]*)?$/.test(url.get('next') || '') ? url.get('next') : '';

  let F = {}, errors = {}, edit = null, sure = null, mailed = false, gone = false, wrong = false;
  const field = (name, label, o) => Form.field(F, errors, name, label, o);
  const secret = (name, label, o = {}) => `<div class="secret">${field(name, label, { type: 'password', ...o })}<button type="button" class="eye" data-eye="${name}" aria-pressed="false" aria-label="${tt('show')}">${icon('eye')}</button></div>`;
  const phone = () => field('phone', t(words.phone), { type: 'tel', mode: 'tel', auto: 'tel', hint: '01XXXXXXXXX' });
  const email = () => field('email', t(words.email), { type: 'email', auto: 'email' });
  // Fills the form of the part that opens
  function fresh() {
    errors = {}; sure = null; const a = at();
    F = { login: '', password: '', old: '', name: '', phone: '', email: '', label: '', zone: '', address: '', rider: '', refund: 'bkash' };
    if (account() && (a === 'details' || a === 'delete')) Object.assign(F, { name: t(C.name), phone: C.phone, email: C.email });
    if (edit !== null && a === 'addresses') { const x = C.addresses[edit]; Object.assign(F, x ? { label: t(x), zone: x.zone, address: t(x.text), name: t(x.name || C.name), phone: x.phone || C.phone, rider: x.rider || '' } : { name: t(C.name), phone: C.phone }); }
  }
  const remember = () => keep('customer', { name: C.name, phone: C.phone, email: C.email, addresses: C.addresses });

  /* ---------- Without an account ---------- */
  const link = (to, text) => `<a href="#${to}">${text}</a>`;
  const reasons = () => `<aside class="why"><h2>${tt('why')}</h2><ul>${[
    ['pin', { en: 'Your addresses are ready at checkout', bn: 'চেকআউটে ঠিকানা তৈরি থাকে' }], ['bag', { en: 'You see all orders and bookings in one place', bn: 'সব অর্ডার ও বুকিং এক জায়গায়' }],
    ['cash', { en: 'You can use coupons and credit', bn: 'কুপন ও ক্রেডিট ব্যবহার করা যায়' }], ['star', { en: 'You can rate what you ordered', bn: 'যা অর্ডার করেছেন তার রিভিউ দেওয়া যায়' }],
  ].map(([i, x]) => `<li>${icon(i)}${t(x)}</li>`).join('')}</ul><p class="soft">${tt('guest')}</p></aside>`;
  const door = {
    signin: () => `<h1>${tt('signin')}</h1><form data-form="signin" novalidate>${errors.all ? `<p class="error box" role="alert">${t(errors.all)}</p>` : ''}${field('login', tt('login'), { auto: 'username' })}${secret('password', tt('password'))}
      <div class="line"><label class="tick"><input type="checkbox" checked><span>${tt('stay')}</span></label>${link('forgot', tt('forgot'))}</div><button class="btn">${tt('signin')}</button></form><p class="other">${tt('newHere')} ${link('register', tt('register'))}</p>`,
    register: () => `<h1>${tt('register')}</h1><form data-form="register" novalidate>${field('name', t(words.name), { auto: 'name' })}${phone()}${email()}${secret('password', tt('password'), { more: tt('eight'), auto: 'new-password' })}
      <p class="soft small">${t({ en: 'How we use your details:', bn: 'আপনার তথ্য যেভাবে ব্যবহার করি:' })} <a ${go('text', 'privacy')}>${t(D.texts[1])}</a></p><button class="btn">${tt('register')}</button></form><p class="other">${tt('have')} ${link('signin', tt('signin'))}</p>`,
    forgot: () => (mailed ? `<div role="status"><h1>${tt('sent')}</h1><p>${tt('sentLine')}</p></div><p class="other">${link('reset', tt('fromMail'))}</p><p class="other">${link('signin', tt('back'))}</p>`
      : `<h1>${tt('forgot')}</h1><p>${tt('forgotLine')}</p><form data-form="forgot" novalidate>${email()}<button class="btn">${tt('sendLink')}</button></form><p class="other">${link('signin', tt('back'))}</p>`),
    reset: () => `<h1>${tt('reset')}</h1><form data-form="reset" novalidate>${secret('password', tt('reset'), { more: tt('eight'), auto: 'new-password' })}<button class="btn">${tt('save')}</button></form>`,
  };
  const outside = () => (gone ? `<div class="nothing"><b>${t({ en: 'Your account is deleted', bn: 'আপনার অ্যাকাউন্ট মুছে গেছে' })}</b>${t({ en: 'Thank you for being with us. You can sign up again at any time.', bn: 'সাথে থাকার জন্য ধন্যবাদ। চাইলে আবার অ্যাকাউন্ট খুলতে পারবেন।' })}<p><a class="btn" ${go('home')}>${t(Site.W.home)}</a></p></div>`
    : `<div class="doors"><div class="door"><p class="tip demo-note">${icon('lock')}${tt('demo')}</p>${door[at()]()}</div>${reasons()}</div>`);

  /* ---------- The account ---------- */
  const tag = (x) => { const s = Mine.state(x); return `<span class="state ${s.cls}">${t(s)}</span>`; };
  const row = (href, pic, title, line, x) => `<li><a class="mine" href="${href}"><div class="pic">${pic}</div><div><h3>${title}</h3><p>${line}</p></div><div class="end">${tag(x)}<b>${x.total === 0 ? '' : money(x.sums ? x.sums.total : x.total)}</b></div></a></li>`;
  const empty = (text, to, label) => `<div class="nothing"><b>${t(text)}</b><p><a class="btn" ${go(to)}>${t(label)}</a></p></div>`;
  const pic = (x) => (x.id[0] === 'f' ? Art.food(x.art, { view: '62 12 276 276' }) : Art.grocery(x.art));
  const orderRow = (o) => row(o.id ? `order.html?id=${o.id}` : 'order.html', pic(Shop.find(o.lines[0].id)), o.lines.map((l) => `${num(l.qty)} × ${t(Shop.find(l.id))}`).join(', '), `${t({ en: 'Order', bn: 'অর্ডার' })} ${Mine.number(o.no)} · ${Days.show(o.day || Days.today())}`, o);
  function bookingRow(b) {
    const trip = b.kind === 'tour' && (Trip.tour(b.tour) || Trip.plan(b.plan)), m = b.kind === 'parlor' && Visit.of(b);
    const name = b.kind === 'room' ? b.rooms.map((id) => t(Stay.room(id))).join(', ') : trip ? t(trip) : [m.pack, ...m.one].filter(Boolean).map(t).join(', ');
    const when = b.kind === 'room' ? `${Days.show(b.from)} – ${Days.show(b.to)}` : Days.show(b.day) + (b.time ? `, ${Visit.clock(b.time)}` : '');
    return row(b.id ? `book.html?id=${b.id}` : 'book.html?sent=1', b.kind === 'room' ? Art.room(Stay.room(b.rooms[0]).n) : trip ? Art.place(Trip.place((trip.places || ['hardinge'])[0])?.art || 'hardinge') : Art.parlor(), name, `${t({ en: 'Booking', bn: 'বুকিং' })} ${Mine.number(b.no)} · ${when}`, b);
  }
  const select = () => `<div class="field ${errors.zone ? 'wrong' : ''}"><label for="f-zone">${t({ en: 'Area', bn: 'এলাকা' })}</label><select id="f-zone" name="zone" ${errors.zone ? 'aria-invalid="true" aria-describedby="e-zone"' : ''}><option value="">${t({ en: 'Choose your area', bn: 'এলাকা বাছুন' })}</option>${D.zones.map((z) => `<option value="${z.id}" ${F.zone === z.id ? 'selected' : ''}>${t(z)}</option>`).join('')}</select>${errors.zone ? `<p class="error" id="e-zone">${t(errors.zone)}</p>` : ''}</div>`;

  const part = {
    orders: () => `<ul class="list">${Mine.orders().map(orderRow).join('')}</ul><p class="soft small">${t({ en: 'Open a delivered order to rate it.', bn: 'রিভিউ দিতে পৌঁছে যাওয়া অর্ডার খুলুন।' })}</p>`,
    bookings: () => `<ul class="list">${Mine.bookings().map(bookingRow).join('')}</ul><p class="soft small">${t({ en: 'To change or cancel a booking, please phone us:', bn: 'বুকিং বদলাতে বা বাতিল করতে ফোন করুন:' })} ${t(D.business.phone)}</p>`,
    addresses: () => (edit !== null ? `<form data-form="address" novalidate>${field('label', t({ en: 'Name of the address', bn: 'ঠিকানার নাম' }), { more: t(words.opt), hint: t({ en: 'For example: Home', bn: 'যেমন: বাসা' }) })}
        <div class="two">${field('name', t({ en: 'Who receives it?', bn: 'কে নেবেন?' }), { auto: 'name' })}${phone()}</div>${select()}${field('address', t({ en: 'Address', bn: 'ঠিকানা' }), { big: true, hint: t({ en: 'House, road, landmark', bn: 'বাড়ি, রাস্তা, পরিচিত জায়গা' }) })}${field('rider', t({ en: 'Note for the rider', bn: 'রাইডারের জন্য নোট' }), { more: t(words.opt) })}
        <div class="buttons"><button class="btn">${tt('save')}</button><button type="button" class="btn line" data-do-my="stop">${tt('cancel')}</button></div></form>`
      : `${C.addresses.length ? `<ul class="cards">${C.addresses.map((a, i) => `<li class="address-card"><h3>${esc(t(a)) || t({ en: 'Address', bn: 'ঠিকানা' })}${i ? '' : ` <span class="state">${t({ en: 'First choice', bn: 'প্রথম পছন্দ' })}</span>`}</h3><p>${esc(t(a.text))}, ${t(D.zones.find((z) => z.id === a.zone))}</p><p class="soft">${esc(t(a.name || C.name))}, ${esc(a.phone || C.phone)}</p>
        <div class="acts"><button class="text-button" data-do-my="edit:${i}">${t({ en: 'Change', bn: 'বদলান' })}</button>${i ? `<button class="text-button" data-do-my="first:${i}">${t({ en: 'Make first choice', bn: 'প্রথম পছন্দ করুন' })}</button>` : ''}<button class="text-button ${sure === i ? 'bad' : ''}" data-do-my="remove:${i}">${t(sure === i ? { en: 'Yes, delete it', bn: 'হ্যাঁ, মুছুন' } : { en: 'Delete', bn: 'মুছুন' })}</button></div></li>`).join('')}</ul>` : `<p class="soft">${t({ en: 'No address saved yet.', bn: 'এখনো কোনো ঠিকানা নেই।' })}</p>`}<button class="btn line add" data-do-my="edit:new">${icon('plus')}${t({ en: 'Add an address', bn: 'ঠিকানা যোগ করুন' })}</button>`),
    credit: () => `<div class="balance"><small>${t({ en: 'You have', bn: 'আপনার আছে' })}</small><b>${money(C.credit)}</b></div><p>${t({ en: 'Credit is money we keep for your next orders, for example after a cancelled order.', bn: 'ক্রেডিট হলো পরের অর্ডারের জন্য রাখা টাকা, যেমন কোনো অর্ডার বাতিল হলে।' })}</p><p>${t({ en: 'At checkout, tick “Use my credit”.', bn: 'চেকআউটে “আমার ক্রেডিট ব্যবহার করুন” টিক দিন।' })}</p><p><a class="btn" ${go('restaurant')}>${t({ en: 'See the menu', bn: 'মেনু দেখুন' })}</a></p>`,
    details: () => `<form data-form="details" novalidate>${field('name', t(words.name), { auto: 'name' })}<div class="two">${phone()}${email()}</div><button class="btn">${tt('save')}</button></form>
      <section><h3>${t({ en: 'Language of our messages', bn: 'আমাদের মেসেজের ভাষা' })}</h3><div class="picks">${[['bn', 'বাংলা'], ['en', 'English']].map(([k, n]) => `<label class="pick"><input type="radio" name="locale" value="${k}" ${(keep('locale') || S.lang) === k ? 'checked' : ''}><span><b>${n}</b></span></label>`).join('')}</div></section>
      <section><h3>${t({ en: 'Offers on your phone', bn: 'ফোনে অফারের খবর' })}</h3><label class="pick"><input type="checkbox" name="offers" ${keep('offers') ? 'checked' : ''}><span><b>${t({ en: 'Yes, send me offers', bn: 'হ্যাঁ, অফার পাঠান' })}</b><small>${t({ en: 'They come through our app. News about your orders and bookings always comes.', bn: 'আমাদের অ্যাপে আসবে। অর্ডার ও বুকিংয়ের খবর সব সময় আসবে।' })}</small></span></label></section>
      <section><h3>${t({ en: 'Change the password', bn: 'পাসওয়ার্ড বদলান' })}</h3><form data-form="password" novalidate>${secret('old', t({ en: 'Password now', bn: 'এখনকার পাসওয়ার্ড' }))}${secret('password', tt('reset'), { more: tt('eight'), auto: 'new-password' })}<p class="soft small">${tt('demo')}</p><button class="btn line">${t({ en: 'Change the password', bn: 'পাসওয়ার্ড বদলান' })}</button></form></section>
      <section><a class="text-button bad" href="#delete">${tt('delete')}</a></section>`,
    delete: () => {
      const open = Mine.orders().some((o) => Mine.state(o).open), list = (title, xs) => `<div><h3>${t(title)}</h3><ul class="know">${xs.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>`;
      return `<p class="lead">${t({ en: 'This happens at once and cannot be undone.', bn: 'এটি সঙ্গে সঙ্গে হবে এবং ফেরানো যাবে না।' })}</p>${open ? `<p class="tip bad">${icon('bag')}${t({ en: 'You have an open order. It goes on, and we phone you about it.', bn: 'আপনার একটি অর্ডার চলছে। সেটি চলবে, আমরা ফোন করব।' })}</p>` : ''}
        <div class="two">${list({ en: 'We delete', bn: 'যা মুছে যাবে' }, [{ en: 'Name, mobile number and email', bn: 'নাম, মোবাইল নম্বর ও ইমেইল' }, { en: 'Password and saved addresses', bn: 'পাসওয়ার্ড ও সেভ করা ঠিকানা' }, { en: 'Your devices and messages', bn: 'আপনার ডিভাইস ও মেসেজ' }])}${list({ en: 'We keep', bn: 'যা থাকবে' }, [{ en: 'Past orders and bookings, with the details written on them', bn: 'আগের অর্ডার ও বুকিং, তাতে লেখা তথ্যসহ' }, { en: 'Messages you sent us', bn: 'আমাদের পাঠানো আপনার মেসেজ' }])}</div>
        <form data-form="delete" novalidate>${C.credit ? `<h3>${t({ en: `You still have ${money(C.credit)} credit. Where should we send it?`, bn: `আপনার ${money(C.credit)} ক্রেডিট আছে। কোথায় পাঠাব?` })}</h3><div class="picks">${[['bkash', 'bKash', 'বিকাশ'], ['nagad', 'Nagad', 'নগদ'], ['rocket', 'Rocket', 'রকেট'], ['no', 'I do not want it', 'লাগবে না']].map(([k, en, bn]) => `<label class="pick"><input type="radio" name="refund" value="${k}" ${F.refund === k ? 'checked' : ''}><span><b>${t({ en, bn })}</b></span></label>`).join('')}</div>${F.refund === 'no' ? '' : phone()}` : ''}
        ${secret('old', tt('password'))}<p class="soft small">${tt('demo')}</p><div class="buttons"><button class="btn danger">${tt('delete')}</button><a class="btn line" href="#details">${tt('cancel')}</a></div></form>`;
    },
  };
  function inside() {
    const a = at(), main = a === 'delete' ? 'details' : a;
    return `<div class="account"><div class="side-nav"><p class="hello"><b>${esc(t(C.name))}</b><span>${esc(C.phone)}</span></p><nav aria-label="${t(Site.W.account)}">${Object.entries(icons).map(([k, i]) => `<a href="#${k}" ${k === main ? 'aria-current="page"' : ''}>${icon(i)}${tt(k)}</a>`).join('')}</nav><button class="text-button" data-do-my="out">${tt('out')}</button></div>
      <div class="area area-${a}"><h1 tabindex="-1">${a === 'addresses' && edit !== null ? t(edit === 'new' ? { en: 'New address', bn: 'নতুন ঠিকানা' } : { en: 'Change the address', bn: 'ঠিকানা বদলান' }) : tt(a)}</h1>${part[a]()}</div></div>`;
  }
  const inner = () => (account() ? inside() : outside());
  const draw = () => { Form.redraw(document.getElementById('me'), inner); centre(); };
  // On a phone the chosen part of the menu is in view
  function centre() { const n = document.querySelector('.side-nav nav'), x = n?.querySelector('[aria-current]'); if (x) n.scrollLeft = x.offsetLeft - n.offsetLeft - 16; }
  function open(focus = true) { fresh(); draw(); scrollTo({ top: 0, behavior: 'instant' }); if (focus) { const h = document.querySelector('#me h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } } }
  const to = (hash) => { if (at() === hash && location.hash === '#' + hash) open(); else location.hash = hash; };
  function enter() { keep('account', true); gone = false; if (next) return (location.href = next); history.replaceState(null, '', '#orders'); open(); }

  /* ---------- What the forms do ---------- */
  const need = (...names) => names.forEach((n) => { if (!String(F[n]).trim()) errors[n] = T.none; });
  const long = () => { if (F.password.length < 8) errors.password = T.short; };
  const person = (...names) => { const e = Form.contact({ ...F, name: F.name || '' }); names.forEach((n) => { if (e[n]) errors[n] = e[n]; }); if (names.includes('email') && !F.email) errors.email = T.none; };
  const forms = {
    signin: [() => { need('login', 'password'); if (wrong && !Object.keys(errors).length) errors.all = T.wrong; }, enter],
    register: [() => { person('name', 'phone', 'email'); long(); }, () => { Object.assign(C, { name: F.name.trim(), phone: F.phone, email: F.email }); remember(); enter(); }],
    forgot: [() => person('email'), () => { mailed = true; draw(); }],
    reset: [long, () => { mailed = false; toast(T.saved); to('signin'); }],
    details: [() => person('name', 'phone', 'email'), () => { Object.assign(C, { name: F.name.trim(), phone: F.phone, email: F.email }); remember(); draw(); toast(T.saved); }],
    password: [() => { need('old'); long(); }, () => { fresh(); draw(); toast({ en: 'Saved. Your other devices are signed out.', bn: 'সেভ হয়েছে। অন্য ডিভাইসে সাইন আউট হয়েছে।' }); }],
    address: [() => { person('name', 'phone'); need('zone', 'address'); }, () => {
      const x = { zone: F.zone, en: F.label.trim(), bn: F.label.trim(), text: F.address.trim(), name: F.name.trim(), phone: F.phone, rider: F.rider.trim() };
      if (edit === 'new') C.addresses.push(x); else { const old = C.addresses[edit]; if (x.en === t(old)) Object.assign(x, { en: old.en, bn: old.bn }); C.addresses[edit] = x; }
      remember(); edit = null; open(); toast(T.saved);
    }],
    delete: [() => { if (C.credit && F.refund !== 'no') person('phone'); need('old'); }, () => { keep('account', false); keep('customer', null); gone = true; history.replaceState(null, '', '#signin'); open(false); }],
  };
  document.addEventListener('submit', (e) => {
    const name = e.target.dataset.form; if (!name) return;
    e.preventDefault(); errors = {}; forms[name][0]();
    if (Object.keys(errors).length) { draw(); return document.querySelector('#me [aria-invalid]')?.focus(); }
    forms[name][1]();
  });
  document.addEventListener('input', (e) => { const x = e.target; if (x.closest('#me') && x.name in F && !/radio|checkbox/.test(x.type)) { F[x.name] = x.value; Form.ok(errors, x); } });
  document.addEventListener('change', (e) => {
    const x = e.target; if (!x.closest('#me')) return;
    if (x.name === 'locale') { keep('locale', x.value); toast(T.saved); }
    if (x.name === 'offers') { keep('offers', x.checked); toast(T.saved); }
    if (x.name === 'refund') { F.refund = x.value; draw(); }
  });
  document.addEventListener('click', (e) => {
    const eye = e.target.closest('[data-eye]');
    if (eye) { const i = document.getElementById('f-' + eye.dataset.eye), on = i.type === 'password'; i.type = on ? 'text' : 'password'; eye.setAttribute('aria-pressed', on); return; }
    const b = e.target.closest('[data-do-my]'); if (!b) return;
    const [k, v] = b.dataset.doMy.split(':');
    if (k === 'out') { keep('account', false); history.replaceState(null, '', '#signin'); open(); toast({ en: 'You are signed out', bn: 'সাইন আউট হয়েছে' }); }
    if (k === 'edit') { edit = v === 'new' ? 'new' : +v; open(); }
    if (k === 'stop') { edit = null; open(); }
    if (k === 'first') { C.addresses.unshift(...C.addresses.splice(+v, 1)); remember(); sure = null; draw(); toast(T.saved); }
    if (k === 'remove') { if (sure !== +v) { sure = +v; draw(); return document.querySelector(`[data-do-my="remove:${v}"]`).focus(); } C.addresses.splice(+v, 1); remember(); sure = null; draw(); document.querySelector('.add').focus(); }
  });
  addEventListener('hashchange', () => { edit = null; gone = false; if (at() !== 'forgot') mailed = false; open(); });

  fresh();
  Site.start({
    id: 'account', make: () => `<div class="wrap" id="me">${inner()}</div>`, after: centre,
    demo: (x) => `<fieldset><legend>Customer</legend>${x(!account(), 'account:no', 'Guest')}${x(account(), 'account:yes', 'Signed in')}</fieldset>${account() ? '' : `<fieldset><legend>Signing in</legend>${x(!wrong, 'wrong:no', 'Works')}${x(wrong, 'wrong:yes', 'Wrong password')}</fieldset>`}`,
    onDemo(k, v) { if (k === 'account') { keep('account', v === 'yes'); gone = false; edit = null; fresh(); } if (k === 'wrong') wrong = v === 'yes'; },
  });
})();
