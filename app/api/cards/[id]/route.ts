import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";
import { jsonError, parseCardPayload } from "@/lib/cardflow/validators";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const owner = await getOwnerUser();

  const card = await prisma.card.findFirst({
    where: { id, userId: owner.id },
    include: { links: { orderBy: { sortOrder: "asc" } } },
  });

  if (!card) return jsonError("Card not found.", 404);

  return Response.json({ ok: true, card });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const owner = await getOwnerUser();
    const payload = parseCardPayload(await request.json());

    const existing = await prisma.card.findFirst({
      where: { id, userId: owner.id },
      select: { id: true },
    });

    if (!existing) return jsonError("Card not found.", 404);

    const card = await prisma.card.update({
      where: { id },
      data: payload,
      include: { links: { orderBy: { sortOrder: "asc" } } },
    });

    return Response.json({ ok: true, card });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update card.";
    const status = message.includes("Unique constraint") ? 409 : 400;
    return jsonError(message, status);
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const owner = await getOwnerUser();

  const existing = await prisma.card.findFirst({
    where: { id, userId: owner.id },
    select: { id: true },
  });

  if (!existing) return jsonError("Card not found.", 404);

  await prisma.card.delete({ where: { id } });

  return Response.json({ ok: true });
}
