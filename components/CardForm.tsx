"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type CardFormValue = {
  id?: string;
  fullName?: string;
  slug?: string;
  jobTitle?: string | null;
  company?: string | null;
  email?: string | null;
  phone?: string | null;
  website?: string | null;
  location?: string | null;
  bio?: string | null;
  isActive?: boolean;
};

export function CardForm({ card }: { card?: CardFormValue }) {
  const router = useRouter();
  const [status, setStatus] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving...");

    const formData = new FormData(event.currentTarget);

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      slug: String(formData.get("slug") || ""),
      jobTitle: String(formData.get("jobTitle") || ""),
      company: String(formData.get("company") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      website: String(formData.get("website") || ""),
      location: String(formData.get("location") || ""),
      bio: String(formData.get("bio") || ""),
      isActive: formData.get("isActive") === "true",
    };

    const endpoint = card?.id ? `/api/cards/${card.id}` : "/api/cards";
    const method = card?.id ? "PATCH" : "POST";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      setStatus(result.error || "Save failed.");
      return;
    }

    setStatus("Saved.");
    router.push("/dashboard/cards");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-2xl md:grid-cols-2">
      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Full name</span>
        <input name="fullName" required defaultValue={card?.fullName || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Slug</span>
        <input name="slug" required defaultValue={card?.slug || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Job title</span>
        <input name="jobTitle" defaultValue={card?.jobTitle || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Company</span>
        <input name="company" defaultValue={card?.company || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Email</span>
        <input name="email" type="email" defaultValue={card?.email || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Phone</span>
        <input name="phone" defaultValue={card?.phone || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Website</span>
        <input name="website" placeholder="https://example.com" defaultValue={card?.website || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Location</span>
        <input name="location" defaultValue={card?.location || ""} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <label className="grid gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Status</span>
        <select name="isActive" defaultValue={String(card?.isActive ?? true)} className="rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300">
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
      </label>

      <label className="grid gap-2 md:col-span-2">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Bio</span>
        <textarea name="bio" defaultValue={card?.bio || ""} className="min-h-28 rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-300" />
      </label>

      <div className="flex items-center justify-between gap-4 md:col-span-2">
        <p className="text-sm text-slate-400">{status}</p>
        <button type="submit" className="rounded-2xl bg-cyan-300 px-5 py-3 text-sm font-black text-slate-950">
          Save Card
        </button>
      </div>
    </form>
  );
}
