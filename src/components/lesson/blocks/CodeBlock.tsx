import type { CodeBlock as CodeBlockType } from '../../../types/lesson'
import { useState } from 'react'

function escHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

const PY_KEYWORDS = [
  'import', 'from', 'def', 'class', 'return', 'if', 'elif', 'else', 'for',
  'while', 'try', 'except', 'finally', 'with', 'as', 'yield', 'async', 'await',
  'True', 'False', 'None', 'and', 'or', 'not', 'in', 'is', 'lambda', 'raise',
]

function highlightPython(code: string): string {
  return code.split('\n').map(line => {
    let out = escHtml(line)
    // Comments
    out = out.replace(/(#.*)$/, '<span style="color:var(--muted);font-style:italic">$1</span>')
    // Strings
    out = out.replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span style="color:var(--green)">$&</span>')
    // Keywords
    PY_KEYWORDS.forEach(k => {
      out = out.replace(new RegExp(`\\b(${k})\\b`, 'g'), '<span style="color:var(--blue);font-weight:600">$1</span>')
    })
    // Numbers
    out = out.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:var(--amber)">$1</span>')
    // Decorators
    out = out.replace(/(@\w+)/g, '<span style="color:var(--purple)">$1</span>')
    return out
  }).join('\n')
}

function highlightJson(code: string): string {
  let out = escHtml(code)
  // Keys
  out = out.replace(/"([^"]+)"(?=\s*:)/g, '<span style="color:var(--blue)">"$1"</span>')
  // String values
  out = out.replace(/:\s*"([^"]*?)"/g, ': <span style="color:var(--green)">"$1"</span>')
  // Numbers
  out = out.replace(/:\s*(\d+\.?\d*)/g, ': <span style="color:var(--amber)">$1</span>')
  // Booleans/null
  out = out.replace(/:\s*(true|false|null)/g, ': <span style="color:var(--purple)">$1</span>')
  return out
}

function highlightBash(code: string): string {
  return code.split('\n').map(line => {
    let out = escHtml(line)
    // Comments
    out = out.replace(/(#.*)$/, '<span style="color:var(--muted);font-style:italic">$1</span>')
    // Variables
    out = out.replace(/(\$\w+)/g, '<span style="color:var(--cyan)">$1</span>')
    // Strings
    out = out.replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span style="color:var(--green)">$&</span>')
    return out
  }).join('\n')
}

function highlight(code: string, lang: string): string {
  switch (lang) {
    case 'python': return highlightPython(code)
    case 'json': return highlightJson(code)
    case 'bash': return highlightBash(code)
    default: return `<span style="color:var(--text)">${escHtml(code)}</span>`
  }
}

const LANG_LABELS: Record<string, string> = {
  python: 'Python',
  yaml: 'YAML',
  json: 'JSON',
  bash: 'Bash',
  sql: 'SQL',
  text: 'Text',
  http: 'HTTP',
}

interface Props { block: CodeBlockType }

export function CodeBlock({ block }: Props) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(block.code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div style={{ margin: '1.25rem 0' }}>
      {block.caption && (
        <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.4rem' }}>{block.caption}</p>
      )}
      <div style={{ position: 'relative' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'var(--surface-3)', borderRadius: '8px 8px 0 0',
          padding: '0.3rem 0.75rem', borderBottom: '1px solid var(--border)',
        }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 500 }}>
            {LANG_LABELS[block.language] ?? block.language}
          </span>
          <button onClick={copy} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: '0.72rem', color: copied ? 'var(--green)' : 'var(--muted)', padding: '0.1rem 0.3rem',
          }}>{copied ? '\u2713 Copied' : 'Copy'}</button>
        </div>
        <pre
          className="code-block"
          style={{ borderRadius: '0 0 8px 8px', marginTop: 0 }}
          dangerouslySetInnerHTML={{ __html: highlight(block.code, block.language) }}
        />
      </div>
    </div>
  )
}
