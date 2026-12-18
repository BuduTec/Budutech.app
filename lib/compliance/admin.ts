export const LEAD_STAGES = ["new","contacted","reviewing","quoted","approved","filing","completed","lost","suppressed"] as const;
export type LeadStage = typeof LEAD_STAGES[number];
export type ComplianceLead = {
  id:string; reference_code:string; company_name:string; rc_number:string;
  incorporation_year:number; email:string|null; phone:string|null;
  lead_source:string; lead_status:string; assigned_to:string|null;
  internal_notes:string|null; next_action:string|null; next_action_at:string|null;
  created_at:string; updated_at:string; last_contacted_at:string|null; closed_at:string|null;
};
const COLUMNS = "id,reference_code,company_name,rc_number,incorporation_year,email,phone,lead_source,lead_status,assigned_to,internal_notes,next_action,next_action_at,created_at,updated_at,last_contacted_at,closed_at";
function cfg(){ const url=process.env.SUPABASE_URL?.replace(/\/$/,""); const key=process.env.SUPABASE_SERVICE_ROLE_KEY; return url&&key?{url,key}:null; }
async function req(path:string, init:RequestInit={}) {
  const c=cfg(); if(!c) throw new Error("Supabase admin env not configured");
  const r=await fetch(`${c.url}/rest/v1/${path}`,{...init,cache:"no-store",headers:{apikey:c.key,Authorization:`Bearer ${c.key}`,"Content-Type":"application/json",Prefer:"return=representation",...(init.headers||{})}});
  if(!r.ok) throw new Error(`Supabase ${r.status}`);
  const text=await r.text();
  return text?JSON.parse(text):null;
}
export async function listLeads(stage?:string):Promise<ComplianceLead[]>{
  const q=new URLSearchParams({select:COLUMNS,order:"created_at.desc",limit:"200"});
  if(stage&&LEAD_STAGES.includes(stage as LeadStage)) q.set("lead_status",`eq.${stage}`);
  const rows=await req(`compliance_leads?${q}`);
  return Array.isArray(rows)?rows:[];
}
export async function updateLead(id:string, patch:Record<string,unknown>, actor:string){
  const rows=await req(`compliance_leads?id=eq.${encodeURIComponent(id)}`,{method:"PATCH",body:JSON.stringify({...patch,updated_at:new Date().toISOString()})});
  const lead=Array.isArray(rows)?rows[0]||null:null;
  if(!lead) return {lead:null,auditOk:false};
  let auditOk=true;
  try{
    await req("compliance_audit_logs",{method:"POST",body:JSON.stringify({lead_id:id,actor,action:"lead_updated",detail:{fields:Object.keys(patch)}})});
  }catch{ auditOk=false; }
  return {lead,auditOk};
}
