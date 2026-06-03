export default function NFCPanel() {
  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">NFC insights</p>
          <h3 className="mt-3 text-xl font-semibold text-white">Tap performance</h3>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-emerald-300">Mock</span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Tap rate</p>
          <p className="mt-3 text-lg font-semibold text-white">3.4K</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Active tags</p>
          <p className="mt-3 text-lg font-semibold text-white">18</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-6 text-slate-400">Placeholder for NFC panel UI showing mock tap counts, live triggers, and usage trends.</p>
    </section>
  );
}
