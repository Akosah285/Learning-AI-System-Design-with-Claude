import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ThemeToggle } from '../ui/ThemeToggle'
import { Icon } from '../ui/Icon'
import { StateIcon } from '../ui/StateIcon'
import { useUIStore } from '../../store/uiStore'

export function Navbar() {
  const { sidebarOpen, toggleSidebar, closeSidebar } = useUIStore()
  const { pathname, search } = useLocation()

  useEffect(() => {
    closeSidebar()
    document.getElementById('workbook-content')?.focus({ preventScroll: true })
  }, [pathname, search, closeSidebar])

  return (
    <header className="wb-topbar">
      <div className="wb-brand">
        <span className="wb-brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
        <Link to="/">GenAI Design<span>The system design workbook</span></Link>
      </div>
      <span className="wb-course-label">Your workbook</span>
      <div className="wb-top-actions">
        <Link className="wb-original" to="/">Course overview <Icon name="arrow" /></Link>
        <ThemeToggle />
        <button id="course-menu-toggle" className="wb-icon-button wb-menu" onClick={toggleSidebar}
          aria-expanded={sidebarOpen} aria-controls="workbook-navigation"
          aria-label={sidebarOpen ? 'Close course navigation' : 'Open course navigation'}>
          <StateIcon active={sidebarOpen} inactiveIcon="menu" activeIcon="close" />
        </button>
      </div>
    </header>
  )
}
