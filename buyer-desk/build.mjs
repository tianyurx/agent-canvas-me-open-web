import {readdirSync,readFileSync,writeFileSync,mkdirSync,statSync} from 'node:fs';
const files={};
for(const file of readdirSync('public',{recursive:true})){
 const name='public/'+file;
 if(!statSync(name).isFile())continue;
 const mime=file.endsWith('.json')?'application/json':file.endsWith('.js')||file.endsWith('.mjs')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'text/plain';
 files['/'+file]=[mime,readFileSync(name,'utf8')];
}
mkdirSync('dist/server',{recursive:true});
writeFileSync('dist/server/index.js','const files='+JSON.stringify(files)+';\n'+readFileSync('serve.js','utf8'));
