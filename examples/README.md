# Exemplos de automação / Automation examples

Teste Playwright independente, com uma página fictícia em memória. Exercita abertura por teclado, estado acessível, fechamento por Escape e retorno de foco.

O exemplo Vitest usa resultados sintéticos para verificar contagens e evitar que rodadas vazias ou com testes ignorados apareçam como aprovadas.

The Playwright example checks keyboard activation, accessible state, Escape dismissal, and focus return. The Vitest example checks outcome counts and prevents empty runs or runs with skipped cases from being reported as passing.

O exemplo `benchmark-report.test.ts` usa três resultados sintéticos para conferir os denominadores de correspondência exata e de ambiguidades. It uses three synthetic outcomes to check the denominators for exact matching and ambiguity detection.

Execute na pasta `examples` com Node.js 22.13+ ou 24. / Run from the `examples` directory with Node.js 22.13+ or 24.

```bash
npm init -y
npm install --save-dev --save-exact @playwright/test@1.66.0 vitest@4.1.12
npx playwright install chromium
npx playwright test --config playwright.config.ts
npx vitest run --config vitest.config.mts
```
