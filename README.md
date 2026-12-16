# Acupuntura T.A.C

Sitio web del centro de acupuntura y medicina china Acupuntura T.A.C. Presenta el centro, sus terapias y profesionales, y facilita que los visitantes consulten y pidan turno por WhatsApp.

## Stack

- Next.js (App Router) + React + TypeScript (`strict`)
- Tailwind CSS
- Vitest + React Testing Library (unitarios y componentes), Playwright (end-to-end)
- ESLint + Prettier

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo en http://localhost:3000
npm run build      # build de producción
npm run start      # servir el build de producción
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest
npm run test:e2e   # Playwright
```

Antes de dar por terminado un cambio, `npm run lint`, `npm run typecheck` y `npm run test` tienen que pasar.

## Estructura

```
src/
  app/                 rutas, layout, metadata e ícono
  components/
    ui/                componentes genéricos reutilizables
    sections/          bloques de la página
  content/             textos y datos del sitio
  lib/                 utilidades (WhatsApp, JSON-LD)
public/
  brand/               isologotipos de la marca
  photos/              fotos del centro
  assets/moments/      animación de la sección Cursos
e2e/                   tests end-to-end
```

Todo el contenido editable (textos, terapias, preguntas frecuentes, testimonios, datos de contacto) vive en `src/content/`.