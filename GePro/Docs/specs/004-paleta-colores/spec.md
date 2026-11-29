# 004 — Paleta de colores (modo claro y oscuro)

- **Estado**: Aprobada
- **Aprobación**: explícita del usuario (2026-11-29), con las decisiones D-01 a D-05 de la sección 11
- **Fecha**: 2026-11-29
- **Capas afectadas**: Angular

## 1. Problema y objetivo

Definir la paleta de colores única de GePro, con un modo claro y un modo oscuro, expresada como tokens semánticos. Toda la UI usa esos tokens y nunca colores sueltos, para que el aspecto sea consistente y el cambio de modo no requiera tocar componentes.

**Estado de ánimo:** resistente, limpio, utilitario.
**Uso ideal:** interfaz de tablero SaaS (grillas, formularios, indicadores).

## 2. Alcance

**Dentro**
- Un único archivo de tokens (variables CSS) con los valores de la sección 5 para ambos modos.
- Modo por defecto según el sistema operativo (`prefers-color-scheme`), con alternancia manual desde la cabecera y persistencia de la elección entre sesiones.
- Estados del botón primario y contorno de foco de teclado con los tokens.
- Test automatizado que recalcula el contraste de los pares de tokens (sección 7).
- Configuración de PrimeNG (librería de componentes elegida) para que sus grillas, inputs y botones usen los tokens en ambos modos. Incluye agregar la dependencia, que hoy no está en `GePro/package.json`.

**Fuera**
- Tipografía, espaciados, radios y sombras (otra spec de design tokens).
- Modo de alto contraste específico.
- Paleta para gráficos de datos con más de 4 series.
- Temas por cliente o marca blanca.
- Cambios en backend (API, Business, DataAccess, Model).

## 3. Términos del dominio

La spec es de interfaz y no introduce términos nuevos en `CONTEXT.md`. Las acciones de ejemplo (Crear producto, Nuevo empleado) usan los términos de `CONTEXT.md` (Empleado) y del propósito del sistema (Producto).

## 4. Paleta base

### 4.1 Colores dados (modo claro)

| Nombre | HEX | Rol principal |
|---|---|---|
| Grafito | `#2b2f33` | Texto principal, barra lateral |
| Pizarra | `#50565c` | Texto secundario |
| Acero | `#8a9197` | Texto atenuado, bordes de controles |
| Niebla | `#c9cdd1` | Bordes y divisores decorativos |
| Nube | `#f2f3f4` | Fondo de la aplicación |
| Naranja señal | `#ff6a2a` | Llamados a la acción (CTA) |

### 4.2 Colores derivados (necesarios para cumplir contraste)

| Nombre | HEX | Motivo |
|---|---|---|
| Blanco | `#ffffff` | Superficie de tarjetas y paneles sobre el fondo Nube |
| Tinta | `#16181b` | Texto sobre el naranja (el blanco sobre `#ff6a2a` da 2.86:1 y no pasa WCAG) |
| Naranja hover | `#ff8650` | Estado hover del CTA |
| Naranja presionado | `#e85a1c` | Estado presionado del CTA |
| Naranja texto | `#c2410c` | Links y texto de acento sobre fondo claro (`#ff6a2a` como texto no alcanza el contraste) |

## 5. Tokens semánticos

Los componentes solo consumen estos tokens. El valor cambia según el modo.

| Token | Uso | Claro | Oscuro |
|---|---|---|---|
| `bg-app` | Fondo general | `#f2f3f4` | `#16181b` |
| `bg-surface` | Tarjetas, grillas, modales | `#ffffff` | `#1f2327` |
| `bg-surface-raised` | Hover de filas, menús, popovers | `#f2f3f4` | `#2b2f33` |
| `bg-sidebar` | Barra lateral y cabecera | `#2b2f33` | `#1f2327` |
| `text-primary` | Texto principal | `#2b2f33` | `#e6e8ea` |
| `text-secondary` | Etiquetas, metadatos | `#50565c` | `#a7adb3` |
| `text-muted` | Placeholder, deshabilitado | `#8a9197` | `#8a9197` |
| `text-on-sidebar` | Texto en barra lateral | `#f2f3f4` | `#e6e8ea` |
| `text-on-sidebar-muted` | Ítems inactivos del menú | `#c9cdd1` | `#a7adb3` |
| `border-subtle` | Divisores, separadores de grilla | `#c9cdd1` | `#2b2f33` |
| `border-strong` | Borde de inputs, selects, checkboxes | `#8a9197` | `#6b7279` |
| `accent` | Fondo del CTA | `#ff6a2a` | `#ff7a3d` |
| `accent-hover` | CTA en hover | `#ff8650` | `#ff9361` |
| `accent-pressed` | CTA presionado | `#e85a1c` | `#ff6a2a` |
| `text-on-accent` | Texto e íconos sobre el CTA | `#16181b` | `#16181b` |
| `accent-text` | Links y texto de acento sobre fondos de contenido (no sobre `bg-sidebar`) | `#c2410c` | `#ff8a55` |
| `focus-ring` | Contorno de foco de teclado | `#c2410c` | `#ff8a55` |

