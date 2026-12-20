const shared=new Set(['/links.json','/agent-manifest.json','/visitor.network.json','/.well-known/nsdeploy-agent.json','/.well-known/nsdeploy.json']);
export default {
 fetch(request){
  const route=new URL(request.url).pathname;
  const file=files[route==='/'?'/index.html':route];
  if(!file)return new Response('Not found',{status:404});
  const headers={'Content-Type':file[0]+'; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
  if(shared.has(route))headers['Access-Control-Allow-Origin']='*';
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405});
  return new Response(request.method==='HEAD'?null:file[1],{headers});
 }
};
