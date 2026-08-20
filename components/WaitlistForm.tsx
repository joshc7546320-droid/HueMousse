"use client";
import { FormEvent, useEffect, useId, useState } from "react";
import { Check, LockKeyhole } from "lucide-react";
export default function WaitlistForm({ variant="light", buttonText }: { variant?:"light"|"banner"; buttonText:string }) {
 const id=useId(); const [email,setEmail]=useState(""); const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle"); const [message,setMessage]=useState("");
 useEffect(()=>{if(sessionStorage.getItem("huemousse-waitlist"))setStatus("success")},[]);
 async function submit(e:FormEvent){e.preventDefault();setMessage("");if(!/^\S+@\S+\.\S+$/.test(email)){setStatus("error");setMessage("Please enter a valid email address.");return}setStatus("loading");try{const res=await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email})});const data=await res.json();if(!res.ok)throw new Error(data.error);sessionStorage.setItem("huemousse-waitlist",email.toLowerCase());setStatus("success")}catch(err){setStatus("error");setMessage(err instanceof Error?err.message:"Something went wrong. Please try again.")}}
 if(status==="success")return <div className={`success ${variant}`} role="status"><Check/> You’re on the list <span>✦</span></div>;
 return <div className={`form-wrap ${variant}`}><form onSubmit={submit} noValidate><label className="sr-only" htmlFor={id}>Email address</label><input id={id} type="email" autoComplete="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} aria-describedby={`${id}-message`} aria-invalid={status==="error"} disabled={status==="loading"}/><button type="submit" disabled={status==="loading"}>{status==="loading"?"JOINING…":buttonText}</button></form><div id={`${id}-message`} className={status==="error"?"form-error":"privacy"} aria-live="polite">{status==="error"?message:<><LockKeyhole/> We respect your privacy. No spam, ever.</>}</div></div>
}