### 5.1 Colores de estado (aprobados, decisión D-01)

Un tablero necesita éxito, advertencia, error e información. No venían en el pedido, así que se aprobaron tonos apagados acordes al estilo utilitario.

| Token | Claro | Oscuro |
|---|---|---|
| `status-success` | `#1e7f4f` | `#4cc38a` |
| `status-warning` | `#8a5a00` | `#f5b83d` |
| `status-error` | `#b42318` | `#f97066` |
| `status-info` | `#1f5fa8` | `#6aa7f0` |

## 6. Reglas de uso

- **RN-01**: El naranja es escaso: solo la acción principal de cada vista (Guardar, Crear producto, Nuevo empleado). Como máximo un CTA naranja visible por vista o modal. Las acciones secundarias usan botón con borde `border-strong` y texto `text-primary`.
- **RN-02**: El naranja no se usa para estados de error ni advertencias, para no confundir "acción" con "problema".
- **RN-03**: El texto sobre el CTA es siempre `text-on-accent` (`#16181b`), nunca blanco.
- **RN-04**: `text-muted` (`#8a9197`) solo para placeholders, texto deshabilitado o información no esencial. No para texto que el usuario necesite leer.
- **RN-05**: `border-subtle` (`#c9cdd1`) es decorativo. Los controles interactivos usan `border-strong`, que sí alcanza 3:1.
- **RN-06**: El color nunca es el único indicador de estado: va acompañado de ícono o texto.
- **RN-07**: Ningún componente usa HEX literales. Solo tokens.
- **RN-08**: El modo por defecto es el del sistema operativo (`prefers-color-scheme`). El usuario puede forzar claro u oscuro con un botón que alterna entre los dos modos, y la elección se recuerda entre sesiones. No hay opción para volver al modo del sistema una vez elegido un modo (decisión D-05).

## 7. Contrastes verificados (WCAG 2.1)

Mínimos: 4.5:1 texto normal (AA), 3:1 texto grande y componentes de UI. Los ratios fueron recalculados al redactar la spec y coinciden.

| Combinación | Claro | Oscuro | Resultado |
|---|---|---|---|
| `text-primary` sobre `bg-surface` | 13.49 | 12.87 | AAA |
| `text-primary` sobre `bg-app` | 12.14 | 14.48 | AAA |
| `text-secondary` sobre `bg-surface` | 7.43 | 6.98 | AAA / AA |
| `text-secondary` sobre `bg-app` | 6.69 | 7.85 | AA |
| `text-muted` sobre `bg-surface` | 3.19 | 4.95 | Solo uso no esencial (RN-04) |
| `text-on-sidebar` sobre `bg-sidebar` | 12.14 | 12.87 | AAA |
| `text-on-sidebar-muted` sobre `bg-sidebar` | 8.44 | 6.98 | AAA / AA |
| `text-on-accent` sobre `accent` | 6.22 | 6.86 | AA |
| `text-on-accent` sobre `accent-hover` | 7.44 | 8.13 | AA |
| `text-on-accent` sobre `accent-pressed` | 5.01 | 6.22 | AA |
| `accent-text` sobre `bg-surface` | 5.18 | 6.79 | AA |
| `accent-text` sobre `bg-app` | 4.66 | 7.64 | AA |
| `border-strong` sobre `bg-surface` | 3.19 | 3.24 | Pasa 3:1 (UI) |
| `status-*` sobre `bg-surface` | 5.00 a 6.57 | 5.68 a 8.89 | AA |

Combinaciones que **no** pasan y quedan prohibidas: `accent-text` sobre `bg-sidebar` en modo claro (2.60), blanco sobre `#ff6a2a` (2.86), `#ff6a2a` como texto sobre fondo claro, `#8a9197` como texto sobre `#f2f3f4` (2.87).

## 8. Contrato de API, modelo de datos y reglas de validación

No aplica. Sin cambios de backend, esquema ni migración.

## 9. Pantallas (Angular)

- **Cabecera**: incluye un botón que alterna entre modo claro y modo oscuro. Usa `bg-sidebar` y `text-on-sidebar`.
- **Barra lateral**: `bg-sidebar`, ítems inactivos con `text-on-sidebar-muted`, ítem activo con `text-on-sidebar` en negrita y `aria-current="page"`. No usa `accent-text`: sobre `bg-sidebar` en modo claro da 2.60:1 y no pasa WCAG (corrección del 2026-11-29 al implementar).
- **Botón primario**: `accent` de fondo, `text-on-accent` de texto; `accent-hover` y `accent-pressed` en esos estados.
- **Botón secundario**: borde `border-strong`, texto `text-primary`.
- **Foco de teclado**: contorno con `focus-ring` en todo elemento enfocable.
- **Estados de datos** (cargando / vacío / error): el error usa `status-error` junto con ícono o texto (RN-06), nunca el naranja.

