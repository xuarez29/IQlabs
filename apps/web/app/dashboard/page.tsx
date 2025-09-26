import { UploadCard } from '@/components/dashboard/upload-card';
import { StatusPill } from '@/components/ui/status-pill';
import { TrendChart } from '@/components/dashboard/trend-chart';
import { SummariesCard } from '@/components/dashboard/summaries-card';
import { Disclaimer } from '@/components/legal/disclaimer';
import { exampleDashboardData } from '@/lib/mock-data';

export default function DashboardPage() {
  const { analytes, trends, summary } = exampleDashboardData;

  return (
    <section className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">Resultados recientes</h1>
        <p className="text-sm text-slate-600">
          Esta vista de demo muestra cómo se presentarán tus análisis una vez procesados.
        </p>
      </header>

      <UploadCard />

      <SummariesCard summary={summary} />

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-lg font-semibold">Analitos clave</h2>
          <p className="text-xs text-slate-500">Top 10 con semáforo y origen registrado.</p>
        </div>
        <table className="w-full table-fixed text-sm">
          <thead className="text-left text-slate-500">
            <tr className="border-b border-slate-100">
              <th className="px-6 py-3">Analito</th>
              <th className="px-6 py-3">Valor</th>
              <th className="px-6 py-3">Estatus</th>
              <th className="px-6 py-3">Proveniencia</th>
            </tr>
          </thead>
          <tbody>
            {analytes.map((item) => (
              <tr key={item.code} className="border-b border-slate-100 last:border-b-0">
                <td className="px-6 py-4 font-medium text-slate-700">{item.name}</td>
                <td className="px-6 py-4">
                  <span className="font-semibold text-slate-900">
                    {item.value}
                    <span className="ml-1 text-xs text-slate-500">{item.unit}</span>
                  </span>
                  <p className="text-xs text-slate-500">Rango {item.range}</p>
                </td>
                <td className="px-6 py-4">
                  <StatusPill status={item.status} />
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">{item.provenance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {trends.map((trend) => (
          <TrendChart key={trend.code} trend={trend} />
        ))}
      </div>

      <Disclaimer />
    </section>
  );
}
