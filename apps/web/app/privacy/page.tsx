import { disclaimerVersion, t } from '@/lib/i18n';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-semibold">Aviso de privacidad</h1>
      <p className="mt-2 text-sm text-slate-500">Versión {disclaimerVersion}</p>
      <div className="mt-6 space-y-4 text-sm text-slate-600">
        <p>
          IQlabs recopila únicamente la información necesaria para procesar tus estudios clínicos:
          nombre, correo electrónico, sexo, fecha de nacimiento opcional y los reportes PDF que nos
          compartes.
        </p>
        <p>
          Usamos Supabase para autenticación y almacenamiento cifrado. Tus datos se conservan por 24
          meses y puedes solicitar su eliminación o exportación en cualquier momento desde la
          sección de cuenta.
        </p>
        <p>{t('disclaimer.primary')}</p>
        <p>{t('disclaimer.secondary')}</p>
        <p>
          Contacto de privacidad:{' '}
          <a href="mailto:privacidad@iqlabs.mx" className="text-primary underline">
            privacidad@iqlabs.mx
          </a>
        </p>
      </div>
    </div>
  );
}
