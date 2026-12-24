import {createContactDraft} from '../src/data/contact.js';

const RECIPIENT='vkc80905@gmail.com';
const MAX_BYTES=8192;
const RATE_SCRIPT=`local m=redis.call('INCR',KEYS[1]); if m==1 then redis.call('EXPIRE',KEYS[1],60) end
local d=redis.call('INCR',KEYS[2]); if d==1 then redis.call('EXPIRE',KEYS[2],86400) end
if m>5 or d>30 then return 0 end return 1`;

function settings(env){
 const {CONTACT_MAIL_API_KEY:key,CONTACT_FROM:from,CONTACT_ALLOWED_ORIGIN:origin,CONTACT_RATE_LIMIT_URL:rateUrl,CONTACT_RATE_LIMIT_TOKEN:rateToken}=env;
 if(!key||!from||!origin||!rateUrl||!rateToken||/[\r\n]/.test(from))return null;
 try{
   const allowed=new URL(origin),rate=new URL(rateUrl);
   if(allowed.protocol!=='https:'||allowed.origin!==origin||rate.protocol!=='https:'||!rate.hostname.endsWith('.upstash.io')||rate.username||rate.password||rate.search||rate.hash||!['','/'].includes(rate.pathname))return null;
   return {key,from,origin,rateUrl:rate.origin,rateToken};
 }catch{return null}
}
function response(res,status,data){res.status(status).json(data);}
export function makeContactHandler({env=process.env,fetcher=fetch}={}){
 return async function handler(req,res){
   res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
   const cfg=settings(env);
   if(req.method==='GET') return response(res,200,{enabled:!!cfg});
   if(req.method!=='POST'){res.setHeader('Allow','GET, POST');return response(res,405,{error:'Method not allowed'});}
   if(!cfg)return response(res,503,{error:'Direct delivery is not configured. Use the email draft instead.'});
   if(req.headers.origin!==cfg.origin)return response(res,403,{error:'Invalid request origin'});
   if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return response(res,415,{error:'JSON required'});
   try{
     if(Number(req.headers['content-length']||0)>MAX_BYTES)return response(res,413,{error:'Message too large'});
     const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
     if(!body||Array.isArray(body)||typeof body!=='object'||Buffer.byteLength(JSON.stringify(body))>MAX_BYTES)return response(res,400,{error:'Invalid message'});
     if(body.website)return response(res,400,{error:'Invalid message'});
     const draft=createContactDraft(body,RECIPIENT);
     const subject=body.subject.trim(),replyTo=body.email.trim();
     const rate=await fetcher(cfg.rateUrl,{method:'POST',headers:{Authorization:`Bearer ${cfg.rateToken}`,'Content-Type':'application/json'},body:JSON.stringify(['EVAL',RATE_SCRIPT,2,'vkc-portfolio:contact:minute','vkc-portfolio:contact:day']),signal:AbortSignal.timeout(5000)});
     if(!rate.ok)return response(res,503,{error:'Direct delivery is temporarily unavailable.'});
     const rateResult=await rate.json();
     if(rateResult.result!==1){
       if(rateResult.result===0)return response(res,429,{error:'Message limit reached. Please use email or LinkedIn.'});
       return response(res,503,{error:'Direct delivery is temporarily unavailable.'});
     }
     const sent=await fetcher('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${cfg.key}`,'Content-Type':'application/json'},body:JSON.stringify({from:cfg.from,to:[RECIPIENT],subject:`Portfolio enquiry: ${subject}`,reply_to:replyTo,text:draft.text}),signal:AbortSignal.timeout(8000)});
     if(!sent.ok)return response(res,502,{error:'Email provider did not accept the message. Please use the email draft.'});
     const accepted=await sent.json();
     if(typeof accepted.id!=='string'||!accepted.id)return response(res,502,{error:'Email acceptance could not be verified. Please use the email draft.'});
     return response(res,200,{accepted:true});
   }catch(e){if(e instanceof SyntaxError||e?.message==='Invalid contact details')return response(res,400,{error:'Please provide valid contact details.'});return response(res,503,{error:'Direct delivery is temporarily unavailable.'});}
 };
}
export default makeContactHandler();
