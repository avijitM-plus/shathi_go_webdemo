/* The home page */
(function () {
  const { D, t, go, more, hero } = Site, { food, good } = Shop;
  const page = (id) => D.pages.find((p) => p.id === id);
  const head = (title, text, link) => `<div class="section-head"><div><h2>${t(title)}</h2>${text ? `<p>${t(text)}</p>` : ''}</div>${link || ''}</div>`;
  const all = { en: 'See all', bn: 'সব দেখুন' };
  const pics = { restaurant: () => Art.food('biryani'), grocery: () => Art.grocery('rice'), resort: () => Art.room(1), parlor: () => Art.parlor(), kids: () => Art.wheel() };
  const call = { en: 'Choose a day and send your request. We phone you to confirm. You pay nothing online.', bn: 'দিন বেছে অনুরোধ পাঠান। আমরা ফোনে নিশ্চিত করব। অনলাইনে কোনো টাকা দিতে হবে না।' };

  const tile = (id, i) => `<a class="tile ${i ? '' : 'first'}" ${go(id)}><div class="pic">${pics[id]()}</div><div class="name"><h3>${t(id === 'restaurant' ? { en: 'Order food', bn: 'খাবার অর্ডার করুন' } : page(id))}</h3><p>${t(page(id).line)}</p></div></a>`;
  const offerCard = (pic, title, text, button, to, at) => `<article class="card"><div class="pic">${pic}</div><h3>${t(title)}</h3><p>${t(text)}</p><div class="row"><a class="btn small" ${go(to, at)}>${t(button)}</a></div></article>`;

  const make = () => `${hero(D.hero.home)}
    <section class="section wrap">${head({ en: 'What do you need today?', bn: 'আজ কী লাগবে?' })}<div class="tiles">${['restaurant', 'grocery', 'resort', 'parlor', 'kids'].map(tile).join('')}<a class="tile broad" ${go('explore')}><div class="pic">${Art.place('hardinge')}</div><div class="name"><h3>${t(page('explore'))}</h3><p>${t(page('explore').line)}</p></div></a></div></section>
    <section class="section wrap">${head({ en: 'Pick a dish', bn: 'কী খাবেন?' }, null, more({ en: 'Full menu', bn: 'পুরো মেনু' }, 'restaurant'))}<div class="rail cats">${D.categories.map((c) => `<a class="cat" ${go('restaurant', c.at)}><div class="pic">${Art.food(c.art, { view: c.art === 'lassi' ? '80 20 240 240' : '62 12 276 276' })}</div>${t(c)}</a>`).join('')}</div></section>
    <div class="field"><section class="wrap">${head({ en: 'On offer now', bn: 'এখন অফারে' }, null, more(all, 'restaurant'))}<div class="rail offers">${D.foods.filter((f) => f.off).slice(0, 4).map(food).join('')}</div></section></div>
    <section class="section wrap">${head({ en: 'From our kitchen', bn: 'আমাদের রান্নাঘর থেকে' }, null, more({ en: 'Full menu', bn: 'পুরো মেনু' }, 'restaurant'))}<div class="foods">${['f2', 'f4', 'f6', 'f5'].map((id) => food(D.foods.find((f) => f.id === id))).join('')}</div></section>
    <section class="section wrap">${head({ en: 'Groceries for home', bn: 'বাসার গ্রোসারি' }, null, more(all, 'grocery'))}<div class="rail goods">${['g1', 'g2', 'g3', 'g5', 'g8', 'g15'].map((id) => good(Shop.find(id))).join('')}</div></section>
    <section class="section wrap">${head({ en: 'Book a visit', bn: 'বুকিং করুন' }, call)}<div class="trio">
      ${offerCard(Art.room(0), { en: 'A room for the night', bn: 'রাত কাটানোর রুম' }, { en: 'From ৳1,800 per night', bn: 'প্রতি রাত ৳১,৮০০ থেকে' }, { en: 'Choose dates', bn: 'তারিখ বাছুন' }, 'resort')}
      ${offerCard(Art.parlor(), { en: 'Time at the parlor', bn: 'পার্লারে সময় নিন' }, { en: 'Single services or a package', bn: 'একক সার্ভিস বা প্যাকেজ' }, { en: 'Choose services', bn: 'সার্ভিস বাছুন' }, 'parlor')}
      ${offerCard(Art.place('kuthibari'), { en: 'A day trip in Kushtia', bn: 'কুষ্টিয়ায় এক দিনের ভ্রমণ' }, { en: 'The price depends on your group', bn: 'দাম দলের সংখ্যা অনুযায়ী' }, { en: 'See tours', bn: 'ট্যুর দেখুন' }, 'explore', 'packages')}</div></section>
    <section class="section wrap duo">
      <a class="wide" ${go('kids')}>${Art.wheel()}<div class="text"><h2>${t(page('kids'))}</h2><p>${t({ en: 'See every ride with its age and price before you come.', bn: 'আসার আগেই দেখুন কোন রাইডে কত বয়স ও দাম।' })}</p><span class="btn light">${t({ en: 'See the rides', bn: 'রাইড দেখুন' })}</span></div></a>
      <a class="wide" ${go('explore')}>${Art.river()}<div class="text"><h2>${t(page('explore'))}</h2><p>${t({ en: 'Bridges, Lalon and Tagore. Plan one, two or three days.', bn: 'সেতু, লালন আর রবীন্দ্রনাথ। এক, দুই বা তিন দিনের পরিকল্পনা।' })}</p><span class="btn light">${t({ en: 'Plan a trip', bn: 'ভ্রমণ সাজান' })}</span></div></a></section>`;

  Site.start({ id: 'home', make });
})();
