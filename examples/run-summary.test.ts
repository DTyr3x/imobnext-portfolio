import { describe, expect, it } from 'vitest'

type Outcome = 'passed' | 'failed' | 'skipped'

function summarizeRun(outcomes: readonly Outcome[]) {
  const counts = { passed: 0, failed: 0, skipped: 0 }
  for (const outcome of outcomes) counts[outcome]++
  return { ...counts, allPassed: outcomes.length > 0 && counts.passed === outcomes.length }
}

describe('quality report from synthetic test outcomes', () => {
  it('counts each outcome separately', () => {
    expect(summarizeRun(['passed', 'failed', 'skipped', 'passed'])).toEqual({
      passed: 2,
      failed: 1,
      skipped: 1,
      allPassed: false,
    })
  })

  it('keeps skipped and empty runs from being reported as passing', () => {
    expect(summarizeRun(['passed', 'skipped']).allPassed).toBe(false)
    expect(summarizeRun([]).allPassed).toBe(false)
  })

  it('marks a completed all-passing run as verified', () => {
    expect(summarizeRun(['passed', 'passed']).allPassed).toBe(true)
  })
})
