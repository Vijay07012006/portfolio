import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeContactHandler} from '../api/contact.js';

const env={CONTACT_MAIL_API_KEY:'unit-test-only',CONTACT_FROM:'Portfolio <sender@example.com>',CONTACT_ALLOWED_ORIGIN:'https://example.com',CONTACT_RATE_LIMIT_URL:'https://test.upstash.io',CONTACT_RATE_LIMIT_TOKEN:'unit-test-only'};
const valid={method:'POST',headers:{origin:'https://example.com','content-type':'application/json'},body:{name:'Demo user',email:'demo@example.com',subject:'Request',message:'Hello'}};
const invoke=async(handler,req)=>{let status,body;const res={setHeader(){},status(x){status=x;return this},json(x){body=x}};await handler(req,res);return {status,body};};
test('unconfigured endpoint does not claim delivery or call provider',async()=>{
 let called=false;const h=makeContactHandler({env:{},fetcher:async()=>{called=true;throw Error()}});
 assert.deepEqual(await invoke(h,{method:'GET',headers:{}}),{status:200,body:{enabled:false}});
 assert.equal((await invoke(h,valid)).status,503);assert.equal(called,false);
});
test('server validates origin, content type, injection, bounds and honeypot before provider',async()=>{
 let calls=0;const h=makeContactHandler({env,fetcher:async()=>{calls++;throw Error()}});
 assert.equal((await invoke(h,{...valid,headers:{...valid.headers,origin:'https://wrong.example'}})).status,403);
 assert.equal((await invoke(h,{...valid,headers:{...valid.headers,'content-type':'text/plain'}})).status,415);
 assert.equal((await invoke(h,{...valid,body:{...valid.body,subject:'x\r\nBcc:'}})).status,400);
 assert.equal((await invoke(h,{...valid,body:{...valid.body,website:'bot'}})).status,400);
 assert.equal(calls,0);
});
test('rate limit fail closed; never contacts mail provider when exhausted',async()=>{
 let calls=0;const h=makeContactHandler({env,fetcher:async()=>{calls++;return {ok:true,json:async()=>({result:0})}}});
 assert.equal((await invoke(h,valid)).status,429);assert.equal(calls,1);
});
test('acceptance requires provider ID and fixed recipient',async()=>{
 let calls=[];const h=makeContactHandler({env,fetcher:async(url,opts)=>{calls.push({url,body:JSON.parse(opts.body)});return {ok:true,json:async()=>calls.length===1?{result:1}:{id:'synthetic-provider-id'}}}});
 assert.deepEqual(await invoke(h,valid),{status:200,body:{accepted:true}});assert.equal(calls.length,2);assert.equal(calls[1].body.reply_to,'demo@example.com');assert.equal(calls[1].body.to.length,1);
});
