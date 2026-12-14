# Qualidade verificada / Verified quality

| Verificação / Check                            | P0.1 reexecutada / Rerun |  P0.2 validada / Verified |
| ---------------------------------------------- | -----------------------: | ------------------------: |
| Testes unitários Vitest / Vitest unit tests    |                       17 |                        23 |
| Casos Playwright / Playwright cases            |                       16 |                        45 |
| Navegadores / Browser engines                  |                 Chromium | Chromium, Firefox, WebKit |
| Larguras verificadas / Checked viewport widths |                        6 |                         8 |
| Build, ESLint, TypeScript, Prettier            |       Aprovados / Passed |        Aprovados / Passed |

## Português

- **Unidade.** Vitest verifica o cálculo de custos, situações com dados ausentes, a classificação de ocorrências e regras de agrupamento de demanda.
- **Fluxos e regressão.** Playwright verifica retorno ao catálogo, imóveis indisponíveis, limite da comparação, repetição de horário de visita e foco no menu móvel. A rodada final teve 23 casos em Chromium, 11 em Firefox e 11 em WebKit.
- **Responsividade e acessibilidade.** A inspeção cobriu oito larguras de 320 a 1920 px. As varreduras axe em 390 e 1440 px não detectaram violações nas regras e telas cobertas. Houve também verificações de navegação por teclado. A avaliação foi parcial e não incluiu dispositivos físicos.

O Lighthouse 13.8.0 mediu a home móvel em build de produção local. O LCP foi de 5,94 s na P0.1 e 2,11 s na P0.2. A pontuação de desempenho passou de 61 para 99. O dashboard desktop obteve 99 nas duas versões. São amostras de laboratório, com limitação simulada.

O workflow do produto inclui instalação reproduzível, análise estática, build, Vitest e Playwright em três navegadores. A tabela registra a homologação local da P0.2. [Exemplos Playwright e Vitest](examples/README.md) · [Capturas comparativas](README.md#evolução-visual)

## English

- **Unit tests.** Vitest checks cost calculations, missing data, finding classification, and demand grouping rules.
- **End-to-end and regression tests.** Playwright covers returning to the catalogue, unavailable properties, comparison limits, repeat visit slots, and mobile menu focus. The final run covered 23 cases in Chromium, 11 in Firefox, and 11 in WebKit.
- **Responsive and accessibility checks.** The review covered eight widths from 320 to 1920 px. Axe found no violations under the tested rules and page states at 390 and 1440 px. Keyboard navigation was also checked. The assessment was limited in scope and did not include physical devices.

Lighthouse 13.8.0 tested the home page against a local production build under its mobile profile. LCP was 5.94 s in P0.1 and 2.11 s in P0.2. The performance score moved from 61 to 99. The desktop dashboard scored 99 in both versions. These are lab samples with simulated throttling.

The application's CI configuration covers reproducible installation, static checks, a production build, Vitest, and Playwright across three browser engines. The table records the local P0.2 validation. [Playwright and Vitest examples](examples/README.md) · [Comparative screenshots](README.en.md#visual-evolution)
