// Three-way merge, conservative at item level.
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function mergeBudgets(local,remote,base){
 if(![local,remote,base].every(x=>x?.demo===false&&Array.isArray(x.items)&&Array.isArray(x.gains)))return null;
 const omit=x=>Object.fromEntries(Object.entries(x).filter(([k])=>k!=='items'));
 if(!equal(omit(local),omit(base))||!equal(omit(remote),omit(base)))return null;
 const maps=[base,local,remote].map(x=>new Map(x.items.map(i=>[i.id,i])));
 if(maps.some((m,i)=>m.size!==[base,local,remote][i].items.length))return null;
 const ids=new Set(maps.flatMap(m=>[...m.keys()])),items=[];
 for(const id of ids){
 const [b,l,r]=maps.map(m=>m.get(id));
 let chosen;
 if(equal(l,r))chosen=l;
 else if(equal(l,b))chosen=r;
 else if(equal(r,b))chosen=l;
 else return null;
 if(chosen!==undefined)items.push(chosen);
 }
 return {...remote,items};
}
// Conservative reconciliation: preserve any divergent or unbound local budget.
export function reconcile(local,remote,base){
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(!remote||!Number.isSafeInteger(remote.revision)||remote.revision<0)throw Error('Révision distante invalide');
 if(remote.revision===0)return base?{action:'conflict'}:local?.demo===false?{action:'confirm-import'}:{action:'idle'};
 if(!remote.payload||remote.payload.demo!==false)throw Error('Budget distant invalide');
 if(base&&(remote.revision<base.revision||(remote.revision===base.revision&&!equal(remote.payload,base.payload))))throw Error('Révision distante incohérente');
 if(local?.demo===true)return {action:'confirm-download'};
 if(equal(local,remote.payload))return {action:'ack'};
 if(!base)return {action:'conflict'};
 if(equal(local,base.payload))return {action:'download'};
 if(remote.revision===base.revision&&equal(remote.payload,base.payload))return {action:'upload'};
 const merged=mergeBudgets(local,remote.payload,base.payload);
 if(merged&&remote.revision>base.revision)return {action:'merge',payload:merged};
 return {action:'conflict'};
}
