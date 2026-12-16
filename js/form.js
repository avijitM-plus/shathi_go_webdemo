/* Fields and checks that all forms share */
(function () {
  const { t } = Site;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const words = {
    name: { en: 'Name', bn: 'নাম' }, phone: { en: 'Mobile number', bn: 'মোবাইল নম্বর' }, email: { en: 'Email', bn: 'ইমেইল' }, opt: { en: 'if you like', bn: 'চাইলে' }, signin: { en: 'Sign in', bn: 'সাইন ইন করুন' },
    noName: { en: 'Please write your name.', bn: 'নাম লিখুন।' }, badPhone: { en: 'Please write a mobile number with 11 digits, such as 01700000000.', bn: '১১ সংখ্যার মোবাইল নম্বর লিখুন, যেমন ০১৭০০০০০০০০।' }, badEmail: { en: 'This email address is not complete.', bn: 'ইমেইল ঠিকানাটি সম্পূর্ণ নয়।' },
  };
  // Values: what was typed. Errors: a text for each wrong field.
  function field(values, errors, name, label, { hint = '', more = '', type = 'text', auto = 'off', big, mode } = {}) {
    const wrong = errors[name] ? `aria-invalid="true" aria-describedby="e-${name}"` : '';
    const box = big ? `<textarea id="f-${name}" name="${name}" rows="2" placeholder="${hint}" autocomplete="${auto}" ${wrong}>${esc(values[name])}</textarea>`
      : `<input id="f-${name}" name="${name}" type="${type}" value="${esc(values[name])}" placeholder="${hint}" autocomplete="${auto}" ${mode ? `inputmode="${mode}"` : ''} ${wrong}>`;
    return `<div class="field ${wrong ? 'wrong' : ''}"><label for="f-${name}">${label}${more ? ` <small>${more}</small>` : ''}</label>${box}${wrong ? `<p class="error" id="e-${name}">${t(errors[name])}</p>` : ''}</div>`;
  }
  const digits = (s) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\s-]/g, '').replace(/^\+?88/, '');
  function contact(v) {
    const e = {};
    if (!v.name.trim()) e.name = words.noName;
    if (!/^01[3-9]\d{8}$/.test(digits(v.phone))) e.phone = words.badPhone;
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = words.badEmail;
    return e;
  }
  // Draws a part of the page again, and the field in use stays in use
  function redraw(box, html) {
    const a = document.activeElement, mark = a && a.name ? `[name="${a.name}"]${a.type === 'radio' ? `[value="${a.value}"]` : ''}` : '';
    box.innerHTML = html();
    if (mark) box.querySelector(mark)?.focus({ preventScroll: true });
  }
  // A corrected field is no longer red
  function ok(errors, input) {
    delete errors[input.name]; const f = input.closest('.field.wrong'); if (!f) return;
    f.classList.remove('wrong'); f.querySelector('.error')?.remove(); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby');
  }
  window.Form = { ok, esc, words, field, contact, redraw };
})();
