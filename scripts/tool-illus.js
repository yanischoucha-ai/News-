// Illustrations des outils (SVG légers, nets sur téléphone) : node scripts/tool-illus.js
// Écrit assets/img/tools/il-<id>-<lang>.svg. Chiffres = exemples par défaut des outils.
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'assets/img/tools');

const PAL = {
  hotes: { bg: '#F6ECE1', bg2: '#EEDCC8', ac: '#C0532C', dk: '#6E2A12', soft: '#FBE3D6' },
  artisans: { bg: '#E6EDF6', bg2: '#D3DFEE', ac: '#1E5CA3', dk: '#0E2F57', soft: '#DCE8F7' },
  saas: { bg: '#ECE8F7', bg2: '#DCD3F0', ac: '#6339B8', dk: '#2E1A63', soft: '#E6DDFA' },
  all: { bg: '#E4F1E8', bg2: '#CFE5D6', ac: '#0B6B3A', dk: '#08391F', soft: '#D6EEDF' },
};
const F = "Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, s, size, o = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${o.w || 500}" fill="${o.c || '#1b1f1c'}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${e(s)}</text>`;
const R = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${extra}/>`;
const lines = (x, y, ws, gap, c = '#E3E6E2', h = 7) => ws.map((w, i) => R(x, y + i * gap, w, h, 3.5, c)).join('');

function frame(p, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 450" font-family="${F}">
<defs><filter id="s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${p.dk}" flood-opacity=".16"/></filter></defs>
${R(0, 0, 720, 450, 0, p.bg)}<circle cx="640" cy="70" r="150" fill="${p.bg2}"/><circle cx="70" cy="430" r="110" fill="${p.bg2}" opacity=".7"/>
${inner}</svg>`;
}
// Panneau « résultat » : libellé, grand chiffre, sous-titre.
function panel(p, x, y, w, h, label, big, sub, viz = '', bigSize = 58) {
  return `<g filter="url(#s)">${R(x, y, w, h, 22, '#fff')}</g>
${T(x + 28, y + 42, label.toUpperCase(), 13, { w: 700, c: p.ac, ls: 1.4 })}
${T(x + 26, y + 42 + bigSize + 10, big, bigSize, { w: 800, c: p.dk, ls: -1.5 })}
${sub ? T(x + 28, y + 42 + bigSize + 42, sub, 17, { c: '#4a524c' }) : ''}${viz}`;
}
const chip = (p, x, y, w, label, val, dark) => `<g filter="url(#s)">${R(x, y, w, 78, 16, dark ? p.dk : '#fff')}</g>${T(x + 18, y + 30, label, 14, { c: dark ? '#ffffffcc' : '#5b635d' })}${T(x + 18, y + 61, val, 25, { w: 800, c: dark ? '#fff' : p.dk, ls: -.5 })}`;
const badge = (p, x, y, txt) => { const w = 22 + txt.length * 8.6; return `${R(x, y, w, 32, 16, p.ac)}${T(x + w / 2, y + 21, txt, 14, { w: 700, c: '#fff', a: 'middle' })}`; };
// Feuille A4 inclinée.
const sheet = (x, y, w, h, rot, body) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><g filter="url(#s)">${R(x, y, w, h, 10, '#fff')}</g>${body}</g>`;
const photo = (x, y, w, h, c1, c2) => `${R(x, y, w, h, 6, c1)}<path d="M${x} ${y + h - 6}l${w * .3} -${h * .45} ${w * .2} ${h * .25} ${w * .18} -${h * .15} ${w * .32} ${h * .35}v${6 - h * .0}z" fill="${c2}"/><circle cx="${x + w * .75}" cy="${y + h * .28}" r="${h * .1}" fill="#fff" opacity=".8"/>`;
const sign = (x, y, c) => `<path d="M${x} ${y}c12-22 22-22 18 0s14 8 22-10 12 4 20 2 10-8 22-6" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`;
const check = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><path d="M${x - 6} ${y}l4 4.5 8-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
function qr(x, y, s) {
  let o = R(x, y, s, s, 4, '#fff'); const n = 13, c = s / n; let seed = 7;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const fin = (a, b) => i >= a && i < a + 4 && j >= b && j < b + 4;
    seed = (seed * 9301 + 49297) % 233280;
    if (fin(0, 0) || fin(0, 9) || fin(9, 0)) continue;
    if (seed / 233280 > .52) o += R(x + j * c, y + i * c, c, c, 0, '#1b1f1c');
  }
  [[0, 0], [0, 9], [9, 0]].forEach(([i, j]) => { o += R(x + j * c, y + i * c, 4 * c, 4 * c, 2, '#1b1f1c') + R(x + j * c + c * .8, y + i * c + c * .8, 2.4 * c, 2.4 * c, 1, '#fff') + R(x + j * c + c * 1.4, y + i * c + c * 1.4, 1.2 * c, 1.2 * c, 1, '#1b1f1c'); });
  return o;
}

const L = {
  photo: (lang, pal = 'artisans') => { const p = PAL[pal], fr = lang === 'fr'; return frame(p, `
