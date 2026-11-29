# Frontend Angular 19 (`GePro/`)

Proyecto con **NgModules** (no standalone) hasta que un ADR diga lo contrario. Angular 19, tests con Karma + Jasmine (`npm test`), `npm start` sirve en `127.0.0.1`.

**Estado actual**: `GePro/GePro/src/app/` tiene el esqueleto (`app.module.ts`, `app-routing.module.ts`, `app.component.*`: cabecera, barra lateral y contenido) y `core/theme/` (tokens, `ThemeService`, preset de PrimeNG). `shared/` y `features/` de abajo son la **estructura objetivo**: se crean con la primera feature de frontend.

## Estructura objetivo

```
src/app/
  core/            # singleton: AuthService, interceptors (JWT, errores), guards, layout
    theme/         # ThemeService (modo claro/oscuro) y gepro-preset.ts (tema de PrimeNG)
  shared/          # componentes/pipes/directivas reutilizables + SharedModule
  features/
    xxx/           # una carpeta por feature (término de CONTEXT.md)
      xxx.module.ts
      xxx-routing.module.ts
      components/  # presentacionales ("tontos"): @Input/@Output
      pages/       # contenedores enrutados
      services/    # XxxApiService (HTTP) 
      models/      # interfaces TypeScript espejo de los DTOs
  app.module.ts, app-routing.module.ts
```

## Reglas

- **Lazy loading** por feature en `app-routing.module.ts` (`loadChildren`).
- **HTTP solo en servicios** (`XxxApiService`), con `HttpClient` tipado. Los componentes no llaman a `HttpClient`.
- **Sin lógica de negocio en componentes**: formatean, validan formato y delegan.
- **Interceptors** en `core`: añadir el JWT y traducir `ProblemDetails` a un mensaje de usuario.
- **Guards** para rutas autenticadas; el rol/permiso usa los términos de `CONTEXT.md`.
- **Formularios reactivos** (`FormGroup`) con validadores que reflejan las validaciones `VAL-xx` de la spec.
- Cada pantalla gestiona tres estados explícitos: cargando, vacío, error.
- Los modelos TypeScript reflejan los DTOs de la API; si cambia el contrato, cambian juntos.
- Textos de UI con los términos de `CONTEXT.md`.
- `strict: true` en TypeScript; sin `any` salvo justificación en comentario.

## Tests

- `npm test`: un test por criterio de aceptación que afecte a la UI, sobre servicios y componentes de página; el HTTP se simula con `HttpTestingController`.

## Errores típicos

- Llamar a `HttpClient` desde un componente.
- Un módulo gigante en lugar de uno por feature.
- Suscripciones sin cerrar (usar `async` pipe o `takeUntilDestroyed`).
- Duplicar reglas de negocio del backend en el cliente.

## Colores y modo claro/oscuro (spec 004, ADR-0002)

- **Solo tokens**: los colores se escriben únicamente en `src/styles/tokens.css` (variables CSS semánticas con sus valores en claro y oscuro). Los componentes usan `var(--bg-surface)`, `var(--accent)`, etc. Prohibido HEX, `rgb()`, `hsl()` u `oklch()` en cualquier otro CSS, HTML o TS. `npm test` ejecuta antes `scripts/check-colors.mjs`, que lo verifica.
- **Modo**: atributo `data-theme="light|dark"` en `<html>`. Sin elección guardada manda `prefers-color-scheme`. `ThemeService` (`core/theme`) expone `mode()` y `toggle()` y guarda la elección en `localStorage` (`gepro-theme`). El botón de modo está en la cabecera.
- **Reglas de uso**: el naranja (`accent`) es solo para la acción principal de la vista (`.btn-primary`, máximo una por vista); las demás acciones usan `.btn-secondary`. El texto sobre el naranja es `text-on-accent`, nunca blanco. `text-muted` solo para placeholders y deshabilitados. El color nunca es el único indicador de estado (acompañar con ícono o texto).
- **Estilos base** (`src/styles/base.css`): fondo y texto de la página, contorno de foco (`:focus-visible`) y botones, todos con tokens.
- **PrimeNG 19.1.x**: se configura en `AppModule` con `providePrimeNG` y el preset `GeProPreset`, cuyos colores son `var(--token)`. Si un componente de PrimeNG muestra un color del tema Aura, se agrega ese token al preset.
- **Contraste**: `design-tokens.spec.ts` recalcula los pares de la spec 004 (4.5:1 texto, 3:1 componentes de UI). Un token nuevo o cambiado debe pasarlo.
