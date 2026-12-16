/* The grocery */
(function () {
  const { D, t, icon } = Site;
  List.start({
    id: 'grocery', title: { en: 'Groceries', bn: 'গ্রোসারি' }, groups: D.shop,
    popular: () => D.goods.filter((g) => g.star),
    items: (g) => D.goods.filter((x) => x.cat === g.id),
    show: (list) => `<div class="shelf">${list.map(Shop.good).join('')}</div>`,
    facts: () => [icon('clock') + t(D.business.hours), icon('truck') + t({ en: 'Comes separately from your food.', bn: 'খাবার থেকে আলাদা আসবে।' })],
  });
})();
