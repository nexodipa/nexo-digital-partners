const fs=require('node:fs'),assert=require('node:assert/strict');
for(const file of ['index.html','cases/index.html','pilotos/index.html']){
 const html=fs.readFileSync(file,'utf8');
 assert.doesNotMatch(html,/volia|medstock/i,file+' contains retired promotion');
}
assert.match(fs.readFileSync('index.html','utf8'),/id="contacto"/);
assert.match(fs.readFileSync('cases/index.html','utf8'),/id="catalog"/);
console.log('PASS: retired promotions absent; contact and catalog retained');
