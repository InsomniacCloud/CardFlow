import type { ActivityEvent } from '../data/mockDashboardData';

type ActivityFeedProps = {
  events: ActivityEvent[];
};

export default function ActivityFeed({ events }: ActivityFeedProps) {
  return (
    <div className="divide-y divide-slate-800/80">
      {events.map((event) => (
        <div key={event.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">{event.title}</p>
            <p className="mt-1 text-sm leading-6 text-slate-400">{event.detail}</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-slate-800/80 px-3 py-1">{event.badge}</span>
            <span>{event.timestamp}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
