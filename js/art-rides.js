/* Real photographic images for the Kids Zone rides.
   Art.ride('carousel', { view: 'x y width height' }) */
(function () {
  Art.ride = (name, o = {}) =>
    name === 'wheel'
      ? Art.wheel(o)
      : `<img class="art" src="img/ride/${name}.jpg" alt="" decoding="async">`;
})();
