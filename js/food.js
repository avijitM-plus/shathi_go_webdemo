/* The page of one food or one grocery product: food.html?id=f1, product.html?id=g1 */
(function () {
  const { D, W, t, num, money, icon, go, url } = Site, { find, food, chooser, label, offText, rate, isFood, art } = Shop;
  const x = find(url.get('id')) || D.foods[0], cooked = isFood(x), section = cooked ? 'restaurant' : 'grocery';
  const group = (cooked ? D.menu : D.shop).find((g) => g.id === x.cat);
  // Several photos: here the same drawing from different distances
  const views = ['0 0 400 300', '110 70 190 142', '40 60 190 142'];
  let photo = 0;

  const stars = (n) => `<div class="score-line" role="img" aria-label="${num(n)} / ${num(5)}">${[1, 2, 3, 4, 5].map((i) => icon('star').replace('class="icon"', `class="icon ${i <= Math.round(n) ? '' : 'empty'}"`)).join('')}</div>`;
  const reviews = () => !x.rating ? '' : `<section class="section wrap reviews"><div><h2>${t({ en: 'What customers say', bn: 'গ্রাহকরা যা বলেন' })}</h2><div class="score">${num(x.rating[0])}</div>${stars(x.rating[0])}<p class="soft">${t({ en: `${x.rating[1]} reviews. You can write one after you received it.`, bn: `${num(x.rating[1])}টি রিভিউ। হাতে পাওয়ার পর আপনিও লিখতে পারবেন।` })}</p></div>
    <div>${D.reviews.map((r) => `<article class="review"><b>${t(r)}</b>${stars(r.stars)}<p>${t(r.text)}</p>${r.reply ? `<div class="reply"><b>${t({ en: 'Answer from Shathi', bn: 'সাথীর উত্তর' })}</b>${t(r.reply)}</div>` : ''}</article>`).join('')}</div></section>`;

  const make = () => {
    const low = Math.round(x.price * (1 - (x.off || 0) / 100));
    const others = (cooked ? D.foods : D.goods).filter((f) => f.cat === x.cat && f.id !== x.id);
    return `<div class="wrap"><a class="back" ${go(section, x.cat)}>${icon('back')}${t(group)}</a>
      <div class="food-page"><div class="photos"><div class="pic big">${x.out || x.gone || x.pre ? label(x) : ''}<div id="photo">${art(x, { view: views[photo] })}</div></div><div class="thumbs">${views.map((v, i) => `<button class="${i === photo ? 'on' : ''}" data-photo="${i}" aria-label="${t(W.picture)} ${num(i + 1)}">${art(x, { view: v })}</button>`).join('')}</div></div>
      <div class="food-info"><h1>${t(x)}</h1><p>${t(x.line)}</p>
        ${x.rating || x.minutes ? `<ul class="facts">${x.rating ? `<li>${rate(x)}</li>` : ''}${x.minutes ? `<li>${icon('clock')}${t({ en: `${x.minutes} minutes to cook`, bn: `রান্নায় ${num(x.minutes)} মিনিট` })}</li>` : ''}</ul>` : ''}
        <div class="price ${x.off ? 'offer' : ''}">${x.sizes ? `<span class="from">${t(W.from)}</span>` : ''}${money(low)}${x.off ? `<s>${money(x.price)}</s><span class="label">${offText(x)}</span>` : ''}</div>
        ${cooked ? '' : `<ul class="notes">${x.stock ? `<li class="few">${icon('bag')}${t(W.only(x.stock))}</li>` : ''}${x.pre ? `<li>${icon('clock')}${t({ en: 'You can order it now. It comes as soon as we have it.', bn: 'এখনই অর্ডার করতে পারেন। আমাদের কাছে এলেই পাঠাব।' })}</li>` : ''}<li>${icon('truck')}${t(Shop.inFood(x) ? { en: 'Comes together with your food.', bn: 'খাবারের সাথে আসবে।' } : W.goodsDrop)}${Shop.both(x) ? ' ' + t({ en: 'You can change this in the cart.', bn: 'কার্টে এটা বদলাতে পারবেন।' }) : ''}</li></ul>${x.about ? `<p class="about">${t(x.about)}</p>` : ''}`}
        ${x.gone ? `<div class="paused"><div><b>${t(W.gone)}</b>${t({ en: 'You can order it again when new stock comes.', bn: 'নতুন স্টক এলে আবার অর্ডার করতে পারবেন।' })}</div></div>` : x.out ? `<div class="paused"><div><b>${t(W.notNow)}</b>${t({ en: 'Please choose another food today.', bn: 'আজ অন্য খাবার বেছে নিন।' })}</div></div>` : chooser(x)}</div></div></div>
      ${reviews()}
      ${others.length ? `<section class="section wrap"><div class="section-head"><h2>${t({ en: 'More from this group', bn: 'এই ধরনের আরও' })}</h2></div><div class="rail stars-rail">${others.map(food).join('')}</div></section>` : ''}`;
  };

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-photo]'); if (!b) return;
    photo = +b.dataset.photo;
    document.getElementById('photo').innerHTML = art(x, { view: views[photo] });
    document.querySelectorAll('[data-photo]').forEach((o) => o.classList.toggle('on', o === b));
  });
  Site.start({ id: 'food', section, make });
})();