${sheet(70, 46, 300, 380, -4, `${T(96, 86, fr ? 'Rapport photo' : 'Photo report', 22, { w: 800 })}${lines(96, 100, [180, 120], 14)}
${photo(96, 140, 118, 92, '#BFD6E6', '#7FA3BE')}${photo(226, 140, 118, 92, '#D9CBB8', '#A88E6E')}
<circle cx="300" cy="190" r="26" fill="none" stroke="#D93A2B" stroke-width="4"/>
${T(96, 252, fr ? 'Avant' : 'Before', 13, { w: 700, c: '#5b635d' })}${T(226, 252, fr ? 'Après' : 'After', 13, { w: 700, c: '#5b635d' })}
${lines(96, 268, [240, 200, 220], 15)}${sign(110, 380, p.dk)}${R(96, 392, 120, 2, 1, '#cfd5cf')}`)}
<g filter="url(#s)">${R(412, 92, 250, 70, 16, '#fff')}</g>${R(430, 110, 34, 34, 9, p.soft)}<path d="M438 120h4l3-4h8l3 4h4v14h-22z" fill="none" stroke="${p.ac}" stroke-width="2"/>${T(476, 124, fr ? '24/11/2026 · 14:28' : 'Nov 24, 2026 · 2:28 pm', 15, { w: 700, c: p.dk })}${T(476, 146, fr ? 'Date et lieu ajoutés' : 'Date and place added', 13, { c: '#5b635d' })}
<g filter="url(#s)">${R(412, 184, 250, 70, 16, '#fff')}</g>${check(447, 219, p.ac)}${T(476, 216, fr ? 'Signé au doigt' : 'Signed on screen', 15, { w: 700, c: p.dk })}${T(476, 238, fr ? 'par le client' : 'by your customer', 13, { c: '#5b635d' })}
<g filter="url(#s)">${R(412, 276, 250, 92, 16, p.dk)}</g>${T(432, 312, 'PDF', 30, { w: 800, c: '#fff' })}${T(498, 306, fr ? 'Prêt à envoyer' : 'Ready to send', 15, { w: 700, c: '#fff' })}${T(498, 328, fr ? 'Photos jamais envoyées' : 'Photos never uploaded', 13, { c: '#ffffffbb' })}${T(498, 348, fr ? 'chez nous' : 'to us', 13, { c: '#ffffffbb' })}`); },

  co: (lang) => { const p = PAL.artisans, fr = lang === 'fr'; const rows = fr ? [['Main-d’œuvre', '360,00 €'], ['Panneaux OSB', '152,00 €'], ['TVA 10 %', '51,20 €']] : [['Labor', '$520.00'], ['Plywood', '$208.00'], ['Tax', '$0.00']];
    return frame(p, `
${sheet(66, 40, 320, 390, -3, `${T(92, 82, fr ? 'AVENANT n° 1' : 'CHANGE ORDER #1', 20, { w: 800, c: p.dk })}${lines(92, 96, [150, 110], 13)}
${rows.map(([a, b], i) => `${T(92, 158 + i * 34, a, 15, { c: '#3b423d' })}${T(358, 158 + i * 34, b, 15, { w: 700, a: 'end' })}${R(92, 168 + i * 34, 266, 1.5, 1, '#e3e6e2')}`).join('')}
${R(92, 262, 266, 44, 10, p.soft)}${T(106, 290, fr ? 'Total de l’avenant' : 'This change', 15, { w: 700, c: p.dk })}${T(346, 290, fr ? '+563,20 €' : '+$728.00', 18, { w: 800, c: p.ac, a: 'end' })}
${T(92, 336, fr ? 'Bon pour accord' : 'Approved by', 13, { c: '#5b635d' })}${sign(102, 382, p.dk)}${R(92, 394, 140, 2, 1, '#cfd5cf')}`)}
${chip(p, 420, 96, 240, fr ? 'Nouveau montant du marché' : 'New contract total', fr ? '19 063,20 €' : '$25,228.00', false)}
${chip(p, 420, 194, 240, fr ? 'TVA appliquée' : 'Copy for both sides', fr ? '10 %' : 'PDF', false)}
<g filter="url(#s)">${R(420, 292, 240, 78, 16, p.dk)}</g>${check(452, 331, '#2E9E5B')}${T(478, 326, fr ? 'Signé par le client' : 'Signed by customer', 15, { w: 700, c: '#fff' })}${T(478, 348, fr ? 'sur votre téléphone' : 'on your phone', 13, { c: '#ffffffbb' })}`); },

  lien: (lang) => { const p = PAL.artisans, fr = lang === 'fr';
    if (fr) return frame(p, `
