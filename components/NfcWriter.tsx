"use client";

import { useState } from "react";

declare global {
  interface Window {
    NDEFReader?: new () => {
      write: (message: { records: Array<{ recordType: string; data: string }> }) => Promise<void>;
    };
  }
}

export function NfcWriter({ url }: { url: string }) {
  const [status, setStatus] = useState("Ready.");

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("URL copied.");
    } catch {
      setStatus("Copy failed. Copy the URL manually.");
    }
  }

  async function writeTag() {
    if (!window.NDEFReader) {
      setStatus("Web NFC is unsupported here. Use Android Chrome or a native NFC writer app.");
      return;
    }

    try {
      const writer = new window.NDEFReader();
      await writer.write({ records: [{ recordType: "url", data: url }] });
      setStatus("NFC tag written.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "NFC write failed.");
    }
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-6">
      <p className="break-all font-mono text-sm text-violet-100">{url}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={writeTag} className="rounded-2xl bg-violet-300 px-4 py-3 text-sm font-black text-slate-950">
          Write NFC Tag
        </button>
        <button onClick={copyUrl} className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-white">
          Copy URL
        </button>
      </div>
      <p className="mt-4 text-sm text-slate-400">{status}</p>
    </div>
  );
}
