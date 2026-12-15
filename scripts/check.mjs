import {readFileSync,readdirSync,existsSync,statSync} from 'node:fs';
import {resolve,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const data=JSON.parse(readFileSync(resolve(root,'data/research.json'),'utf8'));
const projects=new Set(data.projects.map(p=>p.slug));
for(const items of [data.projects,data.papers,data.journal]){
 const seen=new Set();for(const x of items){if(!/^[a-z0-9-]+$/.test(x.slug)||seen.has(x.slug))throw Error('Invalid or duplicate slug: '+x.slug);seen.add(x.slug);if(x.project&&!projects.has(x.project))throw Error('Unknown project: '+x.project);}
}
function walk(dir){
 return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.name.startsWith('.')?[]:e.isDirectory()?walk(resolve(dir,e.name)):e.name.endsWith('.html')?[resolve(dir,e.name)]:[]);
}
const errors=[];const pages=walk(root);
for(const path of pages){
 const html=readFileSync(path,'utf8');
 if(!html.includes('<link rel="canonical"'))errors.push(relative(root,path)+': missing canonical');
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=m[1];
  if(/^(?:https?:|mailto:|data:|#)/i.test(target))continue;
  const local=target.split(/[?#]/)[0];if(!local)continue;
  let dest=resolve(dirname(path),local);
  if(existsSync(dest)&&statSync(dest).isDirectory())dest=resolve(dest,'index.html');
  if(!existsSync(dest))errors.push(relative(root,path)+' → '+target);
 }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Checked '+pages.length+' HTML pages, project associations, and local links.');
