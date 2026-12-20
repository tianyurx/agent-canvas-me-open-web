import {cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
for(const name of ['LICENSE','runtime','catalog.js','catalog-ui.js','assistant.css','design.css','guard.js','proof.js','relevance.js','site-actions.js']){
 cpSync('../'+name,'public/'+name,{recursive:true});
}
await import('./build.mjs');
