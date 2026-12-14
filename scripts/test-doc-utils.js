const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const PDFLib=require('../assets/vendor/pdf-lib-1.17.1.min.js');
const qrcode=require('../assets/vendor/qrcode-generator-1.4.4.js');
const source=fs.readFileSync(path.join(__dirname,'../assets/js/mb-doc.js'),'utf8');
const window={PDFLib},store={};
const localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}};
vm.runInNewContext(source,{window,localStorage,navigator:{},location:{protocol:'http:',hostname:'localhost',pathname:'/fr/outils'},Promise,Date,Blob,console,URL,Intl,isFinite,parseFloat},{timeout:1000});
const D=window.MBDOC;
for(const [v,n] of [['1 234,56',1234.56],['$1,234.56',1234.56],['1.234,56',1234.56],['abc',0]])assert.equal(D.num(v),n);
assert.match(D.esc('<"'),/&lt;&quot;/);
D.set('draft',{foo:'bar'});assert.equal(D.get('draft').foo,'bar');D.set('draft',null);assert.equal(D.get('draft'),null);
qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
for(const data of ['WIFI:T:WPA;S:Cafe\\;Paris;P:pass\\:word;;','WIFI:T:nopass;S:Public;;','WIFI:T:WPA;S:Étage;P:café;;']){
 const q=qrcode(0,'M');q.addData(data,'Byte');q.make();assert.ok(q.getModuleCount()>0 && /<svg/.test(q.createSvgTag()));
}
(async()=>{const K=await D.newPdf('Marge Brief smoke test',[595,842]);const p=K.page();K.text(p,'Hello Marge Brief',40,750,14);K.footer('Marge Brief','',false);
const bytes=await K.doc.save();assert.equal(Buffer.from(bytes).subarray(0,5).toString(),'%PDF-');
assert.equal((await PDFLib.PDFDocument.load(bytes)).getPageCount(),1);
console.log('Document smoke tests passed: PDF round trip, 3 QR, storage, numbers and escaping.');
})().catch(e=>{console.error(e);process.exitCode=1});