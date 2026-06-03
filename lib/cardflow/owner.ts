import { prisma } from "@/lib/prisma";

export async function getOwnerUser() {
  const email = process.env.CARDFLOW_OWNER_EMAIL || "owner@cardflow.local";
  const name = process.env.CARDFLOW_OWNER_NAME || "CardFlow Owner";

  return prisma.user.upsert({
    where: { email },
    update: { name },
    create: { email, name },
  });
}
