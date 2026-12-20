import {LlmClient} from './runtime/llm.js';

const original=LlmClient.prototype.chat;
let state;
import {evaluateFit,show,activity} from './catalog-ui.js';
const clean=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase();
const key=s=>JSON.stringify([s.page_id,s.slot]);
function observe(messages){
 for(const m of messages){
  if(m.role!=='tool'||typeof m.content!=='string')continue;
  let a;try{a=JSON.parse(m.content)}catch{continue}
  if(a.status!=='succeeded'||!a.result||state.seen.has(a.requestId))continue;
  const r=a.result;
  if(a.action?.endsWith('/me_search#search_services')&&Array.isArray(r.services)){
   for(const row of r.services.slice(0,3))state.rows.set(key(row),row);
  }else if(a.action?.endsWith('/me_search#get_service')&&state.rows.has(key(r))&&r.title&&r.currency&&r.price!=null&&Number.isFinite(+r.price)&&Number.isInteger(r.delivery_days)&&r.scope){
   state.details.set(key(r),r);
  }else continue;
  state.seen.add(a.requestId);

 }
}
function finish(result){
 const choice=evaluateFit(result.text,state);
 show(choice,document.querySelector('#verified-card'));
 return {...result,text:choice.text,presentation:null};
}
LlmClient.prototype.chat=async function(opts){
 if(!state||state.denied)return {content:'DECLINED',toolCalls:[],finishReason:'stop'};

 observe(opts.messages);
 if(++state.steps>10)throw Error('step limit');
 const r=await original.call(this,opts);
 const accepted=[];
 for(const c of r.toolCalls){
  const name=c.function.name;
  let args;try{args=JSON.parse(c.function.arguments)}catch{continue}
  if(name==='website_search_services'){
   const q=clean(args.query);
   if(!q||state.queries.size>=2||state.queries.has(q))continue;
   state.queries.add(q);
  }else if(name==='website_get_service'){
   if(state.lookups.size>=2||state.lookups.has(key(args)))continue;
   state.lookups.add(key(args));
  }else if(['finder','me_search'].includes(name)){
   if(state.delegated.has(name))continue;
   state.delegated.add(name);
  }else continue;
  activity(name);accepted.push(c)
 }

 if(r.toolCalls.length&&!accepted.length)return {content:'UNVERIFIED',toolCalls:[],finishReason:'stop'};
 return {...r,toolCalls:accepted}
};
export function install(e){

 const card=document.createElement('section');card.id='verified-card';card.setAttribute('aria-live','polite');
 document.querySelector('#agent-app').before(card);
 const consent=e.onConsent,run=e.runTurn.bind(e);
 e.onConsent=async info=>{
  if(state.denied)return 'decline';
  const decision=await consent(info);
  if(decision==='decline')state.denied=true;
  return decision;
 };
 e.runTurn=async(prompt,options)=>{
  if(state?.active)throw Error('Turn in progress');
  state={active:true,prompt,denied:false,steps:0,queries:new Set(),seen:new Set(),rows:new Map(),details:new Map(),lookups:new Set(),delegated:new Set()};
  card.replaceChildren();activity(null);
  try{return finish(await run(prompt,options))}finally{state.active=false}
 };
}
