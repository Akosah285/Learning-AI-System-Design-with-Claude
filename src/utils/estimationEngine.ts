import type { EstimationField, EstimationFormula } from '../types'

type FieldValues = Record<string, number>

// Tokenize: numbers, identifiers, and operators
function tokenize(expr: string): string[] {
  return expr.match(/[a-zA-Z_]\w*|\d+\.?\d*|[+\-*/()]/g) ?? []
}

// Simple recursive-descent parser for arithmetic expressions
// Supports: +, -, *, /, parentheses, field references, numbers
function evaluate(expr: string, vars: FieldValues): number {
  const tokens = tokenize(expr)
  let pos = 0

  function peek(): string | undefined { return tokens[pos] }
  function consume(): string { return tokens[pos++] }

  function parseExpr(): number {
    let left = parseTerm()
    while (peek() === '+' || peek() === '-') {
      const op = consume()
      const right = parseTerm()
      left = op === '+' ? left + right : left - right
    }
    return left
  }

  function parseTerm(): number {
    let left = parseFactor()
    while (peek() === '*' || peek() === '/') {
      const op = consume()
      const right = parseFactor()
      left = op === '*' ? left * right : left / right
    }
    return left
  }

  function parseFactor(): number {
    const t = peek()
    if (t === '(') {
      consume() // (
      const val = parseExpr()
      consume() // )
      return val
    }
    if (t && /^[a-zA-Z_]/.test(t)) {
      consume()
      return vars[t] ?? 0
    }
    consume()
    return parseFloat(t ?? '0')
  }

  return parseExpr()
}

export function computeFormulas(
  fields: EstimationField[],
  formulas: EstimationFormula[],
  inputValues: Record<string, number>,
): { results: Record<string, number>; withinRange: Record<string, boolean> } {
  const vars: FieldValues = {}
  for (const f of fields) {
    vars[f.id] = inputValues[f.id] ?? f.defaultValue ?? 0
  }
  const results: Record<string, number> = {}
  const withinRange: Record<string, boolean> = {}

  for (const formula of formulas) {
    const val = evaluate(formula.expression, vars)
    results[formula.id] = val
    vars[formula.id] = val // allow chained formulas
    withinRange[formula.id] = val >= formula.expectedRange.min && val <= formula.expectedRange.max
  }

  return { results, withinRange }
}
