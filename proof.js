import {show,stop,sameDetail} from './catalog-ui.js';

// The agents decide relevance. This boundary checks identity, the literal source
// and numeric fields. A valid citation is not a guarantee that the interpretation is correct.
export function parseDecision(raw){
 const t=String(raw).trim().replace(/^```(?:json)?\s*|\s*```$/gi,'');
 try{
  const d=JSON.parse(t);
  if(d&&typeof d==='object'&&!Array.isArray(d))return d;
 }catch{}
 return {code:t};
}
export const sentences=row=>row.scope.split(/(?<=[.!?])\s+/);
export function withinBudget(row,prompt){
 const amounts=[...prompt.matchAll(/(?:\$|USD)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:美元|USD|dollars)/gi)].map(m=>Number(m[1]||m[2]));
 return !amounts.length || (row.currency==='USD' && Number(row.price)<=Math.min(...amounts));
}
export function alternative(rows,selected,prompt){
 const others=rows.filter(r=>r.page_id!==selected.page_id||r.slot!==selected.slot);
 return others.find(row=>withinBudget(row,prompt))??others[0];
}
// A completed search without a selection already has a grounded explanation.
export function afterSearch(code){
 return code==='PAYMENT'||code==='UNVERIFIED'?'NO_MATCH':code;
}
// A clarification may only explain a refusal. It can never authorize a match.
export function refusalCode(raw){
 const {code}=parseDecision(raw);
 return ['PAYMENT','OUT_OF_SCOPE','NO_MATCH','DEADLINE','BUDGET'].includes(code)?code:'UNVERIFIED';
}
export function verifyFacts(d,st){
 const zh=/[\u4e00-\u9fff]/.test(st.prompt)?1:0;
 if(st.denied)return stop('DECLINED',zh);
 const fail=()=>stop('UNVERIFIED',zh);
 if(!d||typeof d.code!=='string')return fail();
 if(!['MATCH','DEADLINE'].includes(d.code)||(!d.quote&&d.code==='DEADLINE'))return stop(d.code,zh);
 if(typeof d.quote!=='string'||!d.quote.trim()||!Number.isInteger(d.slot)||typeof d.page_id!=='string')return fail();
 const row=st.details.get(JSON.stringify([d.page_id,d.slot]));
 if(!sameDetail(row))return fail();
 const start=row.scope.indexOf(d.quote),end=start+d.quote.length;
 const whole=start>=0&&(start===0||/[.!?]\s+$/.test(row.scope.slice(0,start))) &&
   (end===row.scope.length||(/[.!?]$/.test(d.quote)&&/^\s/.test(row.scope.slice(end))));
 const sentence=whole?d.quote:row.scope.split(/(?<=[.!?])\s+/).find(line=>line.includes(d.quote));
 if(!whole||!sentence)return {...fail(),blocked:true,context:sentence};
 if(d.code==='DEADLINE')return {...stop('DEADLINE',zh),quote:d.quote,sentence};
 if(!withinBudget(row,st.prompt))return stop('BUDGET',zh);
 return {code:'MATCH',row,quote:d.quote,sentence,zh};
}
export function verify(d,st){
 const facts=verifyFacts(d,st);
 if(!facts.row)return facts;
 const {zh}=facts;
 const fail=()=>stop('UNVERIFIED',zh);
 // Reception extracts the target app before seeing any listing. Never infer a supported client from a protocol.
 if(typeof d.client!=="string")return fail();
 const tokens=s=>s.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 const source=new Set(tokens(facts.row.title+' '+facts.row.scope));
 if(d.client){
  const name=d.client;
  if(typeof name!=='string'||!tokens(name).length)return fail();
  if(!tokens(name).every(word=>source.has(word)))return stop('NO_MATCH',zh);
 }
 return {...facts,sentence:facts.row.scope,text:zh?'智能体选出的匹配依据已高亮。请核对下方完整服务范围。':'The agent highlighted its evidence in the full scope below.'};
}
export function evidence(box,v){
 show(v,box);
 if(v.blocked){
  const p=document.createElement('p');
  p.textContent=v.zh?'引文缺少完整条件，推荐已拦截。':'Incomplete evidence. The recommendation was withheld.';
  box.append(p);
 }
 if(!v.quote)return;
 const label=document.createElement('small'),b=document.createElement('blockquote'),m=document.createElement('mark');
 label.textContent=v.zh?'已逐字核对 · 英文原文':'Exact quote · checked against get_service';
 const i=v.sentence.indexOf(v.quote);
 m.textContent=v.quote;
 b.append(v.sentence.slice(0,i),m,v.sentence.slice(i+v.quote.length));
 const details=box.querySelector('details');
 if(details)details.replaceWith(label,b);else box.append(label,b);
}
export function flow(el,step,labels=[],bad=false){
 if(!el)return;
 el.replaceChildren();
 ['Reception','Finder','Evidence','Decision'].forEach((name,i)=>{
  const li=document.createElement('li'),b=document.createElement('b'),s=document.createElement('span');
  li.className=i>step?'pending':i===step&&bad?'blocked':'done';
  b.textContent=name;s.textContent=labels[i]||'Waiting';li.append(b,s);el.append(li);
 });
}
