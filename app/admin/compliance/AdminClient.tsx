"use client";
import { useMemo, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
type Lead = { id: string; reference_code: string; company_name: string; rc_number: string; incorporation_year: number; email: string | null; phone: string | null; lead_source: string; lead_status: string; assigned_to: string | null; internal_notes: string | null; next_action: string | null; next_action_at: string | null; created_at: string; };
const LABELS: Record<string,string> = { new:"New", contacted:"Contacted", reviewing:"Reviewing", quoted:"Quoted", approved:"Approved", filing:"Filing", completed:"Completed", lost:"Lost", suppressed:"Suppressed" };
const BADGE: Record<string,string> = { new:"bg-emerald-100 text-emerald-800 ring-emerald-200", contacted:"bg-sky-100 text-sky-800 ring-sky-200", reviewing:"bg-amber-100 text-amber-800 ring-amber-200", quoted:"bg-violet-100 text-violet-800 ring-violet-200", approved:"bg-teal-100 text-teal-800 ring-teal-200", filing:"bg-indigo-100 text-indigo-800 ring-indigo-200", completed:"bg-green-600 text-white ring-green-600", lost:"bg-rose-100 text-rose-800 ring-rose-200", suppressed:"bg-slate-200 text-slate-700 ring-slate-300" };
const BAR: Record<string,string> = { new:"bg-emerald-500", contacted:"bg-sky-500", reviewing:"bg-amber-500", quoted:"bg-violet-500", approved:"bg-teal-500", filing:"bg-indigo-500", completed:"bg-green-600", lost:"bg-rose-400", suppressed:"bg-slate-400" };
const IN_PROGRESS = ["contacted","reviewing","quoted","approved","filing"];
const label = (s:string) => LABELS[s] || s;
const inputCls = "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";
const fieldLabel = "mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-slate-500";
function Logo(){ return (/* eslint-disable-next-line @next/next/no-img-element */<img src="/brand/budutech-logo-lockup-white-480.png" alt="BuduTech Services LTD, RC 9626592" width={480} height={85} className="h-11 w-auto max-w-[220px] object-contain sm:h-12" />); }

export default function AdminClient({ leads, stages, authed, error, activeStage }: { leads: Lead[]; stages: string[]; authed: boolean; error?: string; activeStage?: string; }) {
  const [pw,setPw]=useState(""); const [showPw,setShowPw]=useState(false); const [msg,setMsg]=useState(error||""); const [query,setQuery]=useState("");
  async function login(e:React.FormEvent){ e.preventDefault(); const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw})}); if(r.ok) location.reload(); else setMsg(r.status===429?"Too many attempts. Try again later.":"Invalid credentials."); }
  async function logout(){ await fetch("/api/admin/logout",{method:"POST"}).catch(()=>null); location.reload(); }
  const counts=useMemo(()=>{ const c:Record<string,number>={}; for(const l of leads) c[l.lead_status]=(c[l.lead_status]||0)+1; return c; },[leads]);
  const visible=useMemo(()=>{ const q=query.trim().toLowerCase(); if(!q) return leads; return leads.filter(l=>[l.company_name,l.rc_number,l.reference_code,l.email||"",l.phone||""].some(v=>v.toLowerCase().includes(q))); },[leads,query]);

  if(!authed) return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b1220] px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="border-b-4 border-emerald-500 bg-[#0b1f4a] px-7 py-7"><Logo /><p className="mt-4 text-sm text-blue-100">Business, Technology and Corporate Services</p></div>
        <div className="px-7 py-7">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Compliance CRM</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Admin only. No customer data is shown before sign-in.</p>
          <form onSubmit={login} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-password" className={fieldLabel}>Admin password</label>
              <div className="relative">
                <input id="admin-password" type={showPw?"text":"password"} value={pw} onChange={e=>setPw(e.target.value)} placeholder="Admin password" autoComplete="current-password" className="w-full rounded-xl border border-slate-300 py-3 pl-4 pr-24 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" />
                <button type="button" onClick={()=>setShowPw(s=>!s)} aria-pressed={showPw} aria-label={showPw?"Hide password":"Show password"} className="absolute inset-y-1 right-1 inline-flex min-w-[76px] items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-bold text-[#0b1f4a] transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-100">
                  {showPw?<EyeOff size={18} aria-hidden="true" />:<Eye size={18} aria-hidden="true" />}
                  {showPw?"Hide":"Show"}
                </button>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">Tap Show to check what you typed before signing in.</p>
            </div>
            <button type="submit" className="w-full rounded-xl bg-emerald-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700">Sign in to dashboard</button>
          </form>
          {msg && <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{msg}</p>}
          <p className="mt-6 text-xs leading-5 text-slate-400">BuduTech Services Limited, RC 9626592. Independent private company, not CAC or any government agency.</p>
        </div>
      </div>
    </main>
  );

  const kpis=[
    {title:"Leads shown",value:leads.length,note:activeStage?`In ${label(activeStage)} stage`:"Newest first, max 200",accent:"border-t-[#0b1f4a]"},
    {title:"New",value:counts.new||0,note:"Waiting for first contact",accent:"border-t-emerald-500"},
    {title:"In progress",value:IN_PROGRESS.reduce((n,s)=>n+(counts[s]||0),0),note:"Contacted to filing",accent:"border-t-sky-500"},
    {title:"Completed",value:counts.completed||0,note:"Filing completed",accent:"border-t-green-600"},
    {title:"Missing phone",value:leads.filter(l=>!l.phone).length,note:"Follow up for contact",accent:"border-t-amber-500"},
  ];

  return (
    <main className="min-h-screen bg-[#f5f8fc] pb-16">
      <header className="border-b-4 border-emerald-500 bg-[#0b1f4a] text-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div><Logo />
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">Compliance Command Centre</p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Annual Returns CRM</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Every lead, stage and next action in one place. Filing status is not verified until individually checked.</p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold ring-1 ring-white/20">Service charge ₦7,000 / filing year</span>
              <span className="text-xs text-blue-200">Official CAC charges separate</span>
              <button onClick={logout} className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0b1f4a] shadow transition hover:bg-emerald-50">Sign out</button>
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <section aria-label="Key numbers" className="grid grid-cols-2 gap-3 pt-6 sm:gap-4 lg:grid-cols-5">
          {kpis.map(k=>(<article key={k.title} className={`rounded-2xl border border-slate-200 border-t-4 bg-white p-4 shadow-sm sm:p-5 ${k.accent}`}>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">{k.title}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{k.value}</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">{k.note}</p></article>))}
        </section>

        <section aria-label="Pipeline" className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div><h2 className="text-lg font-extrabold text-slate-900">Pipeline</h2>
            <p className="text-sm text-slate-500">Tap a stage to filter. Counts are for leads currently shown.</p></div>
            <a href="/admin/compliance" className={`rounded-full px-4 py-2 text-sm font-bold ring-1 transition ${!activeStage?"bg-[#0b1f4a] text-white ring-[#0b1f4a]":"bg-white text-slate-700 ring-slate-300 hover:ring-emerald-500"}`}>All leads</a>
          </div>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
            {stages.map(s=>counts[s]?(<div key={s} className={BAR[s]||"bg-slate-400"} style={{width:`${leads.length?(counts[s]/leads.length)*100:0}%`}} />):null)}
          </div>
          <nav className="mt-4 flex flex-wrap gap-2" aria-label="Filter by stage">
            {stages.map(s=>(<a key={s} href={`?stage=${s}`} aria-current={activeStage===s?"page":undefined}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-bold ring-1 transition ${activeStage===s?"bg-emerald-600 text-white ring-emerald-600":"bg-slate-50 text-slate-700 ring-slate-200 hover:bg-emerald-50 hover:ring-emerald-300"}`}>
              {label(s)}<span className={`rounded-full px-2 py-0.5 text-xs ${activeStage===s?"bg-white/20 text-white":"bg-white text-slate-600 ring-1 ring-slate-200"}`}>{counts[s]||0}</span></a>))}
          </nav>
        </section>

        <section className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div><h2 className="text-xl font-extrabold text-slate-900">{activeStage?`${label(activeStage)} leads`:"All leads"}<span className="ml-2 text-base font-bold text-emerald-700">{visible.length}</span></h2>
          <p className="text-sm text-slate-500">Changes save when you leave a field. Stage changes save immediately.</p></div>
          <label className="block w-full sm:max-w-sm"><span className="sr-only">Search shown leads</span>
            <input value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder="Search company, RC, reference, email or phone"
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" /></label>
        </section>

        {msg && <p role="status" className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">{msg}</p>}
        <div className="mt-5 space-y-4">{visible.map(l=><LeadCard key={l.id} lead={l} stages={stages} setMsg={setMsg} />)}</div>
        {!visible.length && (<div className="mt-5 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-lg font-extrabold text-slate-800">{query?"No shown lead matches your search.":"No leads in this stage."}</p>
          <p className="mt-2 text-sm text-slate-500">{query?"Clear the search to see every shown lead again.":"New interested leads will appear here automatically."}</p></div>)}
        <footer className="mt-10 rounded-2xl bg-[#0b1f4a] px-5 py-4 text-center text-xs leading-5 text-blue-100">BuduTech Services Limited, RC 9626592. Independent private company, not CAC or any government agency.</footer>
      </div>
    </main>
  );
}

function toLocalInput(iso:string|null):string{ if(!iso) return ""; const d=new Date(iso); if(Number.isNaN(d.getTime())) return ""; return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16); }

function LeadCard({lead,stages,setMsg}:{lead:Lead;stages:string[];setMsg:(m:string)=>void}){
  const [saved,setSaved]=useState(lead);
  const [draft,setDraft]=useState({assigned_to:lead.assigned_to||"",next_action:lead.next_action||"",internal_notes:lead.internal_notes||"",next_action_at:toLocalInput(lead.next_action_at)});
  async function patch(body:Record<string,unknown>):Promise<boolean>{
    const r=await fetch(`/api/admin/compliance/leads/${lead.id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    if(!r.ok){ setMsg(r.status===401?"Session expired. Sign in again.":"Save failed, migration/env may be pending."); return false; }
    const data=await r.json().catch(()=>({})); if(data.lead) setSaved(data.lead);
    setMsg(data.auditOk===false?"Saved, but audit log write failed.":"Saved."); return true;
  }
  async function patchField(field:keyof typeof draft){
    const current=field==="next_action_at"?toLocalInput(saved.next_action_at):(saved[field]||"");
    if(draft[field]===current) return;
    const ok=await patch({[field]:draft[field]||null});
    if(!ok) setDraft(d=>({...d,[field]:current}));
  }
  const created=new Date(lead.created_at);
  const digits=(lead.phone||"").replace(/\D/g,"");
  const wa=digits?`https://wa.me/${digits.startsWith("0")?`234${digits.slice(1)}`:digits}`:"";
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="border-l-4 border-l-emerald-500 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0"><h3 className="break-words text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">{lead.company_name}</h3>
            <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-sm text-slate-500"><span className="font-bold text-slate-700">RC {lead.rc_number}</span><span aria-hidden="true">·</span><span>Incorporated {lead.incorporation_year}</span><span aria-hidden="true">·</span><span>{lead.reference_code}</span></p></div>
          <span className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide ring-1 ${BADGE[saved.lead_status]||"bg-slate-100 text-slate-700 ring-slate-200"}`}>{label(saved.lead_status)}</span>
        </div>
        <dl className="mt-4 grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div className="min-w-0"><dt className={fieldLabel}>Email</dt><dd className="break-all font-semibold text-slate-800">{lead.email?<a className="text-[#0b63ce] hover:underline" href={`mailto:${lead.email}`}>{lead.email}</a>:"No email"}</dd></div>
          <div className="min-w-0"><dt className={fieldLabel}>Phone / WhatsApp</dt><dd className="font-semibold text-slate-800">{lead.phone?(<span className="flex flex-wrap gap-x-3 gap-y-1"><a className="text-[#0b63ce] hover:underline" href={`tel:${lead.phone}`}>{lead.phone}</a>{wa&&<a className="font-bold text-emerald-700 hover:underline" href={wa} target="_blank" rel="noreferrer">WhatsApp</a>}</span>):"No phone"}</dd></div>
          <div><dt className={fieldLabel}>Source</dt><dd className="break-all font-semibold text-slate-800">{lead.lead_source}</dd></div>
          <div><dt className={fieldLabel}>Received</dt><dd className="font-semibold text-slate-800">{Number.isNaN(created.getTime())?"Unknown":created.toLocaleString()}</dd></div>
        </dl>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block"><span className={fieldLabel}>Stage</span>
            <select value={saved.lead_status} onChange={async e=>{await patch({lead_status:e.target.value});}} className={inputCls}>{stages.map(s=><option key={s} value={s}>{label(s)}</option>)}</select></label>
          <label className="block"><span className={fieldLabel}>Assigned to</span>
            <input value={draft.assigned_to} placeholder="Assigned to" className={inputCls} onChange={e=>setDraft(d=>({...d,assigned_to:e.target.value}))} onBlur={()=>patchField("assigned_to")} /></label>
          <label className="block"><span className={fieldLabel}>Next action</span>
            <input value={draft.next_action} placeholder="Next action" className={inputCls} onChange={e=>setDraft(d=>({...d,next_action:e.target.value}))} onBlur={()=>patchField("next_action")} /></label>
          <label className="block"><span className={fieldLabel}>Next action date</span>
            <input type="datetime-local" value={draft.next_action_at} aria-label="Next action date" className={inputCls} onChange={e=>setDraft(d=>({...d,next_action_at:e.target.value}))} onBlur={()=>patchField("next_action_at")} /></label>
        </div>
        <label className="mt-4 block"><span className={fieldLabel}>Internal notes</span>
          <textarea value={draft.internal_notes} placeholder="Internal notes" rows={3} className={`${inputCls} resize-y`} onChange={e=>setDraft(d=>({...d,internal_notes:e.target.value}))} onBlur={()=>patchField("internal_notes")} /></label>
      </div>
    </article>
  );
}
