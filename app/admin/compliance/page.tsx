import { isAdmin } from "@/lib/admin/auth";
import { LEAD_STAGES, listLeads } from "@/lib/compliance/admin";
import AdminClient from "./AdminClient";
export const dynamic = "force-dynamic";
export const metadata = { title: "Compliance CRM | BuduTech Admin", robots: { index: false, follow: false } };
export default async function Page({ searchParams }: { searchParams: Promise<{ stage?: string }> }) {
  if (!(await isAdmin())) return <AdminClient leads={[]} stages={[...LEAD_STAGES]} authed={false} />;
  const stage = (await searchParams).stage;
  const validStage = stage && LEAD_STAGES.includes(stage as typeof LEAD_STAGES[number]) ? stage : undefined;
  let leads: Awaited<ReturnType<typeof listLeads>> = [];
  let error = stage && !validStage ? `Unknown stage "${stage}". Showing all leads.` : "";
  try { leads = await listLeads(validStage); }
  catch { error = "Could not load leads. Check Supabase env and apply pending migrations."; }
  return <AdminClient leads={leads} stages={[...LEAD_STAGES]} authed error={error} activeStage={validStage} />;
}
