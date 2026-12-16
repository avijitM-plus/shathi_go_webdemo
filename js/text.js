/* The text pages: text.html?id=about, privacy, terms, refund. The real website shows body_html of GET /pages/{slug}.
   SAMPLE TEXTS. They only repeat rules that are decided. What is not decided stands in [ ] and is marked yellow. */
(function () {
  const { D, t, go, url, icon } = Site;
  const h = (en, bn) => ['h', { en, bn }], p = (en, bn) => ['p', { en, bn }], li = (...x) => ['ul', x.map(([en, bn]) => ({ en, bn }))];
  const texts = {
    about: [
      ['pic'], p('Shathi Food Park & Resort is in Bheramara, Kushtia, near the Hardinge Bridge and the Lalon Shah Bridge.', 'সাথী ফুড পার্ক এন্ড রিসোর্ট কুষ্টিয়ার ভেড়ামারায়, হার্ডিঞ্জ ব্রিজ ও লালন শাহ সেতুর কাছে।'),
      p('You can eat with us, stay the night, take time for yourself, let the children play, and see Kushtia from here.', 'এখানে খেতে পারেন, রাতে থাকতে পারেন, নিজের জন্য সময় নিতে পারেন, শিশুরা খেলতে পারে, আর এখান থেকেই কুষ্টিয়া ঘুরে দেখতে পারেন।'),
      h('What you find here', 'এখানে যা আছে'), ['links'],
      h('Our story', 'আমাদের গল্প'), p('[The owner writes here who started Shathi, when, and why.]', '[মালিক এখানে লিখবেন কে, কবে এবং কেন সাথী শুরু করেছেন।]'),
    ],
    privacy: [
      h('What we save', 'আমরা যা রাখি'), li(['Your name, mobile number and, if you give it, your email', 'আপনার নাম, মোবাইল নম্বর এবং দিলে ইমেইল'], ['The address for a delivery', 'ডেলিভারির ঠিকানা'], ['Your orders, bookings, reviews and messages', 'আপনার অর্ডার, বুকিং, রিভিউ ও মেসেজ']),
      h('Who sees it', 'কারা দেখে'), li(['Our staff, for the part they work in', 'আমাদের স্টাফ, যে যার কাজের অংশটুকু'], ['The rider: name, number and address, only for your order', 'রাইডার: নাম, নম্বর ও ঠিকানা, শুধু আপনার অর্ডারের জন্য'], ['SSLCommerz, when you pay online. You type your card only on their page', 'অনলাইনে টাকা দিলে SSLCommerz। কার্ডের তথ্য শুধু তাদের পেজেই লিখবেন']),
      h('Visits to this website', 'ওয়েবসাইটে আসা'), p('We count how many people open a page. For this we save a random number, no name. It is removed after two days.', 'কত জন পেজ খোলে তা গুনি। এজন্য নাম নয়, একটি এলোমেলো নম্বর রাখি। দুই দিন পর সেটি মুছে যায়।'),
      h('Deleting your account', 'অ্যাকাউন্ট মোছা'), p('You can delete your account yourself, at once. Your name, number, email and addresses are removed. Past orders and bookings stay, with the details written on them.', 'আপনি নিজেই সঙ্গে সঙ্গে অ্যাকাউন্ট মুছতে পারেন। নাম, নম্বর, ইমেইল ও ঠিকানা মুছে যায়। আগের অর্ডার ও বুকিং তাতে লেখা তথ্যসহ থাকে।'), ['delete'],
      p('[The owner decides how long past orders are kept.]', '[আগের অর্ডার কত দিন রাখা হবে, মালিক ঠিক করবেন।]'),
    ],
    terms: [
      h('Orders', 'অর্ডার'), li(['We cook and bring your order as soon as possible after we confirm it', 'নিশ্চিত করার পর যত দ্রুত সম্ভব রান্না করে পৌঁছে দিই'], ['The price is fixed when you order. Later changes do not touch it', 'অর্ডারের সময়ের দামই থাকে। পরে দাম বদলালেও আপনার অর্ডার বদলায় না'], ['An order to be paid online is cancelled by itself when it is not paid in time', 'অনলাইনে টাকা দেওয়ার অর্ডার সময়মতো টাকা না এলে নিজে থেকেই বাতিল হয়']),
      h('Rooms, parlor and tours', 'রুম, পার্লার ও ট্যুর'), li(['You send a request and pay nothing online', 'আপনি অনুরোধ পাঠান, অনলাইনে কোনো টাকা লাগে না'], ['The booking counts after we confirmed it by phone', 'ফোনে নিশ্চিত করার পর বুকিং পাকা হয়'], ['To change or cancel, please phone us', 'বদলাতে বা বাতিল করতে ফোন করুন']),
      h('Reviews', 'রিভিউ'), p('You can rate what you received. We read each review before others see it, and may answer it.', 'যা পেয়েছেন তার রিভিউ দিতে পারেন। অন্যরা দেখার আগে আমরা পড়ি, উত্তরও দিতে পারি।'),
      h('Kids Zone', 'কিডস জোন'), p('[The owner writes here the rules for children and parents.]', '[শিশু ও অভিভাবকদের নিয়ম মালিক এখানে লিখবেন।]'),
    ],
    refund: [
      h('Cancelling an order', 'অর্ডার বাতিল'), p('Open your order and press “Ask to cancel this order”. The button is there as long as cancelling is possible. We look at it and phone you.', 'আপনার অর্ডার খুলে “অর্ডার বাতিলের অনুরোধ করুন” চাপুন। যতক্ষণ বাতিল করা যায় ততক্ষণ বোতামটি থাকে। আমরা দেখে ফোন করব।'),
      h('Getting your money back', 'টাকা ফেরত'), li(['We send it by bKash or another mobile service, in cash, or to a bank account', 'বিকাশ বা অন্য মোবাইল সেবায়, নগদে বা ব্যাংকে পাঠাই'], ['With an account you can also keep it as credit for your next order', 'অ্যাকাউন্ট থাকলে পরের অর্ডারের জন্য ক্রেডিট হিসেবেও রাখতে পারেন']),
      p('[The owner writes here how many days it takes.]', '[কত দিন লাগে, মালিক এখানে লিখবেন।]'),
      h('Something is wrong or missing', 'কিছু ভুল বা কম এলে'), p('Please phone us.', 'আমাদের ফোন করুন।'), p('[The owner writes here until when, and what happens then.]', '[কত সময়ের মধ্যে এবং এরপর কী হবে, মালিক এখানে লিখবেন।]'),
      h('Bookings', 'বুকিং'), p('[The owner writes here what happens with money paid for a room, the parlor or a tour when the booking is cancelled.]', '[রুম, পার্লার বা ট্যুরের বুকিং বাতিল হলে দেওয়া টাকার কী হবে, মালিক এখানে লিখবেন।]'),
    ],
  };
  const x = D.texts.find((d) => d.id === url.get('id')) || D.texts[0];
  const mark = (s) => s.replace(/\[.*?\]/g, (m) => `<mark>${m}</mark>`);
  const block = ([kind, v]) => ({
    h: () => `<h2>${t(v)}</h2>`, p: () => `<p>${mark(t(v))}</p>`, ul: () => `<ul>${v.map((i) => `<li>${t(i)}</li>`).join('')}</ul>`,
    pic: () => `<div class="text-pic">${Art.river({ mood: 'day' })}</div>`, delete: () => `<p><a ${go('account', 'delete')}>${t({ en: 'Delete my account', bn: 'অ্যাকাউন্ট মুছুন' })}</a></p>`,
    links: () => `<ul class="text-links">${D.pages.slice(0, 6).map((g) => `<li><a ${go(g.id)}><b>${t(g)}</b><span>${t(g.line)}</span></a></li>`).join('')}</ul>`,
  })[kind]();
  const center = () => { const on = document.querySelector('.side-nav [aria-current]'), n = on?.parentNode; if (n) n.scrollLeft = on.offsetLeft - n.offsetLeft - 16; };
  Site.start({ id: 'text', make: () => {
    document.title = t({ en: `${x.en} | Shathi Food Park & Resort`, bn: `${x.bn} | সাথী ফুড পার্ক এন্ড রিসোর্ট` });
    return `<div class="wrap account"><div class="side-nav"><nav aria-label="${t(Site.W.info)}">${D.texts.map((d) => `<a ${go('text', d.id)} ${d === x ? 'aria-current="page"' : ''}>${t(d)}</a>`).join('')}</nav></div>
      <article class="area text-page"><h1>${t(x)}</h1><p class="tip demo-note">${icon('chat')}${t({ en: 'Sample text to show the look. The owner writes the final text.', bn: 'চেহারা দেখানোর নমুনা লেখা। চূড়ান্ত লেখা মালিক লিখবেন।' })}</p>${texts[x.id].map(block).join('')}<p class="soft">${t({ en: 'Questions?', bn: 'প্রশ্ন আছে?' })} <a ${go('contact')}>${t({ en: 'Contact us', bn: 'যোগাযোগ করুন' })}</a></p></article></div>`;
  }, after: center });
})();
