# UpTrend — Technical Decisions

This document distinguishes agreed direction from details that still need repository verification.

## Agreed project direction
| Area | Direction | Status |
|---|---|---|
| Product | Single-vendor e-commerce application | Agreed |
| Backend language | Java 21 | Agreed |
| Backend framework | Spring Boot | Agreed; exact version verify in `pom.xml` |
| Build | Maven | Agreed |
| Frontend | React + Vite | Agreed |
| Frontend language | JavaScript initially | Proposed; confirm before scaffolding |
| Database | PostgreSQL | Agreed |
| API | REST / JSON | Agreed |
| Persistence | Spring Data JPA / Hibernate | Planned; verify dependencies |
| Schema migrations | Flyway | Planned; verify dependency/configuration |
| Security | Spring Security and token-based authentication | Planned; finalize token approach during auth design |
| Payments | Sandbox payment integration | Agreed |
| Testing | JUnit, Mockito and integration testing | Planned; verify current test stack |
| Containers | Docker / Compose | Agreed direction |
| CI/CD | GitHub Actions | Planned |

## Architecture principles
- Prefer a modular monolith unless requirements justify a different architecture.
- Keep clear boundaries between domain, application/service, persistence and API layers.
- Use request/response DTOs rather than exposing persistence entities directly.
- Validate inputs and centralize error handling.
- Keep secrets outside source control.
- Use database migrations for schema changes.
- Test important business rules and end-to-end user flows.
- Avoid premature abstraction; evolve structure with real features.

## Decision log
For each new decision, record: date, decision, reason, alternatives considered, and consequences.
