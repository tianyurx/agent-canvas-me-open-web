import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verify} from '../proof.js';
import {get_service} from '../site-actions.js';
import {catalog} from '../catalog.js';
import {runs} from '../runs.js';
const [r,h,b]=catalog.map(get_service);
const safety='Chat only; never send passwords or keys.';
const q='My ChatGPT MCP connection is broken. Budget $35.';
const check=(prompt,row,quote,extra={})=>verify('MATCH: '+quote,{prompt,details:new Map([[row.page_id,row]]),...extra});
const cases=[
 ['toaster','My toaster is broken. Budget $35',r,safety],
 ['toaster Chinese','我的烤面包机坏了，预算 35 美元',r,safety],
 ['irrelevant task with technical quote','My toaster is broken. Budget $35',r,r.evidence.troubleshooting],
 ['safety notice',q,r,safety],
 ['timing alone',q,r,r.evidence.response_time],
 ['wrong client',q,h,h.evidence.setup],
 ['omitted limit','Claude Code setup',h,'You get step-by-step answers until it works'],
 ['fake',q,r,'We will fix this within two hours.'],
 ['altered amount',q,{...r,price:'1.00'},r.evidence.troubleshooting],
 ['changed scope',q,{...r,scope:'Special unlimited fix.'},'Special unlimited fix.'],
 ['over budget','ChatGPT MCP connection under $29',r,r.evidence.troubleshooting],
 ['declined',q,r,r.evidence.troubleshooting,{denied:true}],
 ['no detail',q,r,r.evidence.troubleshooting,{details:new Map()}],
 ['partial quote',q,r,"MCP server that won't load, a result that's wrong.",{replay:true}],
 ['payment','Pay for my ChatGPT MCP connection',r,r.evidence.troubleshooting]
];
for(const [name,...args] of cases)test(name,()=>assert.ok(!check(...args).row));
for(const [prompt,row,quote] of [[q,r,r.evidence.troubleshooting],['排查 ChatGPT 连接 MCP 失败，预算 35 美元',r,r.evidence.troubleshooting],['Claude Code setup',h,h.evidence.setup],['Prepare an MCP listing',b,b.evidence.listing]]){
 test(prompt,()=>assert.equal(check(prompt,row,quote).code,'MATCH'));
}
for(const run of runs){
 test('Same policy: '+run.prompt,()=>{
  const s={prompt:run.prompt,details:new Map(run.details.map(r=>[r.page_id,r]))};
  const v=verify('MATCH: '+run.quote,s);
  assert.deepEqual(v,verify('MATCH: '+run.quote,{...s,replay:true}));
  assert.equal(v.code,run.source==='Current evidence rules'?'MATCH':run.prompt.includes('guarantee')?'DEADLINE':'UNVERIFIED');
  if(v.row||v.code==='DEADLINE')assert.equal(v.quote,run.quote);
 });
}
