import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function CardsPage() {
  const owner = await getOwnerUser();

  const cards = await prisma.card.findMany({
    where: { userId: owner.id },
    orderBy: { updatedAt: "desc" },
    include: { links: true },
  });

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black">Cards</h1>
            <p className="mt-2 text-slate-400">Create, edit, and publish real database-backed cards.</p>
          </div>
          <Link href="/dashboard/cards/new" className="rounded-2xl bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950">
            New Card
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {cards.length === 0 ? (
            <p className="rounded-3xl border border-slate-800 bg-slate-900 p-6 text-slate-400">
              No cards yet.
            </p>
          ) : (
            cards.map((card) => (
              <article key={card.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-bold">{card.fullName}</h2>
                    <p className="mt-1 text-sm text-slate-400">/c/{card.slug}</p>
                    <p className="mt-1 text-sm text-slate-500">{card.links.length} links</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href={`/c/${card.slug}`} className="rounded-xl border border-slate-700 px-3 py-2 text-sm font-semibold">
                      Public
                    </Link>
                    <Link href={`/dashboard/cards/${card.id}/edit`} className="rounded-xl bg-slate-800 px-3 py-2 text-sm font-semibold">
                      Edit
                    </Link>
                    <a href={`/api/cards/${card.id}/qr`} className="rounded-xl bg-cyan-300 px-3 py-2 text-sm font-black text-slate-950">
                      QR SVG
                    </a>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
