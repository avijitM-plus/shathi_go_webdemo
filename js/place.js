/* One place: place.html?id=hardinge */
(function () {
  const { D, W, t, num, icon, go, url } = Site;
  const p = Trip.place(url.get('id')) || D.places[0], views = ['', '60 60 220 165', '180 90 200 150'].slice(0, p.art === 'park' ? 2 : 3);
  let photo = 0;
  const art = (i) => Art.place(p.art, { view: views[i] });
  const fact = (i, name, text) => `<li>${icon(i)}<span>${t(name)}<b>${text}</b></span></li>`;
  const staff = { en: 'Staff write it here', bn: 'এখানে স্টাফ লিখবে' };
  const make = () => {
    const tours = D.tours.filter((x) => x.places.includes(p.id));
    return `<div class="wrap"><a class="back" ${go('explore', 'places')}>${icon('back')}${t({ en: 'All places', bn: 'সব জায়গা' })}</a>
      <div class="food-page"><div class="photos"><div class="pic big" id="photo">${art(photo)}</div><div class="thumbs">${views.map((_, i) => `<button class="${i === photo ? 'on' : ''}" data-photo="${i}" aria-label="${t(W.picture)} ${num(i + 1)}">${art(i)}</button>`).join('')}</div></div>
      <div class="food-info room-info"><h1>${t(p)}</h1><p>${t(p.line)}</p><p class="story">${t(p.about)}</p>
        <ul class="known">${fact('pin', { en: 'Distance', bn: 'দূরত্ব' }, Trip.away(p))}${fact('clock', { en: 'Time you need', bn: 'সময় লাগে' }, `${t({ en: 'about', bn: 'প্রায়' })} ${Trip.time(p.minutes)}`)}${fact('star', { en: 'Best time', bn: 'ভালো সময়' }, t(p.best))}${fact('camera', { en: 'Good for', bn: 'কেন যাবেন' }, Trip.likes(p))}${fact('house', { en: 'Opening hours', bn: 'খোলা থাকে' }, t(staff))}${fact('cash', { en: 'Entry fee', bn: 'প্রবেশ মূল্য' }, t(staff))}</ul>
        <div class="room-go"><a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.en + ', Kushtia, Bangladesh')}" target="_blank" rel="noopener">${icon('pin')}${t({ en: 'Show on the map', bn: 'ম্যাপে দেখুন' })}</a><a class="btn line" ${go('explore', 'around')}>${t({ en: 'How to get there', bn: 'কীভাবে যাবেন' })}</a></div></div></div></div>
      ${tours.length ? `<section class="section wrap"><div class="section-head"><h2>${t({ en: 'Tours that go there', bn: 'যে ট্যুরে যাওয়া যায়' })}</h2></div><div class="packs">${tours.map(Trip.pack).join('')}</div></section>` : ''}
      <section class="section wrap"><div class="section-head"><h2>${t({ en: 'Nearby', bn: 'কাছাকাছি' })}</h2></div><div class="spots">${p.near.map(Trip.place).map(Trip.card).join('')}</div></section>`;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-photo]'); if (!b) return;
    photo = +b.dataset.photo; document.getElementById('photo').innerHTML = art(photo);
    document.querySelectorAll('[data-photo]').forEach((x) => x.classList.toggle('on', x === b));
  });
  Site.start({ id: 'place', section: 'explore', make });
})();
