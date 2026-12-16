/* The buttons of the groups on a long page. They stay at the top and show the group that is on the screen.
   Each group is <section class="group" id="...">. Call Groups.start() after the page is drawn. */
(function () {
  const { t } = Site;
  const nav = (list) => `<nav class="groups" aria-label="${t({ en: 'Groups', bn: 'ভাগ' })}"><div class="wrap">${list.map((g, i) => `<a href="#${g.id}" class="${i ? '' : 'on'}">${t(g)}</a>`).join('')}</div></nav>`;

  // The button of the group that is on the screen
  function mark() {
    const all = [...document.querySelectorAll('.group[id]')]; if (!all.length) return document.querySelectorAll('.groups a').forEach((a) => a.classList.remove('on'));
    const line = document.querySelector('.groups').getBoundingClientRect().bottom + 60;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const on = end ? all[all.length - 1] : all.filter((g) => g.getBoundingClientRect().top <= line).pop() || all[0];
    document.querySelectorAll('.groups a').forEach((a) => {
      const yes = a.hash === '#' + on.id;
      if (yes && !a.classList.contains('on')) { const box = a.parentNode; box.scrollTo({ left: a.offsetLeft - box.offsetWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); }
      a.classList.toggle('on', yes);
    });
  }
  addEventListener('scroll', mark, { passive: true });

  let first = true;
  function start() {
    // Again when the letters are loaded, because they change the height of the page. Not after the customer scrolled.
    if (first && location.hash) {
      let moved = false;
      ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((n) => addEventListener(n, () => (moved = true), { once: true, passive: true }));
      const root = document.documentElement; root.style.scrollBehavior = 'auto'; // no slow scrolling while the page opens
      const jump = () => { if (!moved) document.querySelector(location.hash)?.scrollIntoView(); mark(); };
      setTimeout(() => (root.style.scrollBehavior = ''), 900);
      setTimeout(jump, 60); document.fonts?.ready.then(() => setTimeout(jump, 60)); addEventListener('load', () => setTimeout(jump, 120));
    }
    first = false; mark();
  }
  window.Groups = { nav, start, mark };
})();
