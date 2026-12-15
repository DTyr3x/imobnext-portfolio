# Qualidade verificada / Verified quality

| Verificação / Check                            | P0.1 reexecutada / Rerun |  P0.2 validada / Verified |  P0.3 validada / Verified |
| ---------------------------------------------- | -----------------------: | ------------------------: | ------------------------: |
| Testes unitários Vitest / Vitest unit tests    |                       17 |                        23 |                        39 |
| Casos Playwright / Playwright cases            |                       16 |                        45 |                        56 |
| Navegadores / Browser engines                  |                 Chromium | Chromium, Firefox, WebKit | Chromium, Firefox, WebKit |
| Larguras verificadas / Checked viewport widths |                        6 |                         8 |                         8 |
| Build, ESLint, TypeScript, Prettier            |       Aprovados / Passed |        Aprovados / Passed |        Aprovados / Passed |

## Português

- **Unidade.** Vitest verifica o cálculo de custos, situações com dados ausentes, a classificação de ocorrências e regras de agrupamento de demanda.
- **Fluxos e regressão.** Playwright verifica retorno ao catálogo, imóveis indisponíveis, limite da comparação, repetição de horário de visita e foco no menu móvel. A rodada final teve 23 casos em Chromium, 11 em Firefox e 11 em WebKit.
- **Responsividade e acessibilidade.** A inspeção cobriu oito larguras de 320 a 1920 px. As varreduras axe em 390 e 1440 px não detectaram violações nas regras e telas cobertas. Houve também verificações de navegação por teclado. A avaliação foi parcial e não incluiu dispositivos físicos.

O Lighthouse 13.8.0 mediu a home móvel em build de produção local. O LCP foi de 5,94 s na P0.1 e 2,11 s na P0.2. A pontuação de desempenho passou de 61 para 99. O dashboard desktop obteve 99 nas duas versões. São amostras de laboratório, com limitação simulada.

Na P0.3, os 56 casos foram distribuídos entre Chromium (28), Firefox (14) e WebKit (14). A verificação incluiu oito larguras, varreduras axe nas telas novas em 390 e 1440 px e o fluxo da busca até a oportunidade. O workflow do produto inclui instalação reproduzível, análise estática, build, Vitest e Playwright. [Benchmark e evidências P0.3](P03.md) · [Exemplos Playwright e Vitest](examples/README.md)

Nas duas amostras finais da P0.3, o LCP da home móvel ficou em 2,11 s. No painel desktop, o LCP variou de 0,76 a 3,61 s e o TBT ficou entre 34,5 e 40 ms. As medições usam o build local e o perfil simulado do Lighthouse.

## English

- **Unit tests.** Vitest checks cost calculations, missing data, finding classification, and demand grouping rules.
- **End-to-end and regression tests.** Playwright covers returning to the catalogue, unavailable properties, comparison limits, repeat visit slots, and mobile menu focus. The final run covered 23 cases in Chromium, 11 in Firefox, and 11 in WebKit.
- **Responsive and accessibility checks.** The review covered eight widths from 320 to 1920 px. Axe found no violations under the tested rules and page states at 390 and 1440 px. Keyboard navigation was also checked. The assessment was limited in scope and did not include physical devices.

Lighthouse 13.8.0 tested the home page against a local production build under its mobile profile. LCP was 5.94 s in P0.1 and 2.11 s in P0.2. The performance score moved from 61 to 99. The desktop dashboard scored 99 in both versions. These are lab samples with simulated throttling.

P0.3 passed 56 cases across Chromium (28), Firefox (14), and WebKit (14). Validation covered eight widths, axe scans of new states at 390 and 1440 px, and the end-to-end journey from search to opportunity. The product workflow covers reproducible installation, static checks, a production build, Vitest, and Playwright. [P0.3 benchmark and evidence](P03.md#english) · [Playwright and Vitest examples](examples/README.md)

In the two final P0.3 samples, mobile home LCP was 2.11 s. Desktop dashboard LCP ranged from 0.76 to 3.61 s, with TBT of 34.5–40 ms. Measurements used a local build and Lighthouse simulated profiles.

A P0.4 passou em 43 testes unitários e 62 testes de navegador, incluindo as novas verificações do ImobRadar. / P0.4 passed 43 unit tests and 62 browser tests, including the new ImobRadar checks. [P0.4](P04.md)
