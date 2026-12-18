export const LEAD_STAGES = ["new","contacted","reviewing","quoted","approved","filing","completed","lost","suppressed"] as const;
export type LeadStage = typeof LEAD_STAGES[number];
export type ComplianceLead = {
  id:string; reference_code:string; company_name:string; rc_number:string;
  incorporation_year:number; email:string|null; phone:string|null;
  lead_source:string; lead_status:string; assigned_to:string|null;
  internal_notes?:string|null; next_action?:string|null; next_action_at?:string|null;
  created_at:string; updated_at:string; last_contacted_at:string|null;
};
function cfg(){ const url=process.env.SUPABASE_URL?.replace(/\/$/,""); const key=process.env.SUPABASE_SERVICE_ROLE_KEY; return url&&key?{url,key}:null; }
async function req(path:string, init:RequestInit={}) {
  const c=cfg(); if(!c) throw new Error("Supabase admin env not configured");
  const r=await fetch(`${c.url}/rest/v1/${path}`,{...init,cache:"no-store",headers:{apikey:c.key,Authorization:`Bearer ${c.key}`,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});
  if(!r.ok) throw new Error(`Supabase ${r.status}`);
  return r.status===204?null:r.json();
}
export async function listLeads(stage?:string):Promise<ComplianceLead[]>{
  const q=new URLSearchParams({select:"*",order:"created_at.desc",limit:"200"});
  if(stage&&LEAD_STAGES.includes(stage as LeadStage)) q.set("lead_status",`eq.${stage}`);
  return req(`compliance_leads?${q}`);
}
export async function updateLead(id:string, patch:Record<string,unknown>, actor:string){
  const rows=await req(`compliance_leads?id=eq.${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify({...patch,updated_at:new Date().toISOString()})});
  await req("compliance_audit_logs",{method:"POST",body:JSON.stringify({lead_id:id,actor,action:"lead_updated",detail:{fields:Object.keys(patch)}})}).catch(()=>null);
  return rows?.[0]||null;
}
export async function complianceCounts(){
  const leads=await listLeads();
  return {total:leads.length, byStage:Object.fromEntries(LEAD_STAGES.map(s=>[s,leads.filter(l=>l.lead_status===s).length]))};
}
