# Arquitetura conceitual / Conceptual architecture

```mermaid
flowchart LR
  Public[Catálogo público / Public catalogue] --> Services[Serviços de aplicação / Application services]
  Admin[Operação / Operations] --> Services
  Services --> Rules[Regras determinísticas / Deterministic rules]
  Services --> Repositories[Repositórios demonstrativos / Demo repositories]
```

**Português.** O serviço reúne a carteira demonstrativa e encaminha os dados às regras de auditoria e demanda. A P0.2 tornou explícito o custo estimado, a qualidade da evidência e os motivos de incompatibilidade. A troca do repositório é uma fronteira para evoluir a arquitetura. Autenticação, autorização e isolamento entre tenants exigem um piloto controlado.

**English.** Services read the demo inventory and pass it to the audit and matching rules. P0.2 made cost uncertainty, evidence categories, and incompatibility reasons explicit. The repository boundary keeps future persistence work separate from the interfaces. Authentication, authorization, and tenant isolation belong in a controlled pilot.
