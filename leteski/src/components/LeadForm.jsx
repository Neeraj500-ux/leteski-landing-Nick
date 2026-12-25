import { useEffect, useState } from 'react'
import { Section, Button } from './ui'
import { cats } from './SkillCategories'
const interests=['Learning New Skills','Becoming an Instructor','Exchanging Skills','General Enquiry']
const blank={name:'',email:'',mobile:'',interest:'',category:''}
export default function LeadForm(){const[v,set]=useState(blank),[sent,setSent]=useState(false)
useEffect(()=>{const h=e=>set(o=>({...o,interest:e.detail.interest||o.interest,category:e.detail.category||o.category}));addEventListener('lead',h);return()=>removeEventListener('lead',h)},[])
const bind=k=>({name:k,value:v[k],required:true,className:'field',onChange:e=>{set({...v,[k]:e.target.value});setSent(false)}})
const submit=e=>{e.preventDefault();const body=Object.entries(v).map(([k,x])=>`${k}: ${x}`).join('\n')+'\nConsent: yes';location.href=`mailto:gizmoverseprivatelimited@gmail.com?subject=Leteski enquiry&body=${encodeURIComponent(body)}`;setSent(true)}
return <Section id="join" className="bg-brand text-white" title="Ready to Unlock Your Potential?" intro="Take the first step towards learning, teaching or exchanging skills with Leteski."><form onSubmit={submit} className="grid max-w-3xl gap-4 sm:grid-cols-2">
<label>Full Name<input {...bind('name')} autoComplete="name"/></label><label>Email Address<input type="email" {...bind('email')} autoComplete="email"/></label>
<label>Mobile Number<input type="tel" pattern="[+0-9 ]{10,15}" title="10 to 15 digits" {...bind('mobile')}/></label>
<label>I Am Interested In<select {...bind('interest')}><option value="">Select one</option>{interests.map(x=><option key={x}>{x}</option>)}</select></label>
<label className="sm:col-span-2">Preferred Skill Category<select {...bind('category')}><option value="">Select one</option>{cats.map(c=><option key={c[1]}>{c[1]}</option>)}</select></label>
<label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" required className="mt-1"/><span>I agree to be contacted regarding Leteski's services and learning opportunities, in accordance with the <a className="underline" href="https://www.gizmoverse.org">Privacy Policy</a>.</span></label>
<Button tone="sun" type="submit">Get Started Now</Button>{sent&&<p role="status" className="sm:col-span-2">Your email app should open with your details. Press send there to finish.</p>}</form></Section>}
