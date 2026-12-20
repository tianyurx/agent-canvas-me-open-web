import {supportsQuote} from './relevance.js';
import {evaluateFit,show} from './catalog-ui.js';
import {get_service} from './site-actions.js';

export function verify(raw,st){
 const fail=()=>evaluateFit('UNVERIFIED',st);
 if(st.denied)return fail();
 const match=String(raw).trim().match(/^MATCH:\s*(.+)$/i);
 if(!match)return evaluateFit(raw,st);
 const quote=match[1].trim().replace(/^"(.+)"$/,'$1');
 const candidates=[...st.details.values()].filter(row=>{
   const sample=get_service(row);
   return sample.title && ['title','scope','currency','price','delivery_days','creator'].every(k=>sample[k]===row[k])
      && row.scope.includes(quote);
 });
 if(candidates.length!==1 || quote.length<18)return fail();
 const row=candidates[0];
 const sentence=row.scope.split(/(?<=[.!?])\s+/).find(s=>s.includes(quote));
 if(!sentence||sentence!==quote)return {...fail(),blocked:true,context:sentence};
 if(!supportsQuote(row,st.prompt,quote))return {...fail(),unrelated:true};
 const result=evaluateFit('MATCH: '+row.page_id,st);
 if(result.code==='DEADLINE' && /reply|answers|guarantee/i.test(quote))return {...result,quote,sentence};
 return result.row?{...result,quote,sentence}:result;
}
export function evidence(box,v){
 show(v,box);
 if(v.blocked){
  const p=document.createElement('p');
  p.textContent=v.zh?'引文缺少完整条件，推荐已拦截。':'Incomplete evidence. The recommendation was withheld.';
  box.append(p);
 }
 if(v.unrelated){
  const p=document.createElement('p');
  p.textContent=v.zh?'原文不能证明该服务适合这个需求。':'The source sentence does not establish a fit for this task.';
  box.append(p);
 }
 if(!v.quote)return;
 const label=document.createElement('small'),b=document.createElement('blockquote'),m=document.createElement('mark');
 label.textContent=v.zh?'已逐字核对 · 英文原文':'Exact quote · checked against get_service';
 const i=v.sentence.indexOf(v.quote);
 m.textContent=v.quote;
 b.append(v.sentence.slice(0,i),m,v.sentence.slice(i+v.quote.length));
 const details=box.querySelector('details');
 if(details)details.before(label,b);else box.append(label,b);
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
