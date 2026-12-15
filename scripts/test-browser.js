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
    let profileName='Studio';qr.on('dialog',d=>d.accept(d.type()==='prompt'?profileName:undefined));
   await qr.locator('#wb-name').fill('Logement test');
   await qr.locator('#wb-ssid').fill('Café;Paris');
   await qr.locator('#wb-pass').fill('secret:mot');
   await qr.locator('#wb-qr svg').waitFor({timeout:5000});
   if(qrErrors.length)errors.push(name+' welcome-book '+qrErrors.join('; '));
   const [download]=await Promise.all([qr.waitForEvent('download',{timeout:15000}),qr.locator('#wb-pdf').click()]);
   if(!download.suggestedFilename().endsWith('.pdf'))errors.push(name+' welcome-book output is not PDF');
    await qr.locator('#wb-saveas').click();
    if(await qr.locator('#wb-library option').count()!==2)errors.push(name+' welcome-book first property not saved');
    await qr.locator('#wb-new').click();
    await qr.locator('#wb-name').fill('Maison test');await qr.locator('#wb-ssid').fill('Autre-Wifi');
    profileName='Maison';await qr.locator('#wb-saveas').click();
    await qr.locator('#wb-library').selectOption({label:'Studio'});
    if(await qr.locator('#wb-ssid').inputValue()!=='Café;Paris')errors.push(name+' welcome-book profile switch lost Wi-Fi');
    const [backup]=await Promise.all([qr.waitForEvent('download',{timeout:15000}),qr.locator('#wb-export').click()]);
    const bytes=fs.readFileSync(await backup.path());
    await qr.locator('#wb-wipe').click();
    if(await qr.locator('#wb-library option').count()!==1)errors.push(name+' welcome-book erase did not clear properties');
    await qr.locator('#wb-import').setInputFiles({name:'welcome-books.json',mimeType:'application/json',buffer:bytes});
    await qr.waitForFunction(()=>document.querySelectorAll('#wb-library option').length===3,null,{timeout:5000});
    await qr.locator('#wb-library').selectOption({label:'Maison'});
    if(await qr.locator('#wb-ssid').inputValue()!=='Autre-Wifi')errors.push(name+' welcome-book backup import lost data');
    if(qrErrors.length)errors.push(name+' welcome-book '+qrErrors.join('; '));
  }catch(e){errors.push(name+' welcome-book '+e.message.slice(0,250));}
  await qr.close();
  const prices=await context.newPage();const priceErrors=[];prices.on('pageerror',e=>priceErrors.push(e.message));
  try{
   await prices.goto(origin+'/fr/outils/prix-airbnb-booking-frais-hote',{waitUntil:'domcontentloaded'});
   let title='Studio';prices.on('dialog',d=>d.accept(d.type()==='prompt'?title:undefined));
   await prices.locator('#fp-night').fill('95');await prices.locator('#fp-saveas').click();
   await prices.locator('#fp-new').click();title='Maison';
   await prices.locator('#fp-night').fill('140');await prices.locator('#fp-saveas').click();
   await prices.locator('#fp-scenario').selectOption({label:'Studio'});
   if(await prices.locator('#fp-night').inputValue()!=='95')errors.push(name+' fee-price switching lost scenario');
   await prices.reload();
   if(await prices.locator('#fp-night').inputValue()!=='95')errors.push(name+' fee-price reload lost scenario');
   const [csv]=await Promise.all([prices.waitForEvent('download',{timeout:15000}),prices.locator('#fp-csv').click()]);
   if(!csv.suggestedFilename().endsWith('.csv')||!fs.readFileSync(await csv.path(),'utf8').includes('Airbnb'))errors.push(name+' fee-price CSV missing prices');
   if(priceErrors.length)errors.push(name+' fee-price '+priceErrors.join('; '));
  }catch(e){errors.push(name+' fee-price '+e.message.slice(0,250));}
  await prices.close();
  const tax=await context.newPage();const taxErrors=[];tax.on('pageerror',e=>taxErrors.push(e.message));
  try{
   await tax.goto(origin+'/fr/outils/calcul-taxe-de-sejour',{waitUntil:'domcontentloaded'});
   tax.on('dialog',d=>d.accept());
   await tax.locator('#ts-month').fill('2027-01');await tax.locator('#ts-booking').fill('Direct 1042');
   await tax.locator('#ts-add-booking').click();
   if(await tax.locator('#ts-ledger-rows button').count()!==1)errors.push(name+' tax ledger did not save direct booking');
   await tax.locator('#ts-collector').selectOption('platform');await tax.locator('#ts-booking').fill('Airbnb 2043');
   await tax.locator('#ts-add-booking').click();await tax.reload();
   if(await tax.locator('#ts-ledger-rows button').count()!==2)errors.push(name+' tax ledger lost bookings on reload');
   if(!await tax.locator('#ts-ledger-summary').innerText().then(s=>s.includes('2027-01')&&s.includes('48,78')))errors.push(name+' tax ledger monthly totals missing');
   const [taxCsv]=await Promise.all([tax.waitForEvent('download',{timeout:15000}),tax.locator('#ts-export-bookings').click()]);
   const taxText=fs.readFileSync(await taxCsv.path(),'utf8');
   if(!taxCsv.suggestedFilename().endsWith('.csv')||!taxText.includes('Direct 1042')||!taxText.includes('Airbnb 2043'))errors.push(name+' tax ledger CSV missing bookings');
   await tax.locator('#ts-ledger-rows button').first().click();
   if(await tax.locator('#ts-ledger-rows button').count()!==1)errors.push(name+' tax ledger deletion failed');
   if(taxErrors.length)errors.push(name+' tax ledger '+taxErrors.join('; '));
  }catch(e){errors.push(name+' tax ledger '+e.message.slice(0,250));}
  await tax.close();
  for(const [route,field] of [['/fr/outils/calcul-taux-de-marge-taux-de-marque','cost'],['/en/tools/markup-vs-margin-calculator','cost']]){
   const calc=await context.newPage();const calcErrors=[];calc.on('pageerror',e=>calcErrors.push(e.message));
   try{
    await calc.goto(origin+route,{waitUntil:'domcontentloaded'});
    calc.on('dialog',d=>d.accept());
    await calc.locator('[name='+field+']').fill('120');
    await calc.locator('#tk-scenario-name').fill('Studio');await calc.locator('#tk-scenario-save').click();
    await calc.locator('[name='+field+']').fill('220');
    await calc.locator('#tk-scenario-name').fill('Maison');await calc.locator('#tk-scenario-save').click();
    await calc.locator('#tk-scenario-list').selectOption({label:'Studio'});
    if(await calc.locator('[name='+field+']').inputValue()!=='120')errors.push(name+' '+route+' scenario switch lost input');
    await calc.reload();await calc.locator('#tk-scenario-list').selectOption({label:'Maison'});
    if(await calc.locator('[name='+field+']').inputValue()!=='220')errors.push(name+' '+route+' scenario reload lost input');
    await calc.locator('#tk-scenario-delete').click();
    if(await calc.locator('#tk-scenario-list option').count()!==2)errors.push(name+' '+route+' scenario delete failed');
    if(calcErrors.length)errors.push(name+' '+route+' '+calcErrors.join('; '));
   }catch(e){errors.push(name+' '+route+' '+e.message.slice(0,250));}
   await calc.close();
  }
  const manager=await context.newPage();const managerErrors=[];manager.on('pageerror',e=>managerErrors.push(e.message));
  try{
   await manager.goto(origin+'/en/tools/airbnb-property-management-fee-calculator',{waitUntil:'domcontentloaded'});
   for(const [field,value] of Object.entries({rev:'40000',occd:'60',occc:'70',adr:'90',rate:'25',mgrfixed:'2000',tools:'400',pf:'0'}))await manager.locator('[name='+field+']').fill(value);
   if(!await manager.locator('#o1').innerText().then(s=>s.includes('29,500')))errors.push(name+' manager net ignores nightly rate or fixed costs');
   if(!await manager.locator('#o3').innerText().then(s=>s.includes('92.4')))errors.push(name+' manager break-even ignores nightly rate or fixed costs');
   await manager.locator('[name=adr]').fill('70');
   if(!await manager.locator('#o3').innerText().then(s=>s.includes('Unreachable')))errors.push(name+' manager impossible occupancy not explained');
   if(managerErrors.length)errors.push(name+' manager '+managerErrors.join('; '));
  }catch(e){errors.push(name+' manager '+e.message.slice(0,250));}
  await manager.close();
  await context.close();await browser.close();
 }
 server.close();
 console.log(JSON.stringify({browsers:['chromium','webkit'],tool_pages:pages.length,checks:pages.length*2,errors,warnings},null,2));
 if(errors.length||warnings.length)process.exitCode=1;
})().catch(err=>{server.close();console.error(err);process.exitCode=1});
