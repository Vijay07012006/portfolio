import {useEffect,useState} from 'react';
import { PERSONAL_INFO } from '../data/timeline';
import { createContactDraft } from '../data/contact.js';
export default function ContactForm(){
 const [form,setForm]=useState({name:'',email:'',subject:'',message:''});const [status,setStatus]=useState('');const [draft,setDraft]=useState(null);const [direct,setDirect]=useState(false);const [sending,setSending]=useState(false);const [accepted,setAccepted]=useState(false);
 useEffect(()=>{const controller=new AbortController();fetch('/api/contact',{signal:controller.signal}).then(r=>r.ok?r.json():null).then(r=>setDirect(r?.enabled===true)).catch(()=>{});return()=>controller.abort();},[]);
 const change=e=>{setForm({...form,[e.target.name]:e.target.value});setDraft(null);setAccepted(false);setStatus('')};
 const submit=e=>{e.preventDefault();try{const d=createContactDraft(form,PERSONAL_INFO.email);setDraft(d);setStatus('Email draft ready. Nothing has been sent yet. Choose Open email app or copy the message.');}catch{setStatus('Please enter a valid name, email, subject and message.');}};
 const send=async()=>{setSending(true);setStatus('Submitting to the email provider…');try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); const result=await res.json();if(!res.ok||result.accepted!==true)throw Error('unavailable');setAccepted(true);setStatus('Accepted by the email provider. Inbox delivery is not yet confirmed.');}catch{setStatus('Direct sending was not confirmed. Use the email draft or LinkedIn; please avoid retrying immediately.');}finally{setSending(false)}};
 const copy=async()=>{try{await navigator.clipboard.writeText(draft.text);setStatus('Draft copied. Paste it into your email app and send when ready.');}catch{setStatus('Copy is unavailable. Select and copy the displayed draft manually.');}};
 return <form onSubmit={submit}><div className="row g-3">{[['name','Name','text',100],['email','Email','email',254],['subject','Subject','text',120]].map(([name,label,type,maxLength])=><div className="col-12" key={name}><label htmlFor={name} className="form-label-luxury">{label}</label><input id={name} name={name} type={type} value={form[name]} onChange={change} maxLength={maxLength} required className="form-control form-control-luxury"/></div>)}
 <div className="col-12"><label htmlFor="message" className="form-label-luxury">Message</label><textarea id="message" name="message" rows={5} maxLength={2000} required value={form.message} onChange={change} className="form-control form-control-luxury"/></div>
 <div className="col-12"><button className="btn-luxury-gold" type="submit">Prepare email draft</button></div>
 </div><p className="mt-3" role="status" aria-live="polite">{status}</p>
 {draft&&<div className="glass-card-static p-3"><p>Review your draft below.</p><textarea aria-label="Prepared email draft" className="form-control form-control-luxury" readOnly value={draft.text} rows={5}/><div className="d-flex flex-wrap gap-2 mt-3">{direct&&<button className="btn-luxury-gold" type="button" disabled={sending||accepted} onClick={send}>{sending?'Sending…':'Send through website'}</button>}<a className="btn-luxury-gold" href={draft.url}>Open email app</a><button className="btn-luxury-outline" type="button" onClick={copy}>Copy draft</button></div></div>}
 </form>
}
