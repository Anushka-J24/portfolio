/* Accounts, saving and calendar sync for the live planner. */
import {createClient} from './supabase.js';
import {merge} from './merge.js';
import C from './config.js';
const sb=createClient(C.url,C.key,{auth:{flowType:'pkce',detectSessionInUrl:false}}),here=()=>location.origin+location.pathname;
let user=null,rev=0,base=null,timer,busy=null,queued=null,hooks={},hold=false;
const copy=x=>JSON.parse(JSON.stringify(x)),keyOf=()=>`planner-live-${user.id}`;
const status=s=>hooks.status&&hooks.status(s);
export const email=()=>user?.email||'';
export const start=async h=>{hooks=h;const q=new URLSearchParams(location.search);sb.auth.onAuthStateChange((e,s)=>{if(e==='SIGNED_OUT'&&user){user=null;location.reload()}if(s)user=s.user});
if(q.get('code')&&!q.get('state')){const{error}=await sb.auth.exchangeCodeForSession(q.get('code'));history.replaceState(null,'',here()+location.hash);if(!error&&q.get('reset'))h.reset=1}
const{data}=await sb.auth.getSession();user=data.session?.user||null;return!!user};
export const signIn=(email,password)=>sb.auth.signInWithPassword({email,password}).then(r=>{if(r.error)throw r.error;user=r.data.user});
export const signUp=(email,password)=>sb.auth.signUp({email,password,options:{emailRedirectTo:here()}}).then(r=>{if(r.error)throw r.error;user=r.data.session?r.data.user:null;return!!user});
export const forgot=email=>sb.auth.resetPasswordForEmail(email,{redirectTo:here()+'?reset=1'}).then(r=>{if(r.error)throw r.error});
export const newPassword=password=>sb.auth.updateUser({password}).then(r=>{if(r.error)throw r.error});
export const signOut=async()=>{await flush();const k=keyOf(),who=email();if(localStorage.getItem(k+'-unsaved')&&!confirmLeave())return false;user=null;await sb.auth.signOut({scope:'local'});localStorage.removeItem(k);localStorage.removeItem(k+'-unsaved');localStorage.removeItem('planner-cal-'+who);location.reload()};
let leave=0;const confirmLeave=()=>{if(leave)return true;leave=1;setTimeout(()=>leave=0,8000);return false};
/* reading and saving. Each save names the version it was based on, so nothing is overwritten unseen. */
const fetchRow=async()=>{const{data,error}=await sb.from('planner_state').select('data,rev').eq('user_id',user.id).maybeSingle();if(error)throw error;return data};
const cache=(s,un)=>{try{localStorage.setItem(keyOf(),JSON.stringify({s,base,rev}));un?localStorage.setItem(keyOf()+'-unsaved','1'):localStorage.removeItem(keyOf()+'-unsaved')}catch(e){}};
export const load=async()=>{let c=null;try{c=JSON.parse(localStorage.getItem(keyOf()))}catch(e){}
try{const r=await fetchRow();const un=c&&localStorage.getItem(keyOf()+'-unsaved');if(!r){if(c&&c.s){rev=0;base=null;return c.s}return null}rev=r.rev;base=copy(r.data);const s=un?merge(c.base,c.s,r.data):r.data;cache(s,un);if(un)push(s);return copy(s)}catch(e){status('offline');if(c){rev=c.rev;base=c.base;return c.s}throw e}};
const write=async s=>{for(let i=0;i<4;i++){if(!rev){const{error}=await sb.from('planner_state').insert({user_id:user.id,data:s,rev:1});if(!error){rev=1;return s}if(error.code!=='23505')throw error}else{const{data,error}=await sb.from('planner_state').update({data:s,rev:rev+1}).eq('user_id',user.id).eq('rev',rev).select('rev');if(error)throw error;if(data.length){rev++;return s}}
const r=await fetchRow();if(!r){rev=0;continue}s=merge(base,s,r.data);rev=r.rev;base=copy(r.data)}throw new Error('busy')};
const run=async()=>{while(queued&&user){const sent=queued;queued=null;status('saving');try{const done=await write(sent);base=copy(done);const changed=JSON.stringify(done)!==JSON.stringify(sent);if(queued)queued=changed?merge(sent,queued,done):queued;cache(queued||done,!!queued);if(changed)hooks.replace(copy(queued||done));status('saved')}catch(e){queued=queued||sent;status('offline');clearTimeout(timer);timer=setTimeout(flush,15000);return}}};
export const flush=()=>{clearTimeout(timer);return busy=busy||run().finally(()=>{busy=null})};
export const push=s=>{if(!user)return;const j=copy(s);if(!queued&&!busy&&base&&JSON.stringify(j)===JSON.stringify(base)){cache(j);return}queued=j;cache(j,1);clearTimeout(timer);timer=setTimeout(flush,900)};
/* pick up changes made on another device */
export const refresh=async()=>{if(!user||queued||busy)return;try{const r=await fetchRow();if(r&&r.rev!==rev&&!queued&&!busy){rev=r.rev;base=copy(r.data);cache(r.data);hooks.replace(copy(r.data))}status('saved')}catch(e){status('offline')}};
/* calendars */
const call=async(action,more={})=>{const{data,error}=await sb.functions.invoke('planner-calendar',{body:{action,...more}});if(error){let m='';try{m=(await error.context.json()).error}catch(e){}throw new Error(m||'network')}return data};
export const google={connect:async()=>{const d=await call('connect');location.href=d.url},finish:(code,state)=>call('finish',{code,state}),status:()=>call('status'),sync:async()=>{await flush();return call('sync',{tz:Intl.DateTimeFormat().resolvedOptions().timeZone})},off:()=>call('disconnect')};
export const feed={get:()=>call('feed'),renew:()=>call('feed',{renew:true})};
