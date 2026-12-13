/* Sur téléphone : rappel du résultat principal en bas d'écran tant que le détail n'est pas visible. */
(function () {
  var root = document.querySelector('[data-tool]'); if (!root || !('IntersectionObserver' in window)) return;
  var out = root.querySelector('.s-tool-out, .calc-out'); if (!out) return;
  var id = root.getAttribute('data-tool'), fr = root.getAttribute('data-lang') === 'fr';
  function key() {
    if (id === 'calc-lcd') { var c = out.querySelectorAll('.calc-card')[1]; return c ? [c.querySelector('span'), c.querySelector('strong')] : null; }
    var d = out.querySelectorAll('dl > div')[id === 'saas' || id === 'concierge' ? 1 : 2]; return d ? [d.querySelector('dt'), d.querySelector('dd')] : null;
  }
  var bar = document.createElement('a'); bar.className = 's-tool-bar'; bar.hidden = true; bar.href = '#resultat';
  out.id = 'resultat'; document.body.appendChild(bar);
  var l = document.createElement('span'), val = document.createElement('strong'), see = document.createElement('em');
  see.textContent = fr ? 'Voir le détail' : 'See details'; bar.append(l, val, see);
  var visible = false, past = false;
  function draw() { var k = key(); if (k && (!k[0] || !k[1])) k = null; if (k) { l.textContent = k[0].textContent; val.textContent = k[1].textContent; } bar.hidden = visible || past || !k; }
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; past = !visible && es[0].boundingClientRect.top < 0; draw(); }).observe(out);
  root.addEventListener('input', function () { setTimeout(draw, 0); });
  root.addEventListener('change', function () { setTimeout(draw, 0); });
  root.addEventListener('click', function () { setTimeout(draw, 0); });
})();
/* Sur grand écran, les volets d'hypothèses sont ouverts d'office. */
(function () { if (window.matchMedia && matchMedia('(min-width: 60rem)').matches) Array.prototype.forEach.call(document.querySelectorAll('.calc-form .tk-fold'), function (d) { d.open = true; }); })();
