type TopbarProps = {
  title: string;
  subtitle: string;
};

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Workspace</p>
          <h1 className="mt-3 text-3xl font-semibold text-white">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Status</p>
            <p className="mt-2 text-base text-white">Running mock preview</p>
          </div>
          <div className="rounded-2xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Version</p>
            <p className="mt-2 text-base text-white">UI-only</p>
          </div>
        </div>
      </div>
    </header>
  );
}
