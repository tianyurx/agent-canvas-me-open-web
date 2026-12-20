import {LlmClient} from './runtime/llm.js';

const original=LlmClient.prototype.chat;
let state;
import {activity} from './catalog-ui.js';
import {verify,evidence,flow} from './proof.js';
function track(step,msg,bad=false){
 state.labels[step]=msg;
 flow(document.querySelector('#live-flow'),step,state.labels,bad);
}
const clean=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase();
const key=s=>JSON.stringify([s.page_id,s.slot]);
function observe(messages){
 for(const m of messages){
  if(m.role!=='tool'||typeof m.content!=='string')continue;
  let a;try{a=JSON.parse(m.content)}catch{continue}
  if(!a?.requestId||!state.started){if(a?.requestId)state.seen.add(a.requestId);continue}
  if(a.status!=='succeeded'||!a.result||state.seen.has(a.requestId))continue;
  const r=a.result;
  if(a.action?.endsWith('/me_search#search_services')&&Array.isArray(r.services)){
   track(1,r.services.length+' returned');
   for(const row of r.services.slice(0,3))state.rows.set(key(row),row);
  }else if(a.action?.endsWith('/me_search#get_service')&&state.rows.has(key(r))&&r.title&&r.currency&&r.price!=null&&Number.isFinite(+r.price)&&Number.isInteger(r.delivery_days)&&r.scope){
   state.details.set(key(r),r);track(2,'Details received');
  }else continue;
  state.seen.add(a.requestId);

 }
}
// Outer quotation marks are transport formatting. Keep every character of the evidence itself.
function canonical(text){
 return String(text).trim().replace(/^MATCH:\s*["“](.+)["”]$/i,'MATCH: $1').replace(/^MATCH:\s*/i,'MATCH: ');
}
function finish(result){
 const raw=canonical(result.text);
 const choice=verify(/^MATCH:/i.test(raw)&&!state.quotes.has(raw)?'UNVERIFIED':raw,state);
 if(!state.labels[1])state.labels[1]='Skipped';
 if(!state.labels[2])state.labels[2]='No detail';
 track(3,choice.row?'Quote verified':choice.code.replace('_',' '),!choice.row);
 evidence(document.querySelector('#verified-card'),choice);
 const summary=choice.row?[choice.row.title,choice.row.currency+' '+choice.row.price,choice.row.delivery_days+(choice.zh?' 天':' day(s)'),choice.text].join(' · '):choice.text;
 return {...result,text:summary,presentation:null,privateData:null};
}
LlmClient.prototype.chat=async function(opts){
 if(!state||state.denied)return {content:'DECLINED',toolCalls:[],finishReason:'stop'};

 observe(opts.messages);state.started=true;
 if(++state.steps>10)throw Error('step limit');
 let r=await original.call(this,{...opts,onContentDelta:undefined});
 if(state.denied)return {content:'DECLINED',toolCalls:[],finishReason:'stop'};
 if(!r.toolCalls.length&&state.details.size&&opts.tools?.some(t=>t.function.name==='website_get_service')){
   const answer=canonical(r.content);
   // Retry formatting only if a complete evidence string is present together
   // with extra text. Never manufacture a quote by cutting down the response.
   const extra=answer.startsWith('MATCH: ') && [...state.details.values()].some(row=>
     Object.values(row.evidence||{}).some(line=>answer.includes(line)&&answer!=='MATCH: '+line));
   if(extra&&!state.retried&&state.steps<9&&!state.denied){
    state.retried=true;
    state.steps++;
    track(2,'Rechecking format');
    const messages=[...opts.messages,{role:'assistant',content:r.content},
      {role:'user',content:'Formatting error. Return MATCH: followed by exactly ONE value of the evidence object, preserving punctuation. No second sentence, title, price, formatting or explanation. If unsuitable, return NO_MATCH.'}];
    r=await original.call(this,{...opts,messages,tools:[],onContentDelta:undefined});
    if(r.toolCalls.length||state.denied)return {content:'UNVERIFIED',toolCalls:[],finishReason:'stop'};
   }
   state.quotes.add(canonical(r.content));
 }
 const accepted=[];
 for(const c of r.toolCalls){
  const name=c.function.name;
  let args;try{args=JSON.parse(c.function.arguments)}catch{continue}
  if(name==='website_search_services'){
   const q=clean(args.query);
   if(!q||state.queries.size>=2||state.queries.has(q))continue;
   state.queries.add(q);track(1,'Search '+state.queries.size+' of 2');
  }else if(name==='website_get_service'){
   if(state.lookups.size>=2||state.lookups.has(key(args)))continue;
   state.lookups.add(key(args));track(2,'Reading scope');
  }else if(['finder','me_search','agent_canvas_me_open_web_me_search'].includes(name)){
   if(state.delegated.has(name))continue;
   state.delegated.add(name);track(0,name==='finder'?'Delegated':'Partner requested');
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
  state={labels:[],quotes:new Set(),active:true,prompt,denied:false,steps:0,queries:new Set(),seen:new Set(),rows:new Map(),details:new Map(),lookups:new Set(),delegated:new Set()};
  card.replaceChildren();card.className='';activity(null);track(0,'Reading request');
  try{return finish(await run(prompt,options))}catch(err){track(3,'Run stopped',true);throw err}finally{state.active=false}
 };
}
