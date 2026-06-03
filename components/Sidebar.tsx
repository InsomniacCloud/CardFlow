import type { NavItem } from '../data/mockDashboardData';

type SidebarProps = {
  items: NavItem[];
};

export default function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl sm:sticky sm:top-6 sm:h-[calc(100vh-48px)]">
      <div className="space-y-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">CardFlow</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Dashboard</h2>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Navigation</p>
          <nav className="mt-4 space-y-2">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm transition ${
                  item.active ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.active ? <span className="text-xs text-cyan-300">Current</span> : null}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
