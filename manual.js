import {search_services,get_service} from './site-actions.js';
import {evaluateFit,show} from './catalog-ui.js';
const $=s=>document.querySelector(s),form=$('#compare'),budget=$('#limit');
function run(){
 const task=$('#task').value,q=task+' $'+budget.value;
 const rows=search_services({query:task}).services.map(get_service).sort((a,b)=>a.price-b.price);
 const candidate=rows[0];
 const v=evaluateFit(candidate?'MATCH: '+candidate.page_id:'NO_MATCH',{prompt:q,details:new Map(rows.map(r=>[r.page_id,r]))});
 show(v,$('#answer'));
 $('#steps').textContent=rows.length+' found   /   '+rows.length+' checked   /   '+(v.row?1:0)+' shown';
}
form.onsubmit=e=>{e.preventDefault();run()};
form.onchange=run;
document.querySelectorAll('[data-limit]').forEach(el=>el.onclick=()=>{budget.value=el.dataset.limit;run()});
run();
