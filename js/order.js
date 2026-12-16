/* The page of one order: shown after ordering, and opened again with the private link */
(function () {
  const { D, t, num, money, icon, go, keep, toggle, toast } = Site;
  let o = Mine.order(Site.url.get('id')) || keep('order');
  const account = () => keep('account') === true;
  const save = () => { if (!o.id) keep('order', o); Site.render(); };

  /* Stars and a comment for each product. Only the customer with the account, after the order arrived. PUT /me/orders/{token}/reviews */
  const R = {}; let rated = false;
  const told = { en: ['', 'Bad', 'Not so good', 'All right', 'Good', 'Very good'], bn: ['', 'খারাপ', 'তেমন ভালো নয়', 'চলে', 'ভালো', 'খুব ভালো'] };
  function review() {
    if (!account()) return '';
    const list = [...new Set(o.lines.map((l) => l.id))].map(Shop.find);
    if (rated) return `<section class="give-review" role="status"><h2>${t({ en: 'Thank you for your review', bn: 'রিভিউয়ের জন্য ধন্যবাদ' })}</h2><p>${t({ en: 'We read it first. Then others can see it.', bn: 'আগে আমরা পড়ব। তারপর অন্যরা দেখতে পাবে।' })}</p><button class="text-button" data-rate="again">${t({ en: 'Change it', bn: 'বদলান' })}</button></section>`;
    return `<section class="give-review"><h2>${t({ en: 'How was it?', bn: 'কেমন লাগল?' })}</h2><ul>${list.map((x) => {
      const r = R[x.id] || { stars: 0, text: '' };
      return `<li><b id="r-${x.id}">${t(x)}</b><div class="star-row" role="group" aria-labelledby="r-${x.id}">${[1, 2, 3, 4, 5].map((n) => `<button class="${n <= r.stars ? 'on' : ''}" data-rate="${x.id}:${n}" aria-pressed="${n === r.stars}" aria-label="${num(n)}: ${t({ en: told.en[n], bn: told.bn[n] })}">${icon('star')}</button>`).join('')}<span>${t({ en: told.en[r.stars], bn: told.bn[r.stars] })}</span></div>${r.stars ? `<textarea data-words="${x.id}" rows="2" maxlength="1000" aria-label="${t({ en: 'Your comment', bn: 'আপনার কথা' })}: ${t(x)}" placeholder="${t({ en: 'What should others know? You can leave it empty.', bn: 'অন্যদের কী জানাবেন? খালিও রাখতে পারেন।' })}">${r.text.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`)}</textarea>` : ''}</li>`;
    }).join('')}</ul>${Object.keys(R).length ? `<button class="btn" data-rate="send">${t({ en: 'Send review', bn: 'রিভিউ পাঠান' })}</button>` : ''}</section>`;
  }
  document.addEventListener('input', (e) => { const x = e.target.dataset?.words; if (x) R[x].text = e.target.value; });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rate]'); if (!b) return;
    const [id, n] = b.dataset.rate.split(':');
    if (id === 'send') rated = true; else if (id === 'again') rated = false; else R[id] = { text: '', ...R[id], stars: +n };
    Site.render(); document.querySelector(n ? `[data-rate="${id}:${n}"]` : '.give-review button').focus({ preventScroll: true });
  });

  const steps = () => [
    { id: 'placed', en: 'Order received', bn: 'অর্ডার পেয়েছি', big: { en: 'We have your order', bn: 'আপনার অর্ডার পেয়েছি' }, line: { en: 'We look at it now and confirm it.', bn: 'আমরা দেখে নিশ্চিত করছি।' } },
    { id: 'confirmed', en: 'Confirmed', bn: 'নিশ্চিত হয়েছে', big: { en: 'Your order is confirmed', bn: 'আপনার অর্ডার নিশ্চিত' }, line: { en: 'We start in a moment.', bn: 'একটু পরেই কাজ শুরু হবে।' } },
    o.part === 'food' ? { id: 'preparing', en: 'Cooking', bn: 'রান্না হচ্ছে', big: { en: 'We are cooking', bn: 'রান্না হচ্ছে' }, line: { en: 'Your food is made fresh.', bn: 'আপনার খাবার টাটকা তৈরি হচ্ছে।' } }
      : { id: 'preparing', en: 'Packing', bn: 'প্যাক হচ্ছে', big: { en: 'We are packing', bn: 'প্যাক করা হচ্ছে' }, line: { en: 'Your groceries are put together.', bn: 'আপনার গ্রোসারি গোছানো হচ্ছে।' } },
    { id: 'ready', en: 'Ready', bn: 'তৈরি', big: { en: 'Your order is ready', bn: 'আপনার অর্ডার তৈরি' }, line: o.type === 'pickup' ? { en: 'You can collect it now.', bn: 'এখন নিয়ে যেতে পারেন।' } : { en: 'The rider takes it soon.', bn: 'রাইডার এখনই নেবেন।' } },
    ...(o.type === 'pickup' ? [] : [{ id: 'way', en: 'On the way', bn: 'পথে আছে', big: { en: 'Your order is on the way', bn: 'আপনার অর্ডার পথে' }, line: { en: 'Please keep your phone near you.', bn: 'ফোন কাছে রাখুন।' } }]),
    { id: 'done', en: o.type === 'pickup' ? 'Collected' : 'Delivered', bn: o.type === 'pickup' ? 'নেওয়া হয়েছে' : 'পৌঁছে গেছে', big: { en: 'Enjoy!', bn: 'উপভোগ করুন!' }, line: { en: 'Thank you for ordering from Shathi.', bn: 'সাথী থেকে অর্ডার করার জন্য ধন্যবাদ।' } },
  ];

  function payment(now) {
    const s = o.sums;
    if (o.paid) return `<div class="pay-box ok">${icon('check')}<div><b>${t({ en: 'Paid', bn: 'টাকা দেওয়া হয়েছে' })}</b><span>${money(s.total)}</span></div></div>`;
    if (o.pay === 'online') return `<div class="pay-box"><div><b>${t({ en: `${money(s.due)} to pay`, bn: `${money(s.due)} দিতে হবে` })}</b><span>${t({ en: 'Please pay within 30 minutes. After that the order is cancelled by itself.', bn: '৩০ মিনিটের মধ্যে দিন। এরপর অর্ডার নিজে থেকেই বাতিল হবে।' })}</span><div class="buttons"><button class="btn" data-order="pay">${t({ en: 'Pay now', bn: 'এখন টাকা দিন' })}</button><button class="btn line" data-order="cash">${t({ en: 'Pay in cash instead', bn: 'নগদে দেব' })}</button></div></div></div>`;
    if (now.id === 'done') return '';
    return `<div class="pay-box">${icon('cash')}<div><b>${t({ en: `${money(s.due)} in cash`, bn: `নগদ ${money(s.due)}` })}</b><span>${o.type === 'pickup' ? t({ en: 'Pay when you collect it.', bn: 'নেওয়ার সময় দিন।' }) : t({ en: 'Pay the rider when the order arrives.', bn: 'অর্ডার পেলে রাইডারকে দিন।' })}</span></div></div>`;
  }

  function make() {
    if (!o) return `<div class="wrap"><div class="nothing"><b>${t({ en: 'No order yet', bn: 'এখনো কোনো অর্ডার নেই' })}</b><p><a class="btn" ${go('restaurant')}>${t({ en: 'See the menu', bn: 'মেনু দেখুন' })}</a></p></div></div>`;
    const list = steps(), now = list[Math.min(o.step, list.length - 1)], s = o.sums, z = D.zones.find((x) => x.id === o.zone);
    const row = (a, b, cls = '') => `<div class="row ${cls}"><span>${a}</span><span>${b}</span></div>`;
    const esc = (x) => t(x).replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
    const rest = ['food', 'grocery'].find((p) => Shop.part(p).length);
    return `${account() ? `<div class="wrap"><a class="back" ${go('account', 'orders')}>${icon('back')}${t({ en: 'All orders', bn: 'সব অর্ডার' })}</a></div>` : ''}<div class="wrap order-page"><div class="order-main">
      <p class="soft">${t({ en: 'Order', bn: 'অর্ডার' })} ${Mine.number(o.no || 1001)}${o.id ? ` · ${Days.show(o.day)}` : ''}</p><h1>${o.cancelled ? t({ en: 'This order is cancelled', bn: 'এই অর্ডার বাতিল হয়েছে' }) : o.cancel ? t({ en: 'You asked to cancel', bn: 'আপনি বাতিল করতে চেয়েছেন' }) : t(now.big)}</h1>
      <p class="lead">${o.cancelled ? t({ en: 'Reason: here stands what staff wrote.', bn: 'কারণ: এখানে স্টাফের লেখা থাকবে।' }) : o.cancel ? t({ en: 'We look at it and phone you.', bn: 'আমরা দেখে আপনাকে ফোন করব।' }) : t(now.line)}${z && o.step < 3 && !o.cancel && !o.cancelled ? ' ' + t({ en: `Delivery takes about ${z.minutes} minutes after we confirm.`, bn: `নিশ্চিত করার পর ডেলিভারিতে প্রায় ${num(z.minutes)} মিনিট লাগে।` }) : ''}</p>
      ${o.cancelled ? '' : payment(now)}
      ${now.id === 'way' && !o.cancelled ? `<div class="pay-box">${icon('truck')}<div><b>${t({ en: 'Your rider: sample name', bn: 'আপনার রাইডার: নমুনা নাম' })}</b><span>${t(D.business.phone)}</span></div></div>` : ''}
      ${o.cancelled ? '' : `<ol class="track">${list.map((x, i) => `<li class="${i < o.step || now.id === 'done' ? 'past' : i === o.step ? 'now' : ''}" ${i === o.step ? 'aria-current="step"' : ''}><i>${i < o.step || now.id === 'done' ? icon('check') : ''}</i>${t(x)}</li>`).join('')}</ol>`}${now.id === 'done' && !o.cancelled ? review() : ''}
      ${o.step < 2 && !o.cancel && !o.cancelled ? `<button class="text-button" data-order="cancel">${t({ en: 'Ask to cancel this order', bn: 'অর্ডার বাতিলের অনুরোধ করুন' })}</button>` : ''}
      ${rest && !o.id ? `<div class="signin"><span>${rest === 'food' ? t({ en: 'You still have food in your cart.', bn: 'আপনার কার্টে এখনো খাবার আছে।' }) : t({ en: 'You still have groceries in your cart.', bn: 'আপনার কার্টে এখনো গ্রোসারি আছে।' })}</span><a class="btn small" ${go('checkout', rest)}>${t({ en: 'Order them too', bn: 'এগুলোও অর্ডার করুন' })}</a></div>` : ''}
      <p class="soft small">${t({ en: 'Keep the link of this page to see your order again.', bn: 'অর্ডার আবার দেখতে এই পেজের লিংক রেখে দিন।' })}${o.email ? ' ' + t({ en: 'We also sent it by email.', bn: 'ইমেইলেও পাঠানো হয়েছে।' }) : ''}</p></div>
      <aside class="summary"><div class="summary-head"><h2>${t({ en: 'Your order', bn: 'আপনার অর্ডার' })}</h2></div><ul>${o.lines.map((l) => `<li><span>${num(l.qty)} ×</span><div><b>${t(Shop.find(l.id))}</b>${Shop.details(l) ? `<p>${Shop.details(l)}</p>` : ''}</div><span>${money(Shop.unit(l) * l.qty)}</span></li>`).join('')}</ul>
        <div class="rows-sum">${row(t({ en: 'Items', bn: 'আইটেম' }), money(s.full))}${s.full > s.goods ? row(t({ en: 'Offers', bn: 'অফার' }), '− ' + money(s.full - s.goods), 'good') : ''}${s.coupon ? row(`${t({ en: 'Coupon', bn: 'কুপন' })} ${s.code}`, '− ' + money(s.coupon), 'good') : ''}${o.type === 'delivery' ? row(t({ en: 'Delivery', bn: 'ডেলিভারি' }), s.fee ? money(s.fee) : t({ en: 'Free', bn: 'ফ্রি' })) : ''}${s.vat ? row(t({ en: 'VAT', bn: 'ভ্যাট' }), money(s.vat)) : ''}${row(t({ en: 'Total', bn: 'সর্বমোট' }), money(s.total), 'all')}${s.credit ? row(t({ en: 'From your credit', bn: 'ক্রেডিট থেকে' }), '− ' + money(s.credit)) : ''}</div>
        <div class="to"><b>${o.type === 'pickup' ? t({ en: 'You collect it at', bn: 'যেখান থেকে নেবেন' }) : t({ en: 'We bring it to', bn: 'যেখানে পৌঁছাবে' })}</b><p>${o.type === 'pickup' ? t(D.business.place) : `${esc(o.address)}, ${t(z)}`}</p><p>${esc(o.name)}, ${esc(o.phone)}</p></div></aside></div>
      <div class="shade" id="gateway"><div class="popup" role="dialog" aria-modal="true"><button class="round close" data-do="close" aria-label="Close">${icon('close')}</button><div class="text"><h2>${t({ en: 'Payment page', bn: 'পেমেন্ট পেজ' })}</h2><p>${t({ en: 'On the real website the page of SSLCommerz opens here, with bKash, Nagad, cards and banks. It does not belong to this design.', bn: 'আসল ওয়েবসাইটে এখানে SSLCommerz-এর পেজ খুলবে, যেখানে বিকাশ, নগদ, কার্ড ও ব্যাংক আছে। সেটি এই ডিজাইনের অংশ নয়।' })}</p><button class="btn" data-order="paid">${t({ en: 'Demo: go on as paid', bn: 'ডেমো: টাকা দেওয়া হয়েছে ধরে নিন' })}</button></div></div></div>`;
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-order]'); if (!b) return;
    const a = b.dataset.order;
    if (a === 'pay') return toggle('gateway', true);
    if (a === 'paid') { toggle('gateway', false); o.paid = true; }
    if (a === 'cash') o.pay = 'cash';
    if (a === 'cancel') { o.cancel = true; toast({ en: 'Your request was sent', bn: 'আপনার অনুরোধ পাঠানো হয়েছে' }); }
    save();
  });
  Site.start({
    id: 'order', section: '', make,
    demo: (b) => (o ? `<fieldset><legend>State of the order</legend>${steps().map((x, i) => b(i === o.step && !o.cancelled, 'step:' + i, x.en)).join('')}${b(!!o.cancelled, 'step:off', 'Cancelled')}</fieldset><fieldset><legend>Customer</legend>${b(!account(), 'account:no', 'Guest')}${b(account(), 'account:yes', 'Signed in')}</fieldset>` : ''),
    onDemo(k, v) { if (k === 'account') keep('account', v === 'yes'); if (k === 'step') { o.cancelled = v === 'off'; o.cancel = false; if (!o.cancelled) { o.step = +v; if (steps()[o.step].id === 'done') o.paid = true; } if (!o.id) keep('order', o); } },
  });
})();
