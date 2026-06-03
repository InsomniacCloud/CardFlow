import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";
import { getPublicCardUrl } from "@/lib/cardflow/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function QRPage() {
  const owner = await getOwnerUser();

  const cards = await prisma.card.findMany({
    where: { userId: owner.id, isActive: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">QR Codes</h1>
        <p className="mt-2 text-slate-400">Each QR points to the public card with source=qr.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => (
            <article key={card.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="font-bold">{card.fullName}</h2>
              <p className="mt-1 break-all text-xs text-slate-400">{getPublicCardUrl(card.slug, "qr")}</p>
              <div className="mt-5 rounded-3xl bg-white p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/cards/${card.id}/qr`} alt={`${card.fullName} QR code`} className="h-auto w-full" />
              </div>
              <a href={`/api/cards/${card.id}/qr`} className="mt-4 block rounded-2xl bg-cyan-300 px-4 py-3 text-center text-sm font-black text-slate-950">
                Open SVG
              </a>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
