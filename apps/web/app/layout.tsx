import type { Metadata } from 'next';
import './globals.css';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'IQlabs',
  description: 'Seguimiento inteligente de resultados de laboratorio'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
