#!/usr/bin/env node
// Notify IndexNow only about canonical URLs recently changed on the live site.
// Usage: node scripts/indexnow.js [--live] [--all] [--dry-run]
// --all is for a one-time migration, never for a scheduled job.
const fs = require('node:fs');
const path = require('node:path');
const HOST = 'www.margebrief.com';
const ORIGIN = `https://${HOST}`;
const KEY = '0385c7fa6c3743a354f0cc88e09aa0c3';
const args = new Set(process.argv.slice(2));

function recentUrls(xml, today = new Date()) {
  const since = new Date(today.getTime() - 2 * 864e5).toISOString().slice(0, 10);
  return [...xml.matchAll(/<url>\s*([\s\S]*?)\s*<\/url>/g)].flatMap(([, entry]) => {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const changed = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
    if (!loc || (!args.has('--all') && (!changed || changed < since))) return [];
    try { return new URL(loc).origin === ORIGIN ? [loc] : []; } catch { return []; }
  });
}

async function main() {
  const xml = args.has('--live')
    ? await fetch(`${ORIGIN}/sitemap.xml`).then((r) => {
        if (!r.ok) throw new Error(`Live sitemap HTTP ${r.status}`);
        return r.text();
      })
    : fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
  const urls = [...new Set(recentUrls(xml))];
  if (!urls.length) { console.log('IndexNow: no recently updated URLs'); return; }
  if (args.has('--dry-run')) { console.log(`IndexNow dry run: ${urls.length} URLs`, urls); return; }
  const keyUrl = `${ORIGIN}/${KEY}.txt`;
  const keyResponse = await fetch(keyUrl);
  if (!keyResponse.ok || (await keyResponse.text()).trim() !== KEY) {
    throw new Error(`IndexNow ownership key unavailable at ${keyUrl}`);
  }
  for (let i = 0; i < urls.length; i += 10000) {
    const batch = urls.slice(i, i + 10000);
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: keyUrl, urlList: batch }),
    });
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(`IndexNow HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
    }
    console.log(`IndexNow accepted ${batch.length} URLs (HTTP ${response.status}); indexing is not guaranteed`);
  }
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
