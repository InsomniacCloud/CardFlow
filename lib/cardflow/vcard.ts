import type { Card, CardLink } from "@prisma/client";

function escapeVCard(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function generateVCard(card: Card & { links?: CardLink[] }) {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCard(card.fullName)}`,
  ];

  if (card.company) lines.push(`ORG:${escapeVCard(card.company)}`);
  if (card.jobTitle) lines.push(`TITLE:${escapeVCard(card.jobTitle)}`);
  if (card.phone) lines.push(`TEL;TYPE=CELL:${escapeVCard(card.phone)}`);
  if (card.email) lines.push(`EMAIL;TYPE=INTERNET:${escapeVCard(card.email)}`);
  if (card.website) lines.push(`URL:${escapeVCard(card.website)}`);
  if (card.location) lines.push(`ADR;TYPE=WORK:;;${escapeVCard(card.location)};;;;`);
  if (card.bio) lines.push(`NOTE:${escapeVCard(card.bio)}`);

  for (const link of card.links || []) {
    lines.push(`URL;TYPE=${escapeVCard(link.type.toUpperCase())}:${escapeVCard(link.url)}`);
  }

  lines.push("END:VCARD");

  return `${lines.join("\r\n")}\r\n`;
}
