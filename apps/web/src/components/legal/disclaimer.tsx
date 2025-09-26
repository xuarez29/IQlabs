import { t, disclaimerVersion } from '@/lib/i18n';

export function Disclaimer() {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
      <p>{t('disclaimer.primary')}</p>
      <p className="mt-2">{t('disclaimer.secondary')}</p>
      <p className="mt-2 text-[10px] text-slate-400">Versión: {disclaimerVersion}</p>
    </div>
  );
}
