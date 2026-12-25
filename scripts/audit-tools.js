const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const xml=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');
const pages=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]).filter(x=>/\/(outils|tools)\//.test(x));
const errors=[],count={fr:0,en:0};
for(const url of pages){
 const rel=new URL(url).pathname.slice(1),file=path.join(root,rel+'.html');
 if(!fs.existsSync(file)){errors.push('Missing '+rel);continue;}
 const h=fs.readFileSync(file,'utf8'),lang=rel.startsWith('fr/')?'fr':'en';count[lang]++;
 if(!/<h1(?:\s|>)/i.test(h)||!h.includes('name="viewport"')||!h.includes('name="description"'))errors.push('Metadata '+rel);
 if(!h.includes('rel="canonical" href="'+url+'"'))errors.push('Canonical '+rel);
 if(!h.includes('"@type":"WebApplication"'))errors.push('Schema '+rel);
 const scripts=[...h.matchAll(/<script\b[^>]*\bsrc="(\/assets\/[^"]+)"/g)].map(m=>m[1].split('?')[0]);
 if(!scripts.length)errors.push('No scripts '+rel);
 for(const src of scripts)if(!fs.existsSync(path.join(root,src.slice(1))))errors.push('Missing script '+src+' in '+rel);
 if(/(welcome-book|livret-accueil)/.test(rel)&&!scripts.some(s=>s.includes('qrcode-generator')))errors.push('No QR library '+rel);
}
if(pages.length!==47||count.fr!==24||count.en!==23)errors.push('Tool inventory '+JSON.stringify(count));
console.log(JSON.stringify({total:pages.length,count,errors},null,2));
if(errors.length)process.exitCode=1;