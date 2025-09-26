'use client';

import { useState } from 'react';

interface UploadState {
  isLoading: boolean;
  statusMessage: string;
  error?: string;
}

export function UploadCard() {
  const [state, setState] = useState<UploadState>({ isLoading: false, statusMessage: '' });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const file = formData.get('file');
    if (!(file instanceof File)) {
      setState({ isLoading: false, statusMessage: '', error: 'Selecciona un archivo PDF.' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setState({
        isLoading: false,
        statusMessage: '',
        error: 'El archivo excede 5 MB. Lo enviaremos a cola en la versión completa.'
      });
      return;
    }

    setState({ isLoading: true, statusMessage: 'Procesando…' });

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL ?? ''}/documents/upload`,
        {
          method: 'POST',
          body: formData
        }
      );
      const data = await response.json();
      setState({
        isLoading: false,
        statusMessage: `Documento ${data.document_id.slice(0, 8)} en estado ${data.status}`
      });
    } catch (error) {
      setState({
        isLoading: false,
        statusMessage: '',
        error: 'No pudimos enviar el documento. Intenta nuevamente.'
      });
      console.error(error);
    }
  }

  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">Sube tu análisis en PDF</h2>
      <p className="mt-1 text-sm text-slate-500">
        Para el MVP aceptamos archivos de hasta 5 MB. Si es más grande lo procesaremos en segundo
        plano.
      </p>
      <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
        <input
          type="file"
          name="file"
          accept="application/pdf"
          className="block w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
          required
        />
        <button
          type="submit"
          disabled={state.isLoading}
          className="w-fit rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-primary/50"
        >
          {state.isLoading ? 'Enviando…' : 'Procesar PDF'}
        </button>
        {state.statusMessage && (
          <p className="text-sm text-slate-600">{state.statusMessage}</p>
        )}
        {state.error && <p className="text-sm text-danger">{state.error}</p>}
      </form>
    </div>
  );
}
