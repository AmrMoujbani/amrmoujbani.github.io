import { useState, useEffect } from 'react'

export function useDarkMode() {
  const [dark, setDark] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    setDark(stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches)
    setReady(true)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    if (ready) localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark, ready])

  return [dark, setDark]
}
