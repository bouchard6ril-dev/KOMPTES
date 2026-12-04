// Staging only. No persistent tokens, no automatic transfer.
export function createBudgetClient(url,key){
 let session=null;
 async function request(path,body,token){
 const response=await fetch(url+path,{method:'POST',headers:{apikey:key,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(body),cache:'no-store'});
 const data=await response.json();
 if(!response.ok)throw new Error('Requête refusée ('+response.status+')');
 return data;
 }
 return {
 async login(email,password){session=null;const data=await request('/auth/v1/token?grant_type=password',{email,password});if(!data.access_token||!data.user?.id)throw Error('Session invalide');session={token:data.access_token,user:data.user.id};return session.user;},
 async sendCode(email){session=null;await request('/auth/v1/otp',{email,create_user:false});},
 async verifyCode(email,token){session=null;const data=await request('/auth/v1/verify',{email,token,type:'email'});if(!data.access_token||!data.user?.id)throw Error('Session invalide');session={token:data.access_token,user:data.user.id};return session.user;},
 logout(){session=null;},
 async read(){if(!session)throw Error('Connexion requise');return request('/rest/v1/rpc/komptes_read',{},session.token);},
 async write(revision,budget){if(!session)throw Error('Connexion requise');if(!Number.isSafeInteger(revision)||revision<0||budget?.demo!==false||!Array.isArray(budget.items)||!Array.isArray(budget.gains))throw Error('Budget invalide');return request('/rest/v1/rpc/komptes_write',{expected_revision:revision,budget},session.token);}
 };
}
