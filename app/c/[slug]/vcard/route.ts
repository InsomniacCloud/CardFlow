import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { recordAnalyticsEvent } from "@/lib/cardflow/analytics";
import { normalizeSource } from "@/lib/cardflow/url";
import { generateVCard } from "@/lib/cardflow/vcard";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const url = new URL(request.url);
  const source = normalizeSource(url.searchParams.get("source"));

  const card = await prisma.card.findUnique({
    where: { slug },
    include: { links: { orderBy: { sortOrder: "asc" } } },
  });

  if (!card || !card.isActive) {
    return Response.json({ ok: false, error: "Card not found." }, { status: 404 });
  }

  await recordAnalyticsEvent({
    cardId: card.id,
    type: "VCF_DOWNLOAD",
    source,
    headers: await headers(),
  });

  const vcard = generateVCard(card);

  return new Response(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${card.slug}.vcf"`,
      "Cache-Control": "no-store",
    },
  });
}
