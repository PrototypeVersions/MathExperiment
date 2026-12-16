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
if(!existsSync(resolve(root,'social-preview-discovery-v3.png')))errors.push('Missing social preview');
const canonicalBase='https://prototypeversions.github.io/MathExperiment/';
const expectedSitemap=new Set();
for(const path of pages){
 const html=readFileSync(path,'utf8');
 const rel=relative(root,path).replaceAll('\\','/');
 const canonical=canonicalBase+rel.replace(/index\.html$/,'');
 expectedSitemap.add(canonical);
 if(!html.includes('<link rel="canonical" href="'+canonical+'">'))errors.push(rel+': wrong canonical URL');
 if(!html.includes('<meta property="og:url" content="'+canonical+'">'))errors.push(rel+': wrong Open Graph URL');
 if(!html.includes('<meta property="og:image" content="'+canonicalBase+'social-preview-discovery-v3.png">')||!html.includes('<meta name="twitter:image" content="'+canonicalBase+'social-preview-discovery-v3.png">'))errors.push(rel+': wrong social preview URL');
 if(/MathExperimentPublic|MathExperimentResearch|MathExperimentArchive|\/research-work\//.test(html))errors.push(rel+': obsolete or internal repository reference');
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const target=m[1];
  if(/^(?:https?:|mailto:|data:|#)/i.test(target))continue;
  const local=target.split(/[?#]/)[0];if(!local)continue;
  let dest=resolve(dirname(path),local);
  if(existsSync(dest)&&statSync(dest).isDirectory())dest=resolve(dest,'index.html');
  if(!existsSync(dest))errors.push(relative(root,path)+' → '+target);
 }
}
const sitemap=readFileSync(resolve(root,'sitemap.xml'),'utf8');
const listed=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
if(listed.length!==expectedSitemap.size||new Set(listed).size!==expectedSitemap.size||listed.some(x=>!expectedSitemap.has(x)))errors.push('sitemap URLs differ from generated pages');
if(!readFileSync(resolve(root,'robots.txt'),'utf8').includes('Sitemap: '+canonicalBase+'sitemap.xml'))errors.push('robots.txt: wrong sitemap');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log('Checked '+pages.length+' HTML pages, project associations, and local links.');
