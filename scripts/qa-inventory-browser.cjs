// Isolated Chrome smoke test against a local or deployed site base URL.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const base=process.argv[2];if(!base)throw Error('Provide site base URL');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'nexo-public-qa-'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let browser,ws;
async function main(){
 browser=spawn(process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
 const portFile=path.join(profile,'DevToolsActivePort');
 for(let i=0;i<100&&!fs.existsSync(portFile);i++)await sleep(100);
 const port=fs.readFileSync(portFile,'utf8').split('\n')[0];
 const targets=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let seq=0;const pending=new Map();
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const [r,j]=pending.get(m.id);pending.delete(m.id);m.error?j(Error(m.error.message)):r(m.result);}};
 const cmd=(method,params={})=>new Promise((r,j)=>{const id=++seq;pending.set(id,[r,j]);ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
 const viewport=(width,height)=>cmd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});
 const go=async url=>{await cmd('Page.navigate',{url});for(let i=0;i<100;i++){await sleep(100);if(await ev('document.readyState==="complete" && location.href==='+JSON.stringify(url)))return;}throw Error('Navigation timeout');};
 await cmd('Page.enable');await cmd('Runtime.enable');
 for(const width of [1280,390]){
  await viewport(width,844);await go(base);
  assert.equal(await ev("!!document.querySelector('a[href=\"products/inventory-quotations/\"]')"),true);
  assert.equal(await ev('document.documentElement.scrollWidth<=innerWidth'),true);
  await go(new URL('products/inventory-quotations/',base).href);
  assert.equal(await ev("!!document.querySelector('a[href=\"demo/\"]')"),true);
  await go(new URL('products/inventory-quotations/demo/',base).href);
  assert.equal(await ev("document.querySelectorAll('input[type=file]').length"),0);
  await ev("document.getElementById('import').click()");
  assert.match(await ev("document.getElementById('preview').textContent"),/DEMO-B/);
  await ev("window.confirm=()=>true;document.getElementById('confirm').click();document.getElementById('lang').value='en';document.getElementById('lang').dispatchEvent(new Event('change'))");
  for(const [sku,qty] of [['DEMO-A','1'],['DEMO-B','3'],['DEMO-C','2']]){
   await ev('(()=>{const f=document.getElementById("quote");f.elements.sku.value='+JSON.stringify(sku)+';f.elements.qty.value='+JSON.stringify(qty)+';f.elements.tax.value="15";f.requestSubmit()})()');
  }
  const total=await ev("document.getElementById('total').textContent");assert.match(total,/31\.59/);assert.match(total,/DEMO-B: 3 \/ 2/);
  const pdf=await cmd('Page.printToPDF',{});assert.ok(Buffer.from(pdf.data,'base64').subarray(0,4).toString()==='%PDF');
  assert.equal(await ev("document.documentElement.scrollWidth<=innerWidth"),true);
 }
 console.log('PASS: isolated browser desktop/mobile, landing links, sample-only import, EN, 3-line 31.59 USD quote, stock exception, PDF');
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>{if(ws)ws.close();if(browser)browser.kill();});
