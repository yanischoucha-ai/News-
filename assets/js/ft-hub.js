/* Page Outils : déposez un fichier, la page propose ce qu'on peut en faire. */
(function () {
  var FT = window.FT, out = FT.$('.ft-sug'), cur = [];
  var L = JSON.parse(FT.root.getAttribute('data-links'));
  FT.drop(function (l) {
    cur = l; var f = l[0], k = /^video\//.test(f.type) || /\.(mov|mkv|mp4|webm)$/i.test(f.name) ? 'video' : /^audio\//.test(f.type) ? 'audio' : f.type === 'application/pdf' || /\.pdf$/i.test(f.name) ? 'pdf' : /^image\//.test(f.type) || FT.isHeic(f) ? 'image' : '';
    out.textContent = ''; out.hidden = false; if (!k) { out.appendChild(FT.el('p', 'pr-warnline', FT.t('Aucun outil pour ce type de fichier : vidéo, image, son ou PDF seulement.', 'No tool for this file type: video, image, audio or PDF only.'))); return; }
    out.appendChild(FT.el('p', '', (l.length > 1 ? l.length + FT.t(' fichiers', ' files') : f.name + ' · ' + FT.size(f.size)) + FT.t(' : que voulez-vous faire ?', ': what do you want to do?')));
    var r = FT.el('div', 'ft-acts'); L.filter(function (x) { return x[0].indexOf(k) !== -1; }).forEach(function (x) { var b = FT.el('button', '', x[1]); b.type = 'button'; b.onclick = function () { b.disabled = true; FT.stash(cur).then(function () { location.href = x[2] + '#f'; }, function () { location.href = x[2]; }); }; r.appendChild(b); }); out.appendChild(r);
  });
})();
