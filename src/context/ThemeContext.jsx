import React, { createContext, useContext, useEffect, useState } from 'react';

export const PALETTES = {
  meadow: {
    id: 'meadow',
    name: 'Green',
    fullName: 'Sunlit Green Valley',
    mode: 'light',
    image: '/images/green-valley.jpg',
    bg: '#eaf4ea',
    bgRgb: '234 244 234',
    surface: '#ffffff',
    surfaceGlass: 'rgba(255, 255, 255, 0.74)',
    text: '#0c2618',
    textMuted: '#2d4e3b',
    border: 'rgba(21, 128, 61, 0.16)',
    accent: '#15803d',
    accentRgb: '21 128 61',
    accent2: '#b45309',
    accent2Rgb: '180 83 9',
    swatch: 'linear-gradient(135deg, #4ade80, #15803d)',
    particleColor: 'rgba(255, 249, 210, 0.85)',
    vignette:
      'linear-gradient(95deg, rgba(244,250,242,0.72) 0%, rgba(244,250,242,0.34) 44%, rgba(255,255,255,0.02) 100%), linear-gradient(180deg, rgba(235,246,248,0.28) 0%, rgba(255,255,255,0.0) 40%, rgba(234,244,234,0.62) 100%)'
  },
  coast: {
    id: 'coast',
    name: 'Coast',
    fullName: 'Coastal Dusk',
    mode: 'dark',
    image: '/images/coast-sunset.jpg',
    bg: '#09161e',
    bgRgb: '9 22 30',
    surface: '#0e202b',
    surfaceGlass: 'rgba(10, 24, 33, 0.56)',
    text: '#f5f9fc',
    textMuted: '#b9cad6',
    border: 'rgba(255, 240, 220, 0.16)',
    accent: '#7cd4e6',
    accentRgb: '124 212 230',
    accent2: '#f2c58d',
    accent2Rgb: '242 197 141',
    swatch: 'linear-gradient(135deg, #215e70, #e6b88a)',
    particleColor: 'rgba(255, 238, 210, 0.55)',
    vignette:
      'linear-gradient(95deg, rgba(6,17,24,0.82) 0%, rgba(6,17,24,0.46) 46%, rgba(6,17,24,0.16) 100%), linear-gradient(180deg, rgba(6,17,24,0.34) 0%, rgba(6,17,24,0.12) 45%, rgba(6,17,24,0.88) 100%)'
  },
  forest: {
    id: 'forest',
    name: 'Forest',
    fullName: 'Misty Pine Forest',
    mode: 'dark',
    image: '/images/misty-forest.jpg',
    bg: '#0c1510',
    bgRgb: '12 21 16',
    surface: '#132119',
    surfaceGlass: 'rgba(12, 23, 17, 0.6)',
    text: '#f6faf5',
    textMuted: '#bcc9be',
    border: 'rgba(233, 212, 160, 0.16)',
    accent: '#8fd1a8',
    accentRgb: '143 209 168',
    accent2: '#e9c46a',
    accent2Rgb: '233 196 106',
    swatch: 'linear-gradient(135deg, #244530, #e9c46a)',
    particleColor: 'rgba(246, 224, 155, 0.55)',
    vignette:
      'linear-gradient(95deg, rgba(8,15,11,0.84) 0%, rgba(8,15,11,0.5) 48%, rgba(8,15,11,0.18) 100%), linear-gradient(180deg, rgba(8,15,11,0.32) 0%, rgba(8,15,11,0.15) 45%, rgba(8,15,11,0.9) 100%)'
  },
  lake: {
    id: 'lake',
    name: 'Lake',
    fullName: 'Emerald Alpine Lake',
    mode: 'dark',
    image: '/images/emerald-lake.jpg',
    bg: '#091417',
    bgRgb: '9 20 23',
    surface: '#102024',
    surfaceGlass: 'rgba(10, 22, 26, 0.58)',
    text: '#f3f9fa',
    textMuted: '#b4c9cd',
    border: 'rgba(180, 226, 220, 0.16)',
    accent: '#8ae0cf',
    accentRgb: '138 224 207',
    accent2: '#9cc4dc',
    accent2Rgb: '156 196 220',
    swatch: 'linear-gradient(135deg, #1b4d4f, #9cc4dc)',
    particleColor: 'rgba(220, 245, 242, 0.5)',
    vignette:
      'linear-gradient(95deg, rgba(7,16,19,0.82) 0%, rgba(7,16,19,0.48) 46%, rgba(7,16,19,0.16) 100%), linear-gradient(180deg, rgba(7,16,19,0.32) 0%, rgba(7,16,19,0.14) 45%, rgba(7,16,19,0.88) 100%)'
  }
};

const STORAGE_KEY = 'portfolio_nature_v2';

const ThemeContext = createContext({
  palette: PALETTES.meadow,
  setPaletteId: () => {},
  palettes: Object.values(PALETTES)
});

export function ThemeProvider({ children }) {
  const [paletteId, setPaletteId] = useState(() => {
    if (typeof window === 'undefined') return 'meadow';
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && PALETTES[saved] ? saved : 'meadow';
  });

  const palette = PALETTES[paletteId] || PALETTES.meadow;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = palette.id;
    root.dataset.mode = palette.mode;
    root.style.setProperty('--bg-hex', palette.bg);
    root.style.setProperty('--bg-rgb', palette.bgRgb);
    root.style.setProperty('--surface-hex', palette.surface);
    root.style.setProperty('--surface-glass', palette.surfaceGlass);
    root.style.setProperty('--text-hex', palette.text);
    root.style.setProperty('--text-muted', palette.textMuted);
    root.style.setProperty('--border-color', palette.border);
    root.style.setProperty('--accent-rgb', palette.accentRgb);
    root.style.setProperty('--accent2-rgb', palette.accent2Rgb);
    root.style.setProperty('--accent-hex', palette.accent);
    root.style.setProperty('--accent2-hex', palette.accent2);
    localStorage.setItem(STORAGE_KEY, palette.id);
  }, [palette]);

  return (
    <ThemeContext.Provider value={{ palette, setPaletteId, palettes: Object.values(PALETTES) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
