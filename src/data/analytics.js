import {SEO_PATHS,SITE_ORIGIN} from './seo.js';
// Only known public routes, with no query values, hashes or custom user events.
export function filterAnalyticsEvent(event){
 try{
  const url=new URL(event.url,SITE_ORIGIN);
  if(event.type!=='pageview'||url.origin!==SITE_ORIGIN||!SEO_PATHS.includes(url.pathname))return null;
  url.search='';url.hash='';
  return {type:'pageview',url:url.toString()};
 }catch{return null;}
}
