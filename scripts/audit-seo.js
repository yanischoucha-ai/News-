// Static SEO audit of every sitemap page. Run after build-site.js.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'..');
const sitemap = fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const seen = new Set(), titles = new Map(), errors=[], warnings=[];
const sitemapEntries = new Map([...sitemap.matchAll(/<url>\s*<loc>(.*?)<\/loc>([\s\S]*?)<\/url>/g)].map(m=>[m[1],m[2]]));
for(const url of urls){
  if(seen.has(url))errors.push('Duplicate URL: '+url); seen.add(url);
  const u=new URL(url), rel=u.pathname.replace(/^\/|\/$/g,'');
  const candidates=rel?[rel+'.html',rel+'/index.html']:['index.html'];
  const file=candidates.map(p=>path.join(root,p)).find(p=>fs.existsSync(p));
  if(!file){errors.push('Missing page: '+url);continue;}
  const html=fs.readFileSync(file,'utf8');
  const title=html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const desc=html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim();
  const canonical=html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
  if(!title||!desc||!canonical)errors.push('Missing SEO metadata: '+url);
  if(title && title.length>95)warnings.push('Title unusually long: '+url);
  if(desc && (desc.length<45||desc.length>190))warnings.push('Description length: '+url);
  if(/\/(outils|tools)\//.test(url)){
    if(/class="tk-needs"|class="s-aka"/.test(html))errors.push('Keyword dump in tool: '+url);
    if((html.match(/<h1\b/g)||[]).length!==1)errors.push('Missing or multiple H1 on tool: '+url);
  }
  if(canonical&&canonical!==url)warnings.push('Canonical differs: '+url+' -> '+canonical);
  if(title){if(titles.has(title))warnings.push('Duplicate title: '+url+' / '+titles.get(title));else titles.set(title,url);}
  if(!/<html[^>]+lang=/i.test(html))errors.push('Missing language: '+url);
  if(/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html))errors.push('Noindex in sitemap: '+url);
  const entry=sitemap.match(new RegExp('<url>\\s*<loc>'+url.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'<\\/loc>([\\s\\S]*?)<\\/url>'))?.[1]||'';
  for(const image of entry.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)){
    const img=new URL(image[1]);
    if(img.origin!=='https://www.margebrief.com'||!fs.existsSync(path.join(root,img.pathname)))errors.push('Missing or external sitemap image: '+image[1]);
  }
  for(const m of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)){try{JSON.parse(m[1]);}catch(e){errors.push('Invalid JSON-LD: '+url);}}
}
// hreflang must identify localized versions of the same tool, never a different workflow.
const tools=require('./extras');
for(const tool of tools.TOOLS){
  for(const lang of tools.langsOf(tool)){
    const url='https://www.margebrief.com'+tools.toolPath(tool,lang);
    const html=fs.readFileSync(path.join(root,tools.toolPath(tool,lang).slice(1)+'.html'),'utf8');
    const entry=sitemapEntries.get(url)||'';
    const paired=!tool.langs&&tool.translated!==false;
    if(!paired){
      if(/rel="alternate" hreflang=/.test(html)||/xhtml:link rel="alternate"/.test(entry))errors.push('Unrelated tool has hreflang: '+url);
      const other=lang==='fr'?'en':'fr';
      if(!html.includes(`href="/${other}/${other==='fr'?'outils':'tools'}"`))errors.push('Missing other-language tool index link: '+url);
    }else{
      for(const other of ['fr','en']){
        const target='https://www.margebrief.com'+tools.toolPath(tool,other);
        const locale=other==='fr'?'fr-FR':'en-US';
        if(!html.includes(`hreflang="${locale}" href="${target}"`))errors.push('Missing reciprocal tool hreflang: '+url+' -> '+target);
        if(!entry.includes(`hreflang="${locale}" href="${target}"`))errors.push('Missing sitemap tool hreflang: '+url+' -> '+target);
      }
    }
  }
}
errors.push(...require('./audit-langues').auditLangues());
console.log(JSON.stringify({pages:urls.length,tools:urls.filter(u=>/\/(outils|tools)\//.test(u)).length,errors,warnings},null,2));
if(errors.length)process.exitCode=1;
