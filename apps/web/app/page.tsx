import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-6 px-6 text-center">
      <span className="rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
        MVP IQlabs
      </span>
      <h1 className="text-4xl font-semibold sm:text-5xl">
        Convierte tus resultados de laboratorio en insights comprensibles
      </h1>
      <p className="max-w-2xl text-lg text-slate-600">
        Sube tus PDF médicos, obtén un resumen en lenguaje claro y comparte con tu médico de forma
        segura. Próximamente: historial, alertas y reportes descargables.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/dashboard"
          className="rounded-md bg-primary px-5 py-2 text-base font-semibold text-white shadow-sm hover:bg-primary/90"
        >
          Ir al dashboard (demo)
        </Link>
        <Link
          href="/login"
          className="rounded-md border border-slate-300 px-5 py-2 text-base font-semibold text-slate-700 hover:bg-white"
        >
          Iniciar sesión
        </Link>
      </div>
    </div>
  );
}
