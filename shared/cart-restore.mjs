// Reconcile persisted guest carts against the current catalogue before rendering.
export function restoreCart(saved,products){
 const remaining=new Map(products.map(p=>[p.id,Math.max(0,Math.floor(Number(p.stock)||0))]));
 const lines=new Map();
 for(const x of Array.isArray(saved)?saved:[]){
   if(!x||typeof x!=='object')continue;
   const p=products.find(p=>p.id===x.id);
   if(!p||!p.colors.includes(x.color)||!p.sizes.includes(x.size)||p.unavailableSizes?.includes(x.size))continue;
   const qty=Math.min(Math.max(0,Math.floor(Number(x.qty)||0)),remaining.get(p.id)||0);
   if(!qty)continue;
   const key=JSON.stringify([p.id,x.color,x.size]),existing=lines.get(key);
   if(existing)existing.qty+=qty;
   else lines.set(key,{id:p.id,color:x.color,size:x.size,qty});
   remaining.set(p.id,remaining.get(p.id)-qty);
 }
 return [...lines.values()];
}
