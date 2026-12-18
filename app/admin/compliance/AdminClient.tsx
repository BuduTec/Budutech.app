"use client";
import { useState } from "react";
type Lead = any;
export default function AdminClient({ leads, stages, authed, error }: { leads: Lead[]; stages: string[]; authed: boolean; error?: string }) {
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState(error || "");
  async function login() {
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) location.reload(); else setMsg("Invalid credentials. ADMIN_PASSWORD must be set (12+ chars).");
  }
  async function patch(id: string, body: any) {
    const r = await fetch(`/api/admin/compliance/leads/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setMsg(r.ok ? "Saved." : "Save failed — migration/env may be pending."); if (r.ok) setTimeout(() => location.reload(), 500);
  }
  if (!authed) return <main style={{maxWidth:420,margin:"10vh auto",padding:24,fontFamily:"system-ui"}}>
    <h1>BuduTech Compliance CRM</h1><p>Admin only. No customer data is shown before sign-in.</p>
    <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Admin password" style={{width:"100%",padding:12}} />
    <button onClick={login} style={{marginTop:12,padding:"12px 20px"}}>Sign in</button><p>{msg}</p></main>;
  return <main style={{maxWidth:1100,margin:"0 auto",padding:24,fontFamily:"system-ui"}}>
    <h1>Compliance CRM — Annual Returns</h1>
    <p>{leads.length} leads shown. Filing status is not verified until individually checked. Service charge ₦7,000/filing year; official CAC charges separate.</p>
    <nav style={{display:"flex",gap:8,flexWrap:"wrap"}}><a href="/admin/compliance">All</a>{stages.map(s=><a key={s} href={`?stage=${s}`}>{s}</a>)}</nav>
    <p>{msg}</p>
    {leads.map(l=><article key={l.id} style={{border:"1px solid #ddd",borderRadius:12,padding:16,marginTop:12}}>
      <strong>{l.company_name}</strong> · RC {l.rc_number} · {l.incorporation_year} · {l.reference_code}<br/>
      {l.email||"no email"} · {l.phone||"no phone"} · {l.lead_source} · {new Date(l.created_at).toLocaleString()}
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
        <select defaultValue={l.lead_status} onChange={e=>patch(l.id,{lead_status:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select>
        <input defaultValue={l.assigned_to||""} placeholder="Assigned to" onBlur={e=>patch(l.id,{assigned_to:e.target.value||null})} />
        <input defaultValue={l.next_action||""} placeholder="Next action" onBlur={e=>patch(l.id,{next_action:e.target.value||null})} />
      </div>
      <textarea defaultValue={l.internal_notes||""} placeholder="Internal notes" style={{width:"100%",marginTop:8}} onBlur={e=>patch(l.id,{internal_notes:e.target.value||null})} />
    </article>)}
    {!leads.length && <p>No leads in this stage.</p>}
  </main>;
}
