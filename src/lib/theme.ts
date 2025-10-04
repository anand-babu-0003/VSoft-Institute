// Royal Blue Theme Configuration
export const royalBlueTheme = {
  colors: {
    // Primary Royal Blue Palette
    royal: {
      50: '#eff6ff',   // Very light blue
      100: '#dbeafe',  // Light blue
      200: '#bfdbfe',  // Lighter blue
      300: '#93c5fd',  // Light blue
      400: '#60a5fa',  // Medium light blue
      500: '#3b82f6',  // Primary royal blue
      600: '#2563eb',  // Medium royal blue
      700: '#1d4ed8',  // Dark royal blue
      800: '#1e40af',  // Darker royal blue
      900: '#1e3a8a',  // Very dark royal blue
      950: '#172554',  // Darkest royal blue
    },
    
    // Semantic Colors
    primary: {
      DEFAULT: '#2563eb',    // royal-600
      foreground: '#ffffff',
      hover: '#1d4ed8',      // royal-700
      light: '#3b82f6',      // royal-500
      dark: '#1e40af',       // royal-800
    },
    
    secondary: {
      DEFAULT: '#f8fafc',    // Very light gray
      foreground: '#2563eb', // royal-600
      hover: '#f1f5f9',      // Slightly darker gray
    },
    
    accent: {
      DEFAULT: '#2563eb',    // royal-600
      foreground: '#ffffff',
      hover: '#1d4ed8',      // royal-700
    },
    
    background: {
      DEFAULT: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
    },
    
    foreground: {
      DEFAULT: '#0f172a',    // Very dark blue-gray
      secondary: '#334155',  // Medium gray
      muted: '#64748b',      // Light gray
    },
    
    border: {
      DEFAULT: '#e2e8f0',    // Light gray
      hover: '#cbd5e1',      // Medium gray
      focus: '#2563eb',      // royal-600
    },
    
    // Status Colors
    success: {
      DEFAULT: '#10b981',    // Green
      foreground: '#ffffff',
      light: '#d1fae5',
    },
    
    warning: {
      DEFAULT: '#f59e0b',    // Amber
      foreground: '#ffffff',
      light: '#fef3c7',
    },
    
    error: {
      DEFAULT: '#ef4444',    // Red
      foreground: '#ffffff',
      light: '#fee2e2',
    },
    
    info: {
      DEFAULT: '#2563eb',    // royal-600
      foreground: '#ffffff',
      light: '#dbeafe',
    },
  },
  
  // Gradient Configurations
  gradients: {
    primary: 'from-royal-600 to-royal-800',
    secondary: 'from-royal-500 to-royal-700',
    accent: 'from-royal-400 to-royal-600',
    light: 'from-royal-50 to-royal-100',
    dark: 'from-royal-800 to-royal-900',
    hero: 'from-royal-900 via-royal-800 to-royal-900',
  },
  
  // Shadow Configurations
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    royal: '0 4px 14px 0 rgb(37 99 235 / 0.15)',
  },
  
  // Animation Configurations
  animations: {
    'fade-in': 'fadeIn 0.5s ease-in-out',
    'slide-up': 'slideUp 0.3s ease-out',
    'slide-down': 'slideDown 0.3s ease-out',
    'scale-in': 'scaleIn 0.2s ease-out',
    'royal-pulse': 'royalPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  },
  
  // Typography
  typography: {
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
      display: ['Space Grotesk', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
    },
  },
  
  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
  },
  
  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.125rem',
    DEFAULT: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },
};

// CSS Custom Properties for Royal Blue Theme
export const royalBlueCSSVars = `
  :root {
    --royal-50: #eff6ff;
    --royal-100: #dbeafe;
    --royal-200: #bfdbfe;
    --royal-300: #93c5fd;
    --royal-400: #60a5fa;
    --royal-500: #3b82f6;
    --royal-600: #2563eb;
    --royal-700: #1d4ed8;
    --royal-800: #1e40af;
    --royal-900: #1e3a8a;
    --royal-950: #172554;
    
    --royal-primary: var(--royal-600);
    --royal-primary-hover: var(--royal-700);
    --royal-primary-light: var(--royal-500);
    --royal-primary-dark: var(--royal-800);
    
    --royal-gradient-primary: linear-gradient(135deg, var(--royal-600), var(--royal-800));
    --royal-gradient-secondary: linear-gradient(135deg, var(--royal-500), var(--royal-700));
    --royal-gradient-hero: linear-gradient(135deg, var(--royal-900), var(--royal-800), var(--royal-900));
  }
`;

// Utility classes for Royal Blue Theme
export const royalBlueUtilities = `
  .text-royal-primary { color: var(--royal-600); }
  .text-royal-secondary { color: var(--royal-500); }
  .text-royal-muted { color: var(--royal-400); }
  
  .bg-royal-primary { background-color: var(--royal-600); }
  .bg-royal-secondary { background-color: var(--royal-500); }
  .bg-royal-light { background-color: var(--royal-50); }
  .bg-royal-dark { background-color: var(--royal-900); }
  
  .border-royal-primary { border-color: var(--royal-600); }
  .border-royal-secondary { border-color: var(--royal-500); }
  .border-royal-light { border-color: var(--royal-200); }
  
  .bg-royal-gradient-primary { background: var(--royal-gradient-primary); }
  .bg-royal-gradient-secondary { background: var(--royal-gradient-secondary); }
  .bg-royal-gradient-hero { background: var(--royal-gradient-hero); }
  
  .shadow-royal { box-shadow: 0 4px 14px 0 rgb(37 99 235 / 0.15); }
  .shadow-royal-lg { box-shadow: 0 10px 25px -5px rgb(37 99 235 / 0.1), 0 8px 10px -6px rgb(37 99 235 / 0.1); }
  
  .hover\\:bg-royal-primary:hover { background-color: var(--royal-700); }
  .hover\\:text-royal-primary:hover { color: var(--royal-700); }
  .hover\\:border-royal-primary:hover { border-color: var(--royal-700); }
  
  .focus\\:ring-royal:focus { --tw-ring-color: var(--royal-600); }
  .focus\\:border-royal:focus { border-color: var(--royal-600); }
`;

export default royalBlueTheme;
