# ImobNext · Portfólio de produto e QA

[English](README.en.md) · [Arquitetura](ARCHITECTURE.md) · [Qualidade](QUALITY.md) · [Roadmap](ROADMAP.md) · [Versões](RELEASES.md) · [Demonstração P0.3](P03.md)

ImobNext é um SaaS em desenvolvimento para pequenas e médias imobiliárias brasileiras. A demonstração conecta uma vitrine imobiliária White Label a um painel de operação, uma auditoria de anúncios e uma análise verificável da procura por locação.

Gestores de imobiliárias independentes precisam lidar com cadastros incompletos e perfis cujas necessidades a carteira atual não cobre. O ImobNext ajuda a descobrir onde revisar o cadastro e em quais segmentos priorizar a captação. Morada BH é a marca fictícia usada na demonstração de Belo Horizonte e Contagem.

[![Vitrine Morada BH na versão demonstrativa](media/banner-morada-bh.webp)](media/inicio-desktop.png)

**Homologação local da P0.2** · 23 testes unitários · 45 casos Playwright · Chromium, Firefox e WebKit

A P0.3 liga a busca em português do **ImobSearch** às oportunidades do **ImobMatch** e à captação no **ImobDemand**. [Cenário guiado, evidências e benchmark](P03.md)

## Experiência entregue

| Área       | O que a demonstração permite                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------ |
| Vitrine    | Filtrar compra e locação, retomar a busca, favoritar, comparar imóveis e entender o custo mensal |
| Operação   | Ver dados da carteira e abrir ações prioritárias por cidade                                      |
| ImobCheck  | Identificar, explicar e marcar ocorrências para revisão                                          |
| ImobDemand | Distinguir requisitos de preferências e agrupar perfis com demanda não atendida                  |

[Início mobile](media/inicio-mobile.png) · [Catálogo](media/catalogo-desktop.png) · [Detalhe mobile](media/imovel-mobile.png) · [Painel](media/painel-desktop.png) · [ImobCheck](media/imobcheck-desktop.png) · [ImobDemand](media/imobdemand-desktop.png)

## Evolução visual

| P0.1                                      | P0.2                                      |
| ----------------------------------------- | ----------------------------------------- |
| [Catálogo](media/p01-catalogo-mobile.png) | [Catálogo](media/p02-catalogo-mobile.png) |
| [Painel](media/p01-painel-desktop.png)    | [Painel](media/painel-desktop.png)        |

A P0.2 reorganizou as prioridades do painel, preservou o contexto entre busca e imóvel e tornou visíveis os custos parciais ou estimados. As capturas usam registros fictícios e imagens ilustrativas criadas para o projeto.

## Engenharia e qualidade

Next.js App Router, React, TypeScript strict, Tailwind, Recharts e Zod sustentam a aplicação. As interfaces acessam serviços e repositórios demonstrativos. A auditoria, os indicadores e a correspondência de demanda usam regras determinísticas. Dados, identidade e estado local têm escopo de tenant demonstrativo.

A estratégia de QA combina testes unitários com Vitest, regressão e fluxos de navegação com Playwright, validação responsiva, acessibilidade assistida por axe e medição de laboratório com Lighthouse. Consulte os [resultados observados](QUALITY.md) e os [exemplos Playwright e Vitest](examples/README.md).

Dois desafios da P0.2 foram preservar o contexto da busca ao abrir um imóvel e evitar interações antes de o WebKit terminar de carregar o formulário. O percurso e o estado dos controles foram testados nos navegadores da homologação.

## Histórico e participação

- **P0.1** estabeleceu a base e os fluxos demonstrativos. O histórico Git disponível começa com um registro real da base existente.
- **P0.2** homologou os fluxos e ampliou a cobertura. A apresentação pública contém documentação selecionada, evidências e exemplos independentes.

Diego Rocha é o proprietário. Ele conduz o planejamento, a direção e os critérios de validação e homologação. O Codex participou da implementação e da execução técnica dos testes. O aceite estético permanece com o proprietário.

[ImobRadar · P0.4](P04.md)

[Demonstração comercial · P0.5](P05.md)
[ImobAudit · P0.7](P07.md)

[ImobGuardian · P0.8](P08.md)

[ImobProfit · P0.9](P09.md)

[ImobIntelligence e ImobROI · P1.0](P10.md)

[ImobCore · P1.1](P11.md)

[ImobConnect · P1.2](P12.md)

[Consolidação do MVP · P1.3](P13.md)
