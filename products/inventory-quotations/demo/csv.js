const CSV=(()=>{
 function parse(text){
  if(typeof text!=='string'||text.length>2000000)throw Error('Size');
  text=text.replace(/^\uFEFF/,'');let rows=[],row=[],field='',state=0;
  for(let i=0;i<text.length;i++){
   const c=text[i];
   if(state===1){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else state=2;}else field+=c;continue;}
   if(c==='"'){if(state!==0||field)throw Error('Quote');state=1;continue;}
   if(c===','||c==='\r'||c==='\n'){row.push(field);field='';state=0;
    if(c!==','){if(c==='\r'&&text[i+1]==='\n')i++;rows.push(row);row=[];if(rows.length>5001)throw Error('Rows');}
   }else{if(state===2)throw Error('Quote');field+=c;}
  }
  if(state===1)throw Error('Quote');
  if(field||row.length||state===2){row.push(field);rows.push(row);}
  return rows;
 }
 function inventory(text){
  const rows=parse(text),header=rows.shift();
  if(!header||header.join(',')!=='sku,name,price,stock,threshold'||header.length!==5||!rows.length||rows.length>5000)throw Error('Header');
  const seen=new Set();
  return rows.map(r=>{
   if(r.length!==5||r.some(v=>!v.trim()||/[\x00-\x1f\x7f]/.test(v)))throw Error('Fields');
   const [sku,name,price,stock,threshold]=r;
   if(!/^[a-zA-Z0-9_-]{1,40}$/.test(sku)||name.length>100||seen.has(sku))throw Error('Product');
   seen.add(sku);return {sku,name,price:Model.money(price),stock:Model.qty(stock),threshold:Model.qty(threshold)};
  });
 }
 return {parse,inventory};
})();if(typeof module!=='undefined')module.exports=CSV;