## 10. Criterios de aceptación

Cada criterio se convierte en al menos un test.

- [ ] **CA-01**: Dado el frontend, cuando se inspeccionan los estilos, entonces existe un único archivo de tokens con todos los tokens de las secciones 5 y 5.1 para ambos modos, con los valores exactos de esta spec.
- [ ] **CA-02**: Dados los archivos de estilos y las plantillas de los componentes, cuando se buscan colores HEX, RGB o HSL literales, entonces no aparece ninguno fuera del archivo de tokens.
- [ ] **CA-03**: Dado el sistema en modo oscuro y sin preferencia guardada, cuando se carga la aplicación, entonces se muestra en modo oscuro; con el sistema en claro, se muestra en claro.
- [ ] **CA-04**: Dado un usuario en la aplicación, cuando alterna el modo desde la cabecera y recarga la página, entonces se mantiene el modo elegido.
- [ ] **CA-05**: Dado un botón primario, cuando está en reposo, en hover y presionado, entonces usa `accent`, `accent-hover` y `accent-pressed` de fondo y `text-on-accent` de texto.
- [ ] **CA-06**: Dado cualquier elemento enfocable, cuando se navega con teclado, entonces muestra un contorno visible con `focus-ring`.
- [ ] **CA-07**: Dados los pares de tokens de la sección 7, cuando corre el test de contraste, entonces recalcula cada ratio, cumple el mínimo indicado (4.5:1 texto, 3:1 componentes de UI) y falla si alguno baja del mínimo.
- [ ] **CA-08**: Dado PrimeNG configurado, cuando se muestran sus grillas, inputs y botones en ambos modos, entonces toman los colores de los tokens y no los del tema por defecto de la librería.

## 11. Preguntas abiertas

- **Q-01**: Versión de PrimeNG compatible con Angular 19 y forma de enlazar su tema a los tokens (preset propio o variables CSS). Se decide al implementar la tarea de PrimeNG, verificando la documentación vigente de la librería.

Decisiones tomadas (2026-11-29):

- **D-01**: Se aprueban los colores de estado propuestos (5.1).
- **D-02**: Tarjetas blancas (`#ffffff`) sobre el fondo Nube (`#f2f3f4`).
- **D-03**: Barra lateral oscura (`#2b2f33`) también en modo claro.
- **D-04**: Librería de componentes: PrimeNG (no Syncfusion).
- **D-05**: El control de modo es un botón de dos estados (claro / oscuro).

## Anexo A. Referencia de implementación (CSS)

No es parte del contrato, solo orientación para `to-tasks`.

```css
:root,
[data-theme="light"] {
  --bg-app: #f2f3f4;
  --bg-surface: #ffffff;
  --bg-surface-raised: #f2f3f4;
  --bg-sidebar: #2b2f33;
  --text-primary: #2b2f33;
  --text-secondary: #50565c;
  --text-muted: #8a9197;
  --text-on-sidebar: #f2f3f4;
  --text-on-sidebar-muted: #c9cdd1;
  --border-subtle: #c9cdd1;
  --border-strong: #8a9197;
  --accent: #ff6a2a;
  --accent-hover: #ff8650;
  --accent-pressed: #e85a1c;
  --text-on-accent: #16181b;
  --accent-text: #c2410c;
  --focus-ring: #c2410c;
  --status-success: #1e7f4f;
  --status-warning: #8a5a00;
  --status-error: #b42318;
  --status-info: #1f5fa8;
}

[data-theme="dark"] {
  --bg-app: #16181b;
  --bg-surface: #1f2327;
  --bg-surface-raised: #2b2f33;
  --bg-sidebar: #1f2327;
  --text-primary: #e6e8ea;
  --text-secondary: #a7adb3;
  --text-muted: #8a9197;
  --text-on-sidebar: #e6e8ea;
  --text-on-sidebar-muted: #a7adb3;
  --border-subtle: #2b2f33;
  --border-strong: #6b7279;
  --accent: #ff7a3d;
  --accent-hover: #ff9361;
  --accent-pressed: #ff6a2a;
  --text-on-accent: #16181b;
  --accent-text: #ff8a55;
  --focus-ring: #ff8a55;
  --status-success: #4cc38a;
  --status-warning: #f5b83d;
  --status-error: #f97066;
  --status-info: #6aa7f0;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* mismos valores que [data-theme="dark"] */
  }
}
```
