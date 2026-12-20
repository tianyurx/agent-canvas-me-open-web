import {test} from 'node:test';
import assert from 'node:assert/strict';
import {alternative,verify,parseDecision} from '../proof.js';
import {catalog,captured} from '../catalog.js';
import {get_service,search_services} from '../site-actions.js';
import {runs} from '../runs.js';
const key=r=>JSON.stringify([r.page_id,r.slot]);
const contexts=rows=>({prompt:'Help with this task',details:new Map(rows.map(r=>[key(r),r]))});
const match=r=>({code:'MATCH',page_id:r.page_id,slot:r.slot,quote:r.scope,client:'',reason:'The cited work covers this request.'});
test('dated catalog, unique references',()=>{
 assert.match(captured,/^\d{4}-\d{2}-\d{2}$/);
 assert.equal(catalog.length,26);
 assert.equal(new Set(catalog.map(key)).size,catalog.length);
});
for(const row of catalog)test('Unabridged detail '+key(row),()=>{
 const detail=get_service(row);
 assert.deepEqual(detail,row);
 assert.ok(detail.scope.length>0);
 assert.equal(verify(match(row),contexts([detail])).code,'MATCH');
});
for(const [index,r] of runs.entries())test('Replay with production verifier '+index,()=>{
 const result=verify(r.decision,{...contexts(r.details),prompt:r.prompt});
 assert.equal(result.code,['UNVERIFIED','DEADLINE'][index]??'MATCH');
 if(index===0)assert.equal(result.blocked,true);
 else assert.equal(result.quote,r.quote);
});
const row=catalog[0],ok=match(row);
for(const field of ['scope','creator','title','price','currency','delivery_days','page_id','slot']){
 test('Reject modified '+field,()=>assert.equal(verify(ok,contexts([{...row,[field]:'tamper'}])).code,'UNVERIFIED'));
}
for(const [name,change] of Object.entries({truncated:{quote:row.scope.slice(0,-2)},invented:{quote:'Guaranteed.'},absent:{slot:200}})){
 test(name,()=>assert.equal(verify({...ok,...change},contexts([row])).code,'UNVERIFIED'));
}
test('No unverified recommendations',()=>assert.equal(verify(ok,contexts([])).code,'UNVERIFIED'));
test('Check amount',()=>assert.equal(verify(ok,{...contexts([row]),prompt:'My budget is $1'}).code,'BUDGET'));
test('Consent',()=>assert.equal(verify(ok,{...contexts([row]),denied:true}).code,'DECLINED'));
test('Search bounds',()=>{
 for(const q of ['x'.repeat(81),' ',null])assert.equal(search_services({query:q}).services.length,0);
 for(const q of ['MCP','resume','Zapier'])assert.ok(search_services({query:q}).services.length<=3);
});
test('Reject malformed outputs',()=>assert.equal(verify(parseDecision('MATCH'),contexts([row])).code,'UNVERIFIED'));
test('Require a product assessment',()=>assert.equal(verify({...ok,client:null},contexts([row])).code,'UNVERIFIED'));
test('Do not accept unlisted products',()=>assert.equal(verify({...ok,client:'UnlistedProduct'},contexts([row])).code,'NO_MATCH'));
test('Require evidence for the client identified before lookup even if the reviewer omits it',()=>{
 assert.equal(verify({...ok,client:'AnotherUnlistedClient'},contexts([row])).code,'NO_MATCH');
});

test('Do not render model additions to the verified scope',()=>{
 const result=verify({...ok,reason:'Extra troubleshooting for $9.'},contexts([row]));
 assert.equal(result.sentence,row.scope);
 assert.doesNotMatch(result.text,/Extra troubleshooting|\$9/);
});
test('A complete sentence from a different offer by the same creator fails',()=>{
 const a=catalog.find(r=>catalog.some(o=>o.page_id===r.page_id&&o.slot!==r.slot));
 const b=catalog.find(o=>o.page_id===a.page_id&&o.slot!==a.slot);
 assert.equal(verify({...match(a),quote:b.scope},contexts([a,b])).code,'UNVERIFIED');
});
test('Compare distinct same-price offers and highlight migration, not setup',()=>{
 const r=runs[3];
 assert.equal(r.details.length,2);
 assert.equal(r.details[0].price,r.details[1].price);
 assert.match(r.quote,/migrated to an importable n8n workflow/);
});
test('Directory materials include both the deliverable and buyer responsibility',()=>{
 const r=runs[4],result=verify(r.decision,{...contexts(r.details),prompt:r.prompt});
 assert.match(result.quote,/ready entries/);
 assert.match(result.sentence,/You submit. Not a guarantee/);
});

test('Keep an affordable alternative even when the first two hits exceed the limit',()=>{
 const options=['60','80','20'].map((price,slot)=>({page_id:'example',slot,currency:'USD',price}));
 assert.equal(alternative(options,options[0],'$35'),options[2]);
 assert.equal(alternative(options,options[2],'$90'),options[0]);
 assert.equal(alternative(options.slice(0,1),options[0],'$90'),undefined);
});

import {refusalCode} from '../proof.js';
import {stop} from '../catalog-ui.js';
for(const zh of [0,1]){
 test('Payment wording only for payment refusals, locale '+zh,()=>{
  for(const code of ['NO_MATCH','OUT_OF_SCOPE','DEADLINE','UNVERIFIED','BUDGET','DECLINED'])
   assert.doesNotMatch(stop(code,zh).text,/pay|card|支付|代付|银行卡/i);
  assert.match(stop('PAYMENT',zh).text,/payments|代付/);
  assert.notEqual(stop('NO_MATCH',zh).text,stop('UNVERIFIED',zh).text);
 });
}
test('Only allow a refusal from the clarification step',()=>{
 for(const code of ['NO_MATCH','PAYMENT','OUT_OF_SCOPE','BUDGET','DEADLINE'])
  assert.equal(refusalCode(JSON.stringify({code})),code);
 for(const input of ['{"code":"MATCH"}','ACCEPT','DECLINED','made up','{}'])
  assert.equal(refusalCode(input),'UNVERIFIED');
});
import {afterSearch} from '../proof.js';
test('A completed search cannot become a payment warning',()=>{
 assert.equal(afterSearch('UNVERIFIED'),'NO_MATCH');
 assert.equal(afterSearch('PAYMENT'),'NO_MATCH');
 assert.equal(afterSearch('DEADLINE'),'DEADLINE');
});
