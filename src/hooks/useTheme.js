import { useCallback, useEffect, useState } from 'react'

// El tema inicial lo fija el script inline de index.html (sin parpadeo);
// este hook lo lee de <html data-theme> y lo persiste al cambiarlo.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('isondu-theme', theme)
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { isDark: theme === 'dark', toggle }
}
