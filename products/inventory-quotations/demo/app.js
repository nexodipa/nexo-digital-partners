const $=id=>document.getElementById(id);
const sample=()=>[{sku:'DEMO-A',name:'Cuaderno demo',price:1250,stock:12,threshold:5},{sku:'DEMO-B',name:'Carpeta demo',price:399,stock:2,threshold:4},{sku:'DEMO-C',name:'Lápiz demo',price:150,stock:8,threshold:3}];
const key='nexo-public-inventory-demo-v1';
function valid(s){return s&&s.version===2&&['es','en'].includes(s.lang)&&Array.isArray(s.items)&&s.items.length<=5000&&new Set(s.items.map(p=>p.sku)).size===s.items.length&&s.items.every(p=>p&&/^[a-zA-Z0-9_-]{1,40}$/.test(p.sku)&&typeof p.name==='string'&&p.name.length>0&&p.name.length<=100&&!/[\x00-\x1f\x7f]/.test(p.name)&&Number.isSafeInteger(p.price)&&p.price>=0&&p.price<=9999999999&&[p.stock,p.threshold].every(n=>Number.isInteger(n)&&n>=0&&n<=999999))&&Array.isArray(s.history)&&s.history.length<=10000&&s.history.every(h=>h&&typeof h.sku==='string'&&/^[a-zA-Z0-9_-]{1,40}$/.test(h.sku)&&['in','out'].includes(h.type)&&Number.isInteger(h.qty)&&h.qty>0&&h.qty<=999999&&typeof h.time==='string'&&Number.isFinite(Date.parse(h.time)));}
let state={version:2,lang:'es',items:sample(),history:[]},pending=null,lines=[];
try{const raw=localStorage.getItem(key);if(raw){const s=JSON.parse(raw);if(!valid(s))throw Error();state=s;}}catch{$('status').textContent='No se pudo recuperar el almacenamiento local.';}
const en=()=>state.lang==='en';
const labels={price:['Precio unitario','Unit price'],stock:['Existencias','Stock'],threshold:['Alerta mínima','Low stock threshold'],qty:['Cantidad','Quantity'],tax:['Impuesto %','Tax %']};
document.querySelectorAll('[data-label]').forEach(e=>{const k=e.dataset.label,s=document.createElement('span'),i=document.createElement('input');i.name=k;i.required=true;i.value=k==='qty'?'1':'0';e.append(s,i);});
function msg(es,english){$('status').textContent=en()?english:es;}
function save(next){if(!valid(next))throw Error();try{localStorage.setItem(key,JSON.stringify(next));}catch{throw Error('Storage');}state=next;render();}
function render(){
 $('lang').value=state.lang;document.documentElement.lang=state.lang;
 document.querySelectorAll('[data-es]').forEach(e=>e.textContent=e.dataset[state.lang]);
 document.querySelectorAll('[data-label]').forEach(e=>e.querySelector('span').textContent=labels[e.dataset.label][+en()]);
 $('rows').replaceChildren();$('history').replaceChildren();
 for(const p of state.items){const tr=document.createElement('tr');for(const v of [p.sku,p.name,(p.price/100).toFixed(2),p.stock,p.stock<=p.threshold?(en()?'Low stock':'Stock bajo'):'']){const td=document.createElement('td');td.textContent=v;tr.append(td);}
 const td=document.createElement('td'),b=document.createElement('button');b.textContent=en()?'Edit':'Editar';b.onclick=()=>{const f=$('product');for(const k of ['sku','name','stock','threshold'])f.elements[k].value=p[k];f.elements.price.value=(p.price/100).toFixed(2);};td.append(b);tr.append(td);$('rows').append(tr);}
 for(const h of state.history){const li=document.createElement('li');li.textContent=h.time+' | '+h.sku+' | '+h.type+' | '+h.qty;$('history').append(li);}
 $('metric-products').textContent=state.items.length;
 $('metric-low').textContent=state.items.filter(p=>p.stock<=p.threshold).length;
 renderLines();
}
function handle(id,fn){$(id).onsubmit=e=>{e.preventDefault();try{fn(Object.fromEntries(new FormData(e.target)));msg('Listo','Done');}catch{msg('Datos inválidos o almacenamiento no disponible','Invalid data or storage unavailable');}};}
handle('product',r=>{const next=structuredClone(state),old=next.items.find(p=>p.sku===r.sku);
 if(!/^[a-zA-Z0-9_-]{1,40}$/.test(r.sku)||!r.name.trim()||r.name.length>100||/[\x00-\x1f\x7f]/.test(r.name))throw Error();
 const p={sku:r.sku,name:r.name.trim(),price:Model.money(r.price),stock:Model.qty(r.stock),threshold:Model.qty(r.threshold)};
 if(old){if(old.stock!==p.stock)throw Error();Object.assign(old,p);}else next.items.push(p);save(next);});
