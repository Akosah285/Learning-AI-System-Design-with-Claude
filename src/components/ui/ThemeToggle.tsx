import { useUIStore } from '../../store/uiStore'
import { StateIcon } from './StateIcon'

export function ThemeToggle() {
  const { theme, toggleTheme } = useUIStore()
  return (
    <button
      onClick={toggleTheme}
      className="wb-icon-button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    ><StateIcon active={theme === 'light'} inactiveIcon="sun" activeIcon="moon" /></button>
  )
}
