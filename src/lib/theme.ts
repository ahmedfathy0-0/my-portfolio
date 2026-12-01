export type Theme = 'light' | 'dark'

export function resolveTheme(stored: string | null): Theme {
  return stored === 'light' ? 'light' : 'dark'
}
