export default function AnalyticsPanel() {
  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Analytics</p>
          <h3 className="mt-3 text-xl font-semibold text-white">Engagement trends</h3>
        </div>
        <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-violet-300">Mock</span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Weekly growth</p>
          <p className="mt-3 text-lg font-semibold text-white">+12.6%</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Top channel</p>
          <p className="mt-3 text-lg font-semibold text-white">Digital card</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-6 text-slate-400">Placeholder for analytics panel content, including mock trend highlights and top metrics.</p>
    </section>
  );
}
