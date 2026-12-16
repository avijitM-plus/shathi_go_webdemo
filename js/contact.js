/* Contact: call, write or come by. The form follows POST /contact, the rest comes from GET /settings (business.*, contact.topics) */
(function () {
  const { D, t, num, icon, hero, keep, toast } = Site, { esc, words } = Form, B = D.business;
  const T = {
    title: { en: 'Contact', bn: 'যোগাযোগ' }, call: { en: 'Call us', bn: 'ফোন করুন' }, whatsapp: { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' }, email: { en: 'Email', bn: 'ইমেইল' },
    write: { en: 'Write to us', bn: 'আমাদের লিখুন' }, writeLine: { en: 'For orders and bookings of today, calling is faster.', bn: 'আজকের অর্ডার বা বুকিংয়ের জন্য ফোন করাই দ্রুত।' },
    topic: { en: 'What is it about?', bn: 'কী বিষয়ে?' }, choose: { en: 'Choose a topic', bn: 'একটি বিষয় বাছুন' }, message: { en: 'Your message', bn: 'আপনার কথা' }, send: { en: 'Send message', bn: 'মেসেজ পাঠান' },
    noTopic: { en: 'Please choose a topic.', bn: 'একটি বিষয় বাছুন।' }, noMessage: { en: 'Please write a few words.', bn: 'কয়েকটি কথা লিখুন।' },
    thanks: { en: 'We have your message', bn: 'আপনার মেসেজ পেয়েছি' }, soon: { en: 'We answer by phone.', bn: 'আমরা ফোনে উত্তর দেব।' }, soonMail: { en: 'We answer by phone or email.', bn: 'আমরা ফোনে বা ইমেইলে উত্তর দেব।' }, again: { en: 'Write another message', bn: 'আরেকটি মেসেজ লিখুন' },
    find: { en: 'Find us', bn: 'যেভাবে আসবেন' }, map: { en: 'Open in Google Maps', bn: 'গুগল ম্যাপে খুলুন' }, hours: { en: 'Opening hours', bn: 'খোলা থাকে' }, follow: { en: 'Follow us', bn: 'আমাদের ফলো করুন' },
    open: { en: 'Open now', bn: 'এখন খোলা' }, closed: { en: 'Closed now', bn: 'এখন বন্ধ' },
  };
  const tt = (k) => t(T[k]);
  const F = { name: '', phone: '', email: '', topic: '', message: '' };
  let errors = {}, sent = null;
  const fill = () => { if (keep('account') === true) Object.assign(F, { name: t(D.customer.name), phone: D.customer.phone }); };
  const field = (name, label, o) => Form.field(F, errors, name, label, o);

  // Open or closed, by the clock in Bangladesh
  function openNow() {
    const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit' });
    return now >= B.from && now < B.to;
  }
  const way = (href, k, i, value, blank) => `<a class="way" href="${href}"${blank ? ' target="_blank" rel="noopener"' : ''}>${icon(i)}<span><b>${tt(k)}</b>${value}</span></a>`;

  const topics = () => `<div class="field ${errors.topic ? 'wrong' : ''}"><label for="f-topic">${tt('topic')}</label><select id="f-topic" name="topic" ${errors.topic ? 'aria-invalid="true" aria-describedby="e-topic"' : ''}><option value="">${tt('choose')}</option>${B.topics.map((x, i) => `<option value="${i}" ${F.topic === String(i) ? 'selected' : ''}>${t(x)}</option>`).join('')}</select>${errors.topic ? `<p class="error" id="e-topic">${t(errors.topic)}</p>` : ''}</div>`;
  const form = () => `<form class="write" novalidate><h2>${tt('write')}</h2><p class="soft">${tt('writeLine')}</p>
    <div class="two">${field('name', t(words.name), { auto: 'name' })}${field('phone', t(words.phone), { type: 'tel', auto: 'tel', mode: 'tel', hint: '01XXXXXXXXX' })}</div>
    ${field('email', t(words.email), { type: 'email', auto: 'email', more: t(words.opt) })}${B.topics.length ? topics() : ''}${field('message', tt('message'), { big: true })}
    <button class="btn">${tt('send')}</button></form>`;
  const done = () => `<div class="write thanks" role="status"><i>${icon('check')}</i><h2 tabindex="-1">${tt('thanks')}</h2><p>${t(sent.email ? T.soonMail : T.soon)}</p><blockquote>${sent.topic ? `<b>${sent.topic}</b>` : ''}${esc(sent.message)}</blockquote><button class="btn line" data-again>${tt('again')}</button></div>`;
  const inner = () => (sent ? done() : form());
  const draw = () => Form.redraw(document.getElementById('write'), inner);

  const make = () => {
    const open = openNow();
    return `${hero(D.hero.contact, false)}<div class="wrap"><div class="menu-title"><h1>${tt('title')}</h1></div>
      <div class="ways">${way(`tel:${B.phoneRaw}`, 'call', 'phone', t(B.phone))}${way(`https://wa.me/${B.whatsappRaw}`, 'whatsapp', 'chat', t(B.whatsapp), true)}${way(`mailto:${B.email}`, 'email', 'mail', B.email)}</div>
      <div class="contact-page"><div id="write">${inner()}</div>
        <aside class="find"><h2>${tt('find')}</h2><div class="map">${Art.map()}</div><p class="address">${icon('pin')}<span><b>${t({ en: 'Shathi Food Park & Resort', bn: 'সাথী ফুড পার্ক এন্ড রিসোর্ট' })}</b>${t(B.place)}</span></p>
          <a class="btn line" href="https://www.google.com/maps/search/?api=1&query=Bheramara%2C+Kushtia%2C+Bangladesh" target="_blank" rel="noopener">${icon('pin')}${tt('map')}</a>
          <h3>${tt('hours')}</h3><p class="hours"><b class="${open ? 'yes' : 'no'}">${open ? tt('open') : tt('closed')}</b>${t(B.hours)}</p>
          <h3>${tt('follow')}</h3><div class="chips"><a class="chip" href="${B.facebook}" target="_blank" rel="noopener">Facebook</a>${['Instagram', 'YouTube'].map((n) => `<button class="chip" data-way="${n}">${n}</button>`).join('')}</div></aside></div></div>`;
  };

  document.addEventListener('input', (e) => { if (!e.target.closest('.write')) return; F[e.target.name] = e.target.value; Form.ok(errors, e.target); });
  document.addEventListener('click', (e) => {
    const w = e.target.closest('[data-way]');
    if (w) { const n = T[w.dataset.way] ? tt(w.dataset.way) : w.dataset.way; toast({ en: `Demo: this button opens “${n}”.`, bn: `ডেমো: এই বোতামে “${n}” খুলবে।` }); }
    if (e.target.closest('[data-again]')) { sent = null; F.topic = F.message = ''; draw(); document.getElementById('f-topic')?.focus(); }
  });
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('.write')) return;
    e.preventDefault(); errors = Form.contact(F);
    if (B.topics.length && !F.topic) errors.topic = T.noTopic;
    if (F.message.trim().length < 5) errors.message = T.noMessage;
    if (Object.keys(errors).length) { draw(); return document.querySelector('.write [aria-invalid]').focus(); }
    sent = { email: !!F.email, topic: F.topic && t(B.topics[+F.topic]), message: F.message.trim() };
    draw(); const h = document.querySelector('.thanks h2'); h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'center' });
  });
  fill();
  Site.start({ id: 'contact', make });
})();
