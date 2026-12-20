// A conservative policy for this three-listing snapshot. Search is a candidate
// generator only. A recommendation needs both a supported task and evidence.
const mcp=/(?:^|[^a-z0-9])mcp(?![a-z0-9])|model context protocol/i;
const client=/chatgpt|claude|codex/i;
const setup=/setup|set up|install|configur|sign[ -]?in|hooks?|plugins?|connector|配置|安装|登录|插件/i;
const publishing=/listing|list my|publish|registry|glama|discoverability|tool descriptions?|上架|收录|发布|工具说明/i;
const failure=/connect|troubleshoot|debug|unreachable|cannot reach|can't reach|won.t load|not load|not working|stuck|fails?\b|failed|error|broken|failure|排查|连接|连不上|加载|报错|故障|失败|无法访问/i;
const deadline=/today|guarantee|by tonight|within .{0,12}hours|same.day|今天|小时|保证/i;
export function supportsTask(id,input){
 const q=input.normalize('NFKC');
 if(/(?:unrelated to|nothing to do with|not (?:an? )?|without )(?:mcp|chatgpt|codex|claude)|(?:不是|无关|不涉及)\s*(?:MCP|ChatGPT|Codex|Claude)/i.test(q))return false;
 const context=mcp.test(q), app=client.test(q);
 if(!context&&!app)return false;
 if(publishing.test(q))return id==='beacon'&&context;
 if(id==='hatch')return /claude code|codex/i.test(q)&&(setup.test(q)||failure.test(q));
 if(id!=='rescue'||!failure.test(q))return false;
 // A generic failure ("broken") must be tied to a supported workflow.
 return /(?:mcp|chatgpt|codex|claude)(?:['’]s)?[\s-]*(?:server|connection|integration|workflow|workflows|tool|connector|is broken|is stuck|fails|won.t load|cannot connect|can't connect|error|troubleshoot|服务|连接|连不上|工作流|报错|故障|无法|加载|失败)/i.test(q)
  || /(?:connect(?:ing)? (?:to |with )?|troubleshoot(?:ing)? |debug(?:ging)? |broken |排查\s*|连接\s*)(?:my |the |a |an )?(?:chatgpt|mcp|codex|claude)/i.test(q)
  || (context&&app&&/connect|reach|load|连接|连不上|加载/i.test(q));
}
export function supportsQuote(row,prompt,quote){
 if(!supportsTask(row.page_id,prompt))return false;
 const sentences=row.scope.split(/(?<=[.!?])\s+/);
 const index=sentences.indexOf(quote);
 switch(row.page_id){
  case 'rescue':
   return index===0&&/MCP server/.test(quote) ||
     index===2&&/first within/.test(quote)&&(deadline.test(prompt)||/reply|response|answers|回复|答复/i.test(prompt));
  case 'hatch':return index===1&&/10 answers/.test(quote);
  case 'beacon':return index===1&&/MCP Registry/.test(quote);
  default:return false;
 }
}
