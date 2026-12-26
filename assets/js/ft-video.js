/* Compresser une vidéo / extraire le son : WebCodecs via Mediabunny (MPL-2.0). */
(function () {
  var FT = window.FT, t = FT.t, mp3 = FT.root.getAttribute('data-ft') === 'vidmp3', file, info, job = null, token = 0;
  var V = '/assets/vendor/', goBtn = FT.$('.ft-go'), stop = FT.$('.ft-stop'), res = FT.$('.ft-res');
  async function lib() { await FT.load(V + 'mediabunny-1.66.8.min.js'); return window.Mediabunny; }
  function open(M) { return new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS }); }
  function even(n) { return Math.max(2, Math.round(n / 2) * 2); }
  function sec(s) { s = String(s || '').trim().replace(',', '.'); if (!s) return null; var p = s.split(':').map(Number); if (p.some(isNaN)) return null; return p.reduce(function (a, b) { return a * 60 + b; }, 0); }
  function trim() { var a = sec(FT.val('from')) || 0, b = sec(FT.val('to')); if (b == null || b > info.dur) b = info.dur; if (a < 0 || a >= b) return null; return { start: a, end: b, len: b - a, on: a > 0 || b < info.dur - .05 }; }
  async function pick(l) {
    if (job) return; var id = ++token; file = l[0]; info = null; res.textContent = ''; FT.msg(''); FT.$('.ft-after').hidden = false; goBtn.disabled = true;
    FT.$('.ft-file').textContent = file.name + ' · ' + FT.size(file.size) + ' · ' + t('lecture…', 'reading…');
    try {
      var M = await lib(), i = open(M), v = await i.getPrimaryVideoTrack(), a = await i.getPrimaryAudioTrack(), d = await i.computeDuration();
      if (!mp3 && !v) throw new Error('novideo'); if (mp3 && !a) throw new Error('noaudio');
      var o = { dur: d, a: a ? { codec: await a.getCodec(), dec: await a.canDecode(), br: (await a.computePacketStats(200)).averageBitrate } : null };
      if (v) { o.w = await v.getDisplayWidth(); o.h = await v.getDisplayHeight(); o.dec = await v.canDecode(); o.codec = await v.getCodec(); o.fps = Math.min(240, (await v.computePacketStats(120)).averagePacketRate || 30); }
      i.dispose(); if (id !== token) return; info = o;
      FT.$('.ft-file').textContent = file.name + ' · ' + FT.size(file.size) + ' · ' + FT.time(d) + (v ? ' · ' + o.w + ' × ' + o.h : '');
      if (!mp3 && !o.dec) return FT.msg(t('Votre navigateur ne sait pas lire le format de cette vidéo (', 'Your browser cannot decode this video format (') + (o.codec || '?') + t('). Essayez avec Chrome, Edge ou Safari à jour, ou réglez l’iPhone sur « Le plus compatible » avant de filmer.', '). Try an up-to-date Chrome, Edge or Safari, or set the iPhone camera to “Most Compatible” before filming.'), true);
      if (mp3 && !o.a.dec) return FT.msg(t('Votre navigateur ne sait pas lire le son de ce fichier.', 'Your browser cannot decode the audio in this file.'), true);
      goBtn.disabled = false; hint();
    } catch (e) {
      if (id !== token) return; FT.$('.ft-file').textContent = file.name + ' · ' + FT.size(file.size);
      FT.msg(e.message === 'novideo' ? t('Ce fichier ne contient pas de vidéo.', 'This file has no video.') : e.message === 'noaudio' ? t('Ce fichier ne contient pas de son.', 'This file has no audio.') : e.message === 'load' ? t('Chargement impossible, vérifiez votre connexion.', 'Could not load, check your connection.') : t('Format non reconnu. Formats lus : MP4, MOV, WebM, MKV, et TS.', 'Unknown format. Supported: MP4, MOV, WebM, MKV and TS.'), true);
    }
  }
  /* Débit et définition choisis pour tenir dans le poids demandé. */
  function plan() {
    var c = trim(); if (!c) return { bad: t('Vérifiez le début et la fin.', 'Check the start and end times.') };
    var m = FT.val('target'), fps = Math.min(30, info.fps), src = file.size * 8 / info.dur, goal = m === 'auto' ? 0 : (m === 'custom' ? parseFloat(FT.val('mb')) : parseFloat(m)) * 1e6;
    var hs = [1080, 720, 540, 480, 360, 240], short = Math.min(info.w, info.h), cur = file.size * c.len / info.dur;
    var ab = info.a ? 96000 : 0, copy = info.a && info.a.codec === 'aac' && info.a.br <= 140000 && !c.on, vb, bpp;
    if (m === 'auto') {
      var s0 = Math.min(1, 1080 / short); vb = Math.min(.075 * info.w * s0 * info.h * s0 * fps, src * .55);
    } else {
      if (!(goal > 0)) return { bad: t('Indiquez un poids en Mo.', 'Enter a size in MB.') };
      if (cur <= goal) return { bad: t('Cette vidéo pèse déjà moins que la limite choisie : vous pouvez l’envoyer telle quelle.', 'This video is already under the limit you picked: you can send it as is.') };
      var tot = goal * 8 * .95 / c.len; if (tot < 420000) { ab = info.a ? 48000 : 0; copy = copy && info.a.br <= 50000; }
      if (copy) ab = info.a.br; vb = Math.min(tot - ab, src * .92);
      if (vb < 70000) return { bad: t('La vidéo est trop longue pour ce poids. Coupez-la ou choisissez une limite d’au moins ', 'The video is too long for that size. Trim it or pick a limit of at least ') + FT.size(Math.ceil((90000 + ab) * c.len / 8 / .95 / 1e6) * 1e6) + '.' };
    }
    if (copy) ab = info.a.br;
    var k = Math.min(1, 1080 / short); if (m !== 'auto') for (var n = 0; n < hs.length; n++) { var x = Math.min(1, hs[n] / short); bpp = vb / (info.w * x * info.h * x * fps); k = x; if (bpp >= .04) break; }
    if (vb < 260000) fps = Math.min(fps, 24);
    return { c: c, goal: goal, vb: vb, ab: ab, copy: copy, w: even(info.w * k), h: even(info.h * k), fps: info.fps > fps + 1 ? fps : 0, est: goal ? Math.min(goal, (vb + ab) * c.len / 8) : (vb + ab) * c.len / 8 };
  }
  function hint() {
    var cu = FT.$('.ft-custom'); if (cu) cu.hidden = FT.val('target') !== 'custom'; if (!info) return; var h = FT.$('.ft-hint'), p;
    if (mp3) { p = trim(); h.textContent = p ? t('Durée du son : ', 'Audio length: ') + FT.time(p.len) + (FT.val('fmt') === 'wav' ? '' : ' · ' + t('environ ', 'about ') + FT.size(p.len * parseInt(FT.val('kbps'), 10) * 125)) : t('Vérifiez le début et la fin.', 'Check the start and end times.'); goBtn.disabled = !p; return; }
    p = plan(); if (p.bad) { h.textContent = p.bad; goBtn.disabled = true; return; }
    goBtn.disabled = false; h.textContent = (p.goal ? t('Résultat prévu : au plus ', 'Expected result: at most ') : t('Résultat prévu : environ ', 'Expected result: about ')) + FT.size(p.est) + ', ' + p.w + ' × ' + p.h + t(' pixels, MP4.', ' pixels, MP4.') + (p.goal && Math.min(p.w, p.h) < 480 ? ' ' + t('L’image sera nettement moins fine : couper la vidéo donnerait mieux.', 'The picture will be noticeably softer: trimming the video would look better.') : '');
  }
  async function encode(M, p, vb, codec, lab) {
    var i = open(M), o = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
    var opt = { input: i, output: o, tracks: 'primary', video: { width: p.w, height: p.h, fit: 'fill', codec: codec, quality: new M.Quality({ bitrate: Math.round(vb), bitrateMode: 'variable' }), forceTranscode: true, keyFrameInterval: 4 } };
    if (p.fps) opt.video.frameRate = p.fps; if (p.c.on) opt.trim = { start: p.c.start, end: p.c.end };
    if (info.a) opt.audio = p.copy ? {} : { codec: 'aac', quality: new M.Quality({ bitrate: p.ab }), numberOfChannels: p.ab < 60000 ? 1 : 2, forceTranscode: true };
    try {
      var c = await M.Conversion.init(opt); if (!c.isValid || c.discardedTracks.some(function (d) { return d.track.type === 'video'; })) throw new Error('codec');
      job = c; if (stopped) throw new Error('stop');
      var t0 = Date.now(); c.onProgress = function (x) { var e = (Date.now() - t0) / 1000, left = x > .03 ? e / x - e : 0; FT.progress(x, lab + Math.round(x * 100) + FT.pc + (left > 2 ? ' · ' + t('encore ', '') + FT.time(left) + t('', ' left') : '')); };
      await c.execute(); return { blob: new Blob([o.target.buffer], { type: 'video/mp4' }), mute: !!info.a && c.discardedTracks.some(function (d) { return d.track.type === 'audio'; }) };
    } finally { i.dispose(); }
  }
  async function video() {
    var p = plan(); if (p.bad) return hint(); var M = await lib(), q = new M.Quality({ bitrate: Math.round(p.vb) });
    if (info.a && !p.copy && !(await M.canEncodeAudio('aac', { numberOfChannels: 2, sampleRate: 48000 }))) { await FT.load(V + 'mediabunny-aac-encoder-1.66.8.min.js'); window.MediabunnyAacEncoder.registerAacEncoder(); }
    var codec = await M.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9'], { width: p.w, height: p.h, quality: q }); if (!codec) throw new Error('codec');
    var vb = p.vb, r, best = null;
    for (var n = 0; n < 3; n++) {
      r = await encode(M, p, vb, codec, n ? t('Ajustement ', 'Fine-tuning ') + n + ' · ' : ''); if (!best || r.blob.size < best.blob.size) best = r;
      if (!p.goal || r.blob.size <= p.goal) { best = r; break; }
      vb *= Math.max(.3, Math.min(.94, (p.goal - p.ab * p.c.len / 8) / Math.max(1, r.blob.size - p.ab * p.c.len / 8) * .93));
    }
    show(best.blob, FT.base(file.name) + '-' + t('compresse', 'compressed') + '.mp4', p, best.mute, codec);
  }
  async function audio() {
    var M = await lib(), c = trim(), wav = FT.val('fmt') === 'wav', br = parseInt(FT.val('kbps'), 10) * 1000;
    if (!wav && !(await M.canEncodeAudio('mp3'))) { await FT.load(V + 'mediabunny-mp3-encoder-1.66.8.min.js'); window.MediabunnyMp3Encoder.registerMp3Encoder(); }
    var i = open(M), o = new M.Output({ format: wav ? new M.WavOutputFormat() : new M.Mp3OutputFormat(), target: new M.BufferTarget() });
    try {
      var opt = { input: i, output: o, tracks: 'primary', video: { discard: true }, audio: wav ? { codec: 'pcm-s16', forceTranscode: true } : { codec: 'mp3', quality: new M.Quality({ bitrate: br }), forceTranscode: true } }; if (c.on) opt.trim = { start: c.start, end: c.end };
      var j = await M.Conversion.init(opt); if (!j.isValid) throw new Error('codec'); job = j; j.onProgress = function (x) { FT.progress(x); }; await j.execute();
      show(new Blob([o.target.buffer], { type: wav ? 'audio/wav' : 'audio/mpeg' }), FT.base(file.name) + (wav ? '.wav' : '.mp3'));
    } finally { i.dispose(); }
  }
  function show(blob, name, p, mute, codec) {
    res.textContent = ''; var m = document.createElement(mp3 ? 'audio' : 'video'); m.controls = true; m.playsInline = true; m.preload = 'metadata'; m.src = URL.createObjectURL(blob); m.className = 'ft-media';
    var h = FT.el('p', 'ft-sum'); h.appendChild(FT.el('b', '', FT.size(file.size) + ' → ' + FT.size(blob.size))); var g = FT.gain(file.size, blob.size); if (g > 0) h.appendChild(FT.el('span', 'ft-gain', '−' + g + FT.pc));
    res.appendChild(h); res.appendChild(FT.actions(blob, name)); res.appendChild(m);
    if (p && p.goal && blob.size > p.goal) res.appendChild(FT.el('p', 'pr-warnline', t('Le résultat dépasse encore la limite : coupez la vidéo pour y arriver.', 'The result is still over the limit: trim the video to get there.')));
    if (mute) res.appendChild(FT.el('p', 'pr-warnline', t('Le son n’a pas pu être converti par ce navigateur : la vidéo est muette.', 'This browser could not convert the audio: the video is silent.')));
    if (codec === 'vp9') res.appendChild(FT.el('p', 'pr-warnline', t('Votre navigateur ne crée pas de vidéo H.264 : ce fichier (VP9) peut ne pas s’ouvrir sur un ancien iPhone.', 'Your browser cannot create H.264 video: this file (VP9) may not open on older iPhones.')));
    res.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  goBtn.onclick = async function () {
    if (job) return; if (!mp3 && !('VideoEncoder' in window)) return FT.msg(t('Ce navigateur ne sait pas compresser une vidéo. Mettez-le à jour, ou utilisez Chrome, Edge ou Safari récent.', 'This browser cannot compress video. Update it, or use a recent Chrome, Edge or Safari.'), true);
    var rel = FT.wake(); goBtn.disabled = true; stop.hidden = false; res.textContent = ''; FT.msg(''); FT.progress(0, t('Préparation…', 'Getting ready…')); FT.$('.ft-opts').disabled = true; stopped = false;
    try { await (mp3 ? audio() : video()); } catch (e) {
      if (!stopped) { console.error(e); FT.msg(e.message === 'codec' ? t('Ce navigateur ne sait pas convertir cette vidéo. Essayez avec Chrome, Edge ou Safari à jour.', 'This browser cannot convert this video. Try an up-to-date Chrome, Edge or Safari.') : t('La conversion a échoué. Sur téléphone, fermez les autres onglets ou essayez sur ordinateur pour les longues vidéos.', 'The conversion failed. On a phone, close other tabs, or use a computer for long videos.'), true); }
    } finally { job = null; rel(); FT.progress(null); stop.hidden = true; goBtn.disabled = false; FT.$('.ft-opts').disabled = false; }
  };
  var stopped = false; stop.onclick = function () { stopped = true; if (job) job.cancel(); };
  FT.$('.ft-opts').addEventListener('input', hint); FT.drop(pick);
  window.addEventListener('beforeunload', function (e) { if (job) e.preventDefault(); });
})();
