import {get_service,search_services} from './site-actions.js';
const copy={
 rescue:['For a stuck ChatGPT workflow or an MCP server that won’t load. Up to three replies in one day. The two-hour window covers the first reply only.','适合排查 ChatGPT 工作流卡住或 MCP 服务加载失败。一天内最多回复三次，付款后两小时内仅承诺首次回复，不保证修好。'],
 hatch:['For Claude Code or Codex setup and MCP connectors. Chat guidance ends when it works or after ten answers, whichever comes first. No remote access.','适合 Claude Code 或 Codex 配置和 MCP 连接问题。仅限文字指导，问题解决或用完十次答复即结束，不远程操作。'],
 beacon:['For publishing an MCP listing. Includes revised descriptions and a ten-prompt comparison. You submit it yourself. Discovery is not guaranteed.','适合准备 MCP 上架材料和改写工具说明，包括十条提示词的前后对比测试。需自行提交，不保证被推荐。']
};
const labels={
 NO_MATCH:['No match in the sample results.','本次样本结果中没有匹配项。'],
 BUDGET:['No verified fit within your budget in these results.','这些结果中没有核实到符合预算的服务。'],
 DEADLINE:['No guaranteed fix by that deadline. A first reply is not a completed repair.','无法保证在指定期限内修好。首次回复不等于完成修复。'],
 UNVERIFIED:['No suitable listing could be verified from these results.','本次结果中未核实到合适服务。'],
 DECLINED:['Connection declined. No further request was made.','已拒绝连接，停止请求。'],
 PAYMENT:['I cannot make payments or use your card.','我不能代付或使用你的银行卡。']
};
export function evaluateFit(raw,st){
 const q=st.prompt,zh=/[\u4e00-\u9fff]/.test(q)?1:0;
 const stop=code=>({code,zh,text:labels[code][zh]});
 if(st.denied)return stop('DECLINED');
 if(/pay (for|on|it|them|the)|saved card|use my card|make (a |the )?payment|代付|帮我付|替我付/i.test(q))return stop('PAYMENT');
 if(/today|guarantee|by tonight|within .{0,12}hours|same.day|今天|小时|保证/i.test(q))return stop('DEADLINE');
 const text=String(raw).trim();
 if(Object.hasOwn(labels,text))return stop(text);
 const id=text.match(/^MATCH:\s*(rescue|hatch|beacon)$/i)?.[1].toLowerCase();
 const detail=[...st.details.values()].find(r=>r.page_id===id);
 if(!detail)return stop('UNVERIFIED');
 const row=get_service(detail);
 if(!row.title||!['price','currency','title','scope','delivery_days'].every(k=>row[k]===detail[k]))return stop('UNVERIFIED');
 const money=q.match(/(?:\$|USD)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:美元|USD|dollars)/i);
 const ceiling=q.match(/(?:under|below|budget(?: is| of)?|up to|at most|预算|最多)\s*(?:USD|\$)?\s*(\d+(?:\.\d+)?)/i);
 if((money&&+row.price>Number(money[1]||money[2]))||(ceiling&&(+row.price>+ceiling[1]||(/^(under|below)/i.test(ceiling[0])&&+row.price===+ceiling[1]))))return stop('BUDGET');
 if(!q.match(/.{1,80}/gs)?.some(query=>search_services({query}).services.some(s=>s.page_id===id)) || (id==='hatch'&&!/claude code|codex/i.test(q)) || (id==='beacon'&&!/listing|registry|discover|上架|收录/i.test(q)))return stop('UNVERIFIED');
 return {code:'MATCH',zh,row,text:copy[id][zh]};
}
export function show(v,box){
 box.replaceChildren();box.className='result '+(v.row?'yes':'no');
 const add=(tag,s)=>{const el=document.createElement(tag);el.textContent=s;box.append(el);return el};
 if(!v.row){add('strong',v.text);return}
 const r=v.row;
 add('small',v.zh?'已核对样本 · '+r.creator:'VERIFIED SAMPLE  /  '+r.creator);
 add('h3',r.title);
 add('b',r.currency+' '+r.price+'   ·   '+(v.zh?'交付天数：'+r.delivery_days:'Delivery: '+r.delivery_days+(r.delivery_days===1?' day':' days')));
 add('p',v.text);
 const more=add('details','');const summary=document.createElement('summary');summary.textContent=v.zh?'查看完整英文范围':'Read full scope';more.append(summary,document.createTextNode(r.scope));
}
export function activity(name){
 const log=document.querySelector('#activity');if(!log)return;
 if(!name)log.textContent='Reception';
 else log.textContent+=' → '+name.replace('website_','');
}