${sheet(70, 44, 300, 380, -3, `${T(96, 88, 'MISE EN DEMEURE', 19, { w: 800, c: '#B3261E' })}${lines(96, 102, [170, 120], 13)}${T(96, 160, 'Facture n° 2026-118', 15, { w: 700 })}${lines(96, 174, [240, 220, 236, 180], 15)}
${R(96, 250, 248, 44, 10, '#FBE5E2')}${T(110, 278, 'Reste à payer', 15, { w: 700, c: '#7A1C14' })}${T(332, 278, '3 600,00 €', 17, { w: 800, c: '#B3261E', a: 'end' })}
${lines(96, 312, [236, 200], 15)}${sign(110, 388, p.dk)}`)}
${chip(p, 412, 84, 250, 'Pénalités de retard', '36,69 €', false)}
${chip(p, 412, 180, 250, 'Indemnité forfaitaire', '40,00 €', false)}
${chip(p, 412, 276, 250, 'Total à réclamer', '3 676,69 €', true)}`);
    return frame(p, `
${panel(p, 56, 58, 380, 334, 'Lien deadline · Texas', 'Jan 15, 2027', 'in 45 days · balance $8,000', `
${[['Nov 3', 'Friendly reminder', 1], ['Nov 17', 'Past-due notice', 1], ['Dec 1', 'Final notice', 0]].map(([d, t, ok], i) => `${ok ? check(98, 252 + i * 40, '#2E9E5B') : `<circle cx="98" cy="${252 + i * 40}" r="12" fill="none" stroke="${p.ac}" stroke-width="3"/>`}${T(122, 258 + i * 40, d, 15, { w: 700, c: p.dk })}${T(186, 258 + i * 40, t, 15, { c: '#3b423d' })}`).join('')}`, 46)}
<g filter="url(#s)">${R(470, 70, 190, 200, 18, '#fff')}</g>${R(470, 70, 190, 52, 18, p.ac)}${R(470, 100, 190, 22, 0, p.ac)}${T(565, 104, 'JANUARY', 16, { w: 800, c: '#fff', a: 'middle', ls: 2 })}${T(565, 214, '15', 84, { w: 800, c: p.dk, a: 'middle', ls: -3 })}${T(565, 250, '2027', 16, { w: 700, c: '#5b635d', a: 'middle' })}
${chip(p, 470, 296, 190, 'Letters in PDF', '3 ready', true)}`); },

  fees: (lang) => { const p = PAL.hotes, fr = lang === 'fr'; const rows = fr ? [['Airbnb', '106,51 €', 1.03], ['Abritel (Vrbo)', '102,27 €', .99]] : [['Airbnb', '$177.51', 1], ['Booking', '$180.72', 1.03], ['Vrbo', '$170.45', .93]];
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Prix par nuit à afficher' : 'Nightly price to list', '', '', `${T(84, 128, fr ? 'Pour garder le même versement' : 'To keep the same payout', 17, { c: '#4a524c' })}
${rows.map(([n, v, k], i) => `${T(84, 182 + i * 64, n, 17, { w: 700, c: p.dk })}${T(428, 182 + i * 64, v, 22, { w: 800, c: p.dk, a: 'end' })}${R(84, 196 + i * 64, 344, 14, 7, p.soft)}${R(84, 196 + i * 64, 344 * k / 1.03, 14, 7, i ? p.ac + 'AA' : p.ac)}`).join('')}`)}
${chip(p, 484, 96, 180, fr ? 'Frais hôte Airbnb' : 'Airbnb host fee', fr ? '15,5 %' : '15.5%', false)}
${fr ? chip(p, 484, 194, 180, 'Vous gardez', '320,00 €', false) : chip(p, 484, 194, 180, 'Vrbo host fee', '12%', false)}
${chip(p, 484, 292, 180, fr ? 'Économie en direct' : 'Saved if direct', fr ? '53,57 €' : '$94.17', true)}`); },

  livret: (lang) => { const p = PAL.hotes, fr = lang === 'fr';
    return frame(p, `
${sheet(84, 38, 290, 386, 3, `${R(84, 38, 290, 10, 5, p.ac)}${T(110, 88, fr ? 'BIENVENUE' : 'WELCOME', 13, { w: 800, c: p.ac, ls: 2 })}${T(110, 120, fr ? 'Studio Vieux-Port' : 'Lakeview Cottage', 26, { w: 800, c: p.dk, ls: -.5 })}${lines(110, 136, [220, 170], 14)}
${R(110, 180, 112, 52, 10, p.soft)}${T(122, 202, fr ? 'Arrivée' : 'Check-in', 12, { w: 700, c: p.ac })}${T(122, 222, fr ? 'dès 16:00' : 'from 4 pm', 15, { w: 800, c: p.dk })}
${R(234, 180, 112, 52, 10, p.soft)}${T(246, 202, fr ? 'Départ' : 'Checkout', 12, { w: 700, c: p.ac })}${T(246, 222, fr ? 'avant 11:00' : 'by 11 am', 15, { w: 800, c: p.dk })}
${R(110, 248, 236, 150, 12, '#fff', ' stroke="#E3E6E2" stroke-width="2"')}${qr(124, 262, 118)}${T(254, 290, 'Wi-Fi', 15, { w: 800, c: p.dk })}${lines(254, 302, [76, 60, 70], 14)}`)}
<g filter="url(#s)">${R(420, 110, 240, 96, 18, '#fff')}</g>${R(440, 132, 52, 52, 12, p.soft)}<path d="M452 152a20 20 0 0 1 28 0M457 158a12 12 0 0 1 18 0" fill="none" stroke="${p.ac}" stroke-width="3" stroke-linecap="round"/><circle cx="466" cy="166" r="3" fill="${p.ac}"/>${T(506, 152, fr ? 'Scannez,' : 'Scan,', 16, { w: 700, c: p.dk })}${T(506, 174, fr ? 'c’est connecté' : 'you’re online', 16, { w: 700, c: p.dk })}
${chip(p, 420, 230, 240, fr ? 'Livret' : 'Welcome book', fr ? 'PDF FR ou EN' : 'PDF in EN or FR', false)}
${chip(p, 420, 330, 240, fr ? 'Affichette Wi-Fi' : 'Wi-Fi sign', fr ? 'À imprimer' : 'Ready to print', true)}`); },

  hotes: (lang) => { const p = PAL.hotes, fr = lang === 'fr'; const seg = [['#D9A441', .2], ['#7C9CC4', .14], ['#9A9A9A', .22], ['#A777C9', .3], ['#2E9E5B', .14]];
    let x = 84; const bar = seg.map(([c, k]) => { const w = 344 * k; const r = R(x, 300, w, 22, 0, c); x += w; return r; }).join('');
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Net d’exploitation par mois' : 'Operating income per month', fr ? '909 €' : '$2,621', fr ? 'avant le remboursement du prêt' : 'before the mortgage payment', `${T(84, 284, fr ? 'Où va chaque euro de recettes' : 'Where each dollar goes', 14, { w: 700, c: '#3b423d' })}<clipPath id="cb"><rect x="84" y="300" width="344" height="22" rx="11"/></clipPath><g clip-path="url(#cb)">${bar}</g>${T(84, 350, fr ? 'Commission · Ménage · Charges · Prêt · Reste' : 'Fees · Cleaning · Costs · Loan · Left', 13, { c: '#5b635d' })}`)}
${chip(p, 484, 96, 180, fr ? 'Rendement net' : 'Net yield', fr ? '5 %' : '9%', false)}
${chip(p, 484, 194, 180, fr ? 'Cash-flow / mois' : 'Cash flow / month', fr ? '39 €' : '$926', true)}
${chip(p, 484, 292, 180, fr ? 'Après impôt / mois' : 'After tax / month', fr ? '39 €' : '$887', false)}`); },

  strhours: () => { const p = PAL.hotes; const r = 58, C = 2 * Math.PI * r, k = 163 / 500;
    return frame(p, `
${sheet(70, 46, 300, 378, -3, `${T(96, 88, 'Hours log · 2026', 20, { w: 800, c: p.dk })}${lines(96, 102, [150], 13)}
${[['Mar 2', 'Turnover + restock', '3.5 h'], ['Mar 9', 'Guest messages', '1.0 h'], ['Mar 14', 'Repair, faucet', '2.5 h'], ['Mar 21', 'Listing photos', '4.0 h'], ['Mar 28', 'Bookkeeping', '1.5 h']].map(([d, t, h], i) => `${T(96, 152 + i * 44, d, 14, { w: 700, c: p.ac })}${T(160, 152 + i * 44, t, 14, { c: '#3b423d' })}${T(344, 152 + i * 44, h, 14, { w: 800, a: 'end' })}${R(96, 164 + i * 44, 248, 1.5, 1, '#e3e6e2')}`).join('')}`)}
<g filter="url(#s)">${R(412, 66, 250, 210, 18, '#fff')}</g><circle cx="490" cy="170" r="${r}" fill="none" stroke="${p.soft}" stroke-width="16"/><circle cx="490" cy="170" r="${r}" fill="none" stroke="${p.ac}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C * k} ${C}" transform="rotate(-90 490 170)"/>${T(490, 168, '163 h', 22, { w: 800, c: p.dk, a: 'middle' })}${T(490, 190, 'of 500', 13, { c: '#5b635d', a: 'middle' })}${T(562, 150, 'Test 1', 15, { w: 800, c: p.dk })}${T(562, 172, '500 hours', 13, { c: '#5b635d' })}${T(562, 192, '337 to go', 13, { w: 700, c: p.ac })}
<g filter="url(#s)">${R(412, 296, 250, 78, 16, p.dk)}</g>${check(444, 335, '#2E9E5B')}${T(470, 330, '7-day stay rule', 15, { w: 700, c: '#fff' })}${T(470, 352, 'met · PDF for your CPA', 13, { c: '#ffffffbb' })}`); },

  artisans: (lang) => { const p = PAL.artisans, fr = lang === 'fr'; const hs = [40, 62, 48, 80, 58, 70, 52, 88, 66, 74, 50, 60];
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Marge perdue par an' : 'Margin lost per year', fr ? '37 908 €' : '$52,650', fr ? 'à cause des appels sans réponse' : 'from unanswered calls', `${hs.map((h, i) => R(86 + i * 28, 362 - h, 18, h, 5, i === 7 ? '#D93A2B' : p.soft)).join('')}`)}
<g filter="url(#s)">${R(484, 70, 180, 126, 18, '#fff')}</g>${R(504, 90, 46, 46, 23, '#FBE5E2')}<path d="M517 101h6l3 7-3.5 2a14 14 0 0 0 7 7l2-3.5 7 3v6a1.5 1.5 0 0 1-1.5 1.5A21 21 0 0 1 515.5 102.5 1.5 1.5 0 0 1 517 101z" fill="#D93A2B"/>${T(504, 166, fr ? 'Un appel manqué' : 'One missed call', 14, { c: '#5b635d' })}${T(504, 186, fr ? '97 €' : '$135', 20, { w: 800, c: '#B3261E' })}
${chip(p, 484, 216, 180, fr ? 'Chantiers perdus' : 'Jobs lost', fr ? '5,9 / mois' : '5.9 / month', false)}
${chip(p, 484, 314, 180, fr ? 'CA perdu / an' : 'Revenue lost', fr ? '126 360 €' : '$175,500', true)}`); },

  tarif: (lang) => { const p = PAL.artisans, fr = lang === 'fr'; const cx = 256, cy = 340, r = 120;
    const arc = (a0, a1, c, w) => { const P = (a) => [cx + r * Math.cos(Math.PI * (1 - a)), cy - r * Math.sin(Math.PI * (1 - a))]; const [x0, y0] = P(a0), [x1, y1] = P(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    const na = .62, nx = cx + (r - 30) * Math.cos(Math.PI * (1 - na)), ny = cy - (r - 30) * Math.sin(Math.PI * (1 - na));
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Tarif horaire minimum (HT)' : 'Minimum hourly rate', fr ? '47,17 €/h' : '$78.72/h', '', `${arc(0, .45, '#F2C7C2', 18)}${arc(.5, 1, p.soft, 18)}${arc(.5, .62, p.ac, 18)}<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${p.dk}" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="${p.dk}"/>${T(cx - r - 10, cy + 30, fr ? 'trop bas' : 'too low', 13, { c: '#B3261E', w: 700 })}${T(cx + r + 10, cy + 30, fr ? 'rentable' : 'profitable', 13, { c: p.ac, w: 700, a: 'end' })}`)}
${chip(p, 484, 96, 180, fr ? 'CA nécessaire / an' : 'Revenue needed', fr ? '53 061 €' : '$92,498', false)}
${chip(p, 484, 194, 180, fr ? 'Heures facturables' : 'Billable hours', fr ? '1 125 / an' : '1,175 / yr', false)}
${chip(p, 484, 292, 180, fr ? '1 h de moins / jour' : '1 fewer hour / day', fr ? '58,96 €/h' : '$98.40/h', true)}`); },

  social: (lang) => { const p = PAL.saas, fr = lang === 'fr';
    const pts = [[0, 300], [1, 286], [2, 290], [3, 262], [4, 250], [5, 232], [6, 222], [7, 200]].map(([i, y]) => `${84 + i * 49},${y + 46}`).join(' ');
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Coût par client' : 'Cost per customer', fr ? '218 €' : '$324', fr ? 'remboursé en 4,5 mois' : 'paid back in 5.1 months', `<polyline points="${pts}" fill="none" stroke="${p.ac}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${[0, 3, 7].map((i) => `<circle cx="${84 + i * 49}" cy="${[300, 262, 200][[0, 3, 7].indexOf(i)] + 46}" r="6" fill="#fff" stroke="${p.ac}" stroke-width="3"/>`).join('')}${R(84, 362, 344, 1.5, 1, '#e3e6e2')}`)}
<g filter="url(#s)">${R(484, 70, 180, 126, 18, '#fff')}</g>${[['#0A66C2', 'in'], ['#E1306C', '◎'], ['#1b1f1c', 'X']].map(([c, t], i) => `<circle cx="${520 + i * 46}" cy="110" r="18" fill="${c}"/>${T(520 + i * 46, 116, t, 15, { w: 800, c: '#fff', a: 'middle' })}`).join('')}${T(504, 166, fr ? 'Coût des posts' : 'Posting cost', 14, { c: '#5b635d' })}${T(504, 186, fr ? '470 € / mois' : '$700 / month', 20, { w: 800, c: p.dk })}
${chip(p, 484, 216, 180, fr ? 'Clients / mois' : 'Customers / month', '2,2'.replace(',', fr ? ',' : '.'), false)}
${chip(p, 484, 314, 180, fr ? 'Seuil par post' : 'Break-even', fr ? '15,1 visites' : '16.9 visits', true)}`); },

  contenu: (lang) => { const p = PAL.saas, fr = lang === 'fr'; const X = (m) => 84 + m * 14.3, Y = (v) => 352 - v * 1.55;
    const cost = Array.from({ length: 25 }, (_, m) => `${X(m)},${Y(Math.min(m, 12) * 7)}`).join(' ');
    const gain = Array.from({ length: 25 }, (_, m) => `${X(m)},${Y(Math.max(0, m - 3) ** 2 * .4286)}`).join(' ');
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Le contenu est rentabilisé' : 'Content pays back', fr ? 'au mois 17' : 'in month 17', '', `<polyline points="${cost}" fill="none" stroke="#B9B2C9" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round"/><polyline points="${gain}" fill="none" stroke="${p.ac}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="${X(17)}" y1="208" x2="${X(17)}" y2="352" stroke="${p.dk}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${X(17)}" cy="${Y(84)}" r="8" fill="${p.dk}"/>${R(84, 352, 344, 1.5, 1, '#e3e6e2')}${T(90, 378, fr ? '— coût cumulé' : '— cumulative cost', 13, { c: '#7d768c' })}${T(240, 378, fr ? '— marge du contenu' : '— content margin', 13, { c: p.ac, w: 700 })}`, 50)}
${chip(p, 484, 96, 180, fr ? 'MRR du contenu' : 'MRR from content', fr ? '2 395 €' : '$3,194', false)}
${chip(p, 484, 194, 180, fr ? 'Coût du contenu' : 'Content cost', fr ? '14 400 €' : '$19,200', false)}
${chip(p, 484, 292, 180, fr ? 'Clients actifs' : 'Active customers', fr ? '39,9' : '39.9', true)}`); },

  saas: (lang) => { const p = PAL.saas, fr = lang === 'fr';
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Délai de récupération' : 'Payback period', fr ? '6,3 mois' : '6.3 months', fr ? 'pour rembourser le coût d’un client' : 'to earn back what a customer cost', `${Array.from({ length: 12 }, (_, i) => R(86 + i * 28.6, 300, 22, 44, 6, i < 6 ? p.ac : i === 6 ? p.ac + '55' : p.soft)).join('')}${T(86, 370, fr ? 'Mois 1' : 'Month 1', 13, { c: '#5b635d' })}${T(426, 370, '12', 13, { c: '#5b635d', a: 'end' })}`)}
${chip(p, 484, 96, 180, 'CAC', fr ? '300 €' : '$400', false)}
${chip(p, 484, 194, 180, 'LTV', fr ? '1 600 €' : '$2,133', false)}
${chip(p, 484, 292, 180, 'LTV / CAC', fr ? '5,3×' : '5.3×', true)}`); },

  sejour: () => { const p = PAL.hotes; const rows = [['Non classé (5 %)', '8,13 €', 1], ['3 étoiles', '5,53 €', .68], ['2 étoiles', '3,25 €', .4]];
    return frame(p, `
${panel(p, 56, 58, 400, 334, 'Taxe de séjour · Paris', '48,78 €', '3 nuits · 2 adultes · 1 enfant exonéré', `${T(84, 250, 'Par adulte et par nuit', 14, { w: 700, c: '#3b423d' })}
${rows.map(([n, v, k], i) => `${T(84, 282 + i * 34, n, 14, { c: '#3b423d' })}${R(214, 271 + i * 34, 150 * k, 14, 7, i ? p.ac + '88' : p.ac)}${T(428, 282 + i * 34, v, 15, { w: 800, c: p.dk, a: 'end' })}`).join('')}`, 54)}
${chip(p, 484, 96, 180, 'Coût par pers./nuit', '50,00 €', false)}
${chip(p, 484, 194, 180, 'Taxes additionnelles', '+ 225 %', false)}
${chip(p, 484, 292, 180, 'Si classé 3 étoiles', '33,18 €', true)}`); },

  nuits: (lang) => { const p = PAL.hotes, fr = lang === 'fr'; const L = fr ? 90 : 14, used = fr ? 67 : 9; const cells = fr ? 30 : 14;
    const grid = Array.from({ length: cells }, (_, i) => { const x = 84 + (i % 10) * 34, y = 214 + Math.floor(i / 10) * 34; const on = fr ? i < 22 : i < used; return R(x, y, 26, 26, 6, on ? p.ac : p.soft); }).join('');
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Nuits louées en 2026' : 'Rental days in 2026', fr ? `${used} / ${L}` : `${used} / 14`, fr ? 'Paris : limite de 90 jours' : '5 tax-free days left', `${grid}${T(84, 342 + (fr ? 0 : -34), fr ? 'Airbnb 41 · Booking 18 · Direct 8' : 'Airbnb 6 · Business 3', 13, { c: '#5b635d' })}`, 54)}
${chip(p, 484, 96, 180, fr ? 'Restant' : 'Days left', fr ? '23 nuits' : '5 days', false)}
${chip(p, 484, 194, 180, fr ? 'Alerte' : 'Rent logged', fr ? 'à 80 %' : '$6,300', false)}
${chip(p, 484, 292, 180, fr ? 'Amende max.' : 'Day 15', fr ? '15 000 €' : 'All taxable', true)}`); },

  tva: () => { const p = PAL.artisans; const opts = [['5,5 %', 'Rénovation énergétique', 0], ['10 %', 'Amélioration, entretien', 1], ['20 %', 'Neuf, extension, local pro', 0]];
    return frame(p, `
${panel(p, 56, 58, 400, 334, 'Taux de TVA des travaux', '10 %', 'logement de plus de 2 ans', `${opts.map(([r, t, on], i) => `${R(84, 228 + i * 50, 344, 40, 10, on ? p.soft : '#f4f6f8', on ? ` stroke="${p.ac}" stroke-width="2"` : '')}${T(104, 254 + i * 50, r, 17, { w: 800, c: on ? p.ac : '#5b635d' })}${T(176, 254 + i * 50, t, 15, { c: '#3b423d' })}`).join('')}`, 58)}
${chip(p, 484, 96, 180, 'Montant HT', '8 000 €', false)}
${chip(p, 484, 194, 180, 'TTC à 10 %', '8 800 €', false)}
${chip(p, 484, 292, 180, 'Économie vs 20 %', '800 €', true)}`); },

  concierge: (lang) => { const p = PAL.hotes, fr = lang === 'fr';
    const bars = fr ? [['Gérer seul', 17670, '17 670 €'], ['Conciergerie 20 %', 17280, '17 280 €']] : [['Self-manage', 39600, '$39,600'], ['Manager 25%', 35000, '$35,000']];
    const mx = Math.max(bars[0][1], bars[1][1]);
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Il vous reste par an' : 'You keep per year', fr ? '−390 €' : '−$4,600', fr ? 'avec la conciergerie' : 'with a manager', bars.map(([t, x, l], i) => `${T(84, 246 + i * 52, t, 14, { w: 700, c: '#3b423d' })}${R(84, 254 + i * 52, 344, 22, 6, p.soft)}${R(84, 254 + i * 52, 344 * x / mx, 22, 6, i ? p.ac : '#B9C7D8')}${T(420, 270 + i * 52, l, 13, { w: 800, c: i ? '#fff' : p.dk, a: 'end' })}`).join(''))}
${chip(p, 484, 96, 180, fr ? 'Commission' : 'Fee', fr ? '4 320 €' : '$11,667', false)}
${chip(p, 484, 194, 180, fr ? 'Occupation d’équilibre' : 'Break-even occupancy', fr ? '79,76 %' : '79.2%', false)}
${chip(p, 484, 292, 180, fr ? 'Par heure libérée' : 'Per hour freed', fr ? '2,50 €' : '$22.12', true)}`); },

  marge: (lang) => { const p = PAL.artisans, fr = lang === 'fr';
    return frame(p, `
${panel(p, 56, 58, 400, 334, fr ? 'Coût 100 € · vente 130 €' : 'Cost $100 · price $130', fr ? '23,08 %' : '23.08%', fr ? 'de taux de marque (sur le prix)' : 'margin (on the price)', `${R(84, 258, 344, 34, 8, p.soft)}${R(84, 258, 344 * 100 / 130, 34, 8, '#B9C7D8')}${T(96, 281, fr ? 'Coût 100 €' : 'Cost $100', 14, { w: 700, c: p.dk })}${T(420, 281, fr ? '30 €' : '$30', 14, { w: 800, c: p.ac, a: 'end' })}${T(84, 326, fr ? 'Taux de marge 30 % ≠ taux de marque 30 %' : '30% markup ≠ 30% margin', 15, { w: 700, c: '#B3261E' })}`)}
${chip(p, 484, 96, 180, fr ? 'Taux de marge' : 'Markup', fr ? '30,00 %' : '30.00%', false)}
${chip(p, 484, 194, 180, fr ? 'Coefficient' : 'Multiplier', fr ? '1,30' : '1.30×', false)}
${chip(p, 484, 292, 180, fr ? 'Pour 25 % de marque' : 'For a 25% margin', fr ? '133,33 €' : '$133.33', true)}`); },
};

const FTI = require('./file-tools');
FTI.IDS.forEach((id) => { L[id] = (lang) => FTI.illus(id, lang, { p: PAL.all, T, R, panel, chip, badge, sheet, photo, frame, qr, check }); });

if (require.main === module) {
  const EX = require('./extras');
  // Version téléphone : même dessin recadré sur l'élément principal (carré, chiffre plus gros à l'écran).
  const DOC = /^(photo|co|livret|strhours|lien-fr)/;
  const out = (name, svg) => {
    svg = svg.replace(/\n\s*/g, '\n').replace(/\n+/g, '\n');
    fs.writeFileSync(path.join(OUT, `il-${name}.svg`), svg);
    fs.writeFileSync(path.join(OUT, `il-${name}-m.svg`), svg.replace('viewBox="0 0 720 450"', DOC.test(name) ? 'viewBox="34 22 380 345"' : 'viewBox="38 30 436 396"'));
  };
  let n = 0;
  ['fr', 'en'].forEach((lang) => EX.toolsFor(lang).forEach((t) => {
    if (!L[t.id]) { console.warn('pas d’illustration pour', t.id); return; }
    out(`${t.id}-${lang}`, L[t.id](lang)); n++;
    if (t.id === 'photo') { out(`photo-${lang}-hotes`, L.photo(lang, 'hotes')); n++; }
  }));
  console.log(n, 'illustrations écrites (+ version téléphone)');
}
module.exports = { L };
