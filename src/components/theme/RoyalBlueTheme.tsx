"use client";

import { useEffect } from 'react';

export function RoyalBlueTheme() {
  useEffect(() => {
    // Apply royal blue theme to the document
    const root = document.documentElement;
    
    // Set CSS custom properties for royal blue theme
    root.style.setProperty('--royal-50', '#eff6ff');
    root.style.setProperty('--royal-100', '#dbeafe');
    root.style.setProperty('--royal-200', '#bfdbfe');
    root.style.setProperty('--royal-300', '#93c5fd');
    root.style.setProperty('--royal-400', '#60a5fa');
    root.style.setProperty('--royal-500', '#3b82f6');
    root.style.setProperty('--royal-600', '#2563eb');
    root.style.setProperty('--royal-700', '#1d4ed8');
    root.style.setProperty('--royal-800', '#1e40af');
    root.style.setProperty('--royal-900', '#1e3a8a');
    root.style.setProperty('--royal-950', '#172554');
    
    // Set primary colors
    root.style.setProperty('--royal-primary', '#2563eb');
    root.style.setProperty('--royal-primary-hover', '#1d4ed8');
    root.style.setProperty('--royal-primary-light', '#3b82f6');
    root.style.setProperty('--royal-primary-dark', '#1e40af');
    
    // Set gradients
    root.style.setProperty('--royal-gradient-primary', 'linear-gradient(135deg, #2563eb, #1e40af)');
    root.style.setProperty('--royal-gradient-secondary', 'linear-gradient(135deg, #3b82f6, #1d4ed8)');
    root.style.setProperty('--royal-gradient-hero', 'linear-gradient(135deg, #1e3a8a, #1e40af, #1e3a8a)');
    
    // Add royal blue theme class to body
    document.body.classList.add('royal-blue-theme');
    
    return () => {
      // Cleanup on unmount
      document.body.classList.remove('royal-blue-theme');
    };
  }, []);

  return null;
}

// Royal Blue Theme CSS
export const royalBlueThemeCSS = `
  .royal-blue-theme {
    --primary: 221 83% 53%;
    --primary-foreground: 0 0% 100%;
    --secondary: 221 100% 97%;
    --secondary-foreground: 221 83% 53%;
    --accent: 221 83% 53%;
    --accent-foreground: 0 0% 100%;
    --background: 0 0% 100%;
    --foreground: 221 83% 20%;
    --border: 221 30% 90%;
    --input: 221 30% 90%;
    --ring: 221 83% 53%;
  }
  
  .royal-blue-theme .bg-primary {
    background-color: #2563eb;
  }
  
  .royal-blue-theme .text-primary {
    color: #2563eb;
  }
  
  .royal-blue-theme .border-primary {
    border-color: #2563eb;
  }
  
  .royal-blue-theme .hover\\:bg-primary:hover {
    background-color: #1d4ed8;
  }
  
  .royal-blue-theme .focus\\:ring-primary:focus {
    --tw-ring-color: #2563eb;
  }
`;

// Royal Blue Color Palette
export const royalBlueColors = {
  50: '#eff6ff',
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',
  600: '#2563eb',
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',
  950: '#172554',
};

// Royal Blue Theme Configuration
export const royalBlueThemeConfig = {
  primary: '#2563eb',
  primaryHover: '#1d4ed8',
  primaryLight: '#3b82f6',
  primaryDark: '#1e40af',
  secondary: '#f8fafc',
  accent: '#2563eb',
  background: '#ffffff',
  foreground: '#0f172a',
  muted: '#64748b',
  border: '#e2e8f0',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#2563eb',
};

export default RoyalBlueTheme;
