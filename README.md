# Portafolio

Portafolio personal construido con React, TypeScript y Vite. Incluye tema claro (blanco → rojo → rojo oscuro) y tema oscuro (rojo → negro → blanco), con toggle persistente y diseño responsive.

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview
```

## Estructura

- `src/components/` — componentes de cada sección (Navbar, Hero, About, Skills, Projects, Contact, Footer).
- `src/data/` — contenido editable de skills y proyectos (placeholder, listo para personalizar).
- `src/hooks/` — `useTheme` (claro/oscuro) y `useReveal` (animaciones al hacer scroll).
- `src/index.css` — tokens de color y utilidades globales.
