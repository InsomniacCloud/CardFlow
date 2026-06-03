export default function TeamPanel() {
  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Team</p>
          <h3 className="mt-3 text-xl font-semibold text-white">Team activity</h3>
        </div>
        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-amber-300">Mock</span>
      </div>
      <ul className="mt-6 space-y-3 text-sm text-slate-300">
        <li className="rounded-3xl bg-slate-950/80 p-4">
          <p className="font-semibold text-white">Jordan Blake</p>
          <p className="mt-1 text-slate-400">Uploaded new card design mockup.</p>
        </li>
        <li className="rounded-3xl bg-slate-950/80 p-4">
          <p className="font-semibold text-white">Priya Singh</p>
          <p className="mt-1 text-slate-400">Reviewed team access settings.</p>
        </li>
      </ul>
      <p className="mt-6 text-sm leading-6 text-slate-400">Placeholder for team panel content, with mock collaborator notes and states.</p>
    </section>
  );
}
