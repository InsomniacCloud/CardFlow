import Link from "next/link";
import { getDashboardOverview } from "@/lib/cardflow/dashboard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const overview = await getDashboardOverview();

  const metricCards = [
    ["Cards", overview.metrics.cards],
    ["Total events", overview.metrics.totalEvents],
    ["QR scans", overview.metrics.qrScans],
    ["NFC taps", overview.metrics.nfcTaps],
    ["VCF downloads", overview.metrics.vcfDownloads],
    ["Link clicks", overview.metrics.linkClicks],
    ["Unique visitors", overview.metrics.uniqueVisitors],
  ] as const;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              CardFlow
            </p>
            <h1 className="mt-2 text-4xl font-black">Dashboard</h1>
            <p className="mt-2 text-slate-400">
              Real database-backed cards, public views, QR/NFC events, and VCF downloads.
            </p>
          </div>
          <Link href="/dashboard/cards/new" className="rounded-2xl bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950">
            New Card
          </Link>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metricCards.map(([label, value]) => (
            <article key={label} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-black">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Cards</h2>
              <Link href="/dashboard/cards" className="text-sm font-semibold text-cyan-300">
                Manage
              </Link>
            </div>

            <div className="mt-5 grid gap-3">
              {overview.cards.length === 0 ? (
                <p className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-slate-400">
                  No cards yet. Create the first card to generate QR, NFC, VCF, and public tracking.
                </p>
              ) : (
                overview.cards.map((card) => (
                  <div key={card.id} className="flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <div>
                      <p className="font-semibold">{card.fullName}</p>
                      <p className="mt-1 text-sm text-slate-400">/c/{card.slug}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/c/${card.slug}`} className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold">
                        View
                      </Link>
                      <Link href={`/dashboard/cards/${card.id}/edit`} className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold">
                        Edit
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-xl font-bold">Recent activity</h2>
            <div className="mt-5 grid gap-3">
              {overview.recentEvents.length === 0 ? (
                <p className="rounded-2xl border border-slate-800 bg-slate-950 p-5 text-slate-400">
                  No analytics events yet.
                </p>
              ) : (
                overview.recentEvents.map((event) => (
                  <div key={event.id} className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
                    <p className="font-semibold">{event.type}</p>
                    <p className="mt-1 text-sm text-slate-400">
                      {event.card.fullName} · {event.source || "unknown"} · {event.createdAt.toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
