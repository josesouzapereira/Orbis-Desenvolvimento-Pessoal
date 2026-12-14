/* Orbis — aplica tema e preferências de acessibilidade antes da renderização (evita "piscar"). */
(function () {
  var d = document.documentElement;
  d.classList.remove('no-js');
  try {
    var theme = localStorage.getItem('orbis.theme');
    if (!theme) theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    d.setAttribute('data-theme', theme);
    var a11y = JSON.parse(localStorage.getItem('orbis.a11y') || '{}');
    if (a11y.font) d.style.setProperty('--font-scale', a11y.font);
    ['contrast', 'links', 'spacing', 'cursor'].forEach(function (k) { if (a11y[k]) d.classList.add('a11y-' + k); });
    if (a11y.motion) d.classList.add('reduce-motion');
    if (a11y.vision && a11y.vision !== 'normal') d.classList.add('cb-' + a11y.vision);
  } catch (e) { d.setAttribute('data-theme', 'light'); }
})();
