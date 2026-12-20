import {registerRemoteActions} from './runtime/action-transport.js';
import {evaluateFit,show} from './catalog-ui.js';
const base=Object.keys((await (await fetch('./visitor.network.json')).json()).link_labels||{})[0]?.replace(/me_search$/,'');
const $=id=>document.getElementById(id),box=$('receipt');
$('source').textContent=base;
function log(n,label){
 const list=$('network');if(n===0)list.replaceChildren();
 const li=document.createElement('li');li.className='done';li.textContent=label;list.append(li);
}
$('deny').onclick=()=>{
 box.textContent='Declined. No request sent for this choice.';log(0,'Declined locally');
};
$('allow').onclick=async()=>{
 $('allow').disabled=$('deny').disabled=true;
 log(0,'Consent granted');box.textContent='Reading the remote manifest…';
 try{
  const m=await (await fetch(base+'agent-manifest.json',{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(8000)})).json();
  if(!m.networks?.some(n=>n.name==='me_search')||m.actions?.bridge!=='./bridge/action-bridge.html')throw Error();
  const read=new Map();
  await registerRemoteActions({entries:new Map(),discoveryIssues:[],register(scope,d,execute){
   if(d.effect==='read'&&d.availability==='bridge'&&['search_services','get_service'].includes(d.name))read.set(d.name,execute);
   return d.name;
  }},{base,network:'me_search'},m);
  log(1,'Bridge connected');
  const call=(name,args)=>read.get(name)(args,{requestId:crypto.randomUUID(),signal:AbortSignal.timeout(12000)});
  const {services}=await call('search_services',{query:'ChatGPT MCP connection'});
  log(2,'search_services');
  const {page_id,slot}=services[0],detail=await call('get_service',{page_id,slot});
  if(detail.page_id!==page_id||slot!==detail.slot)throw Error();
  log(3,'get_service');
  show(evaluateFit('MATCH: '+page_id,{prompt:'ChatGPT MCP connection $35',details:new Map([[page_id,detail]])}),box);
 }catch{box.textContent='Could not verify a remote listing. No local fallback was used.'}
 finally{$('allow').disabled=$('deny').disabled=false}
};
