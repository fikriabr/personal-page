import { useEffect, useState } from 'react'
import { ThemeContext } from '@/contexts/ThemeContext'

/**
 * @typedef {'light' | 'dark' | 'system'} Theme
 */

/**
 * Theme context provider component.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - React child components wrapped by the provider
 * @returns {JSX.Element}
 */
export const ThemeProvider = ({ children }) => {
  const getTheme = () => {
    const savedTheme = localStorage.getItem('theme')
    const defaultTheme = 'system'

    if (['light', 'dark', 'system'].includes(savedTheme)) {
      return savedTheme
    }

    return defaultTheme
  }

  /** @type {[Theme, function(Theme): void]} */
  const [theme, setTheme] = useState(getTheme())

  useEffect(() => {
    if (theme !== 'system') return

    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = () => {
      const root = document.documentElement
      root.classList.toggle('dark', media.matches)
    }

    media.addEventListener('change', handleChange)

    return () => {
      media.removeEventListener('change', handleChange)
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => {
      if (prev === 'light') return 'dark'
      if (prev === 'dark') return 'system'
      return 'light'
    })
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
