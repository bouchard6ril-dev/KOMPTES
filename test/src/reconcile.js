// Conservative reconciliation: preserve any divergent or unbound local budget.
export function reconcile(local,remote,base){
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 if(!remote||!Number.isSafeInteger(remote.revision)||remote.revision<0)throw Error('Révision distante invalide');
 if(remote.revision===0)return base?{action:'conflict'}:local?.demo===false?{action:'confirm-import'}:{action:'idle'};
 if(!remote.payload||remote.payload.demo!==false)throw Error('Budget distant invalide');
 if(local?.demo===true)return {action:'confirm-download'};
 if(equal(local,remote.payload))return {action:'ack'};
 if(!base)return {action:'conflict'};
 if(equal(local,base.payload))return {action:'download'};
 if(remote.revision===base.revision&&equal(remote.payload,base.payload))return {action:'upload'};
 return {action:'conflict'};
}
