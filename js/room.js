/* The page of one room: room.html?id=r1 */
(function () {
  const { D, W, t, num, money, icon, go, url } = Site;
  const r = Stay.room(url.get('id')) || D.rooms[0];
  const photos = [(o) => Art.room(r.n, o), (o) => Art.room(r.n, { view: '190 120 200 150', ...o }), (o) => Art.room(r.n, { view: '0 20 200 150', ...o }), () => Art.river({ mood: 'day' })];
  let photo = 0;
  const list = (title, ids) => `<h2>${t(title)}</h2><ul class="ticks">${ids.map((f) => `<li>${icon(D.facilities[f].icon)}${t(D.facilities[f])}</li>`).join('')}</ul>`;

  const make = () => {
    const s = Stay.get(), free = Stay.free(r), on = Stay.has(r.id), n = s.from ? Days.between(s.from, s.to) : 0, others = Stay.sum().rooms.filter((x) => x !== r);
    return `<div class="wrap"><a class="back" ${go('resort')}>${icon('back')}${t({ en: 'All rooms', bn: 'সব রুম' })}</a>
      <div class="food-page"><div class="photos"><div class="pic big" id="photo">${photos[photo]()}</div><div class="thumbs">${photos.map((p, i) => `<button class="${i === photo ? 'on' : ''}" data-photo="${i}" aria-label="${t(W.picture)} ${num(i + 1)}">${p()}</button>`).join('')}</div></div>
      <div class="food-info room-info"><h1>${t(r)}</h1>${Stay.facts(r)}<p>${t(D.resort.about)}</p>
        <div class="price">${money(r.price)} <small>${t({ en: 'per night', bn: 'প্রতি রাত' })}</small></div>
        ${Stay.days()}
        ${!s.from ? '' : free ? `<p class="found good">${icon('check')}${t({ en: `Free on these days. ${Days.nights(n)}: ${money(r.price * n)}`, bn: `এই দিনগুলোতে খালি। ${Days.nights(n)}: ${money(r.price * n)}` })}</p>` : `<div class="paused"><div><b>${t({ en: 'Taken on these days', bn: 'এই দিনগুলোতে খালি নেই' })}</b>${t({ en: 'Choose other days, or see the other rooms.', bn: 'অন্য দিন বাছুন, বা অন্য রুম দেখুন।' })}</div></div>`}
        <div class="room-go">${on ? `<a class="btn" ${Stay.next()}>${t(others.length ? { en: `Continue with ${others.length + 1} rooms`, bn: `${num(others.length + 1)}টি রুম নিয়ে এগিয়ে যান` } : { en: 'Continue', bn: 'এগিয়ে যান' })}</a><a class="btn line" ${go('resort')}>${t({ en: 'Add another room', bn: 'আরেকটি রুম যোগ করুন' })}</a>` : `<button class="btn" data-stay="${free ? r.id : 'days'}">${t(free ? { en: 'Choose this room', bn: 'এই রুম বাছুন' } : { en: 'Choose other days', bn: 'অন্য দিন বাছুন' })}</button>`}</div>
        <p class="soft small">${t(Stay.W.phone)} ${t({ en: 'More guests than beds? We talk about it on the phone.', bn: 'বেডের চেয়ে বেশি অতিথি? ফোনে কথা বলে নেব।' })}</p>
        ${list({ en: 'In the room', bn: 'রুমে যা আছে' }, r.has)}${list({ en: 'Included in the price', bn: 'দামের মধ্যে যা আছে' }, r.included)}</div></div></div>`;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-photo]'); if (!b) return;
    photo = +b.dataset.photo; document.getElementById('photo').innerHTML = photos[photo]();
    document.querySelectorAll('[data-photo]').forEach((x) => x.classList.toggle('on', x === b));
  });
  Site.start({ id: 'room', section: 'resort', make });
})();
