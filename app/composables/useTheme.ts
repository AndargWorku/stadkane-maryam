export type ThemeMode = 'light' | 'dark'

export function useTheme() {
  const theme = useState<ThemeMode>('tm-theme', () => 'light')

  function applyTheme(next: ThemeMode) {
    if (!import.meta.client) return
    document.documentElement.classList.toggle('dark', next === 'dark')
  }

  function setTheme(next: ThemeMode) {
    theme.value = next
    if (import.meta.client) {
      try {
        localStorage.setItem('tm-theme', next)
      } catch {
        /* storage unavailable */
      }
      applyTheme(next)
    }
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function initTheme() {
    if (!import.meta.client) return
    theme.value = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }

  return { theme, setTheme, toggleTheme, initTheme }
}
