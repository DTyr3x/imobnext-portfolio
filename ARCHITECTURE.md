# Arquitetura conceitual / Conceptual architecture

```mermaid
flowchart LR
  Public[Catálogo público / Public catalogue] --> Search[Critérios editáveis / Editable criteria]
  Search --> Services[Serviços de aplicação / Application services]
  Admin[Operação / Operations] --> Services
  Services --> Rules[Regras determinísticas / Deterministic rules]
  Services --> Repositories[Repositórios demonstrativos / Demo repositories]
  Services --> State[Estado de simulação local / Local demo state]
```

**Português.** O serviço reúne a carteira demonstrativa e encaminha os dados às regras de auditoria e demanda. A P0.2 tornou explícito o custo estimado, a qualidade da evidência e os motivos de incompatibilidade. A troca do repositório é uma fronteira para evoluir a arquitetura. Autenticação, autorização e isolamento entre tenants exigem um piloto controlado.

**English.** Services read the demo inventory and pass it to the audit and matching rules. P0.2 made cost uncertainty, evidence categories, and incompatibility reasons explicit. The repository boundary keeps future persistence work separate from the interfaces. Authentication, authorization, and tenant isolation belong in a controlled pilot.

**P0.3.** A vitrine e o painel usam a mesma avaliação de critérios. Os serviços recalculam correspondências e grupos de captação quando o estado demonstrativo muda. [Fluxo e decisões](P03.md)

**P0.3.** The storefront and dashboard share the same criteria evaluation. Services recalculate matches and sourcing groups when the demo state changes. [Flow and decisions](P03.md#english)
