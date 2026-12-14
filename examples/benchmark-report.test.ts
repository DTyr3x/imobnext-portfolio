import { expect, it } from 'vitest'

function measure(samples: { ambiguous: boolean; exact: boolean; flagged: boolean }[]) {
  const clear = samples.filter(({ ambiguous }) => !ambiguous)
  const ambiguous = samples.filter((sample) => sample.ambiguous)
  return {
    exactRate: clear.length ? clear.filter(({ exact }) => exact).length / clear.length : null,
    flagged: ambiguous.filter(({ flagged }) => flagged).length,
    ambiguous: ambiguous.length,
  }
}

it('reports exact extraction and ambiguity detection for their respective samples', () => {
  expect(
    measure([
      { ambiguous: false, exact: true, flagged: false },
      { ambiguous: false, exact: false, flagged: false },
      { ambiguous: true, exact: false, flagged: true },
    ]),
  ).toEqual({ exactRate: 0.5, flagged: 1, ambiguous: 1 })
})

it('keeps an empty denominator from appearing as a measured success rate', () => {
  expect(measure([])).toEqual({ exactRate: null, flagged: 0, ambiguous: 0 })
})
