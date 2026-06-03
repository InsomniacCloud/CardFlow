import type { Metric } from '../data/mockDashboardData';

type MetricCardProps = {
  metric: Metric;
};

export default function MetricCard({ metric }: MetricCardProps) {
  return (
    <article className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{metric.label}</p>
        <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">{metric.delta}</span>
      </div>
      <p className="mt-5 text-4xl font-semibold text-white">{metric.value}</p>
      <p className="mt-3 text-sm leading-6 text-slate-400">{metric.description}</p>
    </article>
  );
}
