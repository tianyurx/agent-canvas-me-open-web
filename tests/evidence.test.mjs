import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verify,parseDecision} from '../proof.js';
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
 assert.equal(result.code,['UNVERIFIED','DEADLINE','MATCH'][index]);
 if(index===0)assert.equal(result.blocked,true);
 else assert.equal(result.quote,r.quote);
});
const row=catalog[0],ok=match(row);
for(const field of ['scope','creator','title','price','currency','delivery_days','page_id','slot']){
 test('Reject modified '+field,()=>assert.equal(verify(ok,contexts([{...row,[field]:'tamper'}])).code,'UNVERIFIED'));
}
for(const [name,change] of Object.entries({truncated:{quote:row.scope.slice(0,-2)},invented:{quote:'Guaranteed.'},absent:{slot:200},noReason:{reason:''},extraPrice:{reason:'I can do this for $9.'}})){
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
