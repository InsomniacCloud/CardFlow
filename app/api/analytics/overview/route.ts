import { getDashboardOverview } from "@/lib/cardflow/dashboard";

export const runtime = "nodejs";

export async function GET() {
  const overview = await getDashboardOverview();
  return Response.json({ ok: true, metrics: overview.metrics });
}
