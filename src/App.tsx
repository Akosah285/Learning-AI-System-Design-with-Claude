import { useMemo, useState } from 'react'

type Partner = 'You' | 'Girlfriend'
type Mood = 'Playful' | 'Deep' | 'Future Planning' | 'Flirty'
type Budget = 'Free' | 'Low' | 'Medium'

type Prompt = {
  id: string
  question: string
  category: 'Icebreakers' | 'Relationship Reflection' | 'Dreams & Future' | 'Fun Rapid Fire'
  followUps: string[]
}

type TranscriptItem = {
  id: string
  asker: Partner
  respondent: Partner
  question: string
  answer: string
}

const QUESTION_BANK: Prompt[] = [
  {
    id: 'ice-1',
    category: 'Icebreakers',
    question: 'What was your favorite moment from this week, and why?',
    followUps: ['What emotion stood out the most?', 'How can we create more moments like that together?'],
  },
  {
    id: 'ice-2',
    category: 'Icebreakers',
    question: 'If tonight had a soundtrack, what 3 songs would you pick?',
    followUps: ['What memory does each song trigger?', 'Which one should we play first right now?'],
  },
  {
    id: 'reflect-1',
    category: 'Relationship Reflection',
    question: 'When did you feel most loved by me lately?',
    followUps: ['What exactly did I do that made the difference?', 'What can I repeat next week?'],
  },
  {
    id: 'reflect-2',
    category: 'Relationship Reflection',
    question: 'What is one thing you wish I understood better about you?',
    followUps: ['When do you notice this most?', 'How can I support you better in that moment?'],
  },
  {
    id: 'future-1',
    category: 'Dreams & Future',
    question: 'What kind of life do you imagine us building in the next 2 years?',
    followUps: ['What part excites you most?', 'What first step can we take this month?'],
  },
  {
    id: 'future-2',
    category: 'Dreams & Future',
    question: 'If we planned a dream trip together, where would we go and why?',
    followUps: ['What would day one look like?', 'What budget-friendly version can we do sooner?'],
  },
  {
    id: 'rapid-1',
    category: 'Fun Rapid Fire',
    question: 'Choose one: sunrise picnic, movie marathon, or game night?',
    followUps: ['Why that choice?', 'What snack completes the vibe?'],
  },
  {
    id: 'rapid-2',
    category: 'Fun Rapid Fire',
    question: 'What emoji best describes our relationship today?',
    followUps: ['What would make it even better tomorrow?', 'What tiny action can we do tonight?'],
  },
]

const DATE_IDEAS: Record<Mood, Record<Budget, string[]>> = {
  Playful: {
    Free: ['Online charades showdown', 'Two truths and a lie tournament', 'Photo scavenger hunt over video'],
    Low: ['Order surprise snacks for each other', 'Mini painting challenge with cheap supplies'],
    Medium: ['Virtual escape room for couples', 'Private online dance class'],
  },
  Deep: {
    Free: ['36 questions style deep talk', 'Share old photos and tell the stories'],
    Low: ['Guided relationship card deck app', 'Tea + gratitude journaling date'],
    Medium: ['Online couple coaching workshop', 'Virtual museum tour + reflection prompts'],
  },
  'Future Planning': {
    Free: ['Build a shared 1-year vision board', 'Set monthly relationship goals together'],
    Low: ['Print-and-plan dream apartment wishlist', 'Shared finance date with treats'],
    Medium: ['Online travel planning master session', 'Digital premade couple planner bundle'],
  },
  Flirty: {
    Free: ['Flirty compliment challenge', 'Love language speed round'],
    Low: ['Dress-up-at-home themed date', 'Playlist swap + voice-note reactions'],
    Medium: ['Chef-led virtual cook-along', 'Couples mixology class online'],
  },
}

