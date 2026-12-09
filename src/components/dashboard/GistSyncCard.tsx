import { useState } from 'react'
import { useProgressStore } from '../../store/progressStore'
import {
  createSecretProgressGist,
  mergeProgress,
  progressIsEqual,
  readProgressGist,
  updateProgressGist,
  validateProgressForSync,
} from '../../utils/gistSync'

const GIST_ID_KEY = 'genai_sysdesign_gist_id'

function readSavedGistId(): { id: string; error: string } {
  try {
    return { id: localStorage.getItem(GIST_ID_KEY) ?? '', error: '' }
  } catch {
    return { id: '', error: 'This browser could not read the saved Gist ID.' }
  }
}

export function GistSyncCard() {
  const progress = useProgressStore(state => state.progress)
  const replaceProgress = useProgressStore(state => state.replaceProgress)
  const [savedConnection] = useState(readSavedGistId)
  const [gistId, setGistId] = useState(savedConnection.id)
  const [gistIdDraft, setGistIdDraft] = useState('')
  const [token, setToken] = useState('')
  const [operation, setOperation] = useState<'creating' | 'connecting' | 'syncing' | null>(null)
  const busy = operation !== null
  const [status, setStatus] = useState('')
  const [error, setError] = useState(savedConnection.error)

  async function createBackup() {
    setOperation('creating')
    setStatus('')
    setError('')
    try {
      const id = await createSecretProgressGist(token, progress)
      try {
        localStorage.setItem(GIST_ID_KEY, id)
      } catch {
        setGistId(id)
        throw new Error(`Created secret Gist ${id}, but this browser could not save its ID. Keep the ID before leaving this page.`)
      }
      setGistId(id)
      setStatus(`Secret Gist backup created (${id}). Keep your token available for future sessions.`)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not create the secret Gist.')
    } finally {
      setOperation(null)
    }
  }

  async function syncProgress() {
    setOperation('syncing')
    setStatus('')
    setError('')
    let localMergeSaved = false
    try {
      let candidate = useProgressStore.getState().progress
      for (let attempt = 0; attempt < 3; attempt++) {
        const remote = await readProgressGist(token, gistId)
        candidate = mergeProgress(useProgressStore.getState().progress, remote)
        validateProgressForSync(candidate)
        replaceProgress(candidate)
        localMergeSaved = true
        await updateProgressGist(token, gistId, candidate)

        const verifiedRemote = await readProgressGist(token, gistId)
        const latestLocal = useProgressStore.getState().progress
        const verifiedMerge = mergeProgress(latestLocal, verifiedRemote)
        validateProgressForSync(verifiedMerge)
        if (progressIsEqual(verifiedRemote, verifiedMerge)) {
          replaceProgress(verifiedMerge)
          setStatus('Progress synced. Local and Gist progress were merged.')
          return
        }
        candidate = verifiedMerge
        replaceProgress(candidate)
      }
      throw new Error('The Gist kept changing during sync. Progress was merged locally; retry when other devices are idle.')
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : 'Could not sync progress.'
      setError(`${message}${localMergeSaved ? ' Local progress was merged; retry sync to upload it.' : ''}`)
    } finally {
      setOperation(null)
    }
  }

  async function connectExistingGist() {
    setOperation('connecting')
    setStatus('')
    setError('')
    const id = gistIdDraft.trim()
    try {
      await readProgressGist(token, id)
      try {
        localStorage.setItem(GIST_ID_KEY, id)
      } catch {
        setGistId(id)
        throw new Error(`Connected to Gist ${id}, but this browser could not save its ID. Keep the ID before leaving this page.`)
      }
      setGistId(id)
      setStatus(`Connected to secret Gist ${id}. Sync to merge progress on this device.`)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not connect to that Gist.')
    } finally {
      setOperation(null)
    }
  }

  function disconnect() {
    try {
      localStorage.removeItem(GIST_ID_KEY)
    } catch {
      setError('Could not remove the saved Gist ID from this browser.')
      return
    }
    setToken('')
    setGistId('')
    setStatus('Disconnected from this app. The Gist remains and the token is not revoked; manage both on GitHub.')
    setError('')
  }

  return (
    <section className="wb-gist-sync" aria-label="GitHub Gist progress sync">
      <div className="wb-gist-copy">
        <div className="wb-meta">Across your devices<span>{gistId ? 'Secret Gist linked' : 'Optional backup'}</span></div>
        <h2>Sync learning progress</h2>
        <p>
          Create a secret GitHub Gist, then connect to it from each device with its Gist ID. Secret Gists are unlisted, not private:
          anyone with the URL can view the file and its revision history. Sync merges lesson history and schedules missed reviews conservatively.
          A review retired on one device can reappear if another device still has it queued. Conflicting scores and XP keep the higher value.
          GitHub limits each file to 1 MB; if progress exceeds that, sync is rejected rather than trimming more history automatically.
          Sync one device at a time: GitHub does not support conditional Gist edits, so simultaneous syncs can still overwrite recent updates.
        </p>
        <p>
          Sync sends current/lesson IDs, lesson start/completion and activity dates, quiz answers/scores/pass status/attempt times, best scores,
          inline-answer correctness, XP/streak, and review question/lesson IDs, boxes, and due dates to GitHub. The current file retains the latest
          10,000 attempts per lesson and preserves the best score; older full-file revisions may remain. Disconnecting does not delete the Gist
          or revoke the token; manage/delete the Gist or revoke the token in GitHub settings.
        </p>
        <p className="wb-gist-security">
          Use a token with Gists access only (<code>gist</code> scope); it can create and modify your Gists, not only this backup.
          This app keeps the token in memory for this page session and never saves it.
          <a href="https://github.com/settings/tokens/new?scopes=gist&description=Learning%20course%20progress" target="_blank" rel="noreferrer">
            Create a scoped token
          </a>
        </p>
        <label className="wb-gist-token">
          GitHub token
          <input
            type="password"
            autoComplete="off"
            aria-label="GitHub token"
            value={token}
            onChange={event => setToken(event.target.value)}
            placeholder="Paste token with Gists access"
          />
        </label>
        {!gistId ? (
          <>
            <div className="wb-gist-actions">
              <button type="button" className="wb-primary" onClick={createBackup} disabled={busy || !token.trim()}>
                {operation === 'creating' ? 'Creating…' : 'Create secret Gist'}
              </button>
            </div>
            <div className="wb-gist-existing">
              <label className="wb-gist-token">
                Existing Gist ID
                <input
                  type="text"
                  autoComplete="off"
                  aria-label="Existing Gist ID"
                  value={gistIdDraft}
                  onChange={event => setGistIdDraft(event.target.value)}
                  placeholder="Paste the Gist ID from its URL"
                />
              </label>
              <button type="button" className="wb-gist-secondary" onClick={connectExistingGist}
                disabled={busy || !token.trim() || !gistIdDraft.trim()}>
                {operation === 'connecting' ? 'Connecting…' : 'Connect existing Gist'}
              </button>
            </div>
          </>
        ) : (
          <div className="wb-gist-actions">
            <button type="button" className="wb-primary" onClick={syncProgress} disabled={busy || !token.trim()}>
              {operation === 'syncing' ? 'Syncing…' : 'Sync progress'}
            </button>
            <button type="button" className="wb-gist-disconnect" onClick={disconnect} disabled={busy}>Disconnect</button>
          </div>
        )}
        <p className="wb-gist-status" role="status" aria-live="polite" aria-atomic="true">
          {operation === 'creating' ? 'Creating secret Gist…'
            : operation === 'connecting' ? 'Connecting to secret Gist…'
              : operation === 'syncing' ? 'Syncing progress with GitHub…' : status}
        </p>
        {error && <p className="wb-gist-error" role="alert">{error}</p>}
      </div>
    </section>
  )
}
