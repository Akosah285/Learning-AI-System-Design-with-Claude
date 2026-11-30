import { create } from 'zustand'

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem('genai_sysdesign_theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* ignore */ }
  return 'dark'
}

interface UIStore {
  sidebarOpen: boolean
  theme: 'dark' | 'light'
  toggleSidebar: () => void
  closeSidebar: () => void
  toggleTheme: () => void
}

export const useUIStore = create<UIStore>(set => ({
  sidebarOpen: false,
  theme: getInitialTheme(),

  toggleSidebar() {
    set(s => ({ sidebarOpen: !s.sidebarOpen }))
  },

  closeSidebar() {
    set({ sidebarOpen: false })
  },

  toggleTheme() {
    set(s => {
      const next = s.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('genai_sysdesign_theme', next)
      document.documentElement.setAttribute('data-theme', next)
      return { theme: next }
    })
  },
}))
