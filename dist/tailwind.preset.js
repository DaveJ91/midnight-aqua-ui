/**
 * MidnightAquaUI — Tailwind CSS Theme Preset
 * Usage in tailwind.config.js:
 *   import midnightAquaPreset from 'midnight-aqua-ui/tailwind';
 *   export default { presets: [midnightAquaPreset], content: [...] };
 */
export default {
  theme: {
    extend: {
      colors: {
        ma: {
          navy: '#0f172a',
          'navy-soft': '#1e293b',
          teal: '#155e75',
          aqua: '#34d5d0',
          'aqua-container': '#d2f4f2',
          'aqua-slab': '#e2f4f3',
          rose: '#ff7eb6',
          'rose-ink': '#b82568',
          blush: '#ffe4ef',
          'blush-slab': '#fcebf3',
          'blush-ink': '#6b123b',
          canvas: '#f8fafc',
          'surface-low': '#f1f5f9',
          'surface-mid': '#e2e8f0',
          'slate-slab': '#eef3f8',
          border: '#cbd5e1',
          ink: '#0f172a',
          muted: '#475569'
        }
      },
      fontFamily: {
        'ma-display': ['"DM Sans"', '"Google Sans"', 'system-ui', 'sans-serif'],
        'ma-body': ['Roboto', 'system-ui', 'sans-serif'],
        'ma-mono': ['"Roboto Mono"', 'ui-monospace', 'monospace']
      },
      borderRadius: {
        'ma-slab': '6px',
        'ma-chip': '8px',
        'ma-squircle': '9px',
        'ma-dialog': '12px',
        'ma-fab': '14px'
      },
      transitionTimingFunction: {
        'ma-standard': 'cubic-bezier(0.2, 0, 0, 1)',
        'ma-emphasized': 'cubic-bezier(0.05, 0.7, 0.1, 1)'
      }
    }
  }
};
