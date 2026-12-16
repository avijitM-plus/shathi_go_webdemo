/* The menu of the restaurant */
(function () {
  const { S, D, W, t, icon, toggle } = Site;
  List.start({
    id: 'restaurant', title: { en: 'Restaurant menu', bn: 'রেস্টুরেন্ট মেনু' }, groups: D.menu,
    popular: () => D.foods.filter((f) => f.star),
    items: (g) => [...D.foods.filter((f) => f.cat === g.id), ...D.goods.filter((x) => x.inMenu === g.id)],
    show: (list) => `<div class="rows">${list.map(Shop.row).join('')}</div>`,
    facts: () => [icon('clock') + t(D.business.hours), icon('food') + t(W.asap)],
    note: () => (S.paused ? `<div class="paused">${icon('clock')}<div><b>${t(D.paused.title)}</b>${t(D.paused.text)}</div></div>` : ''),
    after() { if (S.paused) toggle('paused', true); },
  });
})();