handle('movement',r=>{const next=structuredClone(state),p=next.items.find(p=>p.sku===r.sku);if(!p)throw Error();const q=Model.qty(r.qty);p.stock=Model.move(p.stock,q,r.type);next.history.push({sku:p.sku,type:r.type,qty:q,time:new Date().toISOString()});save(next);});
function renderLines(){
 $('lines').replaceChildren();let subtotal=0n;
 lines.forEach((l,i)=>{const li=document.createElement('li'),b=document.createElement('button');li.textContent=l.sku+' × '+l.qty+' | '+(l.price/100).toFixed(2)+' ';b.textContent=en()?'Remove':'Quitar';b.onclick=()=>{lines.splice(i,1);renderLines();};li.append(b);$('lines').append(li);subtotal+=BigInt(l.price)*BigInt(l.qty);});
 if(!lines.length){$('total').textContent='';$('availability').textContent='';$('print').disabled=true;return;}
 try{const currency=$('quote').elements.currency.value;if(currency!=='USD'||subtotal>BigInt(Number.MAX_SAFE_INTEGER))throw Error();const sub=Number(subtotal),total=Model.quote(sub,1,$('quote').elements.tax.value);
 const checks=QuoteCheck.availability(lines,state.items),exception=checks.some(c=>c.exception);
 $('total').textContent=(en()?'Subtotal / Tax / Total':'Subtotal / Impuesto / Total')+': '+[sub,total-sub,total].map(QuoteCheck.format).join(' / ')+' '+currency+' | '+(exception?(en()?'PROVISIONAL: stock unconfirmed':'PROVISIONAL: stock por confirmar'):(en()?'Availability subject to confirmation':'Disponibilidad sujeta a confirmación'))+' | '+checks.map(c=>c.sku+': '+c.qty+' / '+c.stock+(c.exception?' !':'')).join('; ');
 $('availability').textContent=exception?(en()?'Review requested quantities or confirm stock before offering delivery.':'Revisa las cantidades o confirma existencias antes de ofrecer entrega.'):'';
 $('print').disabled=false;
 }catch{$('availability').textContent='';$('total').textContent=en()?'Invalid total':'Total inválido';$('print').disabled=true;}
}
handle('quote',r=>{const p=state.items.find(p=>p.sku===r.sku);if(!p)throw Error();const q=Model.qty(r.qty);if(!q)throw Error();Model.quote(p.price,q,r.tax);lines.push({sku:p.sku,price:p.price,qty:q});renderLines();});
$('quote').oninput=renderLines;
$('print').disabled=true;
function preparePrint(){
 renderLines();if(!lines.length||$('print').disabled){
  $('print-rows').replaceChildren();$('print-total').textContent='';
  $('print-meta').textContent=en()?'No valid quote to print. Return to the workspace and add a valid line.':'No hay cotización válida para imprimir. Añade una línea válida en el espacio de trabajo.';
  return false;
 }
 const currency=$('quote').elements.currency.value,rows=$('print-rows');rows.replaceChildren();
 $('print-meta').textContent=new Date().toLocaleDateString()+' | '+(en()?'FICTIONAL DATA / NOT AN INVOICE / PROVISIONAL':'DATOS FICTICIOS / NO FACTURA / PROVISIONAL');
 for(const l of lines){const tr=document.createElement('tr');for(const v of [l.sku,l.qty,QuoteCheck.format(l.price),QuoteCheck.format(Number(BigInt(l.price)*BigInt(l.qty)))]){const td=document.createElement('td');td.textContent=v;tr.append(td);}rows.append(tr);}
 $('print-total').textContent=$('total').textContent+' | '+$('quote').elements.tax.value+'%';
 return true;
}
window.addEventListener('beforeprint',preparePrint);
$('print').onclick=()=>{if(preparePrint())window.print();};
$('demo-request').onclick=()=>$('demo-dialog').showModal();
$('close-demo').onclick=()=>$('demo-dialog').close();
$('export').onclick=()=>{const csv=[['sku','name','price','stock','threshold'],...state.items.map(p=>[p.sku,p.name,(p.price/100).toFixed(2),p.stock,p.threshold])].map(r=>r.map(Model.safe).join(',')).join('\r\n');const u=URL.createObjectURL(new Blob([csv],{type:'text/csv'})),a=document.createElement('a');a.href=u;a.download='inventory.csv';a.click();URL.revokeObjectURL(u);};
let importVersion=0;
function cancelImport(){importVersion++;pending=null;$('confirm').hidden=true;$('preview').textContent='';$('import').value='';}
$('import').onclick=()=>{importVersion++;pending=null;$('confirm').hidden=true;$('preview').textContent='';try{
 pending=CSV.inventory('sku,name,price,stock,threshold\nDEMO-A,Cuaderno demo,12.50,12,5\nDEMO-B,Carpeta demo,3.99,2,4\nDEMO-C,Lápiz demo,1.50,8,3');
 $('preview').textContent=(en()?'Replace with sample SKU: ':'Reemplazar con SKU de muestra: ')+pending.map(p=>p.sku).join(', ');$('confirm').hidden=false;
 }catch{msg('Muestra inválida','Invalid sample');}};
$('confirm').onclick=()=>{try{if(!pending)return;if(!window.confirm(en()?'Replace catalog and erase local movement history?':'¿Reemplazar catálogo y perder el historial local?')){cancelImport();msg('Cancelado','Cancelled');return;}save({...state,items:pending,history:[]});cancelImport();lines=[];render();msg('Importado','Imported');}catch{msg('No se pudo guardar','Could not save');}};
$('reset').onclick=()=>{if(!window.confirm(en()?'Reset catalog and erase history?':'¿Restaurar catálogo y borrar historial?'))return;try{save({...state,items:sample(),history:[]});cancelImport();lines=[];render();}catch{msg('No se pudo guardar','Could not save');}};
$('lang').onchange=()=>{try{save({...state,lang:$('lang').value});}catch{render();msg('No se pudo guardar','Could not save');}};
render();
