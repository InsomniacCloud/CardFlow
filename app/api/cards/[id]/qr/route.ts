import QRCode from "qrcode";
import { prisma } from "@/lib/prisma";
import { getPublicCardUrl } from "@/lib/cardflow/url";
import { jsonError } from "@/lib/cardflow/validators";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  const card = await prisma.card.findUnique({
    where: { id },
    select: { slug: true, fullName: true, isActive: true },
  });

  if (!card || !card.isActive) {
    return jsonError("Card not found.", 404);
  }

  const url = getPublicCardUrl(card.slug, "qr");
  const svg = await QRCode.toString(url, {
    type: "svg",
    margin: 2,
    width: 512,
    errorCorrectionLevel: "M",
  });

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Disposition": `inline; filename="${card.slug}-qr.svg"`,
    },
  });
}
