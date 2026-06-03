import { getDashboardOverview } from "@/lib/cardflow/dashboard";

export const runtime = "nodejs";

export async function GET() {
  const overview = await getDashboardOverview();

  return Response.json({
    ok: true,
    events: overview.recentEvents.map((event) => ({
      id: event.id,
      type: event.type,
      source: event.source,
      cardName: event.card.fullName,
      createdAt: event.createdAt,
      linkUrl: event.linkUrl,
    })),
  });
}
