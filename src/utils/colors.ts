// Theme colors based on HTML design
export const colors = {
  primary: '#3884ff',
  backgroundLight: '#f5f6f8',
  backgroundDark: '#0f1723',
  white: '#ffffff',
  blue100: '#dbeafe',
  blue300: '#93c5fd',
  blue900: '#1e3a8a',
  black: '#000000',
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof colors;
