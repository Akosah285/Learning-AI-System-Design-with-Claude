import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
      <p style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>404</p>
      <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        This endpoint doesn't resolve to any known service.
      </p>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Button>Back to Dashboard</Button>
      </Link>
    </div>
  )
}
