/* Products and the cart: cards, choosing size and extras, the cart itself.
   Same rules as the server: the discount is on the size, never on extras. */
(function () {
  const { S, D, W, t, num, money, icon, go, toast, toggle, keep } = Site;
  const find = (id) => D.foods.find((x) => x.id === id) || D.goods.find((x) => x.id === id);
  const isFood = (x) => x.id[0] === 'f';
  const most = (x) => x.stock || 99; // how many can be ordered

  Object.assign(W, {
    from: { en: 'from', bn: 'শুরু' }, pre: { en: 'Pre-order', bn: 'প্রি-অর্ডার' }, only: (n) => ({ en: `Only ${n} left`, bn: `আর মাত্র ${num(n)}টি আছে` }), notNow: { en: 'Not available', bn: 'এখন নেই' }, size: { en: 'Size', bn: 'সাইজ' }, pick: { en: 'choose one', bn: 'একটি বাছুন' },
    extras: { en: 'Extras', bn: 'বাড়তি' }, ifYouLike: { en: 'if you like', bn: 'চাইলে' }, note: { en: 'Note for the kitchen', bn: 'রান্নাঘরের জন্য নোট' }, noteHint: { en: 'For example: less spicy', bn: 'যেমন: ঝাল কম' },
    added: { en: 'Added to your cart', bn: 'কার্টে যোগ হয়েছে' }, yourCart: { en: 'Your cart', bn: 'আপনার কার্ট' }, empty: { en: 'Your cart is empty', bn: 'আপনার কার্ট খালি' }, emptyHint: { en: 'Press + on a food to begin.', bn: 'শুরু করতে খাবারের + চাপুন।' },
    food: { en: 'Food', bn: 'খাবার' }, total: { en: 'Subtotal', bn: 'মোট' }, checkout: { en: 'Go to checkout', bn: 'চেকআউটে যান' },
    foodDrop: { en: 'Comes together, freshly cooked.', bn: 'একসাথে আসবে, টাটকা রান্না।' }, goodsDrop: { en: 'Comes separately from your food.', bn: 'খাবার থেকে আলাদা আসবে।' },
    toFood: { en: 'Move to food', bn: 'খাবারে নিন' }, toGoods: { en: 'Move to grocery', bn: 'গ্রোসারিতে নিন' },
    fee: { en: 'Delivery fee and VAT come at checkout. The fee depends on your area.', bn: 'ডেলিভারি চার্জ ও ভ্যাট চেকআউটে যোগ হবে। চার্জ এলাকা অনুযায়ী।' },
    minutes: (n) => (S.lang === 'bn' ? `${num(n)} মিনিট` : `${n} min`), ok: { en: 'OK', bn: 'ঠিক আছে' },
  });

  /* ---------- Prices ---------- */
  const after = (x, p) => Math.round(p * (1 - (x.off || 0) / 100));
  const offText = (x) => (S.lang === 'bn' ? `${num(x.off)}% ${W.off.bn}` : `${x.off}% ${W.off.en}`);
  const from = (x) => (!x.sizes ? '' : `<span class="from">${t(W.from)}</span> `);
  const price = (x, p = x.price, size) => `<div class="price ${x.off ? 'offer' : ''}">${size ? '' : from(x)}${money(after(x, p))}${x.off ? ` <s>${money(p)}</s>` : ''}</div>`;

  /* ---------- Cart: one line for each food with the same size, extras and note ---------- */
  let lines = keep('lines') || [];
  const keyOf = (l) => [l.id, l.size || '', Object.entries(l.extras || {}).sort().map((e) => e.join('x')).join('+'), l.note || ''].join('|');
  const unit = (l, full) => { const x = find(l.id), s = x.sizes && x.sizes.find((z) => z.id === l.size), p = s ? s.price : x.price; return (full ? p : after(x, p)) + Object.entries(l.extras || {}).reduce((n, [e, q]) => n + x.extras.find((z) => z.id === e).price * q, 0); };
  const has = (id) => lines.filter((l) => l.id === id).reduce((n, l) => n + l.qty, 0);
  // A product that staff list in the restaurant too can go with the food or with the groceries. The customer moves it in the cart.
  // withFood says where it starts; "side" remembers what the customer chose.
  let side = keep('side') || {};
  const both = (x) => !isFood(x) && !!x.inMenu;
  const inFood = (x) => isFood(x) || (both(x) && side[x.id] ? side[x.id] === 'food' : !!x.withFood);
  const pausedFor = (x) => S.paused && inFood(x);

  // "food" also holds the groceries that travel with food
  const part = (name) => lines.filter((l) => inFood(find(l.id)) === (name === 'food'));
  const empty = (name) => { const gone = part(name); lines = lines.filter((l) => !gone.includes(l)); keep('lines', lines); };
  // Size, extras and note of a line
  function details(l) {
    const x = find(l.id), s = x.sizes?.find((z) => z.id === l.size);
    const more = [s && t(s), ...Object.entries(l.extras || {}).map(([e, q]) => `${q > 1 ? num(q) + ' × ' : ''}${t(x.extras.find((z) => z.id === e))}`)].filter(Boolean).join(', ');
    const note = (l.note || '').replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
    return more + (more && note ? '<br>' : '') + (note && `“${note}”`);
  }

  function put(line) {
    const x = find(line.id), room = most(x) - has(x.id);
    if (line.qty > room) { toast(W.only(most(x))); if (room < 1) return false; line.qty = room; put(line); return false; }
    const k = keyOf(line), same = lines.find((l) => keyOf(l) === k);
    if (same) same.qty += line.qty; else if (line.qty > 0) lines.push(line);
    lines = lines.filter((l) => l.qty > 0); update(); return true;
  }

  /* ---------- Plus button of a card ---------- */
  const name = (x) => t(x).replace(/"/g, '');
  function ctl(x) {
    const n = has(x.id);
    if (x.sizes) return `<button data-open="${x.id}" aria-label="${t(W.add)}: ${name(x)}">${icon('plus')}</button>${n ? `<span class="have">${num(n)}</span>` : ''}`;
    const plus = `<button data-add="${x.id}" aria-label="${t(W.add)}: ${name(x)}">${icon('plus')}</button>`;
    return n ? `<button data-less="${x.id}" aria-label="${t(W.less)}: ${name(x)}">${icon('minus')}</button><span>${num(n)}</span>${plus}` : plus;
  }
  const add = (x) => (x.gone || x.out ? '' : `<div class="add" data-ctl="${x.id}">${ctl(x)}</div>`);
  const label = (x) => (x.out ? `<span class="label grey">${t(W.notNow)}</span>` : x.gone ? `<span class="label grey">${t(W.gone)}</span>` : x.pre ? `<span class="label pre">${t(W.pre)}</span>` : x.off ? `<span class="label">${offText(x)}</span>` : '');
  const link = (x) => (isFood(x) ? go('food', x.id) : go('product', x.id));
  const rate = (x) => (x.rating ? `<span class="rate">${icon('star')}${num(x.rating[0])} <small>(${num(x.rating[1])})</small></span>` : '');

  const art = (x, o) => (isFood(x) ? Art.food(x.art, o) : Art.grocery(x.art, o));
  const card = (x) => `<article class="item ${x.gone || x.out ? 'off' : ''}"><a class="pic" ${link(x)} tabindex="-1" aria-hidden="true">${label(x)}${art(x)}</a><div class="text"><h3><a ${link(x)}>${t(x)}</a></h3><p>${t(x.line)}</p></div><div class="foot">${price(x)}${add(x)}</div></article>`;
  const square = (a) => ({ view: /burger|lassi|borhani|banana|fish/.test(a) ? '50 0 300 300' : '62 12 276 276' });
  const row = (x) => `<article class="row-item ${x.out || x.gone ? 'off' : ''}"><div><h3><a ${link(x)}>${t(x)}</a></h3><p>${t(x.line)}</p>${price(x)}${x.rating || x.minutes ? `<ul class="facts">${x.rating ? `<li>${rate(x)}</li>` : ''}${x.minutes ? `<li>${icon('clock')}${W.minutes(x.minutes)}</li>` : ''}</ul>` : ''}</div><div class="side"><div class="pic">${label(x)}${art(x, square(x.art))}</div>${add(x)}</div></article>`;

  /* ---------- Choosing size, extras, note and number. Used in the box and on the food page ---------- */
  const stepper = (n, attr, least = 0) => `<div class="stepper ${n || least ? '' : 'none'}" ${attr} data-n="${n}" data-least="${least}"><button type="button" data-step="-1" aria-label="${t(W.less)}">${icon('minus')}</button><span>${num(n)}</span><button type="button" data-step="1" aria-label="${t(W.add)}">${icon('plus')}</button></div>`;
  function chooser(x, top = '') {
    const sizes = !x.sizes ? '' : `<fieldset><legend>${t(W.size)} <small>${t(W.pick)}</small></legend>${x.sizes.map((s, i) => `<label class="size"><input type="radio" name="size-${top ? 'box' : 'page'}" value="${s.id}" ${i ? '' : 'checked'}><span>${t(s)}</span>${price(x, s.price, true)}</label>`).join('')}</fieldset>`;
    const extras = !x.extras ? '' : `<fieldset><legend>${t(W.extras)} <small>${t(W.ifYouLike)}</small></legend>${x.extras.map((e) => `<div class="extra"><span>${t(e)}</span><b>+ ${money(e.price)}</b>${stepper(0, `data-extra="${e.id}" role="group" aria-label="${t(e)}"`)}</div>`).join('')}</fieldset>`;
    const note = !isFood(x) ? '' : `<fieldset><legend>${t(W.note)} <small>${t(W.ifYouLike)}</small></legend><textarea maxlength="200" aria-label="${t(W.note)}" placeholder="${t(W.noteHint)}"></textarea></fieldset>`;
    return `<form class="choose" data-food="${x.id}"><div class="choose-body">${top}${sizes}${extras}${note}</div><div class="choose-foot">${stepper(1, 'data-many', 1)}<button class="btn"><span>${t(W.add)}</span><span data-price></span></button></div></form>`;
  }
  function read(form) {
    const extras = {};
    form.querySelectorAll('[data-extra]').forEach((e) => +e.dataset.n && (extras[e.dataset.extra] = +e.dataset.n));
    return { id: form.dataset.food, size: form.querySelector('.size input:checked')?.value, extras, note: form.querySelector('textarea')?.value.trim() || '', qty: +form.querySelector('[data-many]').dataset.n };
  }
  const count = (form) => { const l = read(form); form.querySelector('[data-price]').textContent = money(unit(l) * l.qty); };
  function openBox(id) {
    const x = find(id);
    document.getElementById('choose').innerHTML = `<div class="sheet-box" role="dialog" aria-modal="true" aria-label="${name(x)}"><button class="round close" data-do="close" aria-label="${t(W.close)}">${icon('close')}</button>${chooser(x, `<div class="choose-top"><div class="pic">${art(x, square(x.art))}</div><div><h2>${t(x)}</h2><p>${t(x.line)}</p></div></div>`)}</div>`;
    count(document.querySelector('#choose form')); toggle('choose', true); document.querySelector('#choose .size input')?.focus();
  }

  /* ---------- The cart ---------- */
  function cartHtml() {
    const box = (name, title, text) => {
      const list = part(name);
      if (!list.length) return '';
      const rows = list.map((l) => {
        return `<li class="cart-line"><b>${t(find(l.id))}</b>${stepper(l.qty, `data-line="${lines.indexOf(l)}"`)}${details(l) ? `<p>${details(l)}</p>` : ''}<div class="price">${money(unit(l) * l.qty)}</div>${both(find(l.id)) ? `<button class="move" data-move="${l.id}">${icon('swap')}${t(name === 'food' ? W.toGoods : W.toFood)}<span class="hide">: ${t(find(l.id))}</span></button>` : ''}</li>`;
      }).join('');
      return `<section class="bucket"><h3>${title}</h3><p>${t(text)}</p><ul>${rows}</ul><div class="sum"><span>${t(W.total)}</span><span>${money(list.reduce((n, l) => n + unit(l) * l.qty, 0))}</span></div><a class="btn" ${go('checkout', name)}>${t(W.checkout)}</a></section>`;
    };
    const cooked = box('food', t(W.food), W.foodDrop), goods = box('grocery', t(D.pages[1]), W.goodsDrop);
    const body = lines.length
      ? `<div class="cart-list">${(Site.section() === 'grocery' ? [goods, cooked] : [cooked, goods]).join('')}</div><p class="cart-note">${t(W.fee)}</p>`
      : `<div class="cart-empty"><div class="pic">${Art.food('biryani', square('biryani'))}</div><b>${t(W.empty)}</b><span>${t(W.emptyHint)}</span></div>`;
    return `<h2>${t(W.yourCart)}</h2>${body}`;
  }
  const bar = () => `<button class="cart-bar" data-do="cart"><i data-count></i><span>${t(W.viewCart)}</span><b data-sum></b></button>`;
  const layers = () => `<div class="sheet" id="choose"></div><div class="sheet side" id="cart"><div class="sheet-box" role="dialog" aria-modal="true" aria-label="${t(W.yourCart)}"><button class="round close" data-do="close" aria-label="${t(W.close)}">${icon('close')}</button><div class="cart" data-cart style="flex:1"></div></div></div>
    <div class="shade" id="paused"><div class="popup" role="dialog" aria-modal="true"><div class="pic">${Art.food('khichuri')}</div><div class="text"><h2>${t(D.paused.title)}</h2><p>${t(D.paused.text)}</p><button class="btn" data-do="close">${t(W.ok)}</button></div></div></div>`;

  function update() {
    keep('lines', lines);
    Object.keys(side).forEach((id) => has(id) || delete side[id]); keep('side', side);
    const n = lines.reduce((k, l) => k + l.qty, 0);
    document.querySelectorAll('[data-count]').forEach((e) => (e.textContent = n ? num(n) : ''));
    document.querySelectorAll('[data-sum]').forEach((e) => (e.textContent = money(lines.reduce((k, l) => k + unit(l) * l.qty, 0))));
    document.querySelectorAll('[data-cart]').forEach((e) => (e.innerHTML = cartHtml()));
    document.querySelector('.cart-bar')?.classList.toggle('on', n > 0);
    document.querySelectorAll('[data-ctl]').forEach((e) => {
      const x = find(e.dataset.ctl), had = e.contains(document.activeElement);
      e.innerHTML = ctl(x); e.classList.toggle('many', !x.sizes && has(x.id) > 0);
      if (had) e.querySelector('[data-add], [data-open]').focus({ preventScroll: true });
    });
    document.querySelectorAll('.choose').forEach(count);
    Site.changed();
  }

  function click(c, e) {
    let el;
    const stop = (x) => pausedFor(x) && (toggle('paused', true), true);
    if ((el = c('[data-add]'))) { const x = find(el.dataset.add); return stop(x) || (put({ id: x.id, qty: 1 }), true); }
    if ((el = c('[data-move]'))) {
      const x = find(el.dataset.move), to = inFood(x) ? 'grocery' : 'food', box = el.closest('[data-cart]');
      if (to === 'food' && S.paused) return toggle('paused', true), true;
      side[x.id] = to; update(); toast(to === 'food' ? { en: `${x.en} now comes with your food`, bn: `${x.bn} এখন খাবারের সাথে আসবে` } : { en: `${x.en} now comes with your groceries`, bn: `${x.bn} এখন গ্রোসারির সাথে আসবে` });
      const b = box.querySelector(`[data-move="${x.id}"]`); b.focus({ preventScroll: true }); b.closest('li').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); b.closest('li').classList.add('moved');
      return true;
    }
    if ((el = c('[data-less]'))) { const l = [...lines].reverse().find((z) => z.id === el.dataset.less); l.qty -= 1; lines = lines.filter((z) => z.qty > 0); update(); return true; }
    if ((el = c('[data-open]'))) { const x = find(el.dataset.open); return stop(x) || (openBox(x.id), true); }
    if ((el = c('[data-step]'))) {
      const s = el.parentNode, by = +el.dataset.step;
      if (s.dataset.line) { const l = lines[+s.dataset.line], x = find(l.id); if (by > 0 && has(x.id) >= most(x)) return toast(W.only(most(x))), true; l.qty += by; lines = lines.filter((z) => z.qty > 0); update(); return true; }
      const n = Math.min(s.dataset.extra ? 10 : 99, Math.max(+s.dataset.least, +s.dataset.n + by));
      s.dataset.n = n; s.querySelector('span').textContent = num(n); s.classList.toggle('none', !n); count(s.closest('form')); return true;
    }
    return false;
  }
  document.addEventListener('change', (e) => { const f = e.target.closest('.choose'); if (f) count(f); });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('.choose'); if (!f) return;
    e.preventDefault();
    if (pausedFor(find(f.dataset.food))) return toggle('paused', true);
    const ok = put(read(f)); if (f.closest('.sheet')) toggle('choose', false); if (ok) toast(W.added);
  });

  window.Shop = { find, food: card, good: card, row, price, rate, label, offText, chooser, bar, layers, update, click, isFood, inFood, both, part, empty, details, unit, art };
})();
