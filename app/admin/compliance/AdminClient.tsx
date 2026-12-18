"use client";
import { useState } from "react";
type Lead = {
  id: string; reference_code: string; company_name: string; rc_number: string;
  incorporation_year: number; email: string | null; phone: string | null;
  lead_source: string; lead_status: string; assigned_to: string | null;
  internal_notes: string | null; next_action: string | null; next_action_at: string | null;
  created_at: string;
};
export default function AdminClient({ leads, stages, authed, error }: { leads: Lead[]; stages: string[]; authed: boolean; error?: string }) {
  const [pw, setPw] = useState(""); const [msg, setMsg] = useState(error || "");
  async function login(e: React.FormEvent) {
    e.preventDefault();
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) location.reload(); else setMsg(r.status === 429 ? "Too many attempts. Try again later." : "Invalid credentials.");
  }
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    location.reload();
  }
  if (!authed) return <main style={{maxWidth:420,margin:"10vh auto",padding:24,fontFamily:"system-ui"}}>
    <h1>BuduTech Compliance CRM</h1><p>Admin only. No customer data is shown before sign-in.</p>
    <form onSubmit={login}>
      <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Admin password" autoComplete="current-password" style={{width:"100%",padding:12}} />
      <button type="submit" style={{marginTop:12,padding:"12px 20px"}}>Sign in</button>
    </form><p>{msg}</p></main>;
  return <main style={{maxWidth:1100,margin:"0 auto",padding:24,fontFamily:"system-ui"}}>
    <h1>Compliance CRM — Annual Returns</h1>
    <p>{leads.length} leads shown (max 200, newest first). Filing status is not verified until individually checked. Service charge ₦7,000/filing year; official CAC charges separate.</p>
    <nav style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}><a href="/admin/compliance">All</a>{stages.map(s=><a key={s} href={`?stage=${s}`}>{s}</a>)}
      <button onClick={logout} style={{marginLeft:"auto",padding:"6px 14px"}}>Sign out</button></nav>
    <p>{msg}</p>
    {leads.map(l=><LeadCard key={l.id} lead={l} stages={stages} setMsg={setMsg} />)}
    {!leads.length && <p>No leads in this stage.</p>}
  </main>;
}
function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
function LeadCard({ lead, stages, setMsg }: { lead: Lead; stages: string[]; setMsg: (m: string) => void }) {
  const [saved, setSaved] = useState(lead);
  const [draft, setDraft] = useState({
    assigned_to: lead.assigned_to || "", next_action: lead.next_action || "",
    internal_notes: lead.internal_notes || "",
    next_action_at: toLocalInput(lead.next_action_at),
  });
  async function patch(body: Record<string, unknown>): Promise<boolean> {
    const r = await fetch(`/api/admin/compliance/leads/${lead.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!r.ok) { setMsg(r.status === 401 ? "Session expired. Sign in again." : "Save failed — migration/env may be pending."); return false; }
    const data = await r.json().catch(() => ({}));
    if (data.lead) setSaved(data.lead);
    setMsg(data.auditOk === false ? "Saved, but audit log write failed." : "Saved.");
    return true;
  }
  async function patchField(field: keyof typeof draft) {
    const current = field === "next_action_at"
      ? toLocalInput(saved.next_action_at)
      : (saved[field] || "");
    if (draft[field] === current) return; // unchanged: no write, no audit spam
    const ok = await patch({ [field]: draft[field] || null });
    if (!ok) setDraft(d => ({ ...d, [field]: current }));
  }
  const created = new Date(lead.created_at);
  return <article style={{border:"1px solid #ddd",borderRadius:12,padding:16,marginTop:12}}>
    <strong>{lead.company_name}</strong> · RC {lead.rc_number} · {lead.incorporation_year} · {lead.reference_code}<br/>
    {lead.email||"no email"} · {lead.phone||"no phone"} · {lead.lead_source} · {Number.isNaN(created.getTime()) ? "" : created.toLocaleString()}
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
      <select value={saved.lead_status} onChange={async e=>{ const v=e.target.value; await patch({lead_status:v}); }}>
        {stages.map(s=><option key={s}>{s}</option>)}</select>
      <input value={draft.assigned_to} placeholder="Assigned to" onChange={e=>setDraft(d=>({...d,assigned_to:e.target.value}))} onBlur={()=>patchField("assigned_to")} />
      <input value={draft.next_action} placeholder="Next action" onChange={e=>setDraft(d=>({...d,next_action:e.target.value}))} onBlur={()=>patchField("next_action")} />
      <input type="datetime-local" value={draft.next_action_at} aria-label="Next action date" onChange={e=>setDraft(d=>({...d,next_action_at:e.target.value}))} onBlur={()=>patchField("next_action_at")} />
    </div>
    <textarea value={draft.internal_notes} placeholder="Internal notes" style={{width:"100%",marginTop:8}} onChange={e=>setDraft(d=>({...d,internal_notes:e.target.value}))} onBlur={()=>patchField("internal_notes")} />
  </article>;
}
