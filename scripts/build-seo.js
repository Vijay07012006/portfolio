import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {SEO_PATHS,pageMetadata,SITE_ORIGIN} from '../src/data/seo.js';
const html=readFileSync('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
for(const route of SEO_PATHS){
 const meta=pageMetadata(route);
 const dest=route==='/'?'dist/index.html':join('dist',`${route.slice(1)}.html`);
 const tagged=(route==='/'||route==='/about'?html:html.replace(/<link rel="preload" as="image" href="\/assets\/vijay-profile.webp" fetchpriority="high"\s*\/?>(?:\r?\n)?/,'')).replace(/<title>[^<]*<\/title>/,`<title>${esc(meta.title)}</title>`)
 .replace(/(<meta name="description" content=")[^"]*(")/,`$1${esc(meta.description)}$2`)
 .replace(/(<meta property="og:title" content=")[^"]*(")/,`$1${esc(meta.title)}$2`)
 .replace(/(<meta property="og:description" content=")[^"]*(")/,`$1${esc(meta.description)}$2`)
 .replace(/(<meta property="og:image" content=")[^"]*(")/,`$1${esc(meta.image)}$2`)
 .replace(/(<meta property="og:url" content=")[^"]*(")/,`$1${esc(meta.canonical)}$2`)
 .replace(/(<link rel="canonical" href=")[^"]*(")/,`$1${esc(meta.canonical)}$2`);
 mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,tagged);
}
const sitemap=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SEO_PATHS.map(p=>`  <url><loc>${esc(SITE_ORIGIN+p)}</loc></url>`).join('\n')}\n</urlset>\n`;
writeFileSync('dist/sitemap.xml',sitemap);
console.log(`Generated distinct page metadata and sitemap for ${SEO_PATHS.length} public routes.`);
