#!/usr/bin/env node
// Internal link integrity and article-to-tool discovery. Run after generating the whole site.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const base='https://www.margebrief.com';
const xml=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const pages=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const issues=[],links=new Map(),articleToTool=[],toolPaths=pages.filter(p=>/\/(outils|tools)\//.test(p));
const rewrites=JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8')).rewrites||[];
const EX=require('./extras'),ARTICLE_LINKS=require('./article-links');
const dynamicAt=(pathname)=>rewrites.some(r=>r.source===pathname && /^\/api\//.test(r.destination||'') && fs.existsSync(path.join(root, String(r.destination).split(/[?]/)[0].replace(/^\//,''))+'.js'));
function fileAt(pathname){
  let clean;try{clean=decodeURIComponent(pathname)}catch(e){return null}
  const rel=clean.replace(/^\/+|\/+$/g,'');
  if(rel.split('/').includes('..'))return null;
  const forms=rel?[rel+'.html',rel+'/index.html',rel]:['index.html'];
  for(const p of forms){const file=path.resolve(root,p);if(file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile())return file}
  return null;
}
for(const page of pages){
  const u=new URL(page),file=fileAt(u.pathname);if(!file){issues.push('Missing page: '+page);continue}
  const html=fs.readFileSync(file,'utf8');
  if(/^\/(fr|en)\/[^/]+$/.test(u.pathname) && /"@type":"Article"/.test(html)){
    const lang=u.pathname.slice(1,3),expected=ARTICLE_LINKS.suggestedTool(u.pathname,lang,EX.toolsFor(lang));
    const top=(html.match(/<!--S:TOOLTOP-->([\s\S]*?)<!--\/S:TOOLTOP-->/)||[])[1]||'';
    const box=(html.match(/<!--S:TOOLBOX-->([\s\S]*?)<!--\/S:TOOLBOX-->/)||[])[1]||'';
    const hrefs=[...top.matchAll(/href="([^"]+)"/g),...box.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
    const wanted=expected&&EX.toolPath(expected,lang);
    if(top || (wanted ? hrefs.length!==1||hrefs[0]!==wanted : hrefs.length>0))
      issues.push('Unrelated or missing editorial tool link: '+u.pathname+' expected '+(wanted||'none')+' got '+hrefs.join(','));
  }
  const outgoing=new Set();
  for(const m of html.matchAll(/<a\b[^>]*\bhref=(["'])(.*?)\1/gi)){
    const href=m[2].replace(/&amp;/g,'&');
    if(!href||href.startsWith('#')||/^(?:mailto:|tel:|sms:|javascript:|data:)/i.test(href))continue;
    let dest;try{dest=new URL(href,page)}catch(e){issues.push('Malformed link from '+page+': '+href);continue}
    if(dest.origin!==base)continue;
    const target=base+dest.pathname.replace(/\/$/,'');
    if(!fileAt(dest.pathname)&&!dynamicAt(dest.pathname))issues.push('Broken internal link from '+u.pathname+' to '+dest.pathname);
    if(target!==base+u.pathname.replace(/\/$/,''))outgoing.add(target);
    if(/\/(outils|tools)\//.test(dest.pathname) && /^\/(fr|en)\/[^/]+$/.test(u.pathname))articleToTool.push({article:u.pathname,tool:dest.pathname});
  }
  links.set(page,outgoing);
}
const reachable=new Set();
let work=[base+'/',base+'/fr',base+'/en',base+'/fr/outils',base+'/en/tools'];
while(work.length){const p=work.shift();if(reachable.has(p))continue;reachable.add(p);for(const n of links.get(p)||[])if(!reachable.has(n))work.push(n);}
const unreachable=pages.filter(p=>!reachable.has(p.replace(/\/$/,'')));
if(unreachable.length)issues.push('Sitemap pages unreachable from home/category/tool index: '+unreachable.map(p=>new URL(p).pathname).slice(0,20).join(', '));
const articlesLinked=[...new Set(articleToTool.map(x=>x.article))];
const incomingTools=toolPaths.filter(p=>pages.some(from=>links.get(from)?.has(p)));
if(incomingTools.length!==toolPaths.length)issues.push('Tools missing inbound links: '+toolPaths.filter(p=>!incomingTools.includes(p)).join(', '));
console.log(JSON.stringify({pages:pages.length,tools:toolPaths.length,article_pages_linking_tools:articlesLinked.length,tools_with_inbound_links:incomingTools.length,unreachable:unreachable.length,issues:issues.slice(0,50)},null,2));
if(issues.length)process.exitCode=1;
