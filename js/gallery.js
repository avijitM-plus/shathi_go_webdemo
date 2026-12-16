/* The gallery: photos and videos by category. gallery.html#resort opens one category */
(function () {
  const { D, t, num, icon, hero } = Site, G = D.gallery, PAGE = 20; // the real website loads 24 at a time
  const T = { title: { en: 'Gallery', bn: 'গ্যালারি' }, all: { en: 'All', bn: 'সব' }, by: { en: 'Choose what you want to see', bn: 'কী দেখতে চান বেছে নিন' }, more: { en: 'Show more', bn: 'আরও দেখুন' } };
  const named = G.items.map((x) => ({ ...x, ...(x.en ? {} : G.groups.find((g) => g.id === x.cat)), kind: x.kind || 'photo', shape: x.shape || (x.kind === 'youtube' ? 16 / 9 : 4 / 3) })); // without a title: the name of the category
  const groups = G.groups.filter((g) => named.some((x) => x.cat === g.id)); // no empty categories
  const fromLink = () => groups.find((g) => '#' + g.id === location.hash)?.id || '';
  let group = fromLink(), shown = PAGE;

  const list = () => named.filter((x) => !group || x.cat === group);
  // Ten tiles fill four rows: the first and the eighth are large. Near the end only when enough tiles follow.
  const large = (i, n) => (i % 10 === 0 && n - i >= 5) || (i % 10 === 7 && n - i >= 3);
  function wall() {
    const all = list(), now = all.slice(0, shown), left = all.length - now.length;
    return `<div class="wall">${now.map((x, i) => `<button class="tile-media ${large(i, now.length) ? 'large' : ''}" data-view="wall:${i}" aria-label="${t(x)}, ${t(x.kind === 'photo' ? Viewer.T.photo : Viewer.T.video)}">${Viewer.media(x)}</button>`).join('')}</div>
      ${left ? `<p class="wall-more"><button class="btn line" data-more>${t(T.more)} (${num(left)})</button></p>` : ''}`;
  }
  const chips = () => [{ id: '', ...T.all }, ...groups].map((g) => `<button class="chip" data-group="${g.id}" aria-pressed="${group === g.id}">${t(g)}</button>`).join('');
  const make = () => `${hero(D.hero.gallery, false)}<div class="wrap"><div class="menu-title gallery-title"><h1>${t(T.title)}</h1>${Viewer.pauseButton()}</div>
    <div class="chips gallery-chips" role="group" aria-label="${t(T.by)}">${chips()}</div><div id="wall">${wall()}</div></div>`;
  const draw = () => { document.getElementById('wall').innerHTML = wall(); Viewer.start(); };
  function choose(id) {
    group = id; shown = PAGE; draw();
    document.querySelectorAll('[data-group]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.group === group));
  }

  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-group]'), v = e.target.closest('[data-view]');
    if (g) { choose(g.dataset.group); history.replaceState(null, '', group ? '#' + group : location.pathname + location.search); }
    if (e.target.closest('[data-more]')) { const next = shown; shown += PAGE; draw(); document.querySelector(`[data-view="wall:${next}"]`).focus({ preventScroll: true }); }
    if (v) { v.focus(); Viewer.open(list(), +v.dataset.view.split(':')[1]); }
  });
  addEventListener('hashchange', () => choose(fromLink()));
  Site.start({ id: 'gallery', make, after: Viewer.start });
})();
