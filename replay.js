import {runs} from './runs.js';
import {verify,evidence,flow} from './proof.js';
const $=id=>document.getElementById(id);
let timer;
function play(index,instant=false){
 clearInterval(timer);
 const run=runs[index],id=run.row.creator.toLowerCase(),row={...run.row,page_id:id,slot:0};
 const box=$('receipt'), labels=[run.calls.includes('me_search')?'Partner accepted':'Task received','search_services','get_service','Checking quote'];
 const v=verify('MATCH: '+run.quote,{replay:true,prompt:run.prompt,details:new Map([[id,row]])});
 $('question').textContent=run.prompt;
 $('source').textContent=run.model+' · '+run.calls.map(s=>s.replace('website_','')).join(' / ');
 document.querySelectorAll('[data-run]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.run===index)));
 let i=instant?3:0;
 function tick(){
  box.className='result';box.replaceChildren();
  if(i<3){
   box.textContent=['Reception passed the public request to Finder.','Finder searched the sample listings.','Finder read the full scope from '+row.creator+'.'][i];
  }else{
   clearInterval(timer);labels[3]=v.quote?'Quote verified':'Match blocked';
   evidence(box,v);
   if(!v.quote){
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
  flow($('replay-flow'),i,labels.map((s,j)=>j<=i?s:''),i===3&&!v.quote);
  i++;
 }
 tick();if(!instant)timer=setInterval(tick,1250);
}
document.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>play(+b.dataset.run));
$('skip').onclick=()=>play(+document.querySelector('[data-run][aria-pressed=true]').dataset.run,true);
play(0,true);
