/* Real photographic images for foods, groceries, places, rooms, parlor and scenes.
   truss() keeps the Hardinge Bridge steel divider above the footer. */
(function () {
  function zoomStyle(v) {
    if (!v) return '';
    const [x, y, w, h] = v.split(/\s+/).map(Number);
    if (!w || !h || w >= 240 || w === h) return '';
    const ox = Math.min(90, Math.max(10, Math.round(((x + w / 2) / 400) * 100)));
    const oy = Math.min(90, Math.max(10, Math.round(((y + h / 2) / 300) * 100)));
    const s = Math.min(1.65, Math.max(1.25, +(320 / w).toFixed(2)));
    return ` style="transform:scale(${s});transform-origin:${ox}% ${oy}%"`;
  }

  const pic = (src, o = {}, cls = '') =>
    `<img class="art ${cls}" src="${src}" alt="" decoding="async"${zoomStyle(o.view)}>`;

  const food = (name, o = {}) => pic(`img/food/${name}.jpg`, o);
  const grocery = (name, o = {}) => pic(`img/grocery/${name}.jpg`, o);
  const place = (name, o = {}) => pic(`img/place/${name}.jpg`, o);
  const room = (n = 0, o = {}) => pic(`img/room/room-${n}.jpg`, o);
  const parlor = (o = {}) => pic('img/room/parlor.jpg', o);
  const wheel = (o = {}) => pic('img/scene/wheel.jpg', o);
  const river = (o = {}) => pic('img/scene/river.jpg', o);
  const spread = (o = {}) => pic('img/scene/spread.jpg', o);
  const map = () => pic('img/scene/map.jpg');

  // Hardinge Bridge steel pattern alone, for the top edge of the footer
  function span(x, y, w, h, n = 8, sw = 2) {
    let o = '', d = w / n;
    const f = (v) => Math.round(v * 10) / 10;
    const arc = (i) => Math.sin(((i + 0.5) / n) * Math.PI) * h;
    for (let i = 0; i < n; i++) {
      const x0 = x + i * d, x1 = x0 + d, y0 = y - arc(i - 0.5), y1 = y - arc(i + 0.5), ym = (y0 + y1) / 2;
      o += `M${f(x0)} ${y}L${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}L${f(x1)} ${y}M${f(x0)} ${f(y0)}L${f(x1)} ${y}M${f(x1)} ${f(y0)}L${f(x0)} ${y}M${f(x0)} ${f(ym)}H${f(x1)}`;
    }
    return `<path d="${o}M${x} ${y}H${x + w}" stroke-width="${sw}"/>`;
  }
  const truss = () =>
    `<svg class="art truss" viewBox="0 0 1600 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-linejoin="round">${[0, 1, 2, 3, 4, 5].map((i) => span(i * 268 - 4, 66, 268, 56, 10, 2)).join('')}<path d="M0 67H1600" stroke-width="5"/></g></svg>`;

  window.Art = { map, food, grocery, spread, river, truss, place, room, parlor, wheel };
})();
