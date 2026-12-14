// Mobile browser smoke test with real Chromium and WebKit engines.
// Install in CI: npm i --no-save --no-package-lock playwright@1.56.1 && npx playwright install --with-deps chromium webkit
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit}=require('playwright');
const root=path.join(__dirname,'..');
const pages=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(x=>x[1]).filter(x=>/\/(outils|tools)\//.test(x)).map(x=>new URL(x).pathname);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{
 let raw;try{raw=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch(e){res.writeHead(400).end();return;}
 let target=path.resolve(root,'.'+raw);if(target!==root&&!target.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
 else if(!fs.existsSync(target)&&fs.existsSync(target+'.html'))target+='.html';
 if(!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream'});fs.createReadStream(target).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port,errors=[],warnings=[];
 for(const [name,type] of [['chromium',chromium],['webkit',webkit]]){
  const browser=await type.launch({headless:true});
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,acceptDownloads:true});
  for(const route of pages){
   const page=await context.newPage();
   const js=[];page.on('pageerror',e=>js.push(e.message));
   try{
    const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:12000});
    if(response.status()!==200)errors.push(name+' '+route+' HTTP '+response.status());
    if(!await page.locator('h1').count())errors.push(name+' '+route+' no H1');
    await page.waitForTimeout(65);
    const excess=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-window.innerWidth));
    if(excess>32){
      if(name==='webkit' && (route.includes('facture-impayee') || route.includes('taux-tva-travaux') || route.includes('avenant-travaux'))){
        const diagnostic=await page.evaluate(()=>{
          const w=window.innerWidth;
          return {innerWidth:w,clientWidth:document.documentElement.clientWidth,bodyScroll:document.body.scrollWidth,
            offenders:[document.documentElement,document.body,...document.querySelectorAll('body *')].map(e=>{
              const r=e.getBoundingClientRect();return {tag:e.tagName,id:e.id,cls:String(e.className||'').slice(0,75),right:Math.round(r.right),left:Math.round(r.left),width:Math.round(r.width),scrollWidth:e.scrollWidth,clientWidth:e.clientWidth,position:getComputedStyle(e).position,overflowX:getComputedStyle(e).overflowX,pseudo: getComputedStyle(e,'::after').content};
            }).filter(e=>(e.right>w+16 || e.scrollWidth>e.clientWidth+28) && e.width>0).sort((a,b)=>(b.scrollWidth-b.clientWidth)-(a.scrollWidth-a.clientWidth)).slice(0,25)};
        });
        console.log('WEBKIT_OVERFLOW_DIAGNOSTIC',route,JSON.stringify(diagnostic));
      }
      warnings.push(name+' '+route+' horizontal overflow '+excess+'px');
    }
    if(js.length)errors.push(name+' '+route+' JS: '+js.join('; ').slice(0,240));
   }catch(e){errors.push(name+' '+route+' '+e.message.slice(0,180));}
   await page.close();
  }
  const qr=await context.newPage();const qrErrors=[];qr.on('pageerror',e=>qrErrors.push(e.message));
  try{
   await qr.goto(origin+'/fr/outils/livret-accueil-airbnb-gratuit',{waitUntil:'domcontentloaded'});
   await qr.locator('#wb-name').fill('Logement test');
   await qr.locator('#wb-ssid').fill('Café;Paris');
   await qr.locator('#wb-pass').fill('secret:mot');
   await qr.locator('#wb-qr svg').waitFor({timeout:5000});
   if(qrErrors.length)errors.push(name+' welcome-book '+qrErrors.join('; '));
   const [download]=await Promise.all([qr.waitForEvent('download',{timeout:15000}),qr.locator('#wb-pdf').click()]);
   if(!download.suggestedFilename().endsWith('.pdf'))errors.push(name+' welcome-book output is not PDF');
  }catch(e){errors.push(name+' welcome-book '+e.message.slice(0,250));}
  await qr.close();
  // End-to-end signed PDF: exercise the signature canvas, export, and actual PDF bytes.
  for(const [route,prefix] of [
    ['/fr/outils/avenant-travaux-supplementaires','av'],
    ['/en/tools/change-order-form','co']
  ]){
    const p=await context.newPage(), sign='#'+prefix+'-sig2';
    const pErrors=[];p.on('pageerror',e=>pErrors.push(e.message));
    try{
      await p.goto(origin+route,{waitUntil:'domcontentloaded'});
      await p.locator('#'+prefix+'-scope').fill('Extra work signed on a phone');
      const b=await p.locator(sign).boundingBox();
      if(!b)throw Error('Signature canvas missing');
      const x=Math.round(b.x+Math.min(30,b.width/4)),y=Math.round(b.y+Math.min(30,b.height/4));
      for(const [type,dx,dy] of [['pointerdown',0,0],['pointermove',20,10],['pointermove',55,20],['pointerup',55,20]]){
        await p.locator(sign).dispatchEvent(type,{pointerId:1,clientX:x+dx,clientY:y+dy});
      }
      const [download]=await Promise.all([p.waitForEvent('download',{timeout:15000}),p.locator('#'+prefix+'-go').click()]);
      const data=fs.readFileSync(await download.path());
      if(data.subarray(0,5).toString()!=='%PDF-')errors.push(name+' '+route+' invalid PDF header');
      const status=await p.locator('#'+prefix+'-status').textContent();
      if(/Pas encore signé|Not signed by/i.test(status))errors.push(name+' '+route+' simulated signature missing from PDF flow');
      if(pErrors.length)errors.push(name+' '+route+' '+pErrors.join('; ').slice(0,250));
    }catch(e){errors.push(name+' '+route+' signed PDF '+e.message.slice(0,240));}
    await p.close();
  }
  const unpaid=await context.newPage();
  try{
    await unpaid.goto(origin+'/fr/outils/facture-impayee-relance-penalites-retard',{waitUntil:'domcontentloaded'});
    await unpaid.locator('#ip-client').fill('Client test');
    await unpaid.locator('#ip-amount').fill('3600');
    const [download]=await Promise.all([unpaid.waitForEvent('download',{timeout:15000}),unpaid.locator('#ip-pdf').click()]);
    if(fs.readFileSync(await download.path()).subarray(0,5).toString()!=='%PDF-')errors.push(name+' invoice reminder invalid PDF');
  }catch(e){errors.push(name+' invoice reminder PDF '+e.message.slice(0,240));}
  await unpaid.close();
  await context.close();await browser.close();
 }
 server.close();
 console.log(JSON.stringify({browsers:['chromium','webkit'],tool_pages:pages.length,checks:pages.length*2,errors,warnings},null,2));
 if(errors.length||warnings.length)process.exitCode=1;
})().catch(err=>{server.close();console.error(err);process.exitCode=1});