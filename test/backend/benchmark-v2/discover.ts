const origin="https://bouchard6ril-dev.github.io";
const sources=[{"name":"MAIF","url":"https://www.maif.fr/habitation/assurance-habitation"},{"name":"Allianz","url":"https://www.allianz.fr/assurance-particulier/habitation-biens/assurance-habitation.html"},{"name":"Direct Assurance","url":"https://www.direct-assurance.fr/assurance-habitation/simulation-assurance-habitation"},{"name":"MACIF","url":"https://www.macif.fr/assurance/particuliers/assurance-habitation-et-vie-quotidienne"},{"name":"MAAF","url":"https://www.maaf.fr/fr/assurance-habitation"},{"name":"GMF","url":"https://www.gmf.fr/habitation/assurance-habitation"},{"name":"Matmut","url":"https://www.matmut.fr/assurance/habitation"},{"name":"AXA","url":"https://www.axa.fr/assurance-habitation.html"},{"name":"Groupama","url":"https://www.groupama.fr/assurance-habitation/"},{"name":"MMA","url":"https://www.mma.fr/assurance-habitation.html"},{"name":"Generali","url":"https://www.generali.fr/assurance-habitation/"},{"name":"Banque Populaire","url":"https://www.banquepopulaire.fr/assurer/assurance-habitation/"},{"name":"Crédit Agricole – Pacifica","url":"https://www.credit-agricole.fr/particulier/assurances/habitation/assurance-habitation.html"},{"name":"Caisse d’Épargne","url":"https://www.caisse-epargne.fr/assurer/assurance-habitation/"},{"name":"Crédit Mutuel","url":"https://www.creditmutuel.fr/fr/particuliers/assurance/assurance-habitation.html"},{"name":"BRED","url":"https://www.bred.fr/particuliers/assurance/assurer-habitation/assurance-habitation"}];
Deno.serve(async req=>{
const headers={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Content-Type":"application/json"};
const out=(x:unknown,status=200)=>new Response(JSON.stringify(x),{status,headers});
if(req.method==="OPTIONS")return new Response(null,{headers});
if(req.method!=="POST"||req.headers.get("origin")!==origin)return out({error:"Accès refusé"},403);
const auth=req.headers.get("authorization")||"";
if(!auth.startsWith("Bearer "))return out({error:"Connexion requise"},401);
try{
const check=await fetch(Deno.env.get("SUPABASE_URL")+"/rest/v1/rpc/komptes_test_read",{method:"POST",headers:{authorization:auth,apikey:Deno.env.get("SUPABASE_ANON_KEY")!,"Content-Type":"application/json"},body:"{}",signal:AbortSignal.timeout(8000)});
if(!check.ok)return out({error:"Accès TEST refusé"},403);
const offers=await Promise.all(sources.map(async s=>{
try{
const r=await fetch(s.url,{redirect:"error",signal:AbortSignal.timeout(10000)});
if(!r.ok||!r.headers.get("content-type")?.includes("text/html"))return null;
const reader=r.body!.getReader();let size=0,html="";const decoder=new TextDecoder();
while(size<1500000){const {done,value}=await reader.read();if(done)break;size+=value.length;html+=decoder.decode(value,{stream:true});}await reader.cancel();
const plain=html.replace(/<(script|style|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;|&#8239;/g," ").replace(/&euro;|&#8364;/g,"€").replace(/\s+/g," ");
if(!/assurance habitation/i.test(plain))return null;
const snippets=[...plain.matchAll(/(?:\d{1,4}(?:[,.]\d{1,2})?\s*€\s*(?:\/\s*mois|par mois))/gi)].slice(0,4).map(m=>plain.slice(Math.max(0,m.index!-90),m.index!+180));
const guarantees=["incendie","dégâts des eaux","responsabilité civile","vol"].filter(g=>plain.toLowerCase().includes(g));
return {...s,date:new Date().toISOString(),price:null,priceStatus:"Devis nécessaire",examples:snippets,mentioned:guarantees};
}catch{return null}
}));
return out({offers:offers.filter(Boolean),attempted:sources.length});
}catch{return out({error:"Recherche indisponible"},502)}
});