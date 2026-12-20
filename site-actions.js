import {catalog} from './catalog.js';
const topics={rescue:/chatgpt|stuck|trouble|load|error|broken|failure|fail|connect|debug|排查|连|报错/i,hatch:/claude|codex|install|setup|hook|config|plugin|配置|安装/i,beacon:/listing|registry|discover|description|glama|visibility|上架|收录|描述/i};
export function search_services({query}){
 if(typeof query!=='string'||!query.trim()||Array.from(query).length>80)return {services:[]};
 const matches=catalog.filter(r=>topics[r.page_id].test(query));
 const rows=matches.length?matches:/\bmcp\b/i.test(query)?catalog:[];
 return {services:rows.slice(0,3).map(({scope,...r})=>r)};
}
export function get_service({page_id,slot}){
 const row=catalog.find(r=>r.page_id===page_id&&r.slot===slot);
 if(!row)return {ok:false,reason:'Unknown sample'};
 const lines=row.scope.split(/(?<=[.!?])\s+/);
 const evidence=row.page_id==='rescue'?{troubleshooting:lines[0],response_time:lines[2]}:
   row.page_id==='hatch'?{setup:lines[1]}:{listing:lines[1]};
 return {...row,evidence};
}
export function registerActions(actions,bridge=false){
 for(const [name,execute,description,properties] of [
 ['search_services',search_services,'Search the three published MCP samples by public keywords.',{query:{type:'string',maxLength:80}}],
 ['get_service',get_service,'Read complete scope before recommending a returned service.',{page_id:{type:'string'},slot:{type:'integer'}}]
 ])actions.register({name,description,effect:'read',execute,inputSchema:{type:'object',properties,required:Object.keys(properties),additionalProperties:false},...(bridge?{availability:'bridge',callerOrigins:['*']}:{})});
}
