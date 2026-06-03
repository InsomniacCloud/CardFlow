import { getDashboardOverview } from "@/lib/cardflow/dashboard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
  const overview = await getDashboardOverview();

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">Analytics</h1>
        <p className="mt-2 text-slate-400">Real events from public card views, QR scans, NFC taps, link clicks, and VCF downloads.</p>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Total events</p>
            <p className="mt-3 text-3xl font-black">{overview.metrics.totalEvents}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Unique visitors</p>
            <p className="mt-3 text-3xl font-black">{overview.metrics.uniqueVisitors}</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">VCF downloads</p>
            <p className="mt-3 text-3xl font-black">{overview.metrics.vcfDownloads}</p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold">Recent events</h2>
          <div className="mt-5 grid gap-3">
            {overview.recentEvents.map((event) => (
              <div key={event.id} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <p className="font-semibold">{event.type}</p>
                <p className="mt-1 text-sm text-slate-400">
                  {event.card.fullName} · {event.source || "unknown"} · {event.createdAt.toLocaleString()}
                </p>
                {event.linkUrl && <p className="mt-1 break-all text-xs text-slate-500">{event.linkUrl}</p>}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
