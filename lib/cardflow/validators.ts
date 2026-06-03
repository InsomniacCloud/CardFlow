export type CardPayload = {
  fullName: string;
  slug: string;
  jobTitle?: string | null;
  company?: string | null;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  location?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  logoUrl?: string | null;
  isActive?: boolean;
};

export type CardLinkPayload = {
  label: string;
  url: string;
  type?: string;
  sortOrder?: number;
};

function cleanString(value: unknown) {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : undefined;
}

function cleanNullableString(value: unknown) {
  return cleanString(value) ?? null;
}

function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function parseCardPayload(input: unknown): CardPayload {
  const data = input && typeof input === "object" ? (input as Record<string, unknown>) : {};

  const fullName = cleanString(data.fullName);
  const rawSlug = cleanString(data.slug);

  if (!fullName) {
    throw new Error("fullName is required.");
  }

  if (!rawSlug) {
    throw new Error("slug is required.");
  }

  const slug = normalizeSlug(rawSlug);

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("slug must contain lowercase letters, numbers, and hyphens only.");
  }

  const website = cleanNullableString(data.website);
  if (website && !/^https?:\/\//i.test(website)) {
    throw new Error("website must start with http:// or https://");
  }

  const email = cleanNullableString(data.email);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("email is invalid.");
  }

  return {
    fullName,
    slug,
    jobTitle: cleanNullableString(data.jobTitle),
    company: cleanNullableString(data.company),
    email,
    phone: cleanNullableString(data.phone),
    website,
    location: cleanNullableString(data.location),
    bio: cleanNullableString(data.bio),
    avatarUrl: cleanNullableString(data.avatarUrl),
    logoUrl: cleanNullableString(data.logoUrl),
    isActive: typeof data.isActive === "boolean" ? data.isActive : true,
  };
}

export function parseCardLinkPayload(input: unknown): CardLinkPayload {
  const data = input && typeof input === "object" ? (input as Record<string, unknown>) : {};

  const label = cleanString(data.label);
  const url = cleanString(data.url);

  if (!label) {
    throw new Error("label is required.");
  }

  if (!url || !/^https?:\/\//i.test(url)) {
    throw new Error("url must start with http:// or https://");
  }

  return {
    label,
    url,
    type: cleanString(data.type) || "custom",
    sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 0,
  };
}

export function jsonError(message: string, status = 400) {
  return Response.json({ ok: false, error: message }, { status });
}
