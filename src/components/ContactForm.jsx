import {useEffect,useRef,useState} from 'react';
import { PERSONAL_INFO } from '../data/timeline';
import { createContactDraft, CONTACT_ENDPOINT } from '../data/contact.js';

export default function ContactForm(){
 const [form,setForm]=useState({name:'',email:'',subject:'',message:''});
 const [status,setStatus]=useState('');
 const [draft,setDraft]=useState(null);
 const [sending,setSending]=useState(false);
 const formRef=useRef(null), sendingRef=useRef(false);
 useEffect(()=>{const reset=()=>{sendingRef.current=false;setSending(false);setStatus('')};window.addEventListener('pageshow',reset);return()=>window.removeEventListener('pageshow',reset)},[]);
 const change=e=>{setForm(previous=>({...previous,[e.target.name]:e.target.value}));setDraft(null);setStatus('')};
 const validate=()=>{if(!formRef.current?.reportValidity())return null;try{return createContactDraft(form,PERSONAL_INFO.email)}catch{setStatus('Please enter a valid name, email, subject and message.');return null;}};
 const prepare=()=>{const d=validate();if(!d)return;setDraft(d);setStatus('Email draft ready. Nothing has been sent yet. Choose Open email app or copy the message.');};
 const submit=e=>{if(sendingRef.current||!validate()){e.preventDefault();return}sendingRef.current=true;setSending(true);setStatus('Continuing to our email provider. Complete the verification if prompted.');};
 const copy=async()=>{try{await navigator.clipboard.writeText(draft.text);setStatus('Draft copied. Paste it into your email app and send when ready.');}catch{setStatus('Copy is unavailable. Select and copy the displayed draft manually.');}};
 return <form ref={formRef} method="POST" action={CONTACT_ENDPOINT} onSubmit={submit} aria-describedby="contact-privacy" aria-busy={sending}>
 <div className="row g-3">{[['name','Name','text',100,'name'],['email','Email','email',254,'email'],['subject','Subject','text',120,'off']].map(([name,label,type,maxLength,autoComplete])=><div className="col-12" key={name}><label htmlFor={name} className="form-label-luxury">{label}</label><input id={name} name={name} type={type} value={form[name]} onChange={change} maxLength={maxLength} required autoComplete={autoComplete} className="form-control form-control-luxury"/></div>)}
 <div className="col-12"><label htmlFor="message" className="form-label-luxury">Message</label><textarea id="message" name="message" rows={5} maxLength={2000} required value={form.message} onChange={change} className="form-control form-control-luxury"/></div>
 <input type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" aria-hidden="true"/>
 <div className="col-12"><p id="contact-privacy" className="small text-secondary">Send your contact details and message through Formspree to Vijay's email. Formspree processes and may retain submissions; do not include passwords, credentials or sensitive personal details. You may be asked to complete spam verification on its hosted page. <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Provider privacy policy</a>.</p><div className="d-flex flex-wrap gap-2"><button className="btn-luxury-gold" type="submit" disabled={sending}>{sending?'Continuing…':'Send message'}</button><button className="btn-luxury-outline" type="button" disabled={sending} onClick={prepare}>Prepare email draft</button></div></div>
 </div><p className="mt-3" role="status" aria-live="polite">{status}</p>
 {draft&&<div className="glass-card-static p-3"><p>Review your draft below.</p><textarea aria-label="Prepared email draft" className="form-control form-control-luxury" readOnly value={draft.text} rows={5}/><div className="d-flex flex-wrap gap-2 mt-3"><a className="btn-luxury-gold" href={draft.url}>Open email app</a><button className="btn-luxury-outline" type="button" onClick={copy}>Copy draft</button></div></div>}
 </form>
}
