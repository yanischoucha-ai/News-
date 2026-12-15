// Regression tests for shared FR/EN calculators. Run: node scripts/test-calculators.js
const assert = require('node:assert/strict');
const { prerender } = require('./prerender-tools');
const cases = [
  ['marge', {cost:100,price:125,target:20}, [25,25,20,1.25]],
  ['saas', {new:10,spend:0,arpa:100,gm:80,churn:5}, [0,0,1600]],
  ['social', {posts:0,hpost:1,hour:20,tools:0,visits:20,signup:5,paid:10,arpa:100,gm:80}, [0,0]],
  ['contenu', {months:99,arts:1,cost:100,arpa:100,gm:80,signup:2,paid:10,churn:3,delay:1,visits:100}, [3600]],
  ['hotes', {occ:50,stay:5,rate:100,cleanfee:0,fee:10,clean:0,fixed:100,price:100000}, [18250,15225]],
  ['marge', {cost:100,price:100,target:0}, [0,0,0,1]],
  ['concierge', {rev:30000,occd:60,occc:60,adr:100,rate:20,pf:0,mgrfixed:0,tools:1000,hours:2,hr:20}, [6000,24000,29000,72.5]],
  ['concierge', {rev:40000,occd:60,occc:70,adr:90,rate:25,pf:0,mgrfixed:2000,tools:400,hours:4,hr:30}, [10500,29500,39600,92.4]],
];
function number(s, lang) {
  let v = String(s).replace(/[\s\u202f\u00a0$€%]/g, '');
  v = lang === 'fr' ? v.replace(',', '.') : v.replace(/,/g, '');
  return Number(v);
}
let count = 0;
for (const lang of ['fr','en']) {
  for (const [id, values, expected] of cases) {
    const r = prerender(id, lang, Object.entries(values).map(([k,v])=>[k,k,v]));
    expected.forEach((v,i)=>assert.ok(Math.abs(number(r.out[i],lang)-v)<0.001, lang+' '+id+' output '+i+': '+r.out[i]+' expected '+v));
    assert.ok(!r.out.some(v=>/NaN|Infinity/.test(v)), lang+' '+id+' invalid result');
    if (id==='saas') assert.ok(r.verdict.length>0, 'zero CAC must have an explanation');
    count++;
  }
}
for (const lang of ['fr','en']) {
  const impossible = prerender('concierge', lang, Object.entries({rev:40000,occd:60,occc:70,adr:80,rate:30,pf:0,mgrfixed:4000,tools:400,hours:4,hr:30}).map(([k,v])=>[k,k,v]));
  assert.match(impossible.out[3], /100/);
  assert.match(impossible.verdict, lang==='fr' ? /Même à 100/ : /Even at 100/);
}
console.log(count+' bilingual calculator cases passed');
