import {runs} from './runs.js';
import {verify,evidence,flow} from './proof.js';
const $=id=>document.getElementById(id);
let timer;
function play(index,instant=false){
 clearInterval(timer);
 const run=runs[index];
 const box=$('receipt'), labels=[run.calls.includes('me_search')?'Partner accepted':'Task received','search_services','get_service','Checking quote'];
 const v=verify(run.decision,{prompt:run.prompt,details:new Map(run.details.map(r=>[JSON.stringify([r.page_id,r.slot]),r]))});
 $('question').textContent=run.prompt;
 $('source').textContent=run.source+' · '+run.model+' · '+run.calls.map(s=>s.replace('website_','')).join(' / ');
 document.querySelectorAll('[data-run]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.run===index)));
 let i=instant?3:0;
 function tick(){
  box.className='result';box.replaceChildren();
  if(i<3){
   box.textContent=['Reception passed the public request to Finder.','Finder searched the sample listings.','Finder read the full scope from '+run.details.map(r=>r.title).join(' and ')+'.'][i];
  }else{
   clearInterval(timer);labels[3]=v.row?'Quote verified':v.code==='DEADLINE'?'No fix promised':'Match blocked';
   evidence(box,v);
   if(v.row && run.details.length>1){
    const other=run.details.find(r=>r.page_id!==v.row.page_id||r.slot!==v.row.slot);
    if(other){
     const note=document.createElement('details'),label=document.createElement('summary');
     label.textContent='Also compared · '+other.title;
     note.append(label,document.createTextNode(other.scope));box.append(note);
    }
   }
   if(v.blocked){
    const x=document.createElement('div');x.className='audit';
    const head=document.createElement('small');head.textContent='Source context · omitted words highlighted';
    const mark=document.createElement('mark'),sentence=v.context||'';
    if(sentence.startsWith(run.quote)){
     const rest=sentence.slice(run.quote.length);
     mark.textContent=rest.split(':')[0];
     x.append(head,document.createElement('br'),run.quote,mark,rest.slice(mark.textContent.length));
    }
    box.append(x)
   }
  }
  flow($('replay-flow'),i,labels.map((s,j)=>j<=i?s:''),i===3&&!v.row);
  i++;
 }
 tick();if(!instant)timer=setInterval(tick,1250);
}
document.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>play(+b.dataset.run));
$('skip').onclick=()=>play(+document.querySelector('[data-run][aria-pressed=true]').dataset.run,true);
play(0,true);
