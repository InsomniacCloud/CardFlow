import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { recordAnalyticsEvent } from "@/lib/cardflow/analytics";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const cardId = searchParams.get("cardId");
  const linkId = searchParams.get("linkId");
  const url = searchParams.get("url");

  if (!cardId || !url || !/^https?:\/\//i.test(url)) {
    return NextResponse.json({ ok: false, error: "Invalid tracking URL." }, { status: 400 });
  }

  const card = await prisma.card.findUnique({
    where: { id: cardId },
    select: { id: true, isActive: true },
  });

  if (!card || !card.isActive) {
    return NextResponse.json({ ok: false, error: "Card not found." }, { status: 404 });
  }

  await recordAnalyticsEvent({
    cardId,
    type: "LINK_CLICK",
    source: "link",
    linkId,
    linkUrl: url,
    headers: await headers(),
  });

  return NextResponse.redirect(url, { status: 302 });
}
