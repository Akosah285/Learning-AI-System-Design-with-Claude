import { motion } from 'framer-motion'
import { Button } from '../ui/Button'

interface Props {
  lessonCompleted: boolean
  quizPassed: boolean
  onTakeQuiz: () => void
  onNextLesson: () => void
  hasNextLesson: boolean
}

export function CompletionBanner({ lessonCompleted, quizPassed, onTakeQuiz, onNextLesson, hasNextLesson }: Props) {
  if (!lessonCompleted) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{
        margin: '2rem 0',
        background: quizPassed ? 'rgba(34,197,94,0.08)' : 'var(--blue-glow)',
        border: `1px solid ${quizPassed ? 'rgba(34,197,94,0.3)' : 'rgba(59,130,246,0.3)'}`,
        borderRadius: '14px', padding: '1.5rem 2rem', textAlign: 'center',
      }}
    >
      <p style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{quizPassed ? '🎉' : '📝'}</p>
      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>
        {quizPassed ? 'Lesson Complete!' : 'Ready for the quiz?'}
      </h3>
      <p style={{ fontSize: '0.875rem', color: 'var(--muted)', marginBottom: '1.25rem', maxWidth: '400px', margin: '0 auto 1.25rem' }}>
        {quizPassed
          ? 'Great work! You passed the quiz. Move on to the next lesson when ready.'
          : 'You\'ve finished reading. Take the end-of-lesson quiz to test your understanding and unlock the next lesson.'}
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
        {!quizPassed && <Button onClick={onTakeQuiz}>Take Quiz</Button>}
        {quizPassed && hasNextLesson && <Button onClick={onNextLesson}>Next Lesson →</Button>}
        {quizPassed && !hasNextLesson && <Button variant="secondary" disabled>Course Complete!</Button>}
      </div>
    </motion.div>
  )
}
