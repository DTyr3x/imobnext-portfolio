import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: '**/navigation.spec.ts',
  outputDir: 'test-results',
})
