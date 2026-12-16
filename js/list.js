/* A list of products in groups, with search: used by the restaurant and the grocery.
   List.start({ id, title, groups, items(group), show, boxes, facts, note }) */
(function () {
  const { D, t, hero, url } = Site, { row, food } = Shop;
  const popular = { id: 'popular', en: 'Popular', bn: 'জনপ্রিয়' };
  let q = (url.get('q') || '').trim(), L;

  const inMenu = () => [...D.foods, ...D.goods.filter((g) => g.inMenu)];
  function groups() {
    if (!q) return `<section class="group" id="popular"><h2>${t(popular)}</h2><div class="rail stars-rail">${L.popular().map(food).join('')}</div></section>` +
      L.groups.map((g) => `<section class="group" id="${g.id}"><h2>${t(g)}</h2>${L.show(L.items(g))}</section>`).join('');
    // The search looks in both lists. The list of this page comes first.
    const w = q.toLowerCase(), hit = (list) => list.filter((x) => [x.en, x.bn, x.line.en, x.line.bn].join(' ').toLowerCase().includes(w));
    const found = [[D.pages[0], hit(inMenu())], [D.pages[1], hit(D.goods.filter((g) => L.id === 'grocery' || !g.inMenu))]];
    if (L.id === 'grocery') { found.reverse(); found[1][1] = found[1][1].filter((x) => Shop.isFood(x)); }
    const part = ([page, list]) => (list.length ? `<section class="group"><h2>${t(page)}</h2><div class="rows">${list.map(row).join('')}</div></section>` : '');
    return found.map(part).join('') || `<div class="nothing"><b>${t({ en: 'Nothing with this name', bn: 'এই নামে কিছু নেই' })}</b>${t({ en: 'Try a shorter word, such as “rice”.', bn: 'ছোট একটি শব্দ লিখে দেখুন, যেমন “চাল”।' })}</div>`;
  }

  const title = () => t(q ? { en: 'Search results', bn: 'খোঁজার ফলাফল' } : L.title);
  const make = () => `${q ? '' : hero(D.hero[L.id], false)}
    <div class="wrap"><div class="menu-title"><h1>${title()}</h1><ul class="facts">${L.facts().map((x) => `<li>${x}</li>`).join('')}</ul></div>
    ${L.note ? L.note() : ''}</div>
    ${Groups.nav([popular, ...L.groups])}
    <div class="wrap menu-page"><div id="menu-groups">${groups()}</div><aside class="cart-col"><div class="cart" data-cart></div></aside></div>`;

  // Typing in the search of the header filters the menu at once
  document.addEventListener('input', (e) => {
    if (!e.target.matches('[data-search]')) return;
    const was = q; q = e.target.value.trim();
    document.getElementById('menu-groups').innerHTML = groups(); document.querySelector('.menu-title h1').textContent = title(); Shop.update();
    if (q && !was) document.querySelector('.menu-title').scrollIntoView({ block: 'center' });
  });
  document.addEventListener('submit', (e) => e.target.matches('.search') && e.preventDefault());
  // A button or link to a group also ends a search
  const endSearch = () => { q = ''; document.querySelectorAll('[data-search]').forEach((i) => (i.value = '')); document.getElementById('menu-groups').innerHTML = groups(); document.querySelector('.menu-title h1').textContent = title(); Shop.update(); };
  document.addEventListener('click', (e) => { if (q && e.target.closest('.groups a, .hero a')) endSearch(); });

  window.List = {
    start(list) {
      L = list;
      Site.start({
        id: L.id, make,
        after() {
          document.querySelectorAll('[data-search]').forEach((i) => (i.value = q));
          if (L.after) L.after();
          Groups.start();
        },
      });
    },
  };
})();
