import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { include: ['run-summary.test.ts', 'benchmark-report.test.ts'] },
})
