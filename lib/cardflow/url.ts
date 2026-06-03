export function getAppUrl() {
  return (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");
}

export function getPublicCardUrl(slug: string, source?: "qr" | "nfc" | "link" | "direct") {
  const base = `${getAppUrl()}/c/${encodeURIComponent(slug)}`;
  return source ? `${base}?source=${source}` : base;
}

export function normalizeSource(value: unknown) {
  if (value === "qr" || value === "nfc" || value === "link" || value === "direct") {
    return value;
  }

  return "direct";
}
