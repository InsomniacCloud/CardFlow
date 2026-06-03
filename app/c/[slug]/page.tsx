import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { recordAnalyticsEvent } from "@/lib/cardflow/analytics";
import { normalizeSource } from "@/lib/cardflow/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type PublicCardPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ source?: string }>;
};

export default async function PublicCardPage({ params, searchParams }: PublicCardPageProps) {
  const { slug } = await params;
  const query = await searchParams;
  const source = normalizeSource(query.source);

  const card = await prisma.card.findUnique({
    where: { slug },
    include: { links: { orderBy: { sortOrder: "asc" } } },
  });

  if (!card || !card.isActive) notFound();

  await recordAnalyticsEvent({
    cardId: card.id,
    type: "CARD_VIEW",
    source,
    headers: await headers(),
  });

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <article className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 shadow-2xl">
        <div className="h-36 bg-gradient-to-br from-cyan-300 via-blue-500 to-violet-500" />

        <div className="px-6 pb-6">
          <div className="-mt-12 grid size-24 place-items-center rounded-full border-4 border-slate-900 bg-slate-800 text-2xl font-black">
            {card.fullName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>

          <h1 className="mt-5 text-3xl font-black">{card.fullName}</h1>
          {(card.jobTitle || card.company) && (
            <p className="mt-2 text-slate-300">
              {[card.jobTitle, card.company].filter(Boolean).join(" · ")}
            </p>
          )}

          {card.bio && <p className="mt-4 text-sm leading-6 text-slate-400">{card.bio}</p>}

          <div className="mt-6 grid gap-3">
            {card.email && (
              <a className="rounded-2xl bg-cyan-300 px-4 py-3 text-center font-bold text-slate-950" href={`mailto:${card.email}`}>
                Email
              </a>
            )}

            {card.phone && (
              <a className="rounded-2xl border border-slate-700 px-4 py-3 text-center font-semibold text-white" href={`tel:${card.phone}`}>
                Call
              </a>
            )}

            {card.website && (
              <a
                className="rounded-2xl border border-slate-700 px-4 py-3 text-center font-semibold text-white"
                href={`/api/track/link?cardId=${encodeURIComponent(card.id)}&url=${encodeURIComponent(card.website)}`}
              >
                Website
              </a>
            )}

            {card.links.map((link) => (
              <a
                key={link.id}
                className="rounded-2xl border border-slate-700 px-4 py-3 text-center font-semibold text-white"
                href={`/api/track/link?cardId=${encodeURIComponent(card.id)}&linkId=${encodeURIComponent(link.id)}&url=${encodeURIComponent(link.url)}`}
              >
                {link.label}
              </a>
            ))}

            <Link
              className="rounded-2xl bg-white px-4 py-3 text-center font-bold text-slate-950"
              href={`/c/${card.slug}/vcard?source=${source}`}
            >
              Save Contact
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
