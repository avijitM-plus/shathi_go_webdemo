/* The parlor: packages, single services, and products for at home */
(function () {
  const { D, t, num, money, icon, hero } = Site, P = D.parlor;
  const T = {
    title: { en: 'Parlor', bn: 'পার্লার' }, packs: { en: 'Packages', bn: 'প্যাকেজ' }, packsLine: { en: 'Choose one. Then leave out what you do not need.', bn: 'একটি বাছুন। যা লাগবে না তা বাদ দিন।' },
    choose: { en: 'Choose', bn: 'বাছুন' }, chosen: { en: 'Chosen', bn: 'বাছা হয়েছে' }, add: { en: 'Add', bn: 'যোগ করুন' }, added: { en: 'Added', bn: 'যোগ হয়েছে' }, inPack: { en: 'In your package', bn: 'আপনার প্যাকেজে আছে' }, back: { en: 'Add back', bn: 'আবার নিন' },
    visit: { en: 'Your visit', bn: 'আপনার ভিজিট' }, none: { en: 'Choose a package, single services, or both.', bn: 'প্যাকেজ, একক সার্ভিস বা দুটোই বাছুন।' }, next: { en: 'Choose day and time', bn: 'দিন ও সময় বাছুন' },
    home: { en: 'For at home', bn: 'বাসার জন্য' }, homeLine: { en: 'You order these like groceries.', bn: 'এগুলো গ্রোসারির মতো অর্ডার করবেন।' }, know: { en: 'Good to know', bn: 'জেনে রাখুন' },
  };
  const tt = (k) => t(T[k]);
  const button = (act, on, yes, no, label) => `<button class="btn small ${on ? 'line' : ''}" data-visit="${act}" aria-pressed="${on}" aria-label="${on ? yes : no}: ${label}">${on ? icon('check') : ''}${on ? yes : no}</button>`;

  function packCard(p) {
    const on = Visit.get().pack === p.id, all = Visit.add(p.services.map(Visit.service)), price = on ? Visit.priceOf(p) : p.price;
    const list = p.services.map(Visit.service).map((x) => {
      const yes = on ? Visit.kept(p).includes(x) : true;
      return on ? `<li><label class="${yes ? '' : 'left'}"><input type="checkbox" data-visit="keep:${x.id}" ${yes ? 'checked' : ''}><span>${t(x)}</span><b>${money(x.price)}</b></label></li>` : `<li>${icon('check')}${t(x)}</li>`;
    }).join('');
    const left = on ? p.services.length - Visit.kept(p).length : 0;
    return `<article class="room pack ${on ? 'on' : ''}"><div class="pic" aria-hidden="true">${Art.parlor({ view: p.view })}</div><div class="room-text"><h3>${t(p)}</h3><p class="with">${t(p.line)}</p><ul class="${on ? 'keep' : 'inside'}">${list}</ul>
      ${left && price === p.price ? `<p class="with">${t({ en: 'The price stays the same: the package is already cheaper than these services one by one.', bn: 'দাম একই থাকছে: আলাদা আলাদা নিলে এর চেয়ে বেশি লাগত।' })}</p>` : ''}
      <div class="room-foot"><div class="price">${money(price)}${!left && all > p.price ? ` <s>${money(all)}</s>` : ''}<small class="time">${Visit.long(Visit.minutes(on ? Visit.kept(p) : p.services.map(Visit.service)))}</small></div>${button('pack:' + p.id, on, tt('chosen'), tt('choose'), t(p))}</div>${on ? `<a class="btn on-phone" ${Visit.next()}>${tt('next')}</a>` : ''}</div></article>`;
  }
  function row(x) {
    const m = Visit.sum(), mine = m.pack && m.pack.services.includes(x.id), kept = mine && m.kept.includes(x);
    const act = kept ? `<span class="in-pack">${icon('check')}${tt('inPack')}</span>` : mine ? `<button class="btn small line" data-visit="keep:${x.id}">${icon('plus')}${tt('back')}</button>` : `<button class="btn small line ${Visit.has(x.id) ? 'picked' : ''}" data-visit="one:${x.id}" aria-pressed="${Visit.has(x.id)}" aria-label="${tt(Visit.has(x.id) ? 'added' : 'add')}: ${t(x)}">${icon(Visit.has(x.id) ? 'check' : 'plus')}${tt(Visit.has(x.id) ? 'added' : 'add')}</button>`;
    return `<li class="service ${Visit.has(x.id) || kept ? 'on' : ''}"><div><h3>${t(x)}</h3><p>${t(x.line)} · ${Visit.long(x.minutes)}</p></div><b class="cost">${money(x.price)}</b>${act}</li>`;
  }
  const groups = [{ id: 'packages', ...T.packs }, ...P.groups, { id: 'home', ...T.home }];
  const choices = () => `<section class="group" id="packages"><h2>${tt('packs')}</h2><p class="under-title">${tt('packsLine')}</p><div class="rooms">${P.packages.map(packCard).join('')}</div></section>
    ${P.groups.map((g) => `<section class="group" id="${g.id}"><h2>${t(g)}</h2><ul class="services">${P.services.filter((x) => x.cat === g.id).map(row).join('')}</ul></section>`).join('')}`;
  const next = () => `<a class="btn" ${Visit.next()}>${tt('next')}</a>`;
  const side = () => { const m = Visit.sum(); return `<h2>${tt('visit')}</h2>${m.n ? `<p>${Visit.long(m.minutes)}</p>${Visit.lines(m)}<div class="place">${next()}</div><p class="soft small">${t(Visit.W.phone)}</p>` : `<p class="soft">${tt('none')}</p>`}`; };

  const make = () => `${hero(D.hero.parlor, false)}<div class="wrap"><div class="menu-title"><h1>${tt('title')}</h1><ul class="facts"><li>${icon('phone')}${t(Visit.W.phone)}</li></ul></div></div>
    ${Groups.nav(groups)}
    <div class="wrap stay-page visit-page"><div><div id="choices">${choices()}</div><div class="summary on-phone" id="here" ${Visit.sum().n ? '' : 'hidden'}>${side()}</div>
      <section class="group" id="home"><h2>${tt('home')}</h2><p class="under-title">${tt('homeLine')}</p><div class="shelf">${D.goods.filter((g) => g.inParlor).map(Shop.good).join('')}</div></section>
      <section class="group"><h2>${tt('know')}</h2><ul class="know">${P.know.map((k) => `<li>${t(k)}</li>`).join('')}</ul></section></div>
      <aside class="summary stay-side" id="side">${side()}</aside></div>`;

  // Only the changed parts are drawn again, so the page and the focus stay where they are
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-visit]'); if (!b) return;
    const act = b.dataset.visit, box = b.closest('.pack, .service'), top = box.getBoundingClientRect().top, inPack = b.matches('input');
    Visit.change(...act.split(':'));
    document.getElementById('choices').innerHTML = choices(); document.getElementById('side').innerHTML = side(); const here = document.getElementById('here'); here.innerHTML = side(); here.hidden = !Visit.sum().n;
    const again = document.querySelector(`${inPack ? '.pack' : ':is(.room-foot, .service)'} [data-visit="${act}"]`); again?.focus({ preventScroll: true });
    if (again) scrollBy({ top: again.closest('.pack, .service').getBoundingClientRect().top - top, behavior: 'instant' }); // another package above may have become shorter
  });
  Site.start({ id: 'parlor', make, after: Groups.start });
})();
