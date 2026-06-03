import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";
import { jsonError, parseCardLinkPayload } from "@/lib/cardflow/validators";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const owner = await getOwnerUser();

    const existing = await prisma.card.findFirst({
      where: { id, userId: owner.id },
      select: { id: true },
    });

    if (!existing) return jsonError("Card not found.", 404);

    const payload = parseCardLinkPayload(await request.json());

    const link = await prisma.cardLink.create({
      data: {
        cardId: id,
        ...payload,
      },
    });

    return Response.json({ ok: true, link }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create link.";
    return jsonError(message, 400);
  }
}
