import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PROJECTS} from '../src/data/projects.js';
import {FEATURED} from '../src/data/featured.js';
import {createContactDraft} from '../src/data/contact.js';
import {existsSync,readFileSync} from 'node:fs';
import {PERSONAL_INFO,TIMELINE} from '../src/data/timeline.js';
test('all 27 original learning projects preserved; current projects included',()=>{
 assert.equal(PROJECTS.filter(p=>p.status==='Learning archive').length,27);
 assert.equal(PROJECTS.length,32);
 assert.equal(new Set(PROJECTS.map(p=>p.id)).size,PROJECTS.length);
 for(const id of ['slack-ai-agent','logiforge','workspace-hrms','enterprise-os'])assert.ok(PROJECTS.some(p=>p.id===id));
});
test('no placeholder URLs or private source links; all local project images exist',()=>{
 for(const p of PROJECTS){if(p.github)assert.match(p.github,/^https:\/\/github\.com\/Vijay07012006\/[A-Za-z0-9_.-]+$/); if(p.status.includes('Private')||p.id==='enterprise-os') assert.equal(p.github,undefined); for(const i of p.images||[])assert.ok(existsSync('public'+i.src));}
});
test('contact draft is local only and safely encodes header injection',()=>{
 const good={name:'Example',email:'test@example.com',subject:'Project & scope?',message:'Hello\n<test>'};
 const {url,text}=createContactDraft(good,'owner@example.com');
 assert.match(url,/^mailto:owner@example\.com\?subject=/); assert.ok(url.includes('%26'));assert.ok(text.includes('<test>'));
 assert.throws(()=>createContactDraft({...good,subject:'test\r\nBcc: someone'},'owner@example.com'));
 assert.throws(()=>createContactDraft({...good,email:'broken'},'owner@example.com'));
 assert.throws(()=>createContactDraft({...good,message:'a'.repeat(2001)},'owner@example.com'));
});
test('identity and status are consistent and public resume exists',()=>{
 assert.ok(TIMELINE.some(t=>t.title.includes('Six-month')));assert.ok(TIMELINE.some(t=>t.title==='Independent developer'));
 assert.equal(PERSONAL_INFO.phone,undefined);
 assert.ok(existsSync('public/assets/Vijay_Kumar_Developer_Resume.pdf'));
});
test('Vercel config has deep link rewrites and defensible headers',()=>{
 const cfg=JSON.parse(readFileSync('vercel.json','utf8'));assert.ok(cfg.rewrites.some(r=>r.source==='/projects/:id'));assert.ok(cfg.headers[0].headers.some(h=>h.key==='Content-Security-Policy'&&h.value.includes("script-src 'self'")));
});
