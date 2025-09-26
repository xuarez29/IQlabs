# IQlabs Web

Frontend Next.js 14 para pacientes, médicos y administradores.

## Scripts

- `pnpm dev` → entorno local.
- `pnpm build` → compila para producción.
- `pnpm lint` → ejecuta ESLint.

## Setup rápido

```bash
cd apps/web
pnpm install
cp .env.example .env.local
pnpm dev
```

## Páginas iniciales

- `/` Landing temporal.
- `/login` Formulario de enlace mágico (pendiente wiring Supabase).
- `/dashboard` Demo con semáforo, tendencias y disclaimer.
- `/privacy` Aviso de privacidad (cumplimiento LFPDPPP).

## Pendiente inmediato

- Conectar Supabase Auth con magic links.
- Llamar a `POST /api/documents/upload` y mostrar estados reales.
- Añadir vista de médico y panel de administración.