export default function App() {
  const [selectedPromptId, setSelectedPromptId] = useState(QUESTION_BANK[0].id)
  const [asker, setAsker] = useState<Partner>('You')
  const [respondent, setRespondent] = useState<Partner>('Girlfriend')
  const [answerDraft, setAnswerDraft] = useState('')
  const [transcript, setTranscript] = useState<TranscriptItem[]>([])
  const [mood, setMood] = useState<Mood>('Playful')
  const [budget, setBudget] = useState<Budget>('Free')

  const selectedPrompt = useMemo(
    () => QUESTION_BANK.find(prompt => prompt.id === selectedPromptId) ?? QUESTION_BANK[0],
    [selectedPromptId],
  )

  const dateIdeas = DATE_IDEAS[mood][budget]

  const useRandomPrompt = () => {
    const random = QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)]
    setSelectedPromptId(random.id)
  }

  const saveResponse = () => {
    if (!answerDraft.trim()) return

    const item: TranscriptItem = {
      id: `${Date.now()}`,
      asker,
      respondent,
      question: selectedPrompt.question,
      answer: answerDraft.trim(),
    }

    setTranscript(prev => [item, ...prev])
    setAnswerDraft('')
  }

  return (
    <div className="date-app">
      <header className="hero-card">
        <h1>Virtual Date Interview Coach 💕</h1>
        <p>
          Ask meaningful questions, capture each other&apos;s answers, and instantly get virtual date ideas based on your mood.
        </p>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>1) Pick a question</h2>
          <button type="button" onClick={useRandomPrompt}>Random Question</button>
        </div>

        <label>
          Category + Question
          <select value={selectedPromptId} onChange={event => setSelectedPromptId(event.target.value)}>
            {QUESTION_BANK.map(prompt => (
              <option key={prompt.id} value={prompt.id}>
                {prompt.category}: {prompt.question}
              </option>
            ))}
          </select>
        </label>

        <div className="follow-up-box">
          <h3>Smart follow-up prompts</h3>
          <ul>
            {selectedPrompt.followUps.map(followUp => <li key={followUp}>{followUp}</li>)}
          </ul>
        </div>
      </section>

      <section className="panel">
        <h2>2) Run your mini interview</h2>
        <div className="grid-two">
          <label>
            Asker
            <select value={asker} onChange={event => setAsker(event.target.value as Partner)}>
              <option value="You">You</option>
              <option value="Girlfriend">Girlfriend</option>
            </select>
          </label>

          <label>
            Respondent
            <select value={respondent} onChange={event => setRespondent(event.target.value as Partner)}>
              <option value="You">You</option>
              <option value="Girlfriend">Girlfriend</option>
            </select>
          </label>
        </div>

        <label>
          Response notes
          <textarea
            rows={4}
            placeholder="Capture the answer in your own words..."
            value={answerDraft}
            onChange={event => setAnswerDraft(event.target.value)}
          />
        </label>

        <button type="button" onClick={saveResponse}>Save to date transcript</button>
      </section>

      <section className="panel">
        <h2>3) Generate your virtual date idea</h2>
        <div className="grid-two">
          <label>
            Mood
            <select value={mood} onChange={event => setMood(event.target.value as Mood)}>
              <option>Playful</option>
              <option>Deep</option>
              <option>Future Planning</option>
              <option>Flirty</option>
            </select>
          </label>

          <label>
            Budget
            <select value={budget} onChange={event => setBudget(event.target.value as Budget)}>
              <option>Free</option>
              <option>Low</option>
              <option>Medium</option>
            </select>
          </label>
        </div>

        <ul>
          {dateIdeas.map(idea => <li key={idea}>{idea}</li>)}
        </ul>
      </section>

      <section className="panel">
        <h2>Saved transcript</h2>
        {transcript.length === 0 ? (
          <p className="muted">No answers saved yet. Start asking questions above.</p>
        ) : (
          <div className="transcript-list">
            {transcript.map(item => (
              <article key={item.id} className="transcript-item">
                <p><strong>{item.asker}</strong> asked <strong>{item.respondent}</strong>:</p>
                <p>{item.question}</p>
                <p className="answer">“{item.answer}”</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
