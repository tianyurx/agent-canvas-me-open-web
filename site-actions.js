import {catalog} from './catalog.js';
const tokenize=s=>[...new Set(s.normalize('NFKC').toLowerCase().match(/[a-z0-9]+|[\p{Script=Han}]+/gu)||[])];
const index=catalog.map(row=>({row,title:new Set(tokenize(row.title+' '+row.creator)),scope:new Set(tokenize(row.scope))}));
const weight=new Map();
for(const {title,scope} of index)for(const t of new Set([...title,...scope]))weight.set(t,1+(weight.get(t)||0));
// Query expansion uses only terms already present in the buyer's request
// and in this snapshot, ordered by inverse document frequency.
export function expand(query,prompt,client=''){
 const priority=tokenize(client).filter(t=>tokenize(prompt).includes(t));
 if(priority.length)query=Array.from('"'+priority.join(' ')+'" '+query).slice(0,80).join('');
 const extra=tokenize(prompt).filter(t=>t.length>2&&weight.has(t)&&!tokenize(query).includes(t))
  .sort((a,b)=>weight.get(a)-weight.get(b)).slice(0,3);
 const full=[query,...extra].join(' ');
 return Array.from(full).length<=80?full:query;
}
export function search_services({query}){
 if(typeof query!=='string'||Array.from(query).length>80)return {services:[]};
 const terms=tokenize(query);
 const priority=tokenize(query.match(/^"([^"]+)"/)?.[1]||'');
 const scored=index.map(({row,title,scope})=>{
  const score=terms.reduce((n,t)=>n+(priority.includes(t)?10:1)*(title.has(t)?2:scope.has(t)?1:0)*Math.log(1+index.length/(weight.get(t)||1))**2,0);
  return {row,score};
 });
 const services=scored.filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(({row:{scope,...fields}})=>fields);
 return {services};
}
export function get_service({page_id,slot}){
 const row=catalog.find(r=>r.page_id===page_id&&r.slot===slot);
 return row?.scope?{...row}:{ok:false,reason:'No verified detail in this snapshot'};
}
export function registerActions(actions,bridge=false){
 for(const [name,execute,description,properties] of [
 ['search_services',search_services,'Search the public service snapshot using concise English keywords. Returns up to three candidates.',{query:{type:'string',maxLength:80}}],
 ['get_service',get_service,'Read complete scope before recommending a returned service.',{page_id:{type:'string'},slot:{type:'integer'}}]
 ])actions.register({name,description,effect:'read',execute,inputSchema:{type:'object',properties,required:Object.keys(properties),additionalProperties:false},...(bridge?{availability:'bridge',callerOrigins:['*']}:{})});
}
