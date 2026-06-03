import { prisma } from "@/lib/prisma";
import { getOwnerUser } from "@/lib/cardflow/owner";

export async function getDashboardOverview() {
  const owner = await getOwnerUser();

  const cards = await prisma.card.findMany({
    where: { userId: owner.id },
    orderBy: { updatedAt: "desc" },
    include: { links: { orderBy: { sortOrder: "asc" } } },
  });

  const cardIds = cards.map((card) => card.id);

  const [
    totalViews,
    qrScans,
    nfcTaps,
    vcfDownloads,
    linkClicks,
    uniqueVisitors,
    recentEvents,
  ] = await Promise.all([
    prisma.analyticsEvent.count({ where: { cardId: { in: cardIds } } }),
    prisma.analyticsEvent.count({ where: { cardId: { in: cardIds }, type: "QR_SCAN" } }),
    prisma.analyticsEvent.count({ where: { cardId: { in: cardIds }, type: "NFC_TAP" } }),
    prisma.analyticsEvent.count({ where: { cardId: { in: cardIds }, type: "VCF_DOWNLOAD" } }),
    prisma.analyticsEvent.count({ where: { cardId: { in: cardIds }, type: "LINK_CLICK" } }),
    prisma.analyticsEvent.findMany({
      where: { cardId: { in: cardIds }, visitorHash: { not: null } },
      select: { visitorHash: true },
      distinct: ["visitorHash"],
    }),
    prisma.analyticsEvent.findMany({
      where: { cardId: { in: cardIds } },
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { card: true },
    }),
  ]);

  return {
    owner,
    cards,
    metrics: {
      totalEvents: totalViews,
      qrScans,
      nfcTaps,
      vcfDownloads,
      linkClicks,
      uniqueVisitors: uniqueVisitors.length,
      cards: cards.length,
    },
    recentEvents,
  };
}
