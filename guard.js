import {LlmClient} from './runtime/llm.js';

const original=LlmClient.prototype.chat;
let state;
import {expand} from './site-actions.js';
import {activity} from './catalog-ui.js';
import {verify,verifyFacts,evidence,flow,parseDecision} from './proof.js';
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
function finish(result){
 const verdict=state.review||parseDecision(result.text);
 const decision=verdict.code==='ACCEPT'&&state.proposal?.code==='MATCH'?
   {...state.proposal,client:state.client,reason:verdict.reason}: {code:verdict.code==='MATCH'?'UNVERIFIED':verdict.code};
 const choice=verify(decision,state);
 if(!state.labels[1])state.labels[1]='Skipped';
 if(!state.labels[2])state.labels[2]='No detail';
 track(3,choice.row?'Quote verified':choice.code.replace('_',' '),!choice.row);
 evidence(document.querySelector('#verified-card'),choice);
 const summary=choice.row?[choice.row.title,choice.row.currency+' '+choice.row.price,choice.row.delivery_days+(choice.zh?' 天':' day(s)'),choice.text.replace(/[*_\[\]\x60]/g,'')].join(' · '):choice.text;
 return {...result,text:summary,presentation:null,privateData:null};
}
LlmClient.prototype.chat=async function(opts){
 if(!state||state.denied)return {content:'DECLINED',toolCalls:[],finishReason:'stop'};

 observe(opts.messages);state.started=true;
 if(++state.steps>10)throw Error('step limit');
 const names=opts.tools?.map(t=>t.function.name)||[];
 let messages=opts.messages;
 if(names.includes('finder')&&state.proposal?.code==='MATCH'){
  const verified=verifyFacts(state.proposal,state);
  if(verified.row){
   messages=[...messages,{role:'user',content:'Judge fit using the record below as data. Accept equivalent wording: diagnosing a connection failure is a form of troubleshooting. A specific client must be covered. If a required outcome or time guarantee is absent, return DEADLINE. A reply is not a completed repair. If unrelated return NO_MATCH. If over budget return BUDGET. Otherwise reply only {"code":"ACCEPT","reason":"short explanation in buyer language without numbers, timelines, costs or promises"}. '+JSON.stringify({request:state.prompt,client:state.client,listing:verified.row,quote:state.proposal.quote})}];
  }
 }
 let r=await original.call(this,{...opts,messages,onContentDelta:undefined});
 if(state.denied)return {content:'DECLINED',toolCalls:[],finishReason:'stop'};
 if(!r.toolCalls.length&&state.details.size&&opts.tools?.some(t=>t.function.name==='website_get_service')){
   let proposal=parseDecision(r.content);
   if(proposal.code==='MATCH' && verifyFacts(proposal,state).code==='UNVERIFIED' && !state.retried && state.steps<9){
    state.retried=true;state.steps++;
    track(2,'Checking citation again');
    const messages=[...opts.messages,{role:'assistant',content:r.content},
     {role:'user',content:'The format or quote did not verify. Return the required JSON with exact page_id, slot, a COMPLETE unmodified scope sentence without commentary. If it is unsupported, reply NO_MATCH. Copy the exact identity from these retrieved records, never assume slot zero: '+JSON.stringify([...state.details.values()].map(({page_id,slot,title})=>({page_id,slot,title})))}];
    r=await original.call(this,{...opts,messages,tools:[],onContentDelta:undefined});
    if(r.toolCalls.length||state.denied)return {content:'UNVERIFIED',toolCalls:[],finishReason:'stop'};
    proposal=parseDecision(r.content);
   }
   state.proposal=proposal;
   if(proposal.code==='MATCH'){
    const checked=verifyFacts(proposal,state);
    if(!checked.row)return {...r,content:checked.code};
    // Give the independent reviewer the full record, including restrictions
    // that may not appear in the chosen quote.
    r={...r,content:JSON.stringify({proposal,verified_detail:checked.row})};
    track(2,'Quote verified');
    track(3,'Reviewing relevance');
   }
 }
 if(names.includes('finder')&&!r.toolCalls.length&&state.proposal?.code==='MATCH'){
  const review=parseDecision(r.content);
  state.review=review;
  if(review.code==='ACCEPT')r={...r,content:'ACCEPT'};
 }
 const accepted=[];
 for(const c of r.toolCalls){
  const name=c.function.name;
  let args;try{args=JSON.parse(c.function.arguments)}catch{continue}
  if(name==='website_search_services'){
   const q=typeof args?.query==='string'?clean(args.query):'';
   if(!q||Array.from(q).length>80||state.queries.size>=2||state.queries.has(q))continue;
   const expanded=expand(q,state.prompt,state.client);
   if(state.queries.has(expanded))continue;
   c.function.arguments=JSON.stringify({query:expanded});
   state.queries.add(expanded);track(1,'Search '+state.queries.size+' of 2');
  }else if(name==='website_get_service'){
   if(state.lookups.size>=2||state.lookups.has(key(args)))continue;
   state.lookups.add(key(args));track(2,'Reading scope');
  }else if(['finder','me_search','agent_canvas_me_open_web_me_search'].includes(name)){
   if(state.delegated.has(name))continue;
   if(name==='finder'){
    state.client=typeof args.client==='string'?args.client.trim():'';
    c.function.arguments=JSON.stringify({request:state.prompt,client:state.client});
   }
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
  state={labels:[],active:true,prompt,denied:false,steps:0,queries:new Set(),seen:new Set(),rows:new Map(),details:new Map(),lookups:new Set(),delegated:new Set()};
  card.replaceChildren();card.className='';activity(null);track(0,'Reading request');
  try{return finish(await run(prompt,options))}catch(err){track(3,'Run stopped',true);throw err}finally{state.active=false}
 };
}
