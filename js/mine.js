/* The orders and bookings of the signed-in customer: two samples of each, and those made in this demo.
   The real website asks GET /me/orders, /me/room-bookings, /me/parlor-appointments and /me/tour-bookings. */
(function () {
  const { D, t, num, keep } = Site;
  const ago = (n) => Days.plus(Days.today(), -n);
  const number = (n) => num(n).replace(/[,٬]/g, '');

  const sample = (no, part, days, lines, more) => {
    const goods = lines.reduce((n, l) => n + Shop.unit(l) * l.qty, 0), full = lines.reduce((n, l) => n + Shop.unit(l, true) * l.qty, 0), z = D.zones[0], fee = goods >= D.rules.freeFrom ? 0 : z.fee, vat = Math.round((goods + fee) * D.rules.vat[part]) / 100;
    return { no, id: String(no), part, type: 'delivery', pay: 'cash', lines, sums: { full, goods, coupon: 0, fee, vat, total: goods + fee + vat, credit: 0, due: goods + fee + vat }, zone: z.id, address: { en: 'Sample house, sample road', bn: 'নমুনা বাড়ি, নমুনা রাস্তা' }, name: t(D.customer.name), phone: D.customer.phone, email: true, step: 5, paid: true, day: ago(days), ...more };
  };
  const orders = () => [
    sample(998, 'food', 6, [{ id: 'f2', size: D.foods.find((f) => f.id === 'f2').sizes?.[0].id, qty: 2 }, { id: 'f5', size: D.foods.find((f) => f.id === 'f5').sizes?.[0].id, qty: 1 }]),
    sample(991, 'grocery', 15, [{ id: 'g2', qty: 1 }, { id: 'g5', qty: 2 }], { step: 1, paid: false, cancelled: true }),
  ];
  const bookings = () => {
    const who = { name: t(D.customer.name), phone: D.customer.phone, notes: '', email: true }, r = D.rooms[0], net = r.price * 2, p = D.parlor.packages[0];
    const visit = { kind: 'parlor', no: 1000, id: '1000', status: 'completed', pack: p.id, left: [], services: [], day: ago(20), time: '15:00', ...who };
    const vat = Math.round(net * D.rules.vat.resort) / 100;
    return [{ kind: 'room', no: 1003, id: '1003', status: 'confirmed', from: ago(-10), to: ago(-12), n: 2, rooms: [r.id], vat, total: net + vat, guests: 2, ...who }, { ...visit, total: Visit.of(visit).total }];
  };

  // What stands on the label of an order or a booking
  function state(x) {
    if (x.cancelled || x.status === 'cancelled') return { cls: 'off', en: 'Cancelled', bn: 'বাতিল' };
    if (x.status) return { pending: { cls: 'wait', en: 'Waiting for our call', bn: 'আমাদের ফোনের অপেক্ষায়' }, confirmed: { cls: 'go', en: 'Confirmed', bn: 'নিশ্চিত' }, completed: { cls: '', en: 'Finished', bn: 'শেষ হয়েছে' } }[x.status];
    const pickup = x.type === 'pickup', list = [{ en: 'Received', bn: 'পেয়েছি' }, { en: 'Confirmed', bn: 'নিশ্চিত' }, x.part === 'food' ? { en: 'Cooking', bn: 'রান্না হচ্ছে' } : { en: 'Packing', bn: 'প্যাক হচ্ছে' }, { en: 'Ready', bn: 'তৈরি' }, ...(pickup ? [] : [{ en: 'On the way', bn: 'পথে আছে' }]), pickup ? { en: 'Collected', bn: 'নেওয়া হয়েছে' } : { en: 'Delivered', bn: 'পৌঁছে গেছে' }];
    const i = Math.min(x.step, list.length - 1), end = i === list.length - 1;
    return { cls: end ? '' : 'go', open: !end, ...(x.cancel && !end ? { en: 'You asked to cancel', bn: 'বাতিলের অনুরোধ করেছেন' } : list[i]) };
  }
  // What was made in this demo comes first. Without an account it does not belong to the customer.
  const own = (k) => { const x = keep(k); return x && x.mine !== false ? [{ no: 1001, ...x }] : []; };
  window.Mine = { number, state, orders: () => [...own('order'), ...orders()], bookings: () => [...own('booking'), ...bookings()], order: (id) => orders().find((x) => x.id === id), booking: (id) => bookings().find((x) => x.id === id) };
})();
