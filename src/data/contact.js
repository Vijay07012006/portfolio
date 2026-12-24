// Public form endpoint, not a credential. The recipient is configured at Formspree.
export const CONTACT_ENDPOINT='https://formspree.io/f/mbgyqroy';
export function createContactDraft(form,recipient){
 const clean=(s,max)=>typeof s==='string'&&s.trim().length<=max?s.trim():'';
 const name=clean(form.name,100),email=clean(form.email,254),subject=clean(form.subject,120),message=clean(form.message,2000);
 if(!name||!subject||!message||!email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/[\r\n]/.test(subject)||/[\r\n]/.test(name)||/[\r\n]/.test(email))throw new Error('Invalid contact details');
 const text=`Name: ${name}\nEmail: ${email}\n\n${message}`;
 return {text,url:`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`};
}
