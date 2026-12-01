/* Formulaires (newsletter, contributions, contact) + attribution automatique à la copie */
(function () {
  var SITE = 'Marge Brief';
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  var fr = lang === 'fr';

  document.querySelectorAll('form[data-s-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.s-form-msg');
      var btn = form.querySelector('button[type=submit]');
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      data.type = form.getAttribute('data-s-form');
      data.lang = lang;
      data.page = location.pathname;
      btn.disabled = true;
      msg.className = 's-form-msg';
      msg.textContent = '';
      fetch('/api/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); msg.className = 's-form-msg ok'; msg.textContent = form.getAttribute('data-ok') || (fr ? 'Merci, c’est enregistré.' : 'Thanks, you’re in.'); })
        .catch(function () { msg.className = 's-form-msg err'; msg.textContent = fr ? 'Envoi impossible pour le moment. Réessayez dans un instant.' : 'Could not send right now. Please try again shortly.'; })
        .then(function () { btn.disabled = false; });
    });
  });

  // Copie d'un long passage depuis un article : ajoute la source au presse-papiers
  document.addEventListener('copy', function (e) {
    var sel = window.getSelection && window.getSelection();
    if (!sel || sel.isCollapsed) return;
    var node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (!node || !node.closest || !node.closest('.article-body')) return;
    var text = sel.toString();
    if (text.length < 150) return;
    var h1 = document.querySelector('h1');
    var credit = '\n\n— ' + (fr ? 'Source : ' : 'Source: ') + '« ' + (h1 ? h1.textContent.trim() : document.title) + ' », ' + SITE + ' — ' + location.href.split('#')[0] +
      '\n© ' + new Date().getFullYear() + ' ' + SITE + (fr ? '. Reproduction soumise à citation de la source.' : '. Reuse requires crediting the source.');
    e.clipboardData.setData('text/plain', text + credit);
    e.preventDefault();
  });
})();

(function () {
  var d = document.querySelector('[data-today]');
  if (!d) return;
  try { var t = new Date().toLocaleDateString(d.getAttribute('data-today'), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); d.textContent = t.charAt(0).toUpperCase() + t.slice(1); } catch (e) {}

})();

  // Menu mobile
(function () {
    var hdr = document.querySelector('.mh'); var btn = document.querySelector('.mh-burger');
    if (!hdr || !btn) return;
    function set(open) { hdr.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); document.documentElement.classList.toggle('mh-lock', open); }
    btn.addEventListener('click', function () { set(!hdr.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    hdr.querySelectorAll('.mh-nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); });
  })();

/* Newsletter : amène le formulaire sous l'en-tête fixe (et non dessous), sur la page en cours si elle a un bloc newsletter. */
(function () {
  var hdr = document.querySelector('.mh');
  function hh() { return hdr ? hdr.getBoundingClientRect().height : 0; }
  function setVar() { document.documentElement.style.setProperty('--mh-h', (hh() + 16) + 'px'); }
  setVar(); window.addEventListener('resize', setVar);
  function go(smooth) {
    var sec = document.getElementById('newsletter'); if (!sec) return false;
    var f = sec.querySelector('form') || sec; var h = sec.querySelector('h2') || f;
    var top = Math.min(h.getBoundingClientRect().top, f.getBoundingClientRect().top) + window.pageYOffset - hh() - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
    var inp = sec.querySelector('input[type=email]'); if (inp) setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { } }, smooth ? 500 : 50);
    return true;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#newsletter"]'); if (!a) return;
    if (document.getElementById('newsletter')) { e.preventDefault(); if (history.replaceState) history.replaceState(null, '', '#newsletter'); go(true); }
  });
  if (location.hash === '#newsletter') { window.addEventListener('load', function () { go(false); }); setTimeout(function () { go(false); }, 60); }
})();
/* Langue choisie à la main (boutons FR / EN) : retenue pour ne plus proposer l'autre langue. */
(function () { document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.mh-lang a'); if (!a) return; try { localStorage.setItem('mb-lang', a.textContent.trim().toLowerCase()); } catch (er) { } }); })();
