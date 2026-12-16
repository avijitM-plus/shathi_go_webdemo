/* SAMPLE CONTENT ONLY. Prices, offers, distances, hours, names and phone numbers are invented for the demo. */
window.DATA = {
  pages: [
    { id: 'restaurant', en: 'Restaurant', bn: 'রেস্টুরেন্ট', line: { en: 'Cooked when you order', bn: 'অর্ডারের পরেই রান্না' } },
    { id: 'grocery', en: 'Grocery', bn: 'গ্রোসারি', line: { en: 'Rice, oil, eggs, vegetables', bn: 'চাল, তেল, ডিম, সবজি' } },
    { id: 'resort', en: 'Resort', bn: 'রিসোর্ট', line: { en: 'Rooms near the Padma', bn: 'পদ্মার কাছে রুম' } },
    { id: 'parlor', en: 'Parlor', bn: 'পার্লার', line: { en: 'Hair, skin and bridal', bn: 'চুল, ত্বক ও বউ সাজ' } },
    { id: 'kids', en: 'Kids Zone', bn: 'কিডস জোন', line: { en: 'Rides and their prices', bn: 'রাইড ও দাম' } },
    { id: 'explore', en: 'Explore Kushtia', bn: 'কুষ্টিয়া ঘুরুন', line: { en: 'Places, trips and packages', bn: 'দেখার জায়গা, ভ্রমণ ও প্যাকেজ' } },
    { id: 'gallery', en: 'Gallery', bn: 'গ্যালারি', line: { en: 'Photos and videos', bn: 'ছবি ও ভিডিও' } },
    { id: 'contact', en: 'Contact', bn: 'যোগাযোগ', line: { en: 'Phone, map and form', bn: 'ফোন, ম্যাপ ও ফর্ম' } },
  ],
  texts: [
    { id: 'about', en: 'About us', bn: 'আমাদের কথা' },
    { id: 'privacy', en: 'Privacy policy', bn: 'প্রাইভেসি পলিসি' },
    { id: 'terms', en: 'Terms and conditions', bn: 'শর্তাবলি' },
    { id: 'refund', en: 'Refund policy', bn: 'রিফান্ড পলিসি' },
  ],
  business: {
    place: { en: 'Bheramara, Kushtia', bn: 'ভেড়ামারা, কুষ্টিয়া' },
    phone: { en: '01324-177866', bn: '০১৩২৪-১৭৭৮৬৬' },
    phoneRaw: '+8801324177866',
    hours: { en: 'Every day, 10 am to 11 pm', bn: 'প্রতিদিন সকাল ১০টা থেকে রাত ১১টা' }, from: '10:00', to: '23:00',
    whatsapp: { en: '01324-177866', bn: '০১৩২৪-১৭৭৮৬৬' },
    whatsappRaw: '8801324177866',
    facebook: 'https://www.facebook.com/shathifoodpark/',
    email: 'hello@example.com',
    // The admin writes this list. Without any topic the form does not ask.
    topics: [{ en: 'My order', bn: 'আমার অর্ডার' }, { en: 'A room or a trip', bn: 'রুম বা ভ্রমণ' }, { en: 'The parlor', bn: 'পার্লার' }, { en: 'Something else', bn: 'অন্য কিছু' }],
  },

  bar: { text: { en: 'Free delivery today from ৳800', bn: 'আজ ৳৮০০ থেকে ডেলিভারি ফ্রি' }, link: { en: 'Order now', bn: 'অর্ডার করুন' }, to: 'restaurant' },
  popup: {
    pic: () => Art.food('kebab'),
    title: { en: 'Kebab evening', bn: 'কাবাব সন্ধ্যা' },
    text: { en: '25% off all kebabs from 6 pm, this Friday only.', bn: 'শুধু এই শুক্রবার সন্ধ্যা ৬টা থেকে সব কাবাবে ২৫% ছাড়।' },
    link: { en: 'See the kebabs', bn: 'কাবাব দেখুন' }, to: 'restaurant',
  },

  // Offers come first, then pictures and clips. Heading, line and button are optional.
  // focus: which part of a wide picture stays visible on a phone, in % from the left (like object-position).
  hero: {
    home: [
      { kind: 'offer', tone: 'primary', pic: () => Art.food('burger', { bg: ['#fff6da', '#ffdc7a'] }), title: { en: '20% off every burger', bn: 'সব বার্গারে ২০% ছাড়' }, text: { en: 'Until Thursday, for delivery and takeaway.', bn: 'বৃহস্পতিবার পর্যন্ত, ডেলিভারি ও টেকঅ্যাওয়েতে।' }, link: { en: 'See the burgers', bn: 'বার্গার দেখুন' }, to: 'restaurant', at: 'burgers' },
      { kind: 'picture', tone: 'secondary', pic: () => Art.room(1), title: { en: 'Stay a night near the Padma', bn: 'পদ্মার কাছে এক রাত' }, text: { en: 'Choose your dates. We call you to confirm.', bn: 'তারিখ বেছে নিন। আমরা ফোনে নিশ্চিত করব।' }, link: { en: 'See the rooms', bn: 'রুম দেখুন' }, to: 'resort' },
      { kind: 'clip', focus: 69, pic: () => Art.wheel() },
    ],
    restaurant: [
      { kind: 'offer', tone: 'secondary', pic: () => Art.food('biryani'), title: { en: 'Chicken biryani, 15% off', bn: 'চিকেন বিরিয়ানিতে ১৫% ছাড়' }, text: { en: 'Until Thursday, for delivery and takeaway.', bn: 'বৃহস্পতিবার পর্যন্ত, ডেলিভারি ও টেকঅ্যাওয়েতে।' }, link: { en: 'See biryani', bn: 'বিরিয়ানি দেখুন' }, to: 'restaurant', at: 'biryani' },
      { kind: 'offer', tone: 'primary', pic: () => Art.food('burger', { bg: ['#fff6da', '#ffdc7a'] }), title: { en: '20% off every burger', bn: 'সব বার্গারে ২০% ছাড়' }, text: { en: 'Until Thursday, for delivery and takeaway.', bn: 'বৃহস্পতিবার পর্যন্ত, ডেলিভারি ও টেকঅ্যাওয়েতে।' }, link: { en: 'See the burgers', bn: 'বার্গার দেখুন' }, to: 'restaurant', at: 'burgers' },
      { kind: 'picture', focus: 66, pic: () => Art.spread() },
    ],
    grocery: [
      { kind: 'offer', tone: 'secondary', pic: () => Art.grocery('tomato'), title: { en: 'Tomato, 15% off', bn: 'টমেটোতে ১৫% ছাড়' }, text: { en: 'Until Thursday, while there is stock.', bn: 'বৃহস্পতিবার পর্যন্ত, স্টক থাকা পর্যন্ত।' }, link: { en: 'See vegetables', bn: 'সবজি দেখুন' }, to: 'grocery', at: 'vegetables' },
      { kind: 'offer', tone: 'primary', pic: () => Art.grocery('oil'), title: { en: 'Mustard oil, 10% off', bn: 'সরিষার তেলে ১০% ছাড়' }, text: { en: 'Until Thursday, while there is stock.', bn: 'বৃহস্পতিবার পর্যন্ত, স্টক থাকা পর্যন্ত।' }, link: { en: 'See oil and rice', bn: 'তেল ও চাল দেখুন' }, to: 'grocery', at: 'staples' },
    ],
    contact: [
      { kind: 'clip', tone: 'secondary', pic: () => Art.river({ mood: 'day' }), title: { en: 'Come by, call or write', bn: 'আসুন, ফোন করুন বা লিখুন' }, text: { en: 'We are in Bheramara, close to the two bridges.', bn: 'আমরা ভেড়ামারায়, দুই সেতুর কাছে।' } },
    ],
    gallery: [
      { kind: 'picture', focus: 66, pic: () => Art.spread() },
      { kind: 'clip', focus: 66, pic: () => Art.river() },
      { kind: 'clip', focus: 69, pic: () => Art.wheel() },
    ],
    kids: [
      { kind: 'clip', tone: 'primary', pic: () => Art.ride('carousel'), title: { en: 'Come and play', bn: 'এসো, খেলি' }, text: { en: 'Know the age and price of every ride before you come.', bn: 'আসার আগেই জানুন কোন রাইডে কত বয়স ও দাম।' } },
      { kind: 'clip', focus: 69, pic: () => Art.wheel() },
    ],
    explore: [
      { kind: 'clip', tone: 'secondary', pic: () => Art.place('hardinge'), title: { en: 'Explore Kushtia from here', bn: 'এখান থেকেই ঘুরুন কুষ্টিয়া' }, text: { en: 'Old bridges, Lalon and Tagore. We plan the trip with you.', bn: 'পুরোনো সেতু, লালন আর রবীন্দ্রনাথ। ভ্রমণ সাজাই একসাথে।' }, link: { en: 'Plan your trip', bn: 'ভ্রমণ সাজান' }, to: 'explore', at: 'plan' },
      { kind: 'clip', focus: 66, pic: () => Art.river() },
    ],
    parlor: [
      { kind: 'offer', tone: 'secondary', pic: () => Art.parlor(), title: { en: 'Getting ready for a wedding?', bn: 'বিয়ের সাজের কথা ভাবছেন?' }, text: { en: 'Choose a package and leave out what you do not need.', bn: 'প্যাকেজ বাছুন, যা লাগবে না তা বাদ দিন।' }, link: { en: 'See the packages', bn: 'প্যাকেজ দেখুন' }, to: 'parlor', at: 'packages' },
    ],
    resort: [
      { kind: 'picture', tone: 'secondary', pic: () => Art.room(1), title: { en: 'Stay a night near the Padma', bn: 'পদ্মার কাছে এক রাত' }, text: { en: 'Choose your days and see which rooms are free.', bn: 'দিন বাছুন, কোন রুম খালি দেখুন।' } },
      { kind: 'clip', focus: 66, pic: () => Art.river({ mood: 'day' }) },
    ],
  },
  // Delivery areas, as the admin enters them. min: smallest order, before the coupon.
  zones: [
    { id: 'z1', fee: 40, min: 150, minutes: 35, en: 'Bheramara town', bn: 'ভেড়ামারা শহর' },
    { id: 'z2', fee: 60, min: 300, minutes: 50, en: 'Around Bheramara', bn: 'ভেড়ামারার আশপাশ' },
    { id: 'z3', fee: 120, min: 800, minutes: 80, en: 'Kushtia town', bn: 'কুষ্টিয়া শহর' },
  ],
  rules: { freeFrom: 800, nights: 1, ahead: 90, vat: { food: 5, grocery: 0, resort: 5, parlor: 5, tours: 5 } },
  coupons: [{ code: 'SAMPLE50', off: 50, from: 300, en: '৳50 off, from ৳300', bn: '৳৩০০ থেকে ৳৫০ ছাড়' }],
  // The signed-in customer of the demo
  customer: { name: { en: 'Sample Customer', bn: 'নমুনা গ্রাহক' }, phone: '01700000000', email: 'sample@example.com', credit: 200, addresses: [
    { zone: 'z1', en: 'Home', bn: 'বাসা', text: { en: 'Sample house, sample road', bn: 'নমুনা বাড়ি, নমুনা রাস্তা' } },
    { zone: 'z2', en: 'Shop', bn: 'দোকান', text: { en: 'Sample market', bn: 'নমুনা বাজার' } },
  ] },
  // What customers see while online orders are paused. The admin writes the message for each reason.
  paused: { title: { en: 'The kitchen is very busy', bn: 'রান্নাঘরে এখন অনেক চাপ' }, text: { en: 'We take online orders again at 8:30 pm. You can still look at the menu, or order at the counter.', bn: 'রাত ৮:৩০ থেকে আবার অনলাইন অর্ডার নেব। এখন মেনু দেখতে পারেন, বা কাউন্টারে অর্ডার করতে পারেন।' } },

  // Groups of the menu
  menu: [
    { id: 'biryani', en: 'Biryani and khichuri', bn: 'বিরিয়ানি ও খিচুড়ি' },
    { id: 'burgers', en: 'Burgers', bn: 'বার্গার' },
    { id: 'grill', en: 'Grill and fry', bn: 'গ্রিল ও ফ্রাই' },
    { id: 'rice', en: 'Fried rice and noodles', bn: 'ফ্রাইড রাইস ও নুডলস' },
    { id: 'snacks', en: 'Snacks and sweets', bn: 'নাশতা ও মিষ্টি' },
    { id: 'drinks', en: 'Drinks', bn: 'পানীয়' },
  ],
  // Round pictures on the home page
  categories: [
    { art: 'biryani', at: 'biryani', en: 'Biryani', bn: 'বিরিয়ানি' },
    { art: 'burger', at: 'burgers', en: 'Burgers', bn: 'বার্গার' },
    { art: 'khichuri', at: 'biryani', en: 'Khichuri', bn: 'খিচুড়ি' },
    { art: 'kebab', at: 'grill', en: 'Kebab', bn: 'কাবাব' },
    { art: 'noodles', at: 'rice', en: 'Noodles', bn: 'নুডলস' },
    { art: 'friedrice', at: 'rice', en: 'Fried rice', bn: 'ফ্রাইড রাইস' },
    { art: 'fuchka', at: 'snacks', en: 'Snacks', bn: 'নাশতা' },
    { art: 'mishti', at: 'snacks', en: 'Sweets', bn: 'মিষ্টি' },
    { art: 'lassi', at: 'drinks', en: 'Cold drinks', bn: 'ঠান্ডা পানীয়' },
    { art: 'tea', at: 'drinks', en: 'Tea', bn: 'চা' },
  ],

  // price: the lowest one when there are sizes. off: discount in %, never on extras. minutes: cooking time.
  foods: [
    { id: 'f1', cat: 'biryani', art: 'biryani', price: 220, off: 15, minutes: 20, star: true, rating: [4.6, 38], en: 'Chicken biryani', bn: 'চিকেন বিরিয়ানি', line: { en: 'Fragrant rice with chicken, egg and potato', bn: 'সুগন্ধি চালে মুরগি, ডিম ও আলু' },
      sizes: [{ id: 'half', price: 220, en: 'Half, for one person', bn: 'হাফ, একজনের জন্য' }, { id: 'full', price: 400, en: 'Full, for two people', bn: 'ফুল, দুজনের জন্য' }, { id: 'family', price: 1140, en: 'Family, for six people', bn: 'ফ্যামিলি, ছয়জনের জন্য' }],
      extras: [{ id: 'egg', price: 20, en: 'Boiled egg', bn: 'সেদ্ধ ডিম' }, { id: 'chicken', price: 90, en: 'Piece of chicken', bn: 'মুরগির পিস' }, { id: 'salad', price: 30, en: 'Salad', bn: 'সালাদ' }] },
    { id: 'f9', cat: 'biryani', art: 'tehari', price: 280, minutes: 20, rating: [4.4, 17], en: 'Beef tehari', bn: 'গরুর তেহারি', line: { en: 'Small pieces of beef, mustard oil and green chili', bn: 'ছোট টুকরা গরুর মাংস, সরিষার তেল ও কাঁচা মরিচ' },
      sizes: [{ id: 'half', price: 280, en: 'Half', bn: 'হাফ' }, { id: 'full', price: 500, en: 'Full', bn: 'ফুল' }], extras: [{ id: 'salad', price: 30, en: 'Salad', bn: 'সালাদ' }] },
    { id: 'f2', cat: 'biryani', art: 'khichuri', price: 280, minutes: 25, star: true, en: 'Beef khichuri', bn: 'গরুর খিচুড়ি', line: { en: 'Soft yellow rice with slow-cooked beef', bn: 'ভুনা খিচুড়ি, সাথে কষা গরুর মাংস' }, extras: [{ id: 'egg', price: 25, en: 'Fried egg', bn: 'ডিম ভাজি' }, { id: 'pickle', price: 15, en: 'Mango pickle', bn: 'আমের আচার' }] },
    { id: 'f3', cat: 'burgers', art: 'burger', price: 250, off: 20, minutes: 15, star: true, rating: [4.5, 52], en: 'Chicken cheese burger', bn: 'চিকেন চিজ বার্গার', line: { en: 'Cheese, tomato and crisp lettuce', bn: 'চিজ, টমেটো ও লেটুস' }, extras: [{ id: 'cheese', price: 40, en: 'Slice of cheese', bn: 'চিজ স্লাইস' }, { id: 'fries', price: 80, en: 'French fries', bn: 'ফ্রেঞ্চ ফ্রাই' }] },
    { id: 'f10', cat: 'burgers', art: 'beefburger', price: 380, off: 20, minutes: 18, en: 'Double beef burger', bn: 'ডাবল বিফ বার্গার', line: { en: 'Two beef patties and double cheese', bn: 'দুটি বিফ প্যাটি ও ডাবল চিজ' }, extras: [{ id: 'cheese', price: 40, en: 'Slice of cheese', bn: 'চিজ স্লাইস' }, { id: 'fries', price: 80, en: 'French fries', bn: 'ফ্রেঞ্চ ফ্রাই' }] },
    { id: 'f4', cat: 'grill', art: 'kebab', price: 260, minutes: 20, star: true, en: 'Sheekh kebab with naan', bn: 'শিক কাবাব ও নান', line: { en: 'Three skewers from the charcoal grill', bn: 'কয়লায় পোড়ানো তিনটি শিক' }, extras: [{ id: 'naan', price: 30, en: 'Naan', bn: 'নান' }] },
    { id: 'f11', cat: 'grill', art: 'chickenfry', price: 320, minutes: 20, out: true, en: 'Chicken fry, 3 pieces', bn: 'চিকেন ফ্রাই, ৩ পিস', line: { en: 'Crisp outside, with tomato sauce', bn: 'বাইরে মচমচে, সাথে টমেটো সস' } },
    { id: 'f6', cat: 'rice', art: 'friedrice', price: 240, minutes: 15, en: 'Special fried rice', bn: 'স্পেশাল ফ্রাইড রাইস', line: { en: 'Egg, chicken, carrot and peas', bn: 'ডিম, মুরগি, গাজর ও মটরশুঁটি' }, sizes: [{ id: 'one', price: 240, en: 'For one person', bn: 'একজনের জন্য' }, { id: 'three', price: 620, en: 'For three people', bn: 'তিনজনের জন্য' }] },
    { id: 'f5', cat: 'rice', art: 'noodles', price: 200, minutes: 15, en: 'Chicken chow mein', bn: 'চিকেন চাওমিন', line: { en: 'Egg noodles with vegetables', bn: 'সবজি দিয়ে ডিমের নুডলস' } },
    { id: 'f7', cat: 'snacks', art: 'fuchka', price: 80, off: 10, minutes: 5, star: true, en: 'Fuchka, 8 pieces', bn: 'ফুচকা, ৮ পিস', line: { en: 'With sour tamarind water', bn: 'তেঁতুলের টক দিয়ে' } },
    { id: 'f12', cat: 'snacks', art: 'jilapi', price: 60, minutes: 5, en: 'Jilapi, 6 pieces', bn: 'জিলাপি, ৬ পিস', line: { en: 'Warm and crisp', bn: 'গরম ও মচমচে' } },
    { id: 'f13', cat: 'snacks', art: 'mishti', price: 120, en: 'Rosogolla, 7 pieces', bn: 'রসগোল্লা, ৭ পিস', line: { en: 'Soft cheese balls in syrup', bn: 'রসে ভেজা নরম ছানার মিষ্টি' } },
    { id: 'f8', cat: 'drinks', art: 'lassi', price: 120, off: 10, en: 'Mango lassi', bn: 'ম্যাঙ্গো লাচ্ছি', line: { en: 'Cold yoghurt with mango', bn: 'ঠান্ডা দই আর আম' } },
    { id: 'f14', cat: 'drinks', art: 'borhani', price: 70, en: 'Borhani', bn: 'বোরহানি', line: { en: 'Spiced yoghurt drink, good with biryani', bn: 'মসলা দেওয়া দইয়ের পানীয়, বিরিয়ানির সাথে দারুণ' } },
    { id: 'f15', cat: 'drinks', art: 'tea', price: 30, en: 'Milk tea', bn: 'দুধ চা', line: { en: 'One cup', bn: 'এক কাপ' } },
  ],

  // Placeholders, not real opinions
  reviews: [
    { stars: 5, en: 'Customer name', bn: 'গ্রাহকের নাম', text: { en: 'The comment of a customer appears here, after staff approved it.', bn: 'এখানে গ্রাহকের মন্তব্য থাকবে। আগে স্টাফ অনুমোদন করবে।' }, reply: { en: 'The answer of the shop appears here, if there is one.', bn: 'এখানে দোকানের উত্তর থাকবে, যদি থাকে।' } },
    { stars: 4, en: 'Customer name', bn: 'গ্রাহকের নাম', text: { en: 'Another comment, without an answer.', bn: 'আরেকটি মন্তব্য, উত্তর ছাড়া।' } },
  ],

  // Groups of the grocery
  shop: [
    { id: 'vegetables', en: 'Vegetables and fruit', bn: 'সবজি ও ফল' },
    { id: 'staples', en: 'Rice, lentils and oil', bn: 'চাল, ডাল ও তেল' },
    { id: 'fresh', en: 'Eggs, milk and fish', bn: 'ডিম, দুধ ও মাছ' },
    { id: 'tea', en: 'Tea, snacks and water', bn: 'চা, নাশতা ও পানি' },
    { id: 'care', en: 'Hair and body', bn: 'চুল ও শরীরের যত্ন' },
  ],
  // line: the size or weight. stock: how many are left, when staff limit it. gone: stock is 0. pre: pre-order.
  // withFood: starts in the food part of the cart. inMenu: also listed in this group of the restaurant; the customer can then move it
  // between food and grocery. inParlor: also shown in the parlor.
  goods: [
    { id: 'g4', cat: 'vegetables', art: 'potato', price: 40, en: 'Potato', bn: 'আলু', line: { en: '1 kg', bn: '১ কেজি' } },
    { id: 'g5', cat: 'vegetables', art: 'onion', price: 70, star: true, en: 'Local onion', bn: 'দেশি পেঁয়াজ', line: { en: '1 kg', bn: '১ কেজি' } },
    { id: 'g8', cat: 'vegetables', art: 'tomato', price: 80, off: 15, en: 'Tomato', bn: 'টমেটো', line: { en: '1 kg', bn: '১ কেজি' } },
    { id: 'g9', cat: 'vegetables', art: 'chilli', price: 30, en: 'Green chili', bn: 'কাঁচা মরিচ', line: { en: '250 g', bn: '২৫০ গ্রাম' } },
    { id: 'g10', cat: 'vegetables', art: 'banana', price: 60, en: 'Ripe banana', bn: 'পাকা কলা', line: { en: '12 pieces', bn: '১২টি' } },
    { id: 'g11', cat: 'vegetables', art: 'mango', price: 160, pre: true, en: 'Himsagar mango', bn: 'হিমসাগর আম', line: { en: '1 kg', bn: '১ কেজি' } },
    { id: 'g1', cat: 'staples', art: 'rice', price: 420, star: true, rating: [4.5, 24], en: 'Miniket rice', bn: 'মিনিকেট চাল', line: { en: '5 kg', bn: '৫ কেজি' }, about: { en: 'Here staff write about the product: where it comes from and what it is good for.', bn: 'এখানে স্টাফ পণ্যের কথা লিখবে: কোথা থেকে আসে, কী কাজে ভালো।' } },
    { id: 'g12', cat: 'staples', art: 'lentils', price: 150, en: 'Red lentils', bn: 'মসুর ডাল', line: { en: '1 kg', bn: '১ কেজি' } },
    { id: 'g2', cat: 'staples', art: 'oil', price: 250, off: 10, inParlor: true, star: true, en: 'Mustard oil', bn: 'সরিষার তেল', line: { en: '1 litre', bn: '১ লিটার' } },
    { id: 'g6', cat: 'staples', art: 'honey', price: 550, gone: true, en: 'Honey', bn: 'মধু', line: { en: '500 g', bn: '৫০০ গ্রাম' } },
    { id: 'g3', cat: 'fresh', art: 'eggs', price: 150, star: true, en: 'Farm eggs', bn: 'ফার্মের ডিম', line: { en: '12 pieces', bn: '১২টি' } },
    { id: 'g13', cat: 'fresh', art: 'milk', price: 90, en: 'Milk', bn: 'দুধ', line: { en: '1 litre', bn: '১ লিটার' } },
    { id: 'g14', cat: 'fresh', art: 'fish', price: 1200, stock: 3, en: 'Hilsa from the Padma', bn: 'পদ্মার ইলিশ', line: { en: 'About 1 kg', bn: 'প্রায় ১ কেজি' } },
    { id: 'g15', cat: 'tea', art: 'teapack', price: 220, star: true, en: 'Black tea', bn: 'চা পাতা', line: { en: '400 g', bn: '৪০০ গ্রাম' } },
    { id: 'g16', cat: 'tea', art: 'biscuits', price: 50, off: 10, inMenu: 'snacks', en: 'Butter biscuits', bn: 'বাটার বিস্কুট', line: { en: '1 packet', bn: '১ প্যাকেট' } },
    { id: 'g7', cat: 'tea', art: 'water', price: 30, withFood: true, inMenu: 'drinks', en: 'Mineral water', bn: 'মিনারেল ওয়াটার', line: { en: '1 litre', bn: '১ লিটার' } },
    { id: 'g17', cat: 'care', art: 'shampoo', price: 280, inParlor: true, en: 'Herbal shampoo', bn: 'হারবাল শ্যাম্পু', line: { en: '200 ml', bn: '২০০ মিলি' } },
  ],

  // Each real room is its own entry. n: drawing. taken: days from today on which it is booked, only for the demo.
  rooms: [
    { id: 'r1', n: 0, price: 1800, guests: 2, has: ['ac', 'wifi', 'tv', 'bath'], included: ['towels', 'soap'], en: 'Standard room 1', bn: 'স্ট্যান্ডার্ড রুম ১', beds: { en: '1 double bed', bn: '১টি ডাবল বেড' } },
    { id: 'r2', n: 0, price: 1800, guests: 2, has: ['ac', 'wifi', 'tv', 'bath'], included: ['towels', 'soap'], taken: [[2, 6]], en: 'Standard room 2', bn: 'স্ট্যান্ডার্ড রুম ২', beds: { en: '1 double bed', bn: '১টি ডাবল বেড' } },
    { id: 'r3', n: 1, price: 2600, guests: 2, has: ['ac', 'wifi', 'tv', 'bath', 'balcony'], included: ['breakfast', 'towels', 'soap'], en: 'Deluxe room', bn: 'ডিলাক্স রুম', beds: { en: '1 large bed', bn: '১টি বড় বেড' } },
    { id: 'r4', n: 2, price: 4200, guests: 4, has: ['ac', 'wifi', 'tv', 'bath', 'balcony'], included: ['breakfast', 'towels', 'soap'], taken: [[5, 9]], en: 'Family room', bn: 'ফ্যামিলি রুম', beds: { en: '2 double beds', bn: '২টি ডাবল বেড' } },
  ],
  facilities: {
    ac: { icon: 'snow', en: 'Air conditioning', bn: 'এসি' }, wifi: { icon: 'wifi', en: 'Wi-Fi', bn: 'ওয়াইফাই' }, tv: { icon: 'tv', en: 'Television', bn: 'টিভি' }, bath: { icon: 'drop', en: 'Own bathroom', bn: 'নিজস্ব বাথরুম' }, balcony: { icon: 'leaf', en: 'Balcony', bn: 'বারান্দা' },
    breakfast: { icon: 'cup', en: 'Breakfast', bn: 'সকালের নাশতা' }, towels: { icon: 'towel', en: 'Towels', bn: 'তোয়ালে' }, soap: { icon: 'drop', en: 'Soap and shampoo', bn: 'সাবান ও শ্যাম্পু' },
  },
  resort: {
    about: { en: 'Here staff write a few lines about the room: the view, the size and what makes it nice.', bn: 'এখানে স্টাফ রুমের কথা লিখবে: বাইরের দৃশ্য, আকার আর বিশেষ কী আছে।' },
    has: [
      { icon: 'food', en: 'Restaurant', bn: 'রেস্টুরেন্ট', line: { en: 'Breakfast, lunch and dinner', bn: 'সকাল, দুপুর ও রাতের খাবার' } },
      { icon: 'car', en: 'Parking', bn: 'পার্কিং', line: { en: 'For cars and motorcycles', bn: 'গাড়ি ও মোটরসাইকেলের জন্য' } },
      { icon: 'leaf', en: 'Garden', bn: 'বাগান', line: { en: 'A quiet place in the evening', bn: 'সন্ধ্যায় নিরিবিলি জায়গা' } },
      { icon: 'people', en: 'Kids Zone', bn: 'কিডস জোন', line: { en: 'Rides next to the resort', bn: 'রিসোর্টের পাশেই রাইড' } },
    ],
    know: [
      { en: 'You can arrive at any time of the day. Please leave by 11:59 am on your last day.', bn: 'দিনের যেকোনো সময় আসতে পারেন। যাওয়ার দিন সকাল ১১:৫৯ পর্যন্ত থাকতে পারবেন।' },
      { en: 'The shortest stay is one night.', bn: 'কমপক্ষে এক রাত থাকতে হবে।' },
      { en: 'More guests than beds? Tell us on the phone.', bn: 'বেডের চেয়ে বেশি অতিথি হলে ফোনে জানাবেন।' },
      { en: 'To change or cancel a booking, please phone us.', bn: 'বুকিং বদলাতে বা বাতিল করতে ফোন করুন।' },
    ],
  },

  // open, close: first and last time customers can ask for. off: closed days of the week, 0 is Sunday.
  parlor: {
    open: 10, close: 19, off: [2], closed: { en: 'The parlor is closed on Tuesdays.', bn: 'মঙ্গলবার পার্লার বন্ধ।' },
    groups: [
      { id: 'hair', en: 'Hair', bn: 'চুল' }, { id: 'skin', en: 'Skin and brows', bn: 'ত্বক ও ভ্রু' }, { id: 'makeup', en: 'Make-up and sari', bn: 'সাজ ও শাড়ি' }, { id: 'hands', en: 'Hands and feet', bn: 'হাত ও পা' },
    ],
    services: [
      { id: 's1', cat: 'hair', price: 400, minutes: 45, en: 'Haircut', bn: 'চুল কাটা', line: { en: 'With wash and drying', bn: 'ধোয়া ও শুকানোসহ' } },
      { id: 's2', cat: 'hair', price: 900, minutes: 60, en: 'Hair spa', bn: 'হেয়ার স্পা', line: { en: 'Care for dry hair', bn: 'রুক্ষ চুলের যত্ন' } },
      { id: 's3', cat: 'hair', price: 1800, minutes: 120, en: 'Hair colour', bn: 'চুল রং করা', line: { en: 'Up to the shoulder', bn: 'কাঁধ পর্যন্ত' } },
      { id: 's14', cat: 'hair', price: 2600, minutes: 150, en: 'Hair colour, long hair', bn: 'চুল রং করা, লম্বা চুল', line: { en: 'Below the shoulder', bn: 'কাঁধের নিচে' } },
      { id: 's4', cat: 'hair', price: 600, minutes: 40, en: 'Hair styling', bn: 'চুল বাঁধা', line: { en: 'For a party or wedding', bn: 'পার্টি বা বিয়ের জন্য' } },
      { id: 's5', cat: 'skin', price: 800, minutes: 60, en: 'Facial', bn: 'ফেসিয়াল', line: { en: 'Cleaning, massage and mask', bn: 'পরিষ্কার, ম্যাসাজ ও মাস্ক' } },
      { id: 's7', cat: 'skin', price: 80, minutes: 10, en: 'Eyebrow threading', bn: 'ভ্রু প্লাক', line: { en: 'Both brows', bn: 'দুই ভ্রু' } },
      { id: 's8', cat: 'makeup', price: 2000, minutes: 75, en: 'Party make-up', bn: 'পার্টি সাজ', line: { en: 'Face and eyes', bn: 'মুখ ও চোখ' } },
      { id: 's9', cat: 'makeup', price: 8000, minutes: 180, en: 'Bridal make-up', bn: 'বউ সাজ', line: { en: 'For the wedding day', bn: 'বিয়ের দিনের জন্য' } },
      { id: 's10', cat: 'makeup', price: 500, minutes: 30, en: 'Putting on the sari', bn: 'শাড়ি পরানো', line: { en: 'Bring your own sari', bn: 'নিজের শাড়ি আনবেন' } },
      { id: 's11', cat: 'hands', price: 500, minutes: 40, en: 'Manicure', bn: 'ম্যানিকিউর', line: { en: 'Both hands', bn: 'দুই হাত' } },
      { id: 's12', cat: 'hands', price: 600, minutes: 45, en: 'Pedicure', bn: 'পেডিকিউর', line: { en: 'Both feet', bn: 'দুই পা' } },
      { id: 's13', cat: 'hands', price: 1000, minutes: 90, en: 'Mehndi', bn: 'মেহেদি', line: { en: 'Both hands, up to the wrist', bn: 'দুই হাত, কবজি পর্যন্ত' } },
    ],
    packages: [
      { id: 'p1', price: 1100, view: '60 170 170 128', services: ['s1', 's5', 's7'], en: 'Fresh look', bn: 'ফ্রেশ লুক', line: { en: 'A good start before a holiday.', bn: 'ছুটির আগে সুন্দর শুরু।' } },
      { id: 'p2', price: 2700, view: '262 140 138 104', services: ['s8', 's4', 's10'], en: 'Ready for the party', bn: 'পার্টির সাজ', line: { en: 'Make-up, hair and sari in one visit.', bn: 'সাজ, চুল ও শাড়ি একবারেই।' } },
      { id: 'p3', price: 9900, services: ['s9', 's4', 's10', 's13', 's11', 's12'], en: 'The bride', bn: 'বউ সাজ প্যাকেজ', line: { en: 'Everything for the wedding day.', bn: 'বিয়ের দিনের সবকিছু।' } },
    ],
    know: [
      { en: 'You choose the day and time you prefer. We agree on the final time by phone.', bn: 'পছন্দের দিন ও সময় বাছুন। চূড়ান্ত সময় ফোনে ঠিক হবে।' },
      { en: 'One request is for one person. Are friends coming along? Write it in the note.', bn: 'একটি অনুরোধ একজনের জন্য। বান্ধবীরা আসবেন? নোটে লিখুন।' },
      { en: 'To change or cancel, please phone us.', bn: 'বদলাতে বা বাতিল করতে ফোন করুন।' },
    ],
  },

  // Explore Kushtia and the tours, on one page. area: near or far. likes: what visitors can choose in the planner.
  places: [
    { id: 'hardinge', art: 'hardinge', area: 'near', km: 6, minutes: 60, likes: ['history', 'bridges', 'photo'], near: ['lalonshah', 'gk'], en: 'Hardinge Bridge', bn: 'হার্ডিঞ্জ ব্রিজ', line: { en: 'The old steel railway bridge', bn: 'পুরোনো ইস্পাতের রেলসেতু' }, best: { en: 'Late afternoon', bn: 'শেষ বিকেল' }, about: { en: 'Trains have crossed the Padma here since 1915. From the bank you see the steel arches one after the other, and the road bridge beside them.', bn: '১৯১৫ সাল থেকে এখানে ট্রেন পদ্মা পার হচ্ছে। পাড় থেকে একটির পর একটি ইস্পাতের খিলান দেখা যায়, পাশেই সড়ক সেতু।' } },
    { id: 'lalonshah', art: 'lalonshah', area: 'near', km: 7, minutes: 60, likes: ['bridges', 'photo', 'nature'], near: ['hardinge', 'park'], en: 'Lalon Shah Bridge', bn: 'লালন শাহ সেতু', line: { en: 'Best at sunset', bn: 'সূর্যাস্তে সবচেয়ে সুন্দর' }, best: { en: 'Sunset', bn: 'সূর্যাস্ত' }, about: { en: 'The road bridge runs next to the railway bridge. In the evening people come to the river for the wind and the sunset.', bn: 'রেলসেতুর পাশেই সড়ক সেতু। সন্ধ্যায় মানুষ নদীর বাতাস আর সূর্যাস্ত দেখতে আসে।' } },
    { id: 'gk', art: 'gk', area: 'near', km: 4, minutes: 45, likes: ['nature', 'history'], near: ['hardinge', 'park'], en: 'G-K Project', bn: 'জিকে প্রকল্প', line: { en: 'Pump station and wide canals', bn: 'পাম্প স্টেশন ও চওড়া খাল' }, best: { en: 'Morning', bn: 'সকাল' }, about: { en: 'The Ganges-Kobadak project brings water from the Padma to the fields. Walk along the canal under the trees.', bn: 'গঙ্গা-কপোতাক্ষ প্রকল্প পদ্মার পানি ক্ষেতে পৌঁছে দেয়। গাছের ছায়ায় খালের পাড়ে হাঁটুন।' } },
    { id: 'park', art: 'park', area: 'near', km: 5, minutes: 90, likes: ['family', 'nature'], near: ['gk', 'lalonshah'], en: 'Moni Park', bn: 'মনি পার্ক', line: { en: 'Rides, garden and picnic', bn: 'রাইড, বাগান ও পিকনিক' }, best: { en: 'Afternoon', bn: 'বিকেল' }, about: { en: 'A park for families, with rides, a garden and places to sit and eat.', bn: 'পরিবারের জন্য পার্ক: রাইড, বাগান আর বসে খাওয়ার জায়গা।' } },
    { id: 'lalon', art: 'lalon', area: 'far', km: 24, minutes: 90, likes: ['culture', 'history'], near: ['memorial', 'kuthibari'], en: 'Shrine of Lalon', bn: 'লালন শাহের মাজার', line: { en: 'Home of the Baul songs', bn: 'বাউল গানের ঠিকানা' }, best: { en: 'Evening, with music', bn: 'সন্ধ্যা, গানের সময়' }, about: { en: 'Fakir Lalon Shah lived and died in Chhewuriya. Baul singers still come together at his shrine.', bn: 'ফকির লালন শাহ ছেঁউড়িয়ায় থাকতেন, এখানেই তাঁর মৃত্যু। বাউল শিল্পীরা আজও মাজারে আসেন।' } },
    { id: 'kuthibari', art: 'kuthibari', area: 'far', km: 34, minutes: 120, likes: ['history', 'culture', 'photo'], near: ['memorial', 'lalon'], en: 'Rabindra Kuthibari', bn: 'রবীন্দ্র কুঠিবাড়ি', line: { en: "Tagore's house in Shilaidaha", bn: 'শিলাইদহে রবীন্দ্রনাথের বাড়ি' }, best: { en: 'Morning', bn: 'সকাল' }, about: { en: 'Rabindranath Tagore lived and wrote in this house. Today it is a museum with his furniture and other things.', bn: 'এই বাড়িতে রবীন্দ্রনাথ ঠাকুর থেকেছেন ও লিখেছেন। এখন এটি জাদুঘর, তাঁর আসবাব ও ব্যবহার করা জিনিস আছে।' } },
    { id: 'memorial', art: 'memorial', area: 'far', km: 28, minutes: 45, likes: ['history', 'culture'], near: ['lalon', 'kuthibari'], en: 'Mir Mosharraf Hossain Memorial', bn: 'মীর মশাররফ হোসেন স্মৃতিকেন্দ্র', line: { en: 'Home of the author of Bishad Sindhu', bn: 'বিষাদ সিন্ধুর লেখকের বাড়ি' }, best: { en: 'Midday', bn: 'দুপুর' }, about: { en: 'A small museum in Lahinipara about the writer Mir Mosharraf Hossain, on the way between the other places.', bn: 'লাহিনীপাড়ায় লেখক মীর মশাররফ হোসেনের ছোট জাদুঘর, অন্য জায়গাগুলোর পথেই পড়ে।' } },
  ],
  explore: {
    areas: [
      { id: 'near', en: 'Around Bheramara', bn: 'ভেড়ামারার আশেপাশে', line: { en: 'Close to the resort. Good for an afternoon.', bn: 'রিসোর্টের কাছে। এক বিকেলেই দেখা যায়।' } },
      { id: 'far', en: 'Further out in Kushtia', bn: 'কুষ্টিয়ার আরও ভেতরে', line: { en: 'Take a full day, or stay a night.', bn: 'পুরো একদিন রাখুন, বা এক রাত থাকুন।' } },
    ],
    likes: {
      history: { icon: 'house', en: 'History', bn: 'ইতিহাস' }, nature: { icon: 'leaf', en: 'Nature', bn: 'প্রকৃতি' }, bridges: { icon: 'bridge', en: 'Bridges', bn: 'সেতু' }, culture: { icon: 'music', en: 'Music and culture', bn: 'গান ও সংস্কৃতি' }, family: { icon: 'people', en: 'For families', bn: 'পরিবারের জন্য' }, photo: { icon: 'camera', en: 'Photos', bn: 'ছবি তোলা' },
    },
    with: [{ id: 'family', en: 'Family', bn: 'পরিবার' }, { id: 'couple', en: 'Couple', bn: 'দুজন' }, { id: 'friends', en: 'Friends', bn: 'বন্ধু' }, { id: 'solo', en: 'Alone', bn: 'একা' }],
    rides: [
      { en: 'For the places nearby', bn: 'কাছের জায়গার জন্য', line: { en: 'You find them in front of the resort.', bn: 'রিসোর্টের সামনেই পাবেন।' }, kinds: [{ en: 'Auto-rickshaw', bn: 'অটোরিকশা', price: 150 }, { en: 'CNG', bn: 'সিএনজি', price: 300 }, { en: 'Car', bn: 'গাড়ি' }] },
      { en: 'For a whole day in Kushtia', bn: 'সারাদিন কুষ্টিয়া ঘুরতে', line: { en: 'Ask at the reception. They call one for you.', bn: 'রিসেপশনে বলুন, ওরা ডেকে দেবে।' }, kinds: [{ en: 'Microbus', bn: 'মাইক্রোবাস', price: 5000 }, { en: 'Car', bn: 'গাড়ি', price: 3500 }, { en: 'CNG', bn: 'সিএনজি' }] },
    ],
  },
  // Photos and videos in the order of the admin. Every item has one category, a title is optional.
  gallery: {
    groups: [{ id: 'food', en: 'Food', bn: 'খাবার' }, { id: 'resort', en: 'Resort', bn: 'রিসোর্ট' }, { id: 'parlor', en: 'Parlor', bn: 'পার্লার' }, { id: 'kids', en: 'Kids Zone', bn: 'কিডস জোন' }, { id: 'places', en: 'Kushtia', bn: 'কুষ্টিয়া' }],
    items: [
      { cat: 'places', pic: () => Art.place('hardinge'), en: 'Hardinge Bridge', bn: 'হার্ডিঞ্জ ব্রিজ' },
      { cat: 'food', pic: () => Art.food('kebab'), en: 'From the grill', bn: 'গ্রিল থেকে' },
      { cat: 'resort', pic: () => Art.room(0), en: 'A room for two', bn: 'দুজনের রুম' },
      { cat: 'kids', kind: 'clip', pic: () => Art.ride('carousel'), en: 'Merry-go-round', bn: 'মেরি-গো-রাউন্ড' },
      { cat: 'food', shape: 0.75, pic: () => Art.food('lassi', { view: '88 0 225 300' }), en: 'Cold lassi', bn: 'ঠান্ডা লাচ্ছি' },
      { cat: 'parlor', pic: () => Art.parlor(), en: 'The mirror at the parlor', bn: 'পার্লারের আয়না' },
      { cat: 'food', pic: () => Art.food('fuchka') },
      { cat: 'kids', kind: 'youtube', pic: () => Art.wheel({ view: '300 120 1200 560' }), en: 'A walk through the Kids Zone', bn: 'কিডস জোন ঘুরে দেখুন' },
      { cat: 'places', shape: 0.75, pic: () => Art.place('kuthibari', { view: '88 0 225 300' }), en: 'Rabindra Kuthibari', bn: 'রবীন্দ্র কুঠিবাড়ি' },
      { cat: 'resort', pic: () => Art.room(2), en: 'Two beds', bn: 'দুটি বেড' },
      { cat: 'food', pic: () => Art.food('biryani'), en: 'Chicken biryani', bn: 'চিকেন বিরিয়ানি' },
      { cat: 'places', pic: () => Art.place('lalonshah'), en: 'Sunset at Lalon Shah Bridge', bn: 'লালন শাহ সেতুতে সূর্যাস্ত' },
      { cat: 'kids', kind: 'clip', pic: () => Art.ride('castle'), en: 'Jumping all afternoon', bn: 'সারা বিকেল লাফালাফি' },
      { cat: 'food', pic: () => Art.food('mishti'), en: 'Sweets', bn: 'মিষ্টি' },
      { cat: 'resort', shape: 0.75, pic: () => Art.room(1, { view: '10 0 225 300' }), en: 'View from the window', bn: 'জানালার বাইরে' },
      { cat: 'food', pic: () => Art.food('tea') },
      { cat: 'kids', pic: () => Art.ride('boat', { mood: 'evening' }), en: 'Swing boat in the evening', bn: 'সন্ধ্যায় দোলনা নৌকা' },
      { cat: 'places', kind: 'clip', pic: () => Art.river({ mood: 'day' }), en: 'Boats on the Padma', bn: 'পদ্মায় নৌকা' },
      { cat: 'parlor', shape: 0.75, pic: () => Art.parlor({ view: '90 0 225 300' }) },
      { cat: 'food', pic: () => Art.food('burger'), en: 'Chicken burger', bn: 'চিকেন বার্গার' },
      { cat: 'places', pic: () => Art.place('lalon'), en: 'Shrine of Lalon', bn: 'লালন শাহের মাজার' },
      { cat: 'food', pic: () => Art.food('tehari'), en: 'Tehari for lunch', bn: 'দুপুরের তেহারি' },
      { cat: 'kids', pic: () => Art.ride('train'), en: 'Little train', bn: 'ছোট ট্রেন' },
      { cat: 'resort', pic: () => Art.room(1) },
      { cat: 'food', pic: () => Art.food('jilapi'), en: 'Hot jilapi', bn: 'গরম জিলাপি' },
      { cat: 'places', pic: () => Art.place('gk'), en: 'G-K Project', bn: 'জিকে প্রকল্প' },
    ],
  },
  // from and to: youngest and oldest age, both optional. price: null shows no price, 0 says "Free".
  kids: {
    ages: [{ id: 'small', from: 0, to: 4, en: 'Up to 4', bn: '৪ পর্যন্ত' }, { id: 'middle', from: 5, to: 7, en: '5 to 7', bn: '৫ থেকে ৭' }, { id: 'big', from: 8, to: 99, en: '8 and older', bn: '৮ ও বেশি' }],
    rides: [
      { id: 'carousel', from: 2, to: 8, price: 50, en: 'Merry-go-round', bn: 'মেরি-গো-রাউন্ড', line: { en: 'Horses that go up and down, slowly.', bn: 'ঘোড়াগুলো ধীরে ধীরে ওঠে আর নামে।' }, media: [{ kind: 'photo', pic: () => Art.ride('carousel') }, { kind: 'clip', pic: () => Art.ride('carousel') }, { kind: 'clip', pic: () => Art.ride('carousel', { mood: 'evening', view: '60 100 240 180' }) }] },
      { id: 'train', from: null, to: null, price: 40, en: 'Little train', bn: 'ছোট ট্রেন', line: { en: 'A round through the garden. Parents can come along.', bn: 'বাগানের চারপাশে এক চক্কর। মা-বাবাও উঠতে পারেন।' }, media: [{ kind: 'clip', pic: () => Art.ride('train') }, { kind: 'youtube', pic: () => Art.ride('train', { mood: 'evening' }) }] },
      { id: 'castle', from: 3, to: 10, price: 80, en: 'Bouncy castle', bn: 'বাউন্সি ক্যাসেল', line: { en: '15 minutes of jumping, with socks.', bn: '১৫ মিনিট লাফালাফি, মোজা পরে।' }, media: [{ kind: 'clip', pic: () => Art.ride('castle') }, { kind: 'photo', pic: () => Art.ride('castle', { view: '100 100 200 150' }) }] },
      { id: 'wheel', from: 5, to: null, price: 60, en: 'Ferris wheel', bn: 'নাগরদোলা', line: { en: 'You see the Padma from the top.', bn: 'ওপর থেকে পদ্মা দেখা যায়।' }, media: [{ kind: 'clip', pic: () => Art.ride('wheel') }, { kind: 'photo', pic: () => Art.ride('wheel', { view: '560 320 460 345' }) }] },
      { id: 'cars', from: 8, to: null, price: 100, en: 'Bumper cars', bn: 'বাম্পার কার', line: { en: 'Five minutes, one driver in each car.', bn: 'পাঁচ মিনিট, প্রতি গাড়িতে একজন।' }, media: [{ kind: 'clip', pic: () => Art.ride('cars') }, { kind: 'clip', pic: () => Art.ride('cars', { mood: 'evening', view: '40 90 240 180' }) }] },
      { id: 'boat', from: 8, to: null, price: 70, en: 'Swing boat', bn: 'দোলনা নৌকা', line: { en: 'It swings high. Not for small children.', bn: 'অনেক উঁচুতে দোলে। ছোটদের জন্য নয়।' }, media: [{ kind: 'photo', pic: () => Art.ride('boat') }] },
    ],
    feed: [
      { kind: 'clip', pic: () => Art.ride('castle', { view: '110 70 180 200' }), en: 'Who jumps highest?', bn: 'কে সবচেয়ে উঁচুতে লাফায়?' },
      { kind: 'clip', pic: () => Art.ride('boat', { mood: 'evening' }), en: 'Friday evening', bn: 'শুক্রবার সন্ধ্যা' },
      { kind: 'youtube', pic: () => Art.wheel({ view: '300 120 1200 560' }), en: 'A walk through the Kids Zone', bn: 'কিডস জোন ঘুরে দেখুন' },
      { kind: 'youtube', pic: () => Art.ride('carousel', { mood: 'evening' }), en: 'Lights on at the merry-go-round', bn: 'মেরি-গো-রাউন্ডে আলো জ্বলল' },
      { kind: 'clip', pic: () => Art.ride('train', { view: '190 90 200 200' }), en: 'All aboard!', bn: 'সবাই উঠে পড়ো!' },
      { kind: 'clip', pic: () => Art.ride('cars', { view: '90 90 200 200' }), en: 'The first time behind the wheel', bn: 'প্রথমবার স্টিয়ারিং হাতে' },
    ],
  },
  // Written by the admin. The planner shows the plan that fits best.
  plans: [
    { id: 'p1', days: 1, with: ['couple', 'friends', 'solo'], likes: ['bridges', 'photo', 'nature'], tour: 't1', en: 'Two bridges and a sunset', bn: 'দুই সেতু আর এক সূর্যাস্ত', list: [{ en: 'Bheramara and the Padma', bn: 'ভেড়ামারা ও পদ্মা', stops: [['09:00', { en: 'Breakfast at Shathi', bn: 'সাথীতে সকালের নাশতা' }], ['10:30', { en: 'Walk along the canal', bn: 'খালের পাড়ে হাঁটা' }, 'gk'], ['14:00', { en: 'Lunch at Shathi', bn: 'সাথীতে দুপুরের খাবার' }], ['16:00', { en: 'The railway bridge from the river bank', bn: 'নদীর পাড় থেকে রেলসেতু' }, 'hardinge'], ['17:30', { en: 'Sunset', bn: 'সূর্যাস্ত' }, 'lalonshah']] }] },
    { id: 'p2', days: 1, with: ['family'], likes: ['family', 'nature'], tour: 't1', en: 'A day out with the children', bn: 'বাচ্চাদের নিয়ে এক দিন', list: [{ en: 'Park, canal and bridge', bn: 'পার্ক, খাল ও সেতু', stops: [['10:00', { en: 'Rides and picnic', bn: 'রাইড ও পিকনিক' }, 'park'], ['13:30', { en: 'Lunch at Shathi', bn: 'সাথীতে দুপুরের খাবার' }], ['15:00', { en: 'Rest, or the Kids Zone', bn: 'বিশ্রাম, বা কিডস জোন' }], ['16:30', { en: 'Trains over the river', bn: 'নদীর ওপর ট্রেন' }, 'hardinge']] }] },
    { id: 'p3', days: 1, with: ['family', 'couple', 'friends', 'solo'], likes: ['history', 'culture'], en: 'Tagore and Lalon in one day', bn: 'এক দিনে রবীন্দ্রনাথ ও লালন', list: [{ en: 'Kumarkhali and Chhewuriya', bn: 'কুমারখালী ও ছেঁউড়িয়া', stops: [['08:30', { en: 'Museum and garden', bn: 'জাদুঘর ও বাগান' }, 'kuthibari'], ['12:00', { en: 'A short stop on the way back', bn: 'ফেরার পথে ছোট বিরতি' }, 'memorial'], ['13:30', { en: 'Lunch in Kushtia town', bn: 'কুষ্টিয়া শহরে দুপুরের খাবার' }], ['15:30', { en: 'The shrine and Baul songs', bn: 'মাজার ও বাউল গান' }, 'lalon']] }] },
    { id: 'p4', days: 2, with: ['family', 'couple', 'friends', 'solo'], likes: ['history', 'culture', 'bridges', 'photo', 'nature', 'family'], tour: 't2', en: 'River on day one, Kushtia on day two', bn: 'প্রথম দিন নদী, দ্বিতীয় দিন কুষ্টিয়া', list: [
      { en: 'Bheramara and the Padma', bn: 'ভেড়ামারা ও পদ্মা', stops: [['09:00', { en: 'Breakfast, then the canal', bn: 'নাশতা, তারপর খাল' }, 'gk'], ['12:00', { en: 'A quiet midday', bn: 'নিরিবিলি দুপুর' }, 'park'], ['14:30', { en: 'Lunch at Shathi', bn: 'সাথীতে দুপুরের খাবার' }], ['16:00', { en: 'Boat and sunset', bn: 'নৌকা ও সূর্যাস্ত' }, 'hardinge']] },
      { en: 'Tagore, Mir Mosharraf and Lalon', bn: 'রবীন্দ্রনাথ, মীর মশাররফ ও লালন', stops: [['08:30', { en: 'Museum and garden', bn: 'জাদুঘর ও বাগান' }, 'kuthibari'], ['12:00', { en: 'A short stop', bn: 'ছোট বিরতি' }, 'memorial'], ['13:30', { en: 'Lunch in Kushtia town', bn: 'কুষ্টিয়া শহরে দুপুরের খাবার' }], ['15:30', { en: 'The shrine and Baul songs', bn: 'মাজার ও বাউল গান' }, 'lalon'], ['20:00', { en: 'Dinner at Shathi', bn: 'সাথীতে রাতের খাবার' }]] }] },
    { id: 'p5', days: 3, with: ['family', 'couple', 'friends', 'solo'], likes: ['history', 'culture', 'bridges', 'photo', 'nature', 'family'], en: 'Three slow days', bn: 'তিন দিনের ধীরেসুস্থে ভ্রমণ', list: [
      { en: 'Arrive and rest', bn: 'পৌঁছানো ও বিশ্রাম', stops: [['14:00', { en: 'Lunch at Shathi', bn: 'সাথীতে দুপুরের খাবার' }], ['16:30', { en: 'Sunset at the river', bn: 'নদীতে সূর্যাস্ত' }, 'lalonshah']] },
      { en: 'Tagore and Lalon', bn: 'রবীন্দ্রনাথ ও লালন', stops: [['09:00', { en: 'Museum and garden', bn: 'জাদুঘর ও বাগান' }, 'kuthibari'], ['15:30', { en: 'The shrine and Baul songs', bn: 'মাজার ও বাউল গান' }, 'lalon']] },
      { en: 'The last morning', bn: 'শেষ সকাল', stops: [['09:30', { en: 'Canal and trees', bn: 'খাল ও গাছপালা' }, 'gk'], ['12:30', { en: 'Lunch, then the way home', bn: 'দুপুরের খাবার, তারপর ফেরা' }]] }] },
  ],
  // steps: from this many people, each person pays this price. No steps: a custom quote.
  tours: [
    { id: 't1', art: 'lalonshah', least: 2, most: 20, steps: [[1, 1800], [5, 1500], [10, 1200]], child: 800, childAge: 10, places: ['hardinge', 'lalonshah', 'gk', 'park'], en: 'Two bridges in one day', bn: 'এক দিনে দুই সেতু', time: { en: '1 day', bn: '১ দিন' }, included: [{ en: 'Breakfast, lunch and evening snacks', bn: 'সকাল, দুপুর ও বিকেলের খাবার' }, { en: 'CNG or auto-rickshaw', bn: 'সিএনজি বা অটোরিকশা' }] },
    { id: 't2', art: 'kuthibari', least: 2, most: 12, nights: 1, badge: { en: 'Popular', bn: 'জনপ্রিয়' }, steps: [[1, 6500], [4, 5500], [8, 4500]], child: 3000, childAge: 10, places: ['hardinge', 'lalonshah', 'kuthibari', 'lalon', 'memorial'], en: 'All of Kushtia', bn: 'পুরো কুষ্টিয়া', time: { en: '2 days, 1 night', bn: '২ দিন, ১ রাত' }, included: [{ en: 'One night at the resort', bn: 'রিসোর্টে এক রাত' }, { en: 'All meals', bn: 'সব বেলার খাবার' }, { en: 'Microbus with AC', bn: 'এসি মাইক্রোবাস' }, { en: 'Entry tickets', bn: 'প্রবেশ টিকিট' }] },
    { id: 't3', art: 'lalon', least: 10, places: [], en: 'Your own group trip', bn: 'নিজেদের মতো দলীয় ভ্রমণ', time: { en: 'As long as you like', bn: 'যত দিন চান' }, included: [{ en: 'Rooms, meals and a bus for your group', bn: 'দলের জন্য রুম, খাবার ও বাস' }, { en: 'An evening with Baul music, if you like', bn: 'চাইলে বাউল গানের সন্ধ্যা' }] },
  ],
};
