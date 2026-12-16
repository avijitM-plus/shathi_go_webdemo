/* Checkout of one part of the cart: checkout.html?part=food or ?part=grocery */
(function () {
  const { S, D, W, t, num, money, icon, go, url, keep, toggle } = Site;
  const part = url.get('part') === 'grocery' ? 'grocery' : 'food';
  const R = D.rules, account = () => keep('account') === true;
  const T = {
    title: part === 'food' ? { en: 'Order your food', bn: 'খাবার অর্ডার করুন' } : { en: 'Order your groceries', bn: 'গ্রোসারি অর্ডার করুন' },
    how: { en: 'How do you want it?', bn: 'কীভাবে নেবেন?' }, delivery: { en: 'Delivery', bn: 'ডেলিভারি' }, deliveryLine: { en: 'We bring it to you', bn: 'আমরা পৌঁছে দেব' },
    pickup: { en: 'Pick up', bn: 'নিজে নেব' }, pickupLine: D.business.place,
    where: { en: 'Where to?', bn: 'কোথায় পাঠাব?' }, area: { en: 'Area', bn: 'এলাকা' }, chooseArea: { en: 'Choose your area', bn: 'আপনার এলাকা বেছে নিন' },
    address: { en: 'Address', bn: 'ঠিকানা' }, addressHint: { en: 'House, road, village', bn: 'বাড়ি, রাস্তা, গ্রাম' }, other: { en: 'Another address', bn: 'অন্য ঠিকানা' },
    rider: { en: 'Note for the rider', bn: 'রাইডারের জন্য নোট' }, riderHint: { en: 'For example: call at the gate', bn: 'যেমন: গেটে এসে ফোন দিন' },
    who: { en: 'Who gets it?', bn: 'কে নেবেন?' }, emailLine: { en: 'We send you the order and a link to follow it.', bn: 'অর্ডারের তথ্য ও দেখার লিংক পাঠাব।' },
    signinLine: { en: 'Have an account? Use your saved address, coupons and credit.', bn: 'অ্যাকাউন্ট আছে? সেভ করা ঠিকানা, কুপন ও ক্রেডিট ব্যবহার করুন।' },
    pay: { en: 'How do you pay?', bn: 'কীভাবে টাকা দেবেন?' }, cash: { en: 'Cash', bn: 'নগদ' }, cashLine: { en: 'Pay the rider when the order arrives', bn: 'অর্ডার পেলে রাইডারকে দিন' }, cashPickup: { en: 'Pay when you collect it', bn: 'নেওয়ার সময় দিন' },
    online: { en: 'Pay online', bn: 'অনলাইনে দিন' }, onlineLine: { en: 'bKash, Nagad, card and others, on the secure page of SSLCommerz', bn: 'বিকাশ, নগদ, কার্ড ও অন্যান্য, SSLCommerz-এর নিরাপদ পেজে' },
    credit: { en: 'Use my credit', bn: 'আমার ক্রেডিট ব্যবহার করুন' }, have: { en: 'You have', bn: 'আপনার আছে' },
    coupon: { en: 'Coupon', bn: 'কুপন' }, code: { en: 'Coupon code', bn: 'কুপন কোড' }, use: { en: 'Use', bn: 'ব্যবহার' }, remove: { en: 'Remove', bn: 'বাদ দিন' }, couponGuest: { en: 'Coupons work after you sign in.', bn: 'সাইন ইন করলে কুপন ব্যবহার করা যায়।' },
    order: { en: 'Your order', bn: 'আপনার অর্ডার' }, change: { en: 'Change', bn: 'বদলান' }, items: { en: 'Items', bn: 'আইটেম' }, saved: { en: 'Offers', bn: 'অফার' }, fee: { en: 'Delivery', bn: 'ডেলিভারি' }, free: { en: 'Free', bn: 'ফ্রি' }, feeLater: { en: 'choose your area', bn: 'এলাকা বাছুন' }, vat: { en: 'VAT', bn: 'ভ্যাট' }, total: { en: 'Total', bn: 'সর্বমোট' }, fromCredit: { en: 'From your credit', bn: 'ক্রেডিট থেকে' }, left: { en: 'Left to pay', bn: 'বাকি দিতে হবে' },
    place: { en: 'Place order', bn: 'অর্ডার করুন' }, call: { en: 'We confirm your order first. You can follow it on the next page.', bn: 'আগে আমরা অর্ডার নিশ্চিত করি। পরের পেজে অর্ডারের অবস্থা দেখতে পারবেন।' },
    empty: { en: 'There is nothing to order here', bn: 'এখানে অর্ডার করার কিছু নেই' }, toMenu: { en: 'See the menu', bn: 'মেনু দেখুন' },
    eArea: { en: 'Please choose your area.', bn: 'এলাকা বেছে নিন।' }, eAddress: { en: 'Please write your address.', bn: 'ঠিকানা লিখুন।' },
  };
  const tt = (k) => t(T[k]);
  const { esc } = Form;

  // What the customer filled in. Kept only until the page closes.
  const F = { type: 'delivery', zone: '', place: '0', address: '', rider: '', name: '', phone: '', email: '', pay: 'cash', credit: false, code: '', coupon: null };
  let errors = {}, couponError = '';
  const savedPlace = () => (account() && F.place !== 'new' ? D.customer.addresses[+F.place] : null);
  const zone = () => (F.type === 'pickup' ? null : D.zones.find((z) => z.id === (savedPlace() ? savedPlace().zone : F.zone)));

  /* The real website gets all these amounts from the server (POST /cart/quote) */
  function sums() {
    const lines = Shop.part(part), round = (n) => Math.round(n * 100) / 100;
    const goods = lines.reduce((n, l) => n + Shop.unit(l) * l.qty, 0), full = lines.reduce((n, l) => n + Shop.unit(l, true) * l.qty, 0);
    const z = zone(), free = goods >= R.freeFrom, fee = z ? (free ? 0 : z.fee) : 0;
    const coupon = account() && F.coupon && goods >= F.coupon.from ? Math.min(F.coupon.off, goods) : 0;
    const vat = round(((goods - coupon + fee) * R.vat[part]) / 100), total = round(goods - coupon + fee + vat);
    const credit = account() && F.credit ? Math.min(D.customer.credit, total) : 0;
    return { lines, goods, full, z, free, fee, coupon, vat, total, credit, due: round(total - credit), small: z && goods < z.min ? z.min - goods : 0, missing: F.type === 'delivery' && !free ? R.freeFrom - goods : 0 };
  }

  const pick = (name, value, title, line, ic) => `<label class="pick"><input type="radio" name="${name}" value="${value}" ${String(F[name]) === value ? 'checked' : ''}>${ic ? icon(ic) : ''}<span><b>${title}</b><small>${line}</small></span></label>`;
  const field = (name, label, o) => Form.field(F, errors, name, label, o);

  function zoneLine(z) {
    return `<p class="zone-line">${icon('truck')}${t({ en: `Delivery ${money(z.fee)}, about ${z.minutes} minutes after we confirm. Minimum order ${money(z.min)}.`, bn: `ডেলিভারি ${money(z.fee)}, নিশ্চিত করার পর প্রায় ${num(z.minutes)} মিনিট। সর্বনিম্ন অর্ডার ${money(z.min)}।` })}</p>`;
  }
  function where() {
    const typed = !savedPlace();
    return `<section class="step"><h2>${tt('where')}</h2>
      ${account() ? `<div class="picks one">${D.customer.addresses.map((a, i) => pick('place', String(i), Form.esc(t(a)) || tt('address'), `${Form.esc(t(a.text))}, ${t(D.zones.find((z) => z.id === a.zone))}`, i ? 'pin' : 'home')).join('')}${pick('place', 'new', tt('other'), tt('addressHint'), 'plus')}</div>` : ''}
      ${typed ? `<div class="field ${errors.zone ? 'wrong' : ''}"><label for="f-zone">${tt('area')}</label><select id="f-zone" name="zone" ${errors.zone ? 'aria-invalid="true" aria-describedby="e-zone"' : ''}><option value="">${tt('chooseArea')}</option>${D.zones.map((z) => `<option value="${z.id}" ${F.zone === z.id ? 'selected' : ''}>${t(z)}</option>`).join('')}</select>${errors.zone ? `<p class="error" id="e-zone">${tt('eArea')}</p>` : ''}</div>` : ''}
      ${zone() ? zoneLine(zone()) : ''}
      ${typed ? field('address', tt('address'), { hint: tt('addressHint'), big: true, auto: 'street-address' }) : ''}
      ${field('rider', tt('rider'), { hint: tt('riderHint'), more: t(Form.words.opt) })}</section>`;
  }
  function coupon() {
    if (!account()) return `<p class="soft small">${tt('couponGuest')} <a href="account.html?next=checkout.html?part=${part}">${t(Form.words.signin)}</a></p>`;
    if (F.coupon) return `<div class="coupon-on"><span><b>${F.coupon.code}</b> ${t(F.coupon)}</span><button type="button" data-coupon="">${tt('remove')}</button></div>`;
    return `<div class="coupon-row"><input name="code" value="${esc(F.code)}" aria-label="${tt('code')}" placeholder="${tt('code')}" autocomplete="off"><button type="button" class="btn line small" data-coupon="typed">${tt('use')}</button></div>${couponError ? `<p class="error" role="alert">${couponError}</p>` : ''}
      ${D.coupons.map((c) => `<button type="button" class="coupon-offer" data-coupon="${c.code}"><b>${c.code}</b><span>${t(c)}</span></button>`).join('')}`;
  }
  function summary(m) {
    const row = (a, b, cls = '') => `<div class="row ${cls}"><span>${a}</span><span>${b}</span></div>`;
    return `<aside class="summary"><div class="summary-head"><h2>${tt('order')}</h2><button type="button" data-do="cart">${tt('change')}</button></div>
      <ul>${m.lines.map((l) => `<li><span>${num(l.qty)} ×</span><div><b>${t(Shop.find(l.id))}</b>${Shop.details(l) ? `<p>${Shop.details(l)}</p>` : ''}</div><span>${money(Shop.unit(l) * l.qty)}</span></li>`).join('')}</ul>
      <div class="coupon"><h3>${tt('coupon')}</h3>${coupon()}</div>
      <div class="rows-sum">${row(tt('items'), money(m.full))}${m.full > m.goods ? row(tt('saved'), '− ' + money(m.full - m.goods), 'good') : ''}${m.coupon ? row(`${tt('coupon')} ${F.coupon.code}`, '− ' + money(m.coupon), 'good') : ''}${F.type === 'delivery' ? row(tt('fee'), m.z ? (m.fee ? money(m.fee) : tt('free')) : `<i>${tt('feeLater')}</i>`, m.z && !m.fee ? 'good' : '') : ''}${R.vat[part] ? row(`${tt('vat')} ${num(R.vat[part])}%`, money(m.vat)) : ''}
      ${row(tt('total'), money(m.total), 'all')}${m.credit ? row(tt('fromCredit'), '− ' + money(m.credit)) + row(tt('left'), money(m.due), 'all') : ''}</div>
      ${m.missing > 0 && !m.small ? `<p class="tip">${icon('truck')}${t({ en: `Add ${money(m.missing)} more for free delivery.`, bn: `আর ${money(m.missing)} যোগ করলে ডেলিভারি ফ্রি।` })}</p>` : ''}
      ${m.small ? `<p class="tip bad" role="alert">${t({ en: `The minimum order for ${t(m.z)} is ${money(m.z.min)}. Please add ${money(m.small)} more.`, bn: `${t(m.z)} এলাকায় সর্বনিম্ন অর্ডার ${money(m.z.min)}। আর ${money(m.small)} যোগ করুন।` })}</p>` : ''}
      <div class="place"><button class="btn" ${m.small || stopped() ? 'disabled' : ''}><span>${tt('place')}</span><span>${money(m.due)}</span></button></div><p class="soft small">${tt('call')}</p></aside>`;
  }
  const stopped = () => S.paused && part === 'food';

  function inner() {
    const low = (c) => t({ en: `This coupon works from ${money(c.from)}.`, bn: `এই কুপন ${money(c.from)} থেকে কাজ করে।` });
    if (F.coupon && sums().goods < F.coupon.from) { couponError = low(F.coupon); F.coupon = null; }
    const m = sums();
    if (!m.lines.length) return `<div class="nothing"><b>${tt('empty')}</b><p><a class="btn" ${go('restaurant')}>${tt('toMenu')}</a></p></div>`;
    return `<h1>${tt('title')}</h1>${stopped() ? `<div class="paused">${icon('clock')}<div><b>${t(D.paused.title)}</b>${t(D.paused.text)}</div></div>` : ''}
    <form class="checkout" novalidate><div class="steps">
      <section class="step"><h2>${tt('how')}</h2><div class="picks">${pick('type', 'delivery', tt('delivery'), tt('deliveryLine'), 'truck')}${pick('type', 'pickup', tt('pickup'), tt('pickupLine'), 'bag')}</div></section>
      ${F.type === 'delivery' ? where() : ''}
      <section class="step"><h2>${tt('who')}</h2>${account() ? '' : `<div class="signin"><span>${tt('signinLine')}</span><a class="btn line small" href="account.html?next=checkout.html?part=${part}">${t(Form.words.signin)}</a></div>`}
        <div class="two">${field('name', t(Form.words.name), { auto: 'name' })}${field('phone', t(Form.words.phone), { type: 'tel', mode: 'tel', auto: 'tel', hint: '01XXXXXXXXX' })}</div>${account() ? '' : field('email', t(Form.words.email), { type: 'email', auto: 'email', more: t(Form.words.opt) }) + `<p class="soft small under">${tt('emailLine')}</p>`}</section>
      <section class="step"><h2>${tt('pay')}</h2>${account() ? `<label class="pick credit"><input type="checkbox" name="credit" ${F.credit ? 'checked' : ''}><span><b>${tt('credit')}</b><small>${tt('have')} ${money(D.customer.credit)}</small></span></label>` : ''}
        ${m.due || !m.credit ? `<div class="picks one">${pick('pay', 'cash', tt('cash'), tt(F.type === 'pickup' ? 'cashPickup' : 'cashLine'), 'cash')}${pick('pay', 'online', tt('online'), tt('onlineLine'), 'card')}</div>` : ''}</section>
    </div>${summary(m)}</form>`;
  }
  const draw = () => Form.redraw(document.getElementById('checkout'), inner);
  function fill() { Object.assign(F, account() ? { name: t(D.customer.name), phone: D.customer.phone, place: D.customer.addresses.length ? '0' : 'new' } : { name: '', phone: '', coupon: null, credit: false }); }
  fill();

  document.addEventListener('input', (e) => { const n = e.target.name; if (e.target.closest('.checkout') && n in F && !/radio|checkbox/.test(e.target.type) && n !== 'zone') { F[n] = e.target.value; Form.ok(errors, e.target); } });
  document.addEventListener('change', (e) => {
    const x = e.target; if (!x.closest('.checkout')) return;
    if (!/radio|checkbox|select-one/.test(x.type)) return;
    F[x.name] = x.type === 'checkbox' ? x.checked : x.value; delete errors[x.name]; draw();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-coupon]'); if (!b) return;
    const code = b.dataset.coupon === 'typed' ? F.code.trim().toUpperCase() : b.dataset.coupon;
    const c = D.coupons.find((x) => x.code === code); couponError = ''; F.coupon = null;
    if (c && sums().goods < c.from) couponError = t({ en: `This coupon works from ${money(c.from)}.`, bn: `এই কুপন ${money(c.from)} থেকে কাজ করে।` });
    else if (c) { F.coupon = c; F.code = ''; }
    else if (code || b.dataset.coupon) couponError = t({ en: 'This code does not work.', bn: 'এই কোড কাজ করছে না।' });
    draw();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.name === 'code') { e.preventDefault(); document.querySelector('[data-coupon=typed]').click(); } });
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('.checkout')) return;
    e.preventDefault(); const who = Form.contact(F); errors = {};
    if (F.type === 'delivery' && !savedPlace()) { if (!F.zone) errors.zone = T.eArea; if (!F.address.trim()) errors.address = T.eAddress; }
    Object.assign(errors, who);
    draw();
    if (Object.keys(errors).length) return document.querySelector('#checkout [aria-invalid]').focus();
    const m = sums(); if (m.small || stopped()) return;
    keep('order', { part, type: F.type, pay: m.due ? F.pay : 'credit', lines: m.lines, sums: { full: m.full, goods: m.goods, coupon: m.coupon, code: F.coupon?.code, fee: m.fee, vat: m.vat, total: m.total, credit: m.credit, due: m.due }, zone: m.z?.id, address: savedPlace() ? savedPlace().text : F.address, name: F.name, phone: F.phone, email: !!(account() || F.email), step: 0, paid: !m.due, day: new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' }), mine: account() });
    Shop.empty(part); location.href = 'order.html';
  });

  Site.start({
    id: 'checkout', section: part === 'food' ? 'restaurant' : 'grocery',
    make: () => `<div class="wrap" id="checkout">${inner()}</div>`,
    after() { if (stopped() && Shop.part(part).length) toggle('paused', true); },
    cart: () => document.getElementById('checkout') && draw(),
    demo: (b) => `<fieldset><legend>Customer</legend>${b(!account(), 'account:no', 'Guest')}${b(account(), 'account:yes', 'Signed in')}</fieldset>`,
    onDemo(k, v) { if (k === 'account') { keep('account', v === 'yes'); fill(); errors = {}; } },
  });
})();
