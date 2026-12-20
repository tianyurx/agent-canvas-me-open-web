import {catalog,captured} from './catalog.js';
import {show,compare,stop} from './catalog-ui.js';
const $=id=>document.getElementById(id),task=$('task'),budget=$('limit');
$('snapshot').textContent=catalog.length+' LISTINGS · '+captured+' UTC';
function run(){
 const row=catalog[task.value];
 const v=row?compare(row,budget.valueAsNumber):stop('NO_MATCH');
 show(v,$('answer'));
 $('steps').textContent=task.length+' of '+catalog.length+' listings · price check only';
}
function browse(){
 const input=$('filter').value.trim().toLowerCase(),items=[];
 catalog.forEach((r,i)=>{
  if(input&&!(r.creator+' '+r.title).toLowerCase().includes(input))return;
  items.push(new Option(r.creator+' · '+r.title,i));
 });
 task.replaceChildren(...items);
 if(!input)task.value=String(catalog.findIndex(r=>r.title.toLowerCase().includes('first reply')));
 run();
}
$('filter').oninput=browse;
$('compare').onsubmit=e=>{e.preventDefault();run()};
task.onchange=budget.oninput=run;
document.querySelectorAll('[data-limit]').forEach(el=>el.onclick=()=>{budget.value=el.dataset.limit;run()});
browse();
