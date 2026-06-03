import type { CardPreviewData } from '../data/mockDashboardData';

type CardPreviewProps = {
  card: CardPreviewData;
};

export default function CardPreview({ card }: CardPreviewProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-800/70 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900/95 p-6 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{card.title}</p>
            <h3 className="mt-3 text-3xl font-semibold text-white">{card.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{card.role} · {card.company}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 p-4 text-right">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Preview</p>
            <div className="mt-3 rounded-2xl bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">Live card</div>
          </div>
        </div>

        <div className="grid gap-4 rounded-3xl bg-slate-950/70 p-5 sm:grid-cols-3">
          {card.tags.map((tag) => (
            <span key={tag} className="rounded-2xl bg-slate-900/90 px-3 py-2 text-xs uppercase tracking-[0.28em] text-slate-300">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Scans</p>
          <p className="mt-3 text-2xl font-semibold text-white">{card.stats.scanned.toLocaleString()}</p>
        </div>
        <div className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">NFC taps</p>
          <p className="mt-3 text-2xl font-semibold text-white">{card.stats.nfc.toLocaleString()}</p>
        </div>
        <div className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-5 text-sm text-slate-300">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Connections</p>
          <p className="mt-3 text-2xl font-semibold text-white">{card.stats.connections}</p>
        </div>
      </div>
    </div>
  );
}
