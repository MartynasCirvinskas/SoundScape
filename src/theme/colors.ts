import { useColorScheme } from 'react-native';

export const COLORS = {
  // Brand
  primary: '#7C6BF5',      // soft purple
  primaryDim: '#5A4ED1',
  accent: '#F5A623',       // warm amber
  accentDim: '#C47F10',

  // Dark base
  darkBg: '#0A0A12',
  darkSurface: '#12121E',
  darkCard: '#1A1A2E',
  darkCardActive: '#24244A',
  darkBorder: '#2A2A4A',

  // Light base
  lightBg: '#F0EFF8',
  lightSurface: '#FFFFFF',
  lightCard: '#ECEAF9',
  lightCardActive: '#D8D4F7',
  lightBorder: '#C8C4E8',

  // Text
  white: '#FFFFFF',
  black: '#000000',
  gray400: '#9090A0',
  gray600: '#6060A0',

  // Premium badge
  gold: '#FFD700',
  goldDim: '#B8960A',

  // Categories
  nature: '#4CAF50',
  indoor: '#FF9800',
  noise: '#9C27B0',
  urban: '#2196F3',
} as const;

export interface ThemeColors {
  background: string;
  surface: string;
  card: string;
  cardActive: string;
  border: string;
  onBackground: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
}

export function useThemeColors(): ThemeColors {
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  return {
    background: dark ? COLORS.darkBg : COLORS.lightBg,
    surface: dark ? COLORS.darkSurface : COLORS.lightSurface,
    card: dark ? COLORS.darkCard : COLORS.lightCard,
    cardActive: dark ? COLORS.darkCardActive : COLORS.lightCardActive,
    border: dark ? COLORS.darkBorder : COLORS.lightBorder,
    onBackground: dark ? COLORS.white : '#12121E',
    onSurface: dark ? '#E0E0F0' : '#1A1A2E',
    onSurfaceVariant: dark ? COLORS.gray400 : COLORS.gray600,
    outline: dark ? '#404060' : '#A090C0',
  };
}
