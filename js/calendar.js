/* Days, and the calendar to choose them. Used by the resort; made for the parlor and tours too.
   Days.open({ range: true, from, to, min, max, closed(day), hint, done(from, to) }). A day is a text such as "2026-12-24". */
(function () {
  const { S, t, num, icon, toggle } = Site;
  const at = (d) => new Date(d + 'T12:00:00');
  const text = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  const plus = (d, n) => { const x = at(d); x.setDate(x.getDate() + n); return text(x); };
  const today = () => text(new Date());
  const local = (d, o) => at(d).toLocaleDateString(S.lang === 'bn' ? 'bn-BD' : 'en-GB', o);
  const show = (d) => local(d, { weekday: 'short', day: 'numeric', month: 'short' });
  const between = (a, b) => Math.round((at(b) - at(a)) / 864e5);
  const nights = (n) => t({ en: `${n} ${n === 1 ? 'night' : 'nights'}`, bn: `${num(n)} রাত` });
  const T = {
    range: { en: 'When do you stay?', bn: 'কবে থাকবেন?' }, one: { en: 'Which day?', bn: 'কোন দিন?' }, first: { en: 'Choose the day you arrive', bn: 'আসার দিন বাছুন' }, second: { en: 'Now choose the day you leave', bn: 'এখন যাওয়ার দিন বাছুন' },
    done: { en: 'Done', bn: 'ঠিক আছে' }, before: { en: 'Month before', bn: 'আগের মাস' }, after: { en: 'Next month', bn: 'পরের মাস' }, close: { en: 'Close', bn: 'বন্ধ করুন' },
  };

  let o, month;
  const shift = (m, n) => { const x = at(m + '-01'); x.setMonth(x.getMonth() + n); return text(x).slice(0, 7); };
  function sheet(m) {
    const first = m + '-01', lead = at(first).getDay(), days = new Date(at(first).getFullYear(), at(first).getMonth() + 1, 0).getDate();
    const week = [0, 1, 2, 3, 4, 5, 6].map((i) => `<span>${local(plus('2026-12-13', i), { weekday: 'narrow' })}</span>`).join(''); // a Sunday
    const cells = Array.from({ length: days }, (_, i) => {
      const d = plus(first, i), off = d < o.min || d > o.max || !!(o.closed && o.closed(d)), end = d === o.from || d === o.to, mid = o.from && o.to && d > o.from && d < o.to;
      return `<button type="button" data-day="${d}" ${off ? 'disabled' : ''} ${end ? 'aria-pressed="true"' : ''} class="${end ? 'end' : ''} ${mid ? 'mid' : ''} ${o.to && d === o.from ? 'starts' : ''} ${o.from && d === o.to ? 'ends' : ''}" ${i ? '' : `style="grid-column:${lead + 1}"`} aria-label="${local(d, { weekday: 'long', day: 'numeric', month: 'long' })}">${num(i + 1)}</button>`;
    }).join('');
    return `<div class="month"><h3>${local(first, { month: 'long', year: 'numeric' })}</h3><div class="week" aria-hidden="true">${week}</div><div class="days">${cells}</div></div>`;
  }
  function draw() {
    const hint = !o.range ? (o.from ? show(o.from) : t(o.hint)) : !o.from ? t(T.first) : !o.to ? t(T.second) : `${show(o.from)} – ${show(o.to)}, ${nights(between(o.from, o.to))}`;
    let box = document.getElementById('calendar');
    if (!box) { box = document.createElement('div'); box.id = 'calendar'; box.className = 'sheet'; document.body.append(box); }
    const active = document.activeElement?.dataset?.day || document.activeElement?.dataset?.month;
    box.innerHTML = `<div class="sheet-box calendar" role="dialog" aria-modal="true" aria-label="${t(o.range ? T.range : T.one)}"><button class="round close" data-do="close" aria-label="${t(T.close)}">${icon('close')}</button><h2>${t(o.range ? T.range : T.one)}</h2>
      <div class="months"><button class="round" data-month="-1" aria-label="${t(T.before)}" ${month <= o.min.slice(0, 7) ? 'disabled' : ''}>${icon('back')}</button>${sheet(month)}${sheet(shift(month, 1))}<button class="round" data-month="1" aria-label="${t(T.after)}" ${month >= o.max.slice(0, 7) ? 'disabled' : ''}>${icon('next')}</button></div>
      <div class="calendar-foot"><span role="status">${hint}</span><button class="btn" data-days ${o.from && (o.to || !o.range) ? '' : 'disabled'}>${t(T.done)}</button></div></div>`;
    if (active) (box.querySelector(`[data-day="${active}"]`) || box.querySelector(`[data-month="${active}"]`))?.focus();
  }
  document.addEventListener('click', (e) => {
    const day = e.target.closest('[data-day]'), m = e.target.closest('[data-month]');
    if (m) { month = shift(month, +m.dataset.month); draw(); }
    if (day) {
      const d = day.dataset.day;
      if (!o.range) o.from = d; else if (!o.from || o.to || between(o.from, d) < (o.least || 1)) { o.from = d; o.to = ''; } else o.to = d;
      draw();
    }
    if (e.target.closest('[data-days]')) { toggle('calendar', false); o.done(o.from, o.to); }
  });

  window.Days = { today, plus, show, between, nights, open(options) { o = { min: today(), max: plus(today(), 90), ...options }; month = (o.from || o.min).slice(0, 7); draw(); requestAnimationFrame(() => toggle('calendar', true)); } };
})();
