export default function SettingsPanel() {
  return (
    <section className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Settings</p>
          <h3 className="mt-3 text-xl font-semibold text-white">App configuration</h3>
        </div>
        <span className="rounded-full bg-slate-500/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-slate-300">Mock</span>
      </div>
      <div className="mt-6 space-y-4 text-sm text-slate-300">
        <div className="rounded-3xl bg-slate-950/80 p-4">
          <p className="font-semibold text-white">Card visibility</p>
          <p className="mt-1 text-slate-400">Preview-only placeholder state for admin settings.</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4">
          <p className="font-semibold text-white">Notification mode</p>
          <p className="mt-1 text-slate-400">Mock controls for alerts and messages.</p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-6 text-slate-400">Placeholder panel for settings UI shell and configuration cards.</p>
    </section>
  );
}
