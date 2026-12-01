export interface RailColors {
  bg: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  text: string;
  textSecondary: string;
  accent: string;
  accentText: string;
  accentStroke: string;
  primary: string;
  onPrimary: string;
  hero: string;
  onHero: string;
  onHeroMuted: string;
  success: string;
  warning: string;
  danger: string;
}

export const lightColors: RailColors = {
  bg: '#F7F3EA',
  surface: '#FFFFFF',
  surfaceRaised: '#EFE9DA',
  border: '#E2DCCB',
  text: '#0F2A24',
  textSecondary: '#5B6B64',
  accent: '#C9A961',
  accentText: '#7A5C14',
  accentStroke: '#9A7B2E',
  primary: '#0F2A24',
  onPrimary: '#F7F3EA',
  hero: '#0F2A24',
  onHero: '#F4EFE3',
  onHeroMuted: '#A9BDB4',
  success: '#2F7D5B',
  warning: '#A8660B',
  danger: '#B3392F',
};

export const darkColors: RailColors = {
  bg: '#0A1814',
  surface: '#12261F',
  surfaceRaised: '#1A332A',
  border: '#24403A',
  text: '#F4EFE3',
  textSecondary: '#A9B8B0',
  accent: '#D4B572',
  accentText: '#D4B572',
  accentStroke: '#D4B572',
  primary: '#D4B572',
  onPrimary: '#0A1814',
  hero: '#16302A',
  onHero: '#F4EFE3',
  onHeroMuted: '#A9BDB4',
  success: '#5CC49A',
  warning: '#E3A857',
  danger: '#F08A7E',
};

export const fundColors = {
  tithe: '#C9A961',
  offering: '#D08C6A',
  building: '#4FA88C',
  welfare: '#8FC7B3',
  other: '#9C8FCB',
} as const;

export const fonts = {
  display: 'Newsreader',
  displayMedium: 'Newsreader-Medium',
  body: 'Inter',
  bodyMedium: 'Inter-Medium',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
} as const;

export const motion = {
  micro: 120,
  standard: 200,
  emphasis: 320,
  countUp: 600,
} as const;

export const tokens = {
  version: '3.0.0',
  color: { light: lightColors, dark: darkColors, fund: fundColors },
  font: { display: fonts.display, body: fonts.body, weights: [400, 500] },
  space: [4, 8, 12, 16, 20, 24, 32, 40],
  radius,
  motion,
} as const;
