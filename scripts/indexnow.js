#!/usr/bin/env node
// Notifie Bing et les moteurs compatibles IndexNow des pages nouvelles ou mises à jour.
// Usage : node scripts/indexnow.js         (articles et pages modifiés depuis 2 jours)
//         node scripts/indexnow.js --all   (toutes les URL du sitemap)
// À lancer après le push, une fois le déploiement en ligne (environ 2 minutes).
const fs = require('fs'); const path = require('path');
const KEY = '0385c7fa6c3743a354f0cc88e09aa0c3', HOST = 'www.margebrief.com';
const sm = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
const since = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
  .filter((m) => process.argv.includes('--all') || m[2] >= since).map((m) => m[1]);
if (!urls.length) { console.log('IndexNow : rien de nouveau'); process.exit(0); }
fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList: urls }) })
  .then((r) => { console.log('IndexNow', r.status, urls.length + ' URL'); if (r.status >= 300) process.exit(1); }).catch((e) => { console.error(e.message); process.exit(1); });
