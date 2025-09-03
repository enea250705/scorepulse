export const colors = {
  // Brand colors
  pulse: {
    primary: '#22c55e',    // Electric green
    secondary: '#16a34a',  
    light: '#86efac',
    dark: '#15803d',
  },
  
  // Backgrounds
  background: {
    primary: '#0c0c0c',    // Deep black
    secondary: '#1a1a1a',  // Dark gray
    tertiary: '#262626',   // Medium gray
    card: '#171717',       // Card background
  },
  
  // Text colors
  text: {
    primary: '#ffffff',    // Pure white
    secondary: '#a1a1aa',  // Light gray
    tertiary: '#71717a',   // Medium gray
    muted: '#52525b',      // Dark gray
  },
  
  // Status colors
  status: {
    live: '#ef4444',       // Red for live
    success: '#22c55e',    // Green for success
    warning: '#f59e0b',    // Yellow/orange for warnings
    info: '#3b82f6',       // Blue for info
  },
  
  // Match event colors
  events: {
    goal: '#22c55e',       // Green
    yellow: '#fbbf24',     // Yellow
    red: '#ef4444',        // Red
    sub: '#3b82f6',        // Blue
    var: '#8b5cf6',        // Purple
  },
  
  // Utility colors
  border: '#404040',       // Border color
  separator: '#2a2a2a',    // Separator lines
  overlay: 'rgba(0, 0, 0, 0.6)', // Modal overlay
  
  // Transparent variants
  transparent: {
    black: 'rgba(0, 0, 0, 0.5)',
    white: 'rgba(255, 255, 255, 0.1)',
    pulse: 'rgba(34, 197, 94, 0.1)',
  },
} as const;

export type ColorKey = keyof typeof colors;