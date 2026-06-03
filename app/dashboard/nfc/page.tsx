import { NfcWriter } from "@/components/NfcWriter";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";
import { getPublicCardUrl } from "@/lib/cardflow/url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function NFCPage() {
  const owner = await getOwnerUser();

  const cards = await prisma.card.findMany({
    where: { userId: owner.id, isActive: true },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black">NFC Writer</h1>
        <p className="mt-2 text-slate-400">
          Web NFC is browser/device limited. The fallback is copying the NFC URL into a native NFC writer.
        </p>

        <div className="mt-8 grid gap-5">
          {cards.map((card) => (
            <section key={card.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-xl font-bold">{card.fullName}</h2>
              <div className="mt-4">
                <NfcWriter url={getPublicCardUrl(card.slug, "nfc")} />
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
