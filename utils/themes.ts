import { Theme, ThemeId, ThemeMode } from '../types';

// Helper to define RGB strings (R G B)
const rgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ?
        `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}` :
        '0 0 0';
};

export const themes: Record<string, Theme> = {
  basic: {
    id: 'basic',
    name: 'Simple Indigo',
    properties: { radius: '1.5rem', fontHeader: 'System', fontBody: 'System', cardOpacity: '0.8', borderWidth: '1px' },
    schemes: {
        light: {
            base: rgb('#f8fafc'), card: rgb('#ffffff'), text: rgb('#1e293b'),
            muted: rgb('#64748b'), primary: rgb('#4f46e5'), border: rgb('#e2e8f0'), input: rgb('#f1f5f9')
        },
        dark: {
            base: rgb('#0f172a'), card: rgb('#1e293b'), text: rgb('#f1f5f9'),
            muted: rgb('#94a3b8'), primary: rgb('#818cf8'), border: rgb('#334155'), input: rgb('#1e293b')
        }
    }
  },
  material_you: {
    id: 'material_you',
    name: 'Material You',
    properties: { radius: '2.5rem', fontHeader: 'System', fontBody: 'System', cardOpacity: '0.9', borderWidth: '0px' },
    schemes: {
        light: {
            base: rgb('#fffbff'), card: rgb('#f7f2fa'), text: rgb('#1c1b1f'),
            muted: rgb('#79747e'), primary: rgb('#6750a4'), border: rgb('#e7e0ec'), input: rgb('#eaddff')
        },
        dark: {
            base: rgb('#141218'), card: rgb('#2b2930'), text: rgb('#e6e1e5'),
            muted: rgb('#cac4d0'), primary: rgb('#d0bcff'), border: rgb('#49454f'), input: rgb('#4a4458')
        }
    }
  },
  google: {
    id: 'google',
    name: 'Standard Glass',
    properties: { radius: '1.5rem', fontHeader: 'System', fontBody: 'System', cardOpacity: '0.6', borderWidth: '1px' },
    schemes: {
        light: {
            base: rgb('#f0f2f5'), card: rgb('#ffffff'), text: rgb('#202124'),
            muted: rgb('#5f6368'), primary: rgb('#1a73e8'), border: rgb('#dadce0'), input: rgb('#f1f3f4')
        },
        dark: {
            base: rgb('#0f172a'), card: rgb('#1e293b'), text: rgb('#e8eaed'),
            muted: rgb('#94a3b8'), primary: rgb('#38bdf8'), border: rgb('#334155'), input: rgb('#334155')
        }
    }
  },
  ios: {
    id: 'ios',
    name: 'iOS System',
    properties: {
        radius: '1.25rem',
        fontHeader: 'System',
        fontBody: 'System',
        cardOpacity: '0.75',
        borderWidth: '0.5px'
    },
    schemes: {
        light: {
            base: rgb('#F2F2F7'), card: rgb('#FFFFFF'), text: rgb('#000000'),
            muted: rgb('#8E8E93'), primary: rgb('#007AFF'), border: rgb('#C6C6C8'), input: rgb('#E5E5EA')
        },
        dark: {
            base: rgb('#000000'), card: rgb('#1C1C1E'), text: rgb('#FFFFFF'),
            muted: rgb('#8E8E93'), primary: rgb('#0A84FF'), border: rgb('#38383A'), input: rgb('#2C2C2E')
        }
    }
  },
  vedic: {
    id: 'vedic',
    name: 'Vedic Saffron',
    properties: { radius: '1.5rem', fontHeader: 'System', fontBody: 'System', cardOpacity: '0.9', borderWidth: '1px' },
    schemes: {
        light: {
            base: rgb('#fff7ed'), card: rgb('#ffffff'), text: rgb('#7c2d12'),
            muted: rgb('#c2410c'), primary: rgb('#ea580c'), border: rgb('#fed7aa'), input: rgb('#ffedd5')
        },
        dark: {
            base: rgb('#431407'), card: rgb('#7c2d12'), text: rgb('#ffedd5'),
            muted: rgb('#fdba74'), primary: rgb('#fb923c'), border: rgb('#9a3412'), input: rgb('#7c2d12')
        }
    }
  },
  golden: {
    id: 'golden',
    name: 'Luxury Gold',
    properties: { radius: '1.5rem', fontHeader: 'System', fontBody: 'System', cardOpacity: '0.8', borderWidth: '1px' },
    schemes: {
        light: {
            base: rgb('#fcfcfc'), card: rgb('#ffffff'), text: rgb('#1a1a1a'),
            muted: rgb('#888888'), primary: rgb('#d4af37'), border: rgb('#e5e5e5'), input: rgb('#f5f5f5')
        },
        dark: {
            base: rgb('#1c1917'), card: rgb('#292524'), text: rgb('#fcd34d'),
            muted: rgb('#b45309'), primary: rgb('#fbbf24'), border: rgb('#78350f'), input: rgb('#451a03')
        }
    }
  }
};

export const getThemeVariables = (themeId: ThemeId, mode: ThemeMode, customThemes: Theme[] = []) => {
  let actualMode: 'light' | 'dark' = 'light';
  // In RN, we can't easily check system preference synchronously without a hook or constant.
  // We'll assume the caller passes the resolved mode (light or dark).
  if (mode === 'dark') {
      actualMode = 'dark';
  } else if (mode === 'system') {
       // We'll handle this in the hook
       actualMode = 'light';
  }

  let theme = themes[themeId];
  if (!theme && customThemes.length > 0) {
      theme = customThemes.find(t => t.id === themeId) || themes['google'];
  }
  if (!theme) theme = themes['google'];

  // We return 'light' palette if mode is system and we don't know yet, but ideally useColorScheme should drive this.
  const palette = theme?.schemes?.[actualMode] || theme?.schemes?.light;

  return {
    '--color-base': palette.base,
    '--color-card': palette.card,
    '--color-text': palette.text,
    '--color-muted': palette.muted,
    '--color-primary': palette.primary,
    '--color-border': palette.border,
    '--color-input': palette.input,
    '--radius-card': theme.properties?.radius || '1.5rem',
    '--font-header': theme.properties?.fontHeader || 'System',
    '--card-opacity': theme.properties?.cardOpacity || '0.6',
    '--border-width': theme.properties?.borderWidth || '1px',
    theme,
    mode: actualMode
  };
};
