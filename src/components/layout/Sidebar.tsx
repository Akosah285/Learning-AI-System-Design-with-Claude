import { Link, useLocation } from 'react-router-dom'
import { useUIStore } from '../../store/uiStore'
import { CURRICULUM } from '../../data/curriculum'
import { Icon } from '../ui/Icon'

export function Sidebar() {
  const { sidebarOpen, closeSidebar } = useUIStore()
  const { pathname, search } = useLocation()
  const currentChapter = pathname.startsWith('/lesson/')
    ? Number(pathname.match(/ch(\d+)/)?.[1])
    : Number(new URLSearchParams(search).get('chapter'))

  return (
    <aside className={`wb-sidebar${sidebarOpen ? ' is-open' : ''}`} id="workbook-navigation"
      onKeyDown={event => {
        if (event.key === 'Escape') {
          closeSidebar()
          document.getElementById('course-menu-toggle')?.focus()
        }
      }}>
      <nav aria-label="Course navigation">
        <Link to="/" className="wb-overview" aria-current={pathname === '/' ? 'page' : undefined}
          onClick={closeSidebar}>
          <Icon name="book" /> Course overview
        </Link>
        <p className="wb-nav-label">Chapters <span>{CURRICULUM.length}</span></p>
        <ol className="wb-chapter-nav">
          {CURRICULUM.map(chapter => (
            <li key={chapter.chapterNum}>
              <Link to={`/?chapter=${chapter.chapterNum}`} onClick={closeSidebar}
                aria-label={`Chapter ${chapter.chapterNum}: ${chapter.title}`}
                aria-current={chapter.chapterNum === currentChapter ? 'true' : undefined}>
                <span className="wb-nav-number">{String(chapter.chapterNum).padStart(2, '0')}</span>
                <span>{chapter.title}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <div className="wb-sidebar-foot">
        <span className="wb-small-mark" aria-hidden="true">/</span>
        <p>One system at a time<span>Read. Build. Test your understanding.</span></p>
      </div>
    </aside>
  )
}
