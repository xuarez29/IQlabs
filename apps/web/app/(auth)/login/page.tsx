import Link from 'next/link';

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6">
      <div>
        <h1 className="text-3xl font-semibold">Accede con tu correo</h1>
        <p className="mt-2 text-sm text-slate-600">
          Te enviaremos un enlace mágico a tu bandeja para autenticarse de forma segura.
        </p>
      </div>
      <form className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-700" htmlFor="email">
          Correo electrónico
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="tupaciente@correo.com"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none"
          required
        />
        <button
          type="submit"
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary/90"
        >
          Enviar enlace
        </button>
      </form>
      <p className="text-xs text-slate-500">
        Al continuar aceptas el{' '}
        <Link href="/privacy" className="text-primary underline">
          Aviso de privacidad
        </Link>
        .
      </p>
    </section>
  );
}
