import { useUIStore } from '../../store/uiStore'
import { Icon } from './Icon'

export function ThemeToggle() {
  const { theme, toggleTheme } = useUIStore()
  return (
    <button
      onClick={toggleTheme}
      className="wb-icon-button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    ><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
  )
}
