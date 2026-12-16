/* Photos and videos: the tiles on a page, and the large view over the page. For the Kids Zone and the gallery.
   An item is { kind: 'photo' | 'clip' | 'youtube', pic(), en, bn, shape }. shape: width / height, then the large view shows the whole picture. Clips play without sound, only while they are on the screen. */
(function () {
  const { t, num, icon, toggle } = Site;
  const T = {
    close: { en: 'Close', bn: 'বন্ধ করুন' }, next: { en: 'Next', bn: 'পরেরটি' }, before: { en: 'Back', bn: 'আগেরটি' }, play: { en: 'Play with sound', bn: 'শব্দসহ চালান' }, video: { en: 'Video', bn: 'ভিডিও' }, photo: { en: 'Photo', bn: 'ছবি' },
    stop: { en: 'Pause the videos', bn: 'ভিডিও থামান' }, go: { en: 'Play the videos', bn: 'ভিডিও চালান' }, here: { en: 'Demo: the YouTube video plays here.', bn: 'ডেমো: ইউটিউব ভিডিও এখানে চলবে।' },
  };
  let moving = !matchMedia('(prefers-reduced-motion: reduce)').matches, list = [], at = 0, extra = '', from = '';

  // The picture of one item. Photos never move.
  const media = (x) => `<div class="media ${x.kind}">${x.pic()}${x.kind === 'youtube' ? `<i class="play">${icon('play')}</i>` : ''}</div>`;
  const pauseButton = () => `<button class="btn small line" data-videos aria-pressed="${!moving}">${icon(moving ? 'pause' : 'play')}<span>${t(moving ? T.stop : T.go)}</span></button>`;

  const seen = 'IntersectionObserver' in window && new IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle('seen', e.isIntersecting)), { rootMargin: '60px' });
  function start() {
    document.body.classList.toggle('no-videos', !moving);
    document.querySelectorAll('.media.clip').forEach((m) => (seen ? seen.observe(m) : m.classList.add('seen')));
  }

  function draw() {
    let box = document.getElementById('viewer');
    if (!box) { box = document.createElement('div'); box.id = 'viewer'; box.className = 'sheet'; document.body.append(box); }
    const x = list[at], many = list.length > 1, name = t(x);
    const arrow = (by, i, text) => `<button class="round" data-turn="${by}" aria-label="${t(text)}">${icon(i)}</button>`;
    box.innerHTML = `<div class="sheet-box viewer" role="dialog" aria-modal="true" aria-label="${name}"><button class="round close" data-do="close" aria-label="${t(T.close)}">${icon('close')}</button>
      <div class="stage" ${x.shape ? `style="--shape:${x.shape}"` : ''}>${media(x)}${x.kind === 'youtube' ? `<button class="start" data-start aria-label="${t(T.play)}"></button>` : ''}</div>
      <div class="viewer-foot"><div class="viewer-turn"><div><h2>${name}</h2>${many ? `<p>${t({ en: `${at + 1} of ${list.length}`, bn: `${num(list.length)}টির ${num(at + 1)} নম্বর` })}</p>` : ''}</div>${many ? arrow(-1, 'back', T.before) + arrow(1, 'next', T.next) : ''}</div>${extra}</div></div>`;
    box.querySelector('.media').classList.add('seen'); if (x.shape) box.querySelector('.media').classList.add('whole');
  }
  function open(items, i, more = '') {
    from = document.activeElement.dataset.view; list = items; at = i; extra = more; draw();
    const box = document.getElementById('viewer'); box.offsetWidth; // drawn once while closed, so that it opens softly
    toggle('viewer', true); box.querySelector('.close').focus();
  }
  const turn = (by) => { at = (at + by + list.length) % list.length; draw(); document.querySelector(`[data-turn="${by}"]`)?.focus(); };
  const isOpen = () => document.querySelector('#viewer.open');
  // After closing, back to the picture that was pressed
  const closed = () => setTimeout(() => { if (from && !isOpen()) { document.querySelector(`[data-view="${from}"]`)?.focus({ preventScroll: true }); from = ''; } });

  document.addEventListener('click', (e) => {
    const c = (s) => e.target.closest(s); let el;
    if ((el = c('[data-turn]'))) turn(+el.dataset.turn);
    if ((el = c('[data-start]'))) el.outerHTML = `<p class="here">${t(T.here)}</p>`;
    if (c('[data-videos]')) { moving = !moving; document.querySelectorAll('[data-videos]').forEach((b) => (b.outerHTML = pauseButton())); start(); document.querySelector('[data-videos]').focus(); }
    closed();
  });
  addEventListener('keydown', (e) => {
    if (isOpen() && list.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) turn(e.key === 'ArrowRight' ? 1 : -1);
    if (e.key === 'Escape') closed();
  });
  let x0 = null;
  document.addEventListener('pointerdown', (e) => (x0 = e.target.closest('.stage') ? e.clientX : null));
  document.addEventListener('pointerup', (e) => { if (x0 !== null && list.length > 1 && Math.abs(e.clientX - x0) > 50) turn(e.clientX < x0 ? 1 : -1); x0 = null; });

  window.Viewer = { media, open, start, pauseButton, T };
})();
