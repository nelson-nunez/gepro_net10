# Tareas — 004 Paleta de colores (modo claro y oscuro)

> Cada tarea es una **rebanada vertical** (atraviesa las capas necesarias, se puede probar y commitear sola).
> Se ejecutan en orden con `/tdd`. Un commit por tarea.
> Los tests de Angular corren con `npm test` (Karma + Jasmine). Para una corrida única: `npx ng test --watch=false --browsers=ChromeHeadless` (desde `GePro/`).

| # | Tarea | Criterios | Capas | Estado |
|---|---|---|---|---|
| 1 | _Tracer bullet_: archivo único de tokens (claro y oscuro) cargado en la app, y test que lee los valores y verifica los contrastes | CA-01, CA-07 | Angular | ☐ |
| 2 | Estructura base de la UI (cabecera, barra lateral, contenido) en lugar de la plantilla de Angular, con botón primario, botón secundario y foco de teclado con tokens | CA-05, CA-06 | Angular | ☐ |
| 3 | Modo claro/oscuro: `ThemeService` (modo del sistema por defecto, botón de dos estados en la cabecera y persistencia) | CA-03, CA-04 | Angular | ☐ |
| 4 | Guarda contra colores literales: script que falla si hay HEX, RGB o HSL fuera del archivo de tokens, enlazado a `npm test` | CA-02 | Angular | ☐ |
| 5 | PrimeNG: dependencia y tema enlazado a los tokens en ambos modos | CA-08 | Angular | ☐ |
| 6 | Documentación (`angular.md`, `CLAUDE.md`) y cierre | todos | Docs | ☐ |

## Notas por tarea

### Tarea 1
- **Test rojo primero**: un spec que carga `styles.css` (ya incluido en `angular.json` > `test` > `styles`), fija `data-theme` en `<html>` y lee cada variable CSS con `getComputedStyle`. Verifica los 17 tokens de la sección 5 y los 4 de la 5.1, en claro y oscuro, con los valores exactos de la spec. Un segundo spec calcula el contraste WCAG de cada par de la sección 7 y exige el mínimo (4.5:1 texto, 3:1 componentes de UI).
- **Hecho cuando**: `src/styles/tokens.css` es el único lugar con los colores, `styles.css` lo importa, y ambos specs pasan.
- **Ojo**: `text-muted` sobre `bg-surface` en claro (3.19) y `border-strong` (3.19, 3.24) solo se exigen a 3:1; `text-muted` es de uso no esencial (RN-04) y no entra en el mínimo de texto. Cuidado de no marcar ese par como texto normal.

### Tarea 2
- **Test rojo primero**: el botón primario muestra `accent` de fondo y `text-on-accent` de texto; el hover y el presionado cambian a `accent-hover` y `accent-pressed`; un elemento enfocable por teclado muestra contorno con `focus-ring`.
- **Hecho cuando**: `AppComponent` usa solo tokens (sin la plantilla generada, que trae colores propios) y se ajustan los tests generados de `app.component.spec.ts`, que esperan el texto "Hello, GePro" de esa plantilla. Los componentes son NgModule (`standalone: false`).
- **Ojo**: el hover y el presionado no se pueden provocar con eventos sintéticos en CSS; se prueban leyendo el valor que define la regla (por ejemplo, forzando la clase o el estado) y no emulando el puntero. Se decide al escribir el test.

### Tarea 3
- **Test rojo primero**: sin preferencia guardada y con el sistema en oscuro (`matchMedia` simulado), `ThemeService` entrega oscuro; con el sistema en claro, claro. Al alternar desde la cabecera se aplica `data-theme` y se guarda en `localStorage`; un servicio nuevo (simula la recarga) lee la elección guardada.
- **Hecho cuando**: el botón de la cabecera alterna entre dos modos (D-05), con texto o ícono accesible, y el modo se aplica al cargar sin parpadeo visible.
- **Ojo**: hay que aplicar la regla `prefers-color-scheme` en CSS cuando no hay `data-theme`, y que `data-theme` explícito la anule.

### Tarea 4
- **Test rojo primero**: el script detecta un color literal en un archivo de prueba y falla; sobre el árbol real, no encuentra ninguno fuera de `src/styles/tokens.css`.
- **Hecho cuando**: `npm test` ejecuta primero el script y luego Karma.
- **Ojo**: el script revisa `src/**/*.css`, `*.html` y `*.ts` (estilos en línea). Los ratios y valores de los tests (`*.spec.ts`) quedan excluidos por contener los valores de la spec.

### Tarea 5
- **Antes**: confirmar con la documentación vigente de PrimeNG la versión compatible con Angular 19 y la forma de personalizar el tema (Q-01); ejecutar `npm audit` sobre lo nuevo y avisar si hay un hallazgo.
- **Test rojo primero**: un componente de PrimeNG (botón, input y tabla) renderizado en ambos modos toma `accent`, `border-strong` y `bg-surface` de los tokens, no los del tema por defecto.
- **Hecho cuando**: el tema de PrimeNG se alimenta de las variables CSS de los tokens y el cambio de modo (`data-theme`) lo afecta sin tocar componentes.

### Tarea 6
- **Hecho cuando**: `Docs/architecture/angular.md` describe los tokens, el `ThemeService`, la regla de no usar colores literales y PrimeNG; `CLAUDE.md` lo refleja; se recorren los CA-01 a CA-08 con su test; `Estado: Implementada`.
