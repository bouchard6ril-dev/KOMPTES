// Same persistent session mechanism as Hop; separate storage key.
import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
export function createBudgetClient(url,key){
 const client=createClient(url,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'komptes-test-auth-v1'}});
 async function rpc(name,args){const {data,error}=await client.rpc(name,args);if(error)throw error;return data;}
 return {
 archiveList(){return rpc('komptes_test_archive_list',{});},
 archiveGet(id){return rpc('komptes_test_archive_get',{id});},
 archive(id,local,remote){return rpc('komptes_test_archive',{archive_id:id,local_budget:local,remote_budget:remote});},
 async login(email,password){const {data,error}=await client.auth.signInWithPassword({email,password});if(error)throw error;return data.user.id;},
 async session(){const {data,error}=await client.auth.getSession();if(error)throw error;return data.session;},
 onSession(callback){return client.auth.onAuthStateChange((event,session)=>callback(event,session));},
 async logout(){const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;},
 read(){return rpc('komptes_test_read',{});},
 write(revision,budget){if(!Number.isSafeInteger(revision)||revision<0||budget?.demo!==false||!Array.isArray(budget.items)||!Array.isArray(budget.gains))throw Error('Budget invalide');return rpc('komptes_test_write',{expected_revision:revision,budget});}
 };
}
