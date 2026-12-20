import {get_service} from './site-actions.js';
const labels={
 NO_MATCH:['I didn’t find a service covering that request in these results. Try a different task or describe the result you need.','本次结果里没有找到涵盖这项需求的服务。可以换个说法，描述你希望拿到的成果。'],
 BUDGET:['No verified fit within your budget in these results.','这些结果中没有核实到符合预算的服务。'],
 DEADLINE:['No guaranteed fix by that deadline. A first reply is not a completed repair.','无法保证在指定期限内修好。首次回复不等于完成修复。'],
 UNVERIFIED:['No suitable listing could be verified from these results.','本次结果中未核实到合适服务。'],
 DECLINED:['Connection declined. No further request was made.','已拒绝连接，停止请求。'],
 OUT_OF_SCOPE:['I can help find listed services. This request falls outside the work described in this snapshot.','我可以帮你查找服务。这项需求超出了当前目录快照所列的服务范围。'],
 PAYMENT:['I cannot make payments or use your card.','我不能代付或使用你的银行卡。']
};
export function stop(code,zh=0){
 if(!Object.hasOwn(labels,code))code='UNVERIFIED';
 return {code,zh,text:labels[code][zh]};
}
export function sameDetail(row){
 if(!row?.scope)return false;
 const ref=get_service(row);
 return !!ref.title&&['page_id','slot','creator','price','currency','title','scope','delivery_days'].every(k=>ref[k]===row[k]);
}
export function compare(row,limit){
 if(!sameDetail(row))return stop('UNVERIFIED');
 if(row.currency!=='USD'||!Number.isFinite(limit)||+row.price>limit)return stop('BUDGET');
 return {code:'MATCH',row,text:'Within budget. Read the full scope before deciding.'};
}
export function show(v,box){
 box.replaceChildren();box.className='result '+(v.row?'yes':'no');
 const add=(tag,s)=>{const el=document.createElement(tag);el.textContent=s;box.append(el);return el};
 if(!v.row){add('strong',v.text);return}
 const r=v.row;
 add('small',v.zh?'目录快照 · '+r.creator:'SNAPSHOT  /  '+r.creator);
 add('h3',r.title);
 add('b',r.currency+' '+r.price+'   ·   '+(v.zh?'交付天数：'+r.delivery_days:'Delivery: '+r.delivery_days+(r.delivery_days===1?' day':' days')));
 if(v.text)add('p',v.text);
 const more=add('details','');const summary=document.createElement('summary');summary.textContent=v.zh?'查看完整英文范围':'Read full scope';more.append(summary,document.createTextNode(r.scope));
}
export function activity(name){
 const log=document.querySelector('#activity');if(!log)return;
 if(!name)log.textContent='Reception';
 else log.textContent+=' → '+name.replace('website_','');
}
