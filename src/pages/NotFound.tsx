import { Link } from 'react-router-dom'
import { Icon } from '../components/ui/Icon'

export function NotFound() {
  return (
    <div className="wb-empty-state">
      <span className="wb-page-index">404</span>
      <h1>Page not found</h1>
      <p>This page is not part of the workbook. Choose a chapter to continue.</p>
      <Link to="/" className="wb-primary">Course overview <Icon name="arrow" /></Link>
    </div>
  )
}
