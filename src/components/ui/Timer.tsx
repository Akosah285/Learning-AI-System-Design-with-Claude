import { formatTime } from '../../utils/formatters'

interface Props {
  totalSeconds: number
  elapsedSeconds: number
  isRunning: boolean
}

export function Timer({ totalSeconds, elapsedSeconds, isRunning }: Props) {
  const remaining = Math.max(0, totalSeconds - elapsedSeconds)
  const pct = totalSeconds > 0 ? remaining / totalSeconds : 1
  const warning = pct < 0.25 && pct > 0.1
  const critical = pct <= 0.1

  return (
    <div className={`interview-timer ${warning ? 'warning' : ''} ${critical ? 'critical' : ''}`}>
      <div>{formatTime(remaining)}</div>
      <div style={{
        height: '4px', background: 'var(--surface-2)', borderRadius: '2px',
        marginTop: '0.5rem', overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct * 100}%`, height: '100%',
          background: critical ? 'var(--red)' : warning ? 'var(--amber)' : 'var(--blue)',
          borderRadius: '2px', transition: 'width 1s linear',
        }} />
      </div>
      {!isRunning && remaining > 0 && remaining < totalSeconds && (
        <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: '0.25rem' }}>Paused</div>
      )}
    </div>
  )
}
