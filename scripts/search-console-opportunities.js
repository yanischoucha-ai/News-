#!/usr/bin/env node
// Prioritize Search Console CSV pages by actionable ranking range, not CTR alone.
// Usage: node scripts/search-console-opportunities.js path/to/Pages.csv [path/to/Requêtes.csv]
const fs=require('node:fs');
const assert=require('node:assert/strict');
function parseCSV(input){
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<input.length;i++){const ch=input[i];
    if(ch==='"'){if(quoted && input[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}
    else if(ch===','&&!quoted){row.push(cell);cell='';}
    else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&input[i+1]==='\n')i++;row.push(cell);if(row.some(s=>s.trim()))rows.push(row);row=[];cell='';}
    else cell+=ch;
  }row.push(cell);if(row.some(s=>s.trim()))rows.push(row);
  const headers=(rows.shift()||[]).map(h=>h.trim().replace(/^\uFEFF/,''));
  return rows.map(fields=>Object.fromEntries(headers.map((h,i)=>[h,fields[i]||''])));
}
function classify(position,impressions,clicks){
  if(impressions<5)return 'insufficient';
  if(position<=10 && clicks===0)return 'near-top';
  if(position<=20 && clicks===0)return 'page-two';
  if(position<=40)return 'reach';
  return 'ranking';
}
function analyse(data,label){
  return data.map(r=>({name:r['Pages les plus populaires']||r['Requêtes les plus fréquentes']||r.Page||r.Query||'',
    impressions:Number(r.Impressions||0),clicks:Number(r.Clics||r.Clicks||0),position:Number(r.Position||0),
    ctr:Number(String(r.CTR||'0').replace('%','').replace(',','.'))
  })).filter(x=>x.name&&Number.isFinite(x.position)).map(x=>({...x,tier:classify(x.position,x.impressions,x.clicks)}))
    .sort((a,b)=>{const order={'near-top':0,'page-two':1,'reach':2,'ranking':3,'insufficient':4};
      return order[a.tier]-order[b.tier]||b.impressions-a.impressions||a.position-b.position;});
}
function main(){
  if(process.argv.includes('--self-test')){
    const data=parseCSV('Page,Clics,Impressions,CTR,Position\n"https://site.test/a,b",0,15,0%,8.5\nhttps://site.test/b,0,9,0%,72\n');
    assert.equal(data[0].Page,'https://site.test/a,b');
    assert.equal(classify(8.5,15,0),'near-top');
    assert.equal(classify(72,9,0),'ranking');
    assert.equal(classify(40,2,0),'insufficient');
    console.log('Search Console CSV parser and opportunity classifier passed.');return;
  }
  if(!process.argv[2]){console.error('Usage: node scripts/search-console-opportunities.js Pages.csv [Requêtes.csv]');process.exitCode=2;return;}
  for(const [name,file] of [['Pages',process.argv[2]],['Queries',process.argv[3]]]){
    if(!file)continue;
    const all=analyse(parseCSV(fs.readFileSync(file,'utf8')),name);
    console.log('\n'+name+': '+all.length+' entries; top opportunities');
    for(const x of all.filter(v=>v.tier!=='insufficient').slice(0,20)){
      console.log([x.tier.padEnd(10),String(x.impressions).padStart(4)+' imp',String(x.clicks).padStart(2)+' clicks',x.position.toFixed(1)+' avg pos',x.name].join(' | '));
    }
  }
  console.log('\nInterpretation: rankings beyond position 40 need better topical relevance and authority, not just a rewritten title. Position 5–20 with impressions but no clicks deserves an intent/snippet review. CSVs are historical and may lag.');
}
main();
