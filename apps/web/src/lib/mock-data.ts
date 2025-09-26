import type { StatusVariant } from '@/components/ui/status-pill';

type Provenance = 'pdf_range' | 'csv_fallback' | 'manual_review';

export interface AnalytePreview {
  code: string;
  name: string;
  value: string;
  unit: string;
  range: string;
  status: StatusVariant;
  provenance: Provenance;
}

export interface TrendSample {
  code: string;
  label: string;
  data: Array<{ date: string; value: number }>;
  latestStatus: StatusVariant;
  reference: string;
}

export interface SummaryCard {
  title: string;
  value: string;
  status: StatusVariant;
  description: string;
}

export interface DashboardSummary {
  cards: SummaryCard[];
}

export const exampleDashboardData = {
  analytes: [
    {
      code: 'GLU',
      name: 'Glucosa',
      value: '95',
      unit: 'mg/dL',
      range: '70 – 99',
      status: 'NORMAL',
      provenance: 'pdf_range'
    },
    {
      code: 'HDL',
      name: 'Colesterol HDL',
      value: '38',
      unit: 'mg/dL',
      range: '> 40',
      status: 'LOW',
      provenance: 'csv_fallback'
    },
    {
      code: 'LDL',
      name: 'Colesterol LDL',
      value: '162',
      unit: 'mg/dL',
      range: '< 130',
      status: 'HIGH',
      provenance: 'pdf_range'
    }
  ] as AnalytePreview[],
  trends: [
    {
      code: 'GLU',
      label: 'Glucosa (mg/dL)',
      data: [
        { date: '2023-01', value: 92 },
        { date: '2023-05', value: 95 },
        { date: '2023-09', value: 101 },
        { date: '2024-01', value: 95 }
      ],
      latestStatus: 'NORMAL',
      reference: '70 – 99'
    },
    {
      code: 'HDL',
      label: 'HDL (mg/dL)',
      data: [
        { date: '2023-01', value: 43 },
        { date: '2023-05', value: 41 },
        { date: '2023-09', value: 39 },
        { date: '2024-01', value: 38 }
      ],
      latestStatus: 'LOW',
      reference: '> 40'
    }
  ] as TrendSample[],
  summary: {
    cards: [
      {
        title: 'Hallazgos relevantes',
        value: '3',
        status: 'LIMIT',
        description: '1 fuera de rango, 2 en vigilancia'
      },
      {
        title: 'Último análisis',
        value: 'Oct 2024',
        status: 'NORMAL',
        description: 'Procesado con pipeline síncrono'
      },
      {
        title: 'Alertas activas',
        value: '1',
        status: 'HIGH',
        description: 'HDL bajo persistente, sugiere intervención'
      }
    ]
  } satisfies DashboardSummary
};
