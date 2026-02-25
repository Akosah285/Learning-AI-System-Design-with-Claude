import { HashRouter, Routes, Route } from 'react-router-dom'
import { useEffect, Component, type ReactNode } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './pages/Dashboard'
import { LessonView } from './pages/LessonView'
import { NotFound } from './pages/NotFound'
import { useUIStore } from './store/uiStore'

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null }
  static getDerivedStateFromError(error: Error) { return { error } }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text)' }}>
          <h2 style={{ color: 'var(--red)', marginBottom: '1rem' }}>Something went wrong</h2>
          <pre style={{
            background: 'var(--surface-2)', padding: '1rem', borderRadius: '8px',
            fontSize: '0.8rem', textAlign: 'left', overflow: 'auto', maxWidth: '600px',
            margin: '0 auto', color: 'var(--muted)',
          }}>
            {this.state.error.message}
            {'\n\n'}
            {this.state.error.stack}
          </pre>
          <button
            onClick={() => { this.setState({ error: null }); window.location.href = '/' }}
            style={{
              marginTop: '1rem', padding: '0.5rem 1.2rem', background: 'var(--blue)',
              color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
            }}
          >
            Back to Dashboard
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default function App() {
  const theme = useUIStore(s => s.theme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <HashRouter>
      <ErrorBoundary>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <div style={{ display: 'flex', flex: 1 }}>
            <Sidebar />
            <main style={{ flex: 1, minWidth: 0 }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/lesson/:lessonId" element={<LessonView />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
          </div>
        </div>
      </ErrorBoundary>
    </HashRouter>
  )
}
