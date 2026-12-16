/* Shared parts of every page. A page calls Site.start({ id, make }). Cards and the cart are in shop.js. */
(function () {
  const D = window.DATA;
  const url = new URLSearchParams(location.search);
  const keep = (k, v) => { try { v === undefined || localStorage.setItem('shathi-demo-' + k, JSON.stringify(v)); return JSON.parse(localStorage.getItem('shathi-demo-' + k)); } catch { return null; } };
  const root = document.documentElement;
  Object.assign(D.customer, keep('customer') || {}); // what was changed on the account page

  const S = {
    lang: url.get('lang') || keep('lang') || 'en',
    hero: (url.get('hero') || keep('hero')) !== 'off',
    bar: keep('bar') !== 'off',
    paused: !!keep('paused'),
    colour: keep('brand') || 0,
  };
  // Pages that exist so far. Links to all others show a short message.
  const FILES = { home: 'home.html', restaurant: 'restaurant.html', food: 'food.html', grocery: 'grocery.html', resort: 'resort.html', room: 'room.html', book: 'book.html', parlor: 'parlor.html', explore: 'explore.html', kids: 'kids.html', gallery: 'gallery.html', contact: 'contact.html', place: 'place.html', product: 'product.html', checkout: 'checkout.html', order: 'order.html', account: 'account.html', text: 'text.html' };

  /* ---------- Words, numbers, icons ---------- */
  const t = (x) => (x == null ? '' : typeof x === 'string' ? x : x[S.lang]);
  const num = (n) => n.toLocaleString(S.lang === 'bn' ? 'bn-BD' : 'en-IN');
  const money = (n) => '৳' + (n % 1 ? n.toLocaleString(S.lang === 'bn' ? 'bn-BD' : 'en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : num(n));
  // "14:30" as people say it: 2:30 PM, or দুপুর ২:৩০
  const clock = (x) => {
    const [h, m] = x.split(':'), small = `${+h % 12 || 12}:${m}`, part = +h < 5 ? 'রাত' : +h < 12 ? 'সকাল' : +h < 16 ? 'দুপুর' : +h < 18 ? 'বিকেল' : +h < 20 ? 'সন্ধ্যা' : 'রাত';
    return t({ en: `${small} ${+h < 12 ? 'AM' : 'PM'}`, bn: `${part} ${small.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])}` });
  };
  const W = {
    search: { en: 'Search food and groceries', bn: 'খাবার ও গ্রোসারি খুঁজুন' },
    cart: { en: 'Cart', bn: 'কার্ট' }, viewCart: { en: 'View cart', bn: 'কার্ট দেখুন' }, account: { en: 'Your account', bn: 'আপনার অ্যাকাউন্ট' },
    menu: { en: 'Menu', bn: 'মেনু' }, close: { en: 'Close', bn: 'বন্ধ করুন' }, home: { en: 'Home', bn: 'হোম' }, food: { en: 'Food', bn: 'খাবার' }, book: { en: 'Book', bn: 'বুকিং' },
    bookRoom: { en: 'Book a room', bn: 'রুম বুক করুন' }, off: { en: 'off', bn: 'ছাড়' }, gone: { en: 'Stock out', bn: 'স্টক শেষ' },
    add: { en: 'Add', bn: 'যোগ করুন' }, less: { en: 'One less', bn: 'একটি কমান' }, night: { en: 'per night', bn: 'প্রতি রাত' },
    pause: { en: 'Stop the pictures', bn: 'ছবি থামান' }, play: { en: 'Play the pictures', bn: 'ছবি চালান' }, picture: { en: 'Picture', bn: 'ছবি' },
    pages: { en: 'Visit', bn: 'ঘুরে দেখুন' }, info: { en: 'Information', bn: 'তথ্য' }, reach: { en: 'Find us', bn: 'আমাদের ঠিকানা' },
    about: { en: 'Food, rooms, beauty care and trips in one place in Kushtia.', bn: 'কুষ্টিয়ায় এক জায়গায় খাবার, রুম, রূপচর্চা আর ভ্রমণ।' },
    sample: { en: 'Bheramara, Kushtia · Phone: 01324-177866', bn: 'ভেড়ামারা, কুষ্টিয়া · ফোন: ০১৩২৪-১৭৭৮৬৬' },
    asap: { en: 'We cook as soon as your order is confirmed.', bn: 'অর্ডার নিশ্চিত হলেই রান্না শুরু হয়।' },
    later: { en: 'This page is not in the demo yet.', bn: 'এই পেজ এখনো ডেমোতে নেই।' },
  };

  const P = {
    house: '<path d="M3 20h18M5 20v-9M19 20v-9M9.500 20v-9M14.500 20v-9M3 10.500L12 4l9 6.500z"/>', bridge: '<path d="M2 17h20M2 13q10-11 20 0M7 17v-7M12 17V7.600M17 17v-7"/>', music: '<path d="M9 18V5.500l10-2V16"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>', camera: '<path d="M3 8h4l1.500-2.500h7L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', swap: '<path d="M7 4v15M3.500 15.500L7 19l3.500-3.500M17 20V5M13.500 8.500L17 5l3.500 3.500"/>', tv: '<path d="M3 5h18v12H3zM8 20.500h8M12 17v3.500"/>', drop: '<path d="M12 3c4 5 6.500 8 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 11 8 8 12 3z"/>', car: '<path d="M3 16v-4l2.500-5.500h13L21 12v4zM3 12h18"/><circle cx="7" cy="17" r="1.800"/><circle cx="17" cy="17" r="1.800"/>', leaf: '<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l8-8"/>', towel: '<path d="M6 4h12v16H6zM6 15h12M6 17.500h12"/>', chair: '<path d="M7 3v9h10V3M7 12l-2 9M17 12l2 9M6.300 16h11.400M7 7h10"/>',
    check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', cash: '<path d="M2.500 6.500h19v11h-19z"/><circle cx="12" cy="12" r="2.600"/><path d="M6 12h.1M18 12h.1"/>', card: '<path d="M3 5.500h18v13H3zM3 10h18M6.500 15h4"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', star: '<path d="M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6-5.300-3-5.300 3 1.100-6L3.400 9.800l6-.8z"/>', truck: '<path d="M2.500 6h11v10h-11zM13.500 9.500h4l3.500 3.500v3h-7.500"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
    eye: '<path d="M2.500 12C5 7.500 8 5.500 12 5.500s7 2 9.500 6.500c-2.500 4.500-5.500 6.500-9.500 6.500S5 16.500 2.500 12z"/><circle cx="12" cy="12" r="2.800"/>', lock: '<rect x="5" y="10.500" width="14" height="9.500" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>', cart: '<path d="M3 4h2.4l2.4 11.2h10.4L20.6 8H6.4"/><circle cx="9.4" cy="19.4" r="1.4"/><circle cx="16.8" cy="19.4" r="1.4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.500-6s6.500 2 7.500 6"/>', menu: '<path d="M3.500 7h17M3.500 12h17M3.500 17h17"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5.500v13M5.500 12h13"/>', minus: '<path d="M5.500 12h13"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>', pause: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M7 4.500v15l12-7.500z"/>',
    home: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>', food: '<path d="M4 11h16a8 8 0 0 1-16 0zM8 19.500h8M9 7.500c0-2 1.500-2 1.500-4M13.500 7.500c0-2 1.500-2 1.500-4"/>', bag: '<path d="M4 9h16l-1.500 11h-13zM8.500 9c0-6 7-6 7 0"/>',
    bed: '<path d="M3 19v-13M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="12" r="1.800"/>', phone: '<path d="M6 3.500h3l1.500 4.500-2 1.500a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5.500a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21.500c5-5.500 7-8.500 7-11.500a7 7 0 0 0-14 0c0 3 2 6 7 11.500z"/><circle cx="12" cy="10" r="2.500"/>', clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
    people: '<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500M16 5.500a3.500 3.500 0 0 1 0 6M18 15c2 .7 3.200 2.500 3.500 5"/>', wifi: '<path d="M3 9.500c5.500-5 12.500-5 18 0M6.500 13.200c3.300-3 7.700-3 11 0"/><circle cx="12" cy="17.500" r="1.200"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.500 7l8.500 6.500L20.500 7"/>', chat: '<path d="M4 20l1.300-4A8.200 8.200 0 1 1 8.300 18.800z"/><path d="M8.500 11h7M8.500 14h4"/>',
    snow: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9"/>', cup: '<path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M9 5V3M13 5V3"/>',
  };
  const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
  const go = (to, at = '') => FILES[to] ? `href="${FILES[to]}${at && ({ food: '?id=', product: '?id=', room: '?id=', place: '?id=', text: '?id=', book: '?for=', checkout: '?part=' }[to] || '#') + at}"` : `href="#${to}" data-page="${to}"`;
  const more = (text, to, at) => `<a class="more" ${go(to, at)}>${t(text)} ${icon('next')}</a>`;

  const brand = () => `<a class="brand" href="home.html" aria-label="Shathi Food Park & Resort">
      <img class="brand-logo" src="img/logo.png" alt="" width="42" height="42" aria-hidden="true">
      <span><b>${t({ en: 'Shathi', bn: 'সাথী' })}</b><small>${t({ en: 'Food Park & Resort', bn: 'ফুড পার্ক এন্ড রিসোর্ট' })}</small></span></a>`;

  /* ---------- Header, menu, footer ---------- */
  // Only the food and grocery pages have the search and the cart bar at the bottom. The cart button in the header is everywhere.
  const shopping = () => ['restaurant', 'grocery', ''].includes(now.section);
  const searchBox = () => `<form class="search" action="${now.section === 'grocery' ? 'grocery' : 'restaurant'}.html" role="search">${icon('search')}<input type="search" name="q" data-search aria-label="${t(W.search)}" placeholder="${t(W.search)}" autocomplete="off"></form>`;

  const header = () => `<header class="site-header">
      <div class="wrap head-row">${brand()}${shopping() ? searchBox() : ''}
        <div class="head-tools">
          <button class="lang" data-do="lang" lang="${S.lang === 'en' ? 'bn' : 'en'}">${S.lang === 'en' ? 'বাংলা' : 'English'}</button>
          <a class="round to-account" ${go('account')} ${current('account')} aria-label="${t(W.account)}">${icon('user')}</a>
          <button class="round" data-do="cart" aria-label="${t(W.cart)}">${icon('cart')}<span class="count" data-count></span></button>
        </div></div>
      ${shopping() ? `<div class="wrap head-search">${searchBox()}</div>` : ''}<div class="wrap">${nav()}</div>
    </header>`;
  const current = (id) => (id === now.section ? 'aria-current="page"' : '');
  const nav = () => `<nav class="head-nav" aria-label="${t(W.menu)}"><ul>${D.pages.map((p) => `<li><a ${go(p.id)} ${current(p.id)}>${t(p)}</a></li>`).join('')}</ul></nav>`;

  const menu = () => `<div class="menu" id="menu"><div class="wrap"><div class="head-row">${brand()}<button class="round" data-do="menu" aria-label="${t(W.close)}">${icon('close')}</button></div>
      <ul class="pages">${D.pages.map((p) => `<li><a ${go(p.id)}><b>${t(p)}</b><span>${t(p.line)}</span></a></li>`).join('')}</ul>
      <div class="texts">${D.texts.map((x) => `<a ${go('text', x.id)}>${t(x)}</a>`).join('')}</div></div></div>`;

  const tabs = () => `<nav class="tabs" aria-label="${t(W.menu)}"><a ${go('home')} ${current('home')}>${icon('home')}${t(W.home)}</a><a ${go('restaurant')} ${current('restaurant')}>${icon('food')}${t(W.food)}</a><a ${go('grocery')} ${current('grocery')}>${icon('bag')}${t(D.pages[1])}</a><a ${go('resort')} ${current('resort')}>${icon('bed')}${t(W.book)}</a><button data-do="menu">${icon('menu')}${t(W.menu)}</button></nav>`;

  const footer = () => `<footer class="site-footer">${Art.truss()}<div class="foot-body"><div class="wrap"><div class="foot-grid">
      <div class="about">${brand()}<p>${t(W.about)}</p></div>
      <div><h3>${t(W.pages)}</h3><ul>${D.pages.slice(0, 6).map((p) => `<li><a ${go(p.id)}>${t(p)}</a></li>`).join('')}</ul></div>
      <div><h3>${t(W.info)}</h3><ul>${[...D.pages.slice(6).map((p) => [p.id, p]), ...D.texts.map((x) => ['text', x])].map(([k, x]) => `<li><a ${go(k, k === 'text' ? x.id : '')}>${t(x)}</a></li>`).join('')}</ul></div>
      <div><h3>${t(W.reach)}</h3><ul><li><span>${icon('pin')}${t(D.business.place)}</span></li><li><a href="tel:${D.business.phoneRaw}">${icon('phone')}${t(D.business.phone)}</a></li><li><span>${icon('clock')}${t(D.business.hours)}</span></li></ul></div>
    </div><div class="foot-end"><span>© ${S.lang === 'bn' ? '২০২৬' : '2026'} ${t({ en: 'Shathi Food Park & Resort', bn: 'সাথী ফুড পার্ক এন্ড রিসোর্ট' })}</span><span>${t(W.sample)}</span></div></div></div></footer>`;

  /* ---------- Offers: thin bar and popup ---------- */
  const bar = () => !S.bar ? '' : `<div class="bar"><div class="wrap"><p>${t(D.bar.text)}</p><a ${go(D.bar.to)}>${t(D.bar.link)}</a><button data-do="bar" aria-label="${t(W.close)}">${icon('close')}</button></div></div>`;
  const popup = () => `<div class="shade" id="popup"><div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title"><button class="round close" data-do="close" aria-label="${t(W.close)}">${icon('close')}</button><div class="pic">${D.popup.pic()}</div><div class="text"><h2 id="popup-title">${t(D.popup.title)}</h2><p>${t(D.popup.text)}</p><a class="btn" ${go(D.popup.to)}>${t(D.popup.link)}</a></div></div></div>`;

  /* ---------- Hero ---------- */
  function hero(slides, main = true) { // main: the first heading is the heading of the page
    if (!S.hero || !slides.length) return ''; // nothing to show: no space
    const one = (s, i) => {
      const words = s.title || s.text || s.link, h = i || !main ? 'h2' : 'h1';
      const tone = s.tone ? `--tone:var(--color-${s.tone});--on-tone:var(--color-on-${s.tone})` : '';
      const copy = !words ? '' : `<div class="copy">${s.title ? `<${h}>${t(s.title)}</${h}>` : ''}${s.text ? `<p>${t(s.text)}</p>` : ''}${s.link ? `<a class="btn" ${go(s.to, s.at)}>${t(s.link)}</a>` : ''}</div>`;
      return `<article class="slide ${words ? '' : 'no-text'} ${i ? '' : 'on'}" style="${tone}" data-tone="${s.tone || ''}" data-focus="${s.focus || ''}"><div class="pic">${s.pic()}</div>${copy}</article>`;
    };
    const ctl = slides.length < 2 ? '' : `<div class="hero-ctl"><button class="pause" data-do="pause" aria-label="${t(W.pause)}">${icon('pause')}</button>${slides.map((_, i) => `<button class="dot ${i ? '' : 'on'}" data-slide="${i}" aria-label="${t(W.picture)} ${num(i + 1)}"></button>`).join('')}</div>`;
    const inner = `<div class="hero-stage">${slides.map(one).join('')}${ctl}</div>`;
    return `<section class="hero" id="hero"><div class="wrap">${inner}</div></section>${shopping() ? `<div class="hero-search"><div class="wrap">${searchBox()}</div></div>` : ''}`;
  }
  let timer, at = 0, playing = true;
  function show(i) {
    const h = document.getElementById('hero'); if (!h) return;
    const all = [...h.querySelectorAll('.slide')]; at = (i + all.length) % all.length;
    all.forEach((s, k) => s.classList.toggle('on', k === at));
    h.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k === at));
    h.classList.toggle('on-pic', all[at].classList.contains('no-text'));
    const tone = all[at].dataset.tone; h.style.setProperty('--ctl', tone ? `var(--color-on-${tone})` : '#fff');
    clearTimeout(timer); if (playing && all.length > 1) timer = setTimeout(() => show(at + 1), 6500);
  }
  // On a phone a wide picture keeps its important part
  const phone = matchMedia('(max-width: 719px)');
  function focusPictures() {
    document.querySelectorAll('.slide[data-focus]').forEach((s) => {
      const art = s.querySelector('.pic > .art'); if (!s.dataset.focus || !art) return;
      if (art.tagName === 'IMG') {
        art.style.objectPosition = phone.matches ? `${s.dataset.focus}% center` : 'center';
      } else {
        art.setAttribute('viewBox', phone.matches ? `${16 * s.dataset.focus - 350} 0 700 700` : '0 0 1600 700');
      }
    });
  }
  function startHero() {
    focusPictures();
    playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    show(at); setPause();
    const stage = document.querySelector('.hero-stage'); if (!stage) return;
    let x = null;
    stage.addEventListener('pointerdown', (e) => (x = e.clientX));
    addEventListener('pointerup', (e) => { if (x !== null && Math.abs(e.clientX - x) > 50) show(at + (e.clientX < x ? 1 : -1)); x = null; });
  }
  function setPause() { const b = document.querySelector('.pause'); if (b) { b.innerHTML = icon(playing ? 'pause' : 'play'); b.setAttribute('aria-label', t(playing ? W.pause : W.play)); } }

  /* ---------- Switches of the demo (not part of the website) ---------- */
  const colours = [['#12805c', '#0d3327'], ['#ffc01e', '#123f2d'], ['#d93a22', '#2b1a16'], ['#f07a1a', '#23303f']];
  const demo = () => {
    const b = (on, act, text) => `<button class="${on ? 'on' : ''}" data-demo="${act}">${text}</button>`;
    return `<aside class="demo ${demoOpen ? 'open' : ''}"><button data-demo="open" aria-label="Demo settings">Demo</button><div class="demo-box">${now.demo ? now.demo(b) : ''}
      <fieldset><legend>Online food orders</legend>${b(!S.paused, 'paused:no', 'Open')}${b(S.paused, 'paused:yes', 'Rush hour')}</fieldset>
      <fieldset><legend>Language</legend>${b(S.lang === 'en', 'lang:en', 'English')}${b(S.lang === 'bn', 'lang:bn', 'বাংলা')}</fieldset>
      <fieldset><legend>Big pictures at the top (hero)</legend>${b(S.hero, 'hero:on', 'Show')}${b(!S.hero, 'hero:off', 'Nothing to show')}</fieldset>
      <fieldset><legend>Thin bar for offers</legend>${b(S.bar, 'bar:on', 'Show')}${b(!S.bar, 'bar:off', 'Hide')}</fieldset>
      <fieldset><legend>Popup for offers</legend>${b(false, 'popup', 'Open the popup')}</fieldset>
      <fieldset><legend>Try other brand colours</legend>${colours.map((c, i) => `<button class="colour ${S.colour === i ? 'on' : ''}" data-demo="colour:${i}" aria-label="Colour ${i + 1}" style="background:linear-gradient(135deg,${c[0]} 50%,${c[1]} 50%)"></button>`).join('')}</fieldset></div></aside>`;
  };
  let demoOpen = false;

  // Dark or white letters on a brand colour the admin picks
  function readableOn(hex) {
    const l = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const y = 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
    return 1.05 / (y + 0.05) >= 4.2 ? '#ffffff' : '#16241c';
  }
  function paint() {
    const [a, b] = colours[S.colour];
    const set = { '--brand-primary': a, '--brand-secondary': b, '--brand-on-primary': readableOn(a) };
    Object.entries(set).forEach(([k, v]) => (S.colour ? root.style.setProperty(k, v) : root.style.removeProperty(k)));
  }

  /* ---------- Building the page ---------- */
  let now = {};
  function render() {
    root.lang = S.lang; paint(); document.body.style.overflow = '';
    const y = scrollY, main = now.make(), low = main.includes('class="hero-search"'); // the search is at the bottom of the hero, when there is one
    document.body.innerHTML = `<div class="demo-body page-${now.id} ${low ? 'low-search' : ''} ${shopping() ? '' : 'no-search'}" id="top">${bar()}${header()}<main>${main}</main>${footer()}</div>${shopping() ? Shop.bar() : ''}${tabs()}${menu()}${popup()}${Shop.layers()}<div class="toast" role="status"></div>${demo()}`;
    scrollTo({ top: y, behavior: 'instant' });
    startHero(); measure(); Shop.update(); now.after && now.after();
  }
  // The height of the header that stays visible, for parts that stick below it
  function measure() {
    const h = document.querySelector('.site-header');
    const low = narrow.matches && document.querySelector('.hero-search'); // on a phone the search of the hero stays at the top
    root.style.setProperty('--head', (low ? low.offsetHeight : h.offsetHeight + (parseInt(getComputedStyle(h).top) || 0)) + 'px');
    past();
  }
  // After the hero: on a phone its search stays at the top, on a desktop the search of the header takes over
  const narrow = matchMedia('(max-width: 959px)');
  function past() {
    const low = document.querySelector('.hero-search'); if (!low) return;
    const r = low.getBoundingClientRect(), on = narrow.matches ? r.top <= 0 : r.bottom <= document.querySelector('.site-header').offsetHeight + 8;
    const body = document.getElementById('top'); if (body.classList.contains('past') === on) return;
    const was = document.activeElement; body.classList.toggle('past', on);
    if (!narrow.matches && was.matches('[data-search]')) { const i = document.querySelector((on ? '.head-row' : '.hero-search') + ' [data-search]'); i.focus({ preventScroll: true }); i.setSelectionRange(i.value.length, i.value.length); }
  }
  let toastTimer;
  function toast(text) { const e = document.querySelector('.toast'); e.textContent = t(text); e.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('on'), 2600); }
  const toggle = (id, on) => { // a layer over the page: menu, popup, choice box, cart
    const e = document.getElementById(id); e.classList.toggle('open', on); document.body.style.overflow = document.querySelector('.menu.open, .shade.open, .sheet.open') ? 'hidden' : ''; };

  function start(page) {
    if (!document.querySelector('link[rel="icon"]')) {
      const ico = document.createElement('link'); ico.rel = 'icon'; ico.type = 'image/png'; ico.href = 'img/logo.png';
      document.head.append(ico);
    }
    now = { section: page.id, ...page }; render();
    addEventListener('resize', measure);
    addEventListener('scroll', past, { passive: true });
    document.addEventListener('input', (e) => { if (e.target.matches('[data-search]')) document.querySelectorAll('[data-search]').forEach((i) => i === e.target || (i.value = e.target.value)); });
    phone.addEventListener('change', focusPictures);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') document.querySelectorAll('.menu.open, .shade.open, .sheet.open').forEach((x) => toggle(x.id, false)); });
    document.addEventListener('click', (e) => {
      const c = (s) => e.target.closest(s);
      let el;
      if (Shop.click(c, e)) return;
      if ((el = c('[data-slide]'))) return show(+el.dataset.slide);
      if ((el = c('[data-page]'))) { e.preventDefault(); return toast(el.dataset.page === 'phone' ? { en: 'Demo: this link calls the number.', bn: 'ডেমো: এই লিংকে ফোন যাবে।' } : W.later); }
      if (e.target.matches('.shade, .sheet')) return toggle(e.target.id, false);
      if ((el = c('.menu a, .popup a'))) { toggle('menu', false); toggle('popup', false); }
      if ((el = c('[data-do]'))) {
        const d = el.dataset.do;
        if (d === 'lang') { S.lang = S.lang === 'en' ? 'bn' : 'en'; keep('lang', S.lang); render(); }
        if (d === 'menu') toggle('menu');
        if (d === 'close') toggle(el.closest('.shade, .sheet').id, false);
        if (d === 'cart') toggle('cart', true);
        if (d === 'bar') { S.bar = false; keep('bar', 'off'); render(); }
        if (d === 'pause') { playing = !playing; setPause(); show(at); }
        return;
      }
      if ((el = c('[data-demo]'))) {
        const [k, v] = el.dataset.demo.split(':');
        if (k === 'open') { demoOpen = !demoOpen; return document.querySelector('.demo').classList.toggle('open', demoOpen); }
        if (k === 'popup') { demoOpen = false; document.querySelector('.demo').classList.remove('open'); return toggle('popup', true); }
        if (k === 'lang') { S.lang = v; keep('lang', v); }
        if (k === 'hero') { S.hero = v === 'on'; keep('hero', v); scrollTo({ top: 0, behavior: 'instant' }); }
        if (k === 'bar') { S.bar = v === 'on'; keep('bar', v); }
        if (k === 'paused') { S.paused = v === 'yes'; keep('paused', S.paused); }
        if (k === 'colour') { S.colour = +v; keep('brand', S.colour); }
        if (now.onDemo) now.onDemo(k, v);
        render();
      }
    });
  }

  window.Site = { clock, S, D, W, t, num, money, icon, go, more, hero, toast, toggle, start, render, keep, url, section: () => now.section, changed: () => now.cart && now.cart() };
})();
