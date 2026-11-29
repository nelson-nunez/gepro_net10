import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';

/**
 * Tema de PrimeNG enlazado a los tokens de GePro (spec 004, CA-08).
 * Todos los valores son variables CSS de src/styles/tokens.css: el cambio de modo
 * claro/oscuro lo resuelven los tokens, por eso ambos esquemas son iguales.
 */
const geProColorScheme = {
  primary: {
    color: 'var(--accent)',
    contrastColor: 'var(--text-on-accent)',
    hoverColor: 'var(--accent-hover)',
    activeColor: 'var(--accent-pressed)',
  },
  highlight: {
    background: 'var(--bg-surface-raised)',
    focusBackground: 'var(--bg-surface-raised)',
    color: 'var(--text-primary)',
    focusColor: 'var(--text-primary)',
  },
  mask: {
    background: 'color-mix(in srgb, var(--text-primary) 40%, transparent)',
    color: 'var(--text-on-sidebar)',
  },
  formField: {
    background: 'var(--bg-surface)',
    disabledBackground: 'var(--bg-surface-raised)',
    filledBackground: 'var(--bg-surface)',
    filledHoverBackground: 'var(--bg-surface)',
    filledFocusBackground: 'var(--bg-surface)',
    borderColor: 'var(--border-strong)',
    hoverBorderColor: 'var(--text-secondary)',
    focusBorderColor: 'var(--focus-ring)',
    invalidBorderColor: 'var(--status-error)',
    color: 'var(--text-primary)',
    disabledColor: 'var(--text-muted)',
    placeholderColor: 'var(--text-muted)',
    invalidPlaceholderColor: 'var(--status-error)',
    floatLabelColor: 'var(--text-secondary)',
    floatLabelFocusColor: 'var(--accent-text)',
    floatLabelActiveColor: 'var(--text-secondary)',
    floatLabelInvalidColor: 'var(--status-error)',
    iconColor: 'var(--text-secondary)',
  },
  text: {
    color: 'var(--text-primary)',
    hoverColor: 'var(--text-primary)',
    mutedColor: 'var(--text-secondary)',
    hoverMutedColor: 'var(--text-primary)',
  },
  content: {
    background: 'var(--bg-surface)',
    hoverBackground: 'var(--bg-surface-raised)',
    borderColor: 'var(--border-subtle)',
    color: 'var(--text-primary)',
    hoverColor: 'var(--text-primary)',
  },
  overlay: {
    select: {
      background: 'var(--bg-surface)',
      borderColor: 'var(--border-subtle)',
      color: 'var(--text-primary)',
    },
    popover: {
      background: 'var(--bg-surface)',
      borderColor: 'var(--border-subtle)',
      color: 'var(--text-primary)',
    },
    modal: {
      background: 'var(--bg-surface)',
      borderColor: 'var(--border-subtle)',
      color: 'var(--text-primary)',
    },
  },
  list: {
    option: {
      focusBackground: 'var(--bg-surface-raised)',
      selectedBackground: 'var(--bg-surface-raised)',
      selectedFocusBackground: 'var(--bg-surface-raised)',
      color: 'var(--text-primary)',
      focusColor: 'var(--text-primary)',
      selectedColor: 'var(--accent-text)',
      selectedFocusColor: 'var(--accent-text)',
      icon: {
        color: 'var(--text-secondary)',
        focusColor: 'var(--text-primary)',
      },
    },
    optionGroup: {
      background: 'transparent',
      color: 'var(--text-secondary)',
    },
  },
  navigation: {
    item: {
      focusBackground: 'var(--bg-surface-raised)',
      activeBackground: 'var(--bg-surface-raised)',
      color: 'var(--text-primary)',
      focusColor: 'var(--text-primary)',
      activeColor: 'var(--accent-text)',
      icon: {
        color: 'var(--text-secondary)',
        focusColor: 'var(--text-primary)',
        activeColor: 'var(--accent-text)',
      },
    },
    submenuLabel: {
      background: 'transparent',
      color: 'var(--text-secondary)',
    },
    submenuIcon: {
      color: 'var(--text-secondary)',
      focusColor: 'var(--text-primary)',
      activeColor: 'var(--accent-text)',
    },
  },
};

export const GeProPreset = definePreset(Aura, {
  semantic: {
    focusRing: {
      width: '2px',
      style: 'solid',
      color: 'var(--focus-ring)',
      offset: '2px',
    },
    colorScheme: {
      light: geProColorScheme,
      dark: geProColorScheme,
    },
  },
});
