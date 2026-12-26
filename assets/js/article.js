/* Marge Brief — Article interactivity */

// 1. Reading progress bar
(function() {
  const bar = document.createElement('div');
  bar.id = 'progress-bar';
  bar.style.cssText = 'position:fixed;top:0;left:0;height:3px;background:#0ea35b;width:0%;z-index:9999;transition:width .1s linear;';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    bar.style.width = (scrolled / total * 100) + '%';
  }, { passive: true });
})();

// 2. Table of contents (auto-generated from h2)
(function() {
  const toc = document.getElementById('toc');
  if (!toc || toc.querySelector('ol')) return;
  const headings = document.querySelectorAll('.article-body h2');
  if (headings.length < 2) { toc.remove(); return; }

  const list = document.createElement('ol');
  headings.forEach((h, i) => {
    if (!h.id) h.id = 'section-' + i;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
  });
  toc.appendChild(list);
})();

// 3. Partage : partage natif du téléphone si disponible, sinon copie du lien
(function() {
  const btn = document.getElementById('share-btn');
  const nat = document.getElementById('sh-native');
  if (nat && navigator.share) {
    nat.hidden = false; nat.parentNode.classList.add('has-native');
    nat.addEventListener('click', () => navigator.share({ title: document.title, url: location.href }).catch(() => {}));
  }
  if (!btn) return;
  const label = btn.textContent;
  btn.addEventListener('click', () => {
    navigator.clipboard.writeText(location.href).then(() => {
      btn.textContent = '✓ ' + (btn.dataset.ok || 'OK');
      setTimeout(() => { btn.textContent = label; }, 2000);
    });
  });
})();

// 4. Estimated read time (update from actual word count)
(function() {
  const el = document.getElementById('read-time');
  if (!el) return;
  const text = document.querySelector('.article-body')?.innerText || '';
  const words = text.trim().split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 220));
  el.textContent = mins + (document.documentElement.lang.startsWith('fr') ? ' min de lecture' : ' min read');
})();
