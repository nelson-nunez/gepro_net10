# ADR-0002: Tokens de color semánticos y PrimeNG como librería de componentes

- **Estado**: Aceptada
- **Fecha**: 2026-11-29

## Contexto

El frontend Angular 19 necesita un aspecto consistente con modo claro y oscuro (spec 004) y una librería de componentes para grillas, formularios y botones. Sin una regla, cada componente acabaría con colores propios y el cambio de modo obligaría a tocar cada uno.

## Decisión

- Los colores viven **solo** en `GePro/src/styles/tokens.css`, como variables CSS semánticas (`--bg-surface`, `--accent`, etc.) con sus valores para claro y oscuro. Los componentes consumen únicamente `var(--token)`.
- El modo se controla con el atributo `data-theme` del `<html>`. Sin elección guardada se sigue `prefers-color-scheme`. `ThemeService` aplica y guarda la elección.
- La librería de componentes es **PrimeNG 19.1.x** (rama estable compatible con Angular 19; no la rama LTS de pago) con el preset `GeProPreset` (`core/theme/gepro-preset.ts`), cuyos colores son todos `var(--token)`.
- `npm test` ejecuta primero `scripts/check-colors.mjs`, que falla si hay colores literales fuera de `tokens.css`.

## Consecuencias

- Cambiar el aspecto o añadir un modo es editar `tokens.css`, sin tocar componentes.
- Los pares de color están cubiertos por un test de contraste WCAG: un valor nuevo que no cumpla rompe el test.
- Hay que declarar en el preset cada grupo de tokens de PrimeNG que se use (`colorScheme`); si un componente nuevo muestra un color propio del tema Aura, se agrega ese token al preset.
- `npm audit` reporta hallazgos en `primeng` y `@angular/animations` por propagación de los avisos de `@angular/*` 19 ya existentes, no por vulnerabilidades propias de PrimeNG.

## Alternativas descartadas

- **Syncfusion**: descartada por el usuario; no estaba instalada.
- **Colores directos en cada componente**: rápido al inicio, pero hace inviable el cambio de modo y la consistencia.
- **Un tema de PrimeNG distinto por modo**: duplica valores; con variables CSS un solo esquema sirve para ambos modos.
