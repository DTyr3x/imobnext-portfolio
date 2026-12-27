# ImobNext · Product and QA portfolio

[Português](README.md) · [Architecture](ARCHITECTURE.md) · [Quality](QUALITY.md) · [Roadmap](ROADMAP.md) · [Releases](RELEASES.md) · [P0.3 demo](P03.md#english)

ImobNext is a B2B SaaS project for independent residential real estate agencies in Brazil. The demo connects a white-label property catalogue with an operations dashboard, listing quality checks, and traceable rental-demand analysis.

Smaller agencies need to spot missing listing data and understand what their current inventory cannot serve. ImobNext highlights listings worth reviewing and segments where the team could source more properties. Morada BH is the fictitious brand used for the Belo Horizonte and Contagem demo.

[![Morada BH storefront in the demonstration release](media/banner-morada-bh.webp)](media/inicio-desktop.png)

**P0.2 local validation** · 23 unit tests · 45 Playwright cases · Chromium, Firefox and WebKit

P0.3 connects Portuguese-language **ImobSearch** with opportunity follow-up in **ImobMatch** and sourcing insights in **ImobDemand**. [Demo scenario, screenshots, and benchmark](P03.md#english)

## What the demo covers

| Area       | Experience                                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| Catalogue  | Search rentals or sales, resume a filtered search, save and compare properties, and inspect monthly costs |
| Operations | Review portfolio indicators and follow city-specific priorities                                           |
| ImobCheck  | Understand listing findings and track their review status                                                 |
| ImobDemand | Separate true requirements from preferences and group unmet demand                                        |

[Mobile home](media/inicio-mobile.png) · [Catalogue](media/catalogo-desktop.png) · [Mobile property detail](media/imovel-mobile.png) · [Dashboard](media/painel-desktop.png) · [ImobCheck](media/imobcheck-desktop.png) · [ImobDemand](media/imobdemand-desktop.png)

## Visual evolution

| P0.1                                              | P0.2                                              |
| ------------------------------------------------- | ------------------------------------------------- |
| [Mobile catalogue](media/p01-catalogo-mobile.png) | [Mobile catalogue](media/p02-catalogo-mobile.png) |
| [Dashboard](media/p01-painel-desktop.png)         | [Dashboard](media/painel-desktop.png)             |

P0.2 moved operational priorities up, retained search criteria when users returned from a listing, and made partial and estimated costs visible. All screenshots show synthetic records and illustrative imagery created for the project.

## Engineering and quality

The application uses Next.js App Router, React, strict TypeScript, Tailwind, Recharts, and Zod. Service and repository boundaries support the demonstration. The checks, metrics, and demand matching run on deterministic rules. Branding and browser state are scoped to a demo tenant.

QA combines Vitest unit tests, Playwright end-to-end and regression cases, responsive checks, axe-assisted accessibility assessment, and Lighthouse lab measurements. See the [observed results](QUALITY.md) and the [standalone Playwright and Vitest examples](examples/README.md).

P0.2 addressed two practical challenges. It retained the search context when users opened a listing and prevented interaction before WebKit finished initializing form controls. The QA suite exercised navigation and control states across the validation browsers.

## Releases and contributors

- **P0.1** established the demo foundation. The available Git history starts with a real snapshot recorded after the foundation was implemented.
- **P0.2** validated the product flows and expanded coverage. This portfolio presents selected documentation, evidence, and standalone examples.

Diego Rocha owns the project and leads planning, product direction, and the criteria for validation and acceptance. Codex assisted with implementation and technical test execution. Final visual acceptance belongs to the owner.

[ImobRadar · P0.4](P04.md#english)

[Commercial walkthrough · P0.5](P05.md#english)
[ImobAudit · P0.7](P07.md#english)

[ImobGuardian · P0.8](P08.md#english)

[ImobProfit · P0.9](P09.md#english)

[ImobIntelligence and ImobROI · P1.0](P10.md#english)

[ImobCore · P1.1](P11.md#english)

[ImobConnect · P1.2](P12.md#english)

[MVP consolidation · P1.3](P13.md#english)
