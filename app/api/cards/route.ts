import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";
import { jsonError, parseCardPayload } from "@/lib/cardflow/validators";

export const runtime = "nodejs";

export async function GET() {
  const owner = await getOwnerUser();

  const cards = await prisma.card.findMany({
    where: { userId: owner.id },
    orderBy: { updatedAt: "desc" },
    include: { links: { orderBy: { sortOrder: "asc" } } },
  });

  return Response.json({ ok: true, cards });
}

export async function POST(request: NextRequest) {
  try {
    const owner = await getOwnerUser();
    const payload = parseCardPayload(await request.json());

    const card = await prisma.card.create({
      data: {
        userId: owner.id,
        ...payload,
      },
      include: { links: true },
    });

    return Response.json({ ok: true, card }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create card.";
    const status = message.includes("Unique constraint") ? 409 : 400;
    return jsonError(message, status);
  }
}
