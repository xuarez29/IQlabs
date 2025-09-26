import { StatusPill } from '@/components/ui/status-pill';
import type { DashboardSummary } from '@/lib/mock-data';

interface Props {
  summary: DashboardSummary;
}

export function SummariesCard({ summary }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {summary.cards.map((card) => (
        <article
          key={card.title}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-700">{card.title}</h3>
              <p className="text-2xl font-bold text-slate-900">{card.value}</p>
            </div>
            <StatusPill status={card.status} />
          </div>
          <p className="mt-3 text-xs text-slate-500">{card.description}</p>
        </article>
      ))}
    </div>
  );
}
