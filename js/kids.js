/* The Kids Zone: the rides with age and price, then the videos that staff post. There is no booking. */
(function () {
  const { D, t, num, money, icon, hero } = Site, K = D.kids;
  const T = {
    title: { en: 'Kids Zone', bn: 'কিডস জোন' }, come: { en: 'No booking needed. Just come by.', bn: 'বুকিং লাগে না। চলে আসুন।' }, rides: { en: 'Rides', bn: 'রাইড' },
    age: { en: 'How old is your child?', bn: 'আপনার বাচ্চার বয়স কত?' }, every: { en: 'All ages', bn: 'সব বয়স' }, videos: { en: 'Videos from the Kids Zone', bn: 'কিডস জোনের ভিডিও' }, free: { en: 'Free', bn: 'ফ্রি' },
    none: { en: 'No ride for this age yet.', bn: 'এই বয়সের জন্য এখনো রাইড নেই।' },
  };
  const tt = (k) => t(T[k]);
  let group = '';

  // From the youngest and oldest age that staff enter. Both are optional.
  const ages = ({ from, to }) => t(from && to ? { en: `${from} to ${to} years`, bn: `${num(from)} থেকে ${num(to)} বছর` } : from ? { en: `From ${from} years`, bn: `${num(from)} বছর থেকে` } : to ? { en: `Up to ${to} years`, bn: `${num(to)} বছর পর্যন্ত` } : T.every);
  const fits = (r) => { const g = K.ages.find((x) => x.id === group); return !g || ((r.from || 0) <= g.to && (r.to || 99) >= g.from); };
  const price = (r) => (r.price === null ? '' : `<div class="price">${r.price ? money(r.price) : tt('free')}</div>`);
  const first = (r) => Math.max(0, r.media.findIndex((m) => m.kind === 'clip')); // the card plays the first clip
  const count = (r) => { const v = r.media.filter((m) => m.kind !== 'photo').length; return v ? `<span class="many">${icon('play')}${t({ en: `${v} ${v === 1 ? 'video' : 'videos'}`, bn: `${num(v)}টি ভিডিও` })}</span>` : ''; };

  const card = (r) => `<article class="kid-ride"><button class="tile-media" data-view="ride:${r.id}" aria-label="${t(r)}: ${t({ en: 'photos and videos', bn: 'ছবি ও ভিডিও' })}">${Viewer.media(r.media[first(r)])}${count(r)}</button><div class="kid-text"><h3>${t(r)}</h3><p>${t(r.line)}</p><div class="kid-foot"><span class="age">${icon('people')}${ages(r)}</span>${price(r)}</div></div></article>`;
  const rides = () => {
    const list = K.rides.filter(fits);
    return `<div class="chips" role="group" aria-label="${tt('age')}">${[{ id: '', ...T.every }, ...K.ages].map((g) => `<button class="chip" data-age="${g.id}" aria-pressed="${group === g.id}">${t(g)}</button>`).join('')}</div>${list.length ? `<div class="kid-rides">${list.map(card).join('')}</div>` : `<p class="soft">${tt('none')}</p>`}`;
  };
  const post = (x, i) => `<button class="tile-media post ${x.kind === 'youtube' ? 'broad' : ''}" data-view="feed:${i}">${Viewer.media(x)}<span class="post-name">${t(x)}</span></button>`;

  const make = () => `${hero(D.hero.kids, false)}
    <div class="wrap"><div class="menu-title"><h1>${tt('title')}</h1><ul class="facts"><li>${icon('check')}${tt('come')}</li></ul></div>
      <section class="kid-part"><div class="section-head"><h2>${tt('rides')}</h2>${Viewer.pauseButton()}</div><p class="ask">${tt('age')}</p><div id="rides">${rides()}</div></section></div>
    ${K.feed.length ? `<section class="section wrap"><div class="section-head"><h2>${tt('videos')}</h2></div><div class="feed">${K.feed.map(post).join('')}</div></section>` : ''}`;

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-age]'), v = e.target.closest('[data-view]');
    if (a) { group = a.dataset.age; document.getElementById('rides').innerHTML = rides(); Viewer.start(); document.querySelector(`[data-age="${group}"]`).focus({ preventScroll: true }); }
    if (!v) return;
    v.focus(); // some phones do not focus a button that is pressed
    const [kind, id] = v.dataset.view.split(':');
    if (kind === 'feed') return Viewer.open(K.feed, +id);
    const r = K.rides.find((x) => x.id === id);
    Viewer.open(r.media.map((m) => ({ ...m, en: r.en, bn: r.bn })), first(r), `<p>${t(r.line)}</p><div class="kid-foot"><span class="age">${icon('people')}${ages(r)}</span>${price(r)}</div>`);
  });
  Site.start({ id: 'kids', make, after: Viewer.start });
})();
