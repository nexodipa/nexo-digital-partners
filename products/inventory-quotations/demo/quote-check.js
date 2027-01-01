const QuoteCheck=(()=>{
 function format(c){if(!Number.isSafeInteger(c)||c<0)throw Error('Invalid cents');const n=BigInt(c);return (n/100n)+'.'+String(n%100n).padStart(2,'0');}
 function availability(lines,items){
  const totals=new Map();
  for(const l of lines){if(!Number.isInteger(l.qty)||l.qty<1||l.qty>999999)throw Error('Quantity');const n=(totals.get(l.sku)||0)+l.qty;if(!Number.isSafeInteger(n))throw Error('Overflow');totals.set(l.sku,n);}
  return [...totals].map(([sku,qty])=>{const p=items.find(x=>x.sku===sku);return {sku,qty,stock:p?.stock??0,exception:!p||qty>p.stock};});
 }
 return {format,availability};
})();if(typeof module!=='undefined')module.exports=QuoteCheck;
