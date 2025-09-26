'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import type { TrendSample } from '@/lib/mock-data';
import { StatusPill } from '@/components/ui/status-pill';

interface Props {
  trend: TrendSample;
}

export function TrendChart({ trend }: Props) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-800">{trend.label}</h3>
          <p className="text-xs text-slate-500">{trend.reference}</p>
        </div>
        <StatusPill status={trend.latestStatus} />
      </div>
      <div className="mt-4 h-48">
        <ResponsiveContainer>
          <AreaChart data={trend.data} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${trend.code}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#47ABB1" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#47ABB1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} width={36} tickLine={false} />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ borderRadius: '0.75rem', borderColor: '#e2e8f0' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#0f766e"
              fill={`url(#gradient-${trend.code})`}
              fillOpacity={1}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
