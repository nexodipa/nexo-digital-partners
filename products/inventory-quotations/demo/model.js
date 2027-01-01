const Model=(()=>{
 function money(s){if(!/^\d{1,8}(\.\d{1,2})?$/.test(String(s)))throw Error('Invalid money');return Math.round(Number(s)*100);}
 function qty(s){if(!/^\d{1,6}$/.test(String(s)))throw Error('Invalid quantity');return Number(s);}
 function quote(cents,q,tax){
   if(!Number.isSafeInteger(cents)||cents<0||!Number.isInteger(q)||q<1||q>999999||!/^\d{1,3}(\.\d{1,2})?$/.test(String(tax)))throw Error('Invalid quote');
   const bp=Math.round(Number(tax)*100);if(bp>10000)throw Error('Invalid tax');
   const subtotal=BigInt(cents)*BigInt(q),total=subtotal+(subtotal*BigInt(bp)+5000n)/10000n;
   if(total>BigInt(Number.MAX_SAFE_INTEGER))throw Error('Quote overflow');
   return Number(total);
 }
 function move(stock,q,type){if(!Number.isSafeInteger(stock)||stock<0||!Number.isInteger(q)||q<1||!['in','out'].includes(type))throw Error('Invalid movement');const n=stock+(type==='in'?q:-q);if(n<0||n>999999)throw Error('Stock limit');return n;}
 function safe(s){s=String(s);if(/^[\s\p{C}\p{Z}]*[=+\-@＝＋－＠]/u.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
 return {money,qty,quote,move,safe};
})();if(typeof module!=='undefined')module.exports=Model;
