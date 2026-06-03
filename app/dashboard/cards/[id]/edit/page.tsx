import { notFound } from "next/navigation";
import { CardForm } from "@/components/CardForm";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type EditCardPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCardPage({ params }: EditCardPageProps) {
  const { id } = await params;
  const owner = await getOwnerUser();

  const card = await prisma.card.findFirst({
    where: { id, userId: owner.id },
  });

  if (!card) notFound();

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black">Edit Card</h1>
        <p className="mt-2 text-slate-400">Updating this form writes to `/api/cards/{id}`.</p>
        <div className="mt-8">
          <CardForm card={card} />
        </div>
      </div>
    </main>
  );
}
