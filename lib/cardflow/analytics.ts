import crypto from "crypto";
import type { ReadonlyHeaders } from "next/dist/server/web/spec-extension/adapters/headers";
import { prisma } from "@/lib/prisma";
import { normalizeSource } from "@/lib/cardflow/url";

type HeaderLike = Headers | ReadonlyHeaders;

export type AnalyticsType =
  | "CARD_VIEW"
  | "VCF_DOWNLOAD"
  | "LINK_CLICK"
  | "QR_SCAN"
  | "NFC_TAP"
  | "DIRECT_OPEN"
  | "CONTACT_SAVE";

function readHeader(headers: HeaderLike | undefined, key: string) {
  try {
    return headers?.get(key) || null;
  } catch {
    return null;
  }
}

function hashVisitor(headers: HeaderLike | undefined) {
  const salt = process.env.CARDFLOW_ANALYTICS_SALT || "local-cardflow-salt";
  const forwardedFor = readHeader(headers, "x-forwarded-for");
  const realIp = readHeader(headers, "x-real-ip");
  const userAgent = readHeader(headers, "user-agent");
  const ip = forwardedFor?.split(",")[0]?.trim() || realIp || "unknown-ip";

  return crypto
    .createHash("sha256")
    .update(`${salt}:${ip}:${userAgent || "unknown-agent"}`)
    .digest("hex");
}

export async function recordAnalyticsEvent(input: {
  cardId: string;
  type: AnalyticsType;
  source?: unknown;
  linkId?: string | null;
  linkUrl?: string | null;
  headers?: HeaderLike;
}) {
  const source = normalizeSource(input.source);
  const userAgent = readHeader(input.headers, "user-agent");
  const referrer = readHeader(input.headers, "referer");

  const finalType =
    input.type === "CARD_VIEW" && source === "qr"
      ? "QR_SCAN"
      : input.type === "CARD_VIEW" && source === "nfc"
        ? "NFC_TAP"
        : input.type === "CARD_VIEW" && source === "direct"
          ? "DIRECT_OPEN"
          : input.type;

  return prisma.analyticsEvent.create({
    data: {
      cardId: input.cardId,
      type: finalType,
      source,
      linkId: input.linkId || null,
      linkUrl: input.linkUrl || null,
      visitorHash: hashVisitor(input.headers),
      userAgent,
      referrer,
    },
  });
}
