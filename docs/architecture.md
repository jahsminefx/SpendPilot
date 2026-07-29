# SpendPilot Architecture Overview

SpendPilot is designed as an enterprise-grade **Financial Operations Platform (FinOps SaaS)** for African SMEs. The system uses Domain-Driven Design (DDD), Event-Driven Architecture, CQRS, and Double-Entry Ledger Accounting.

## System Topology

```
+-----------------------------------------------------------------------+
|                            Client Application                         |
|                 React + Vite + TypeScript + Tailwind CSS               |
+-----------------------------------------------------------------------+
                                   | HTTPS / REST / WS
                                   v
+-----------------------------------------------------------------------+
|                           API Gateway / Express                       |
|                          (/api/v1 - API Version 1)                    |
+-----------------------------------------------------------------------+
                                   |
         +-------------------------+-------------------------+
         |                                                   |
         v                                                   v
+------------------------+                        +---------------------+
|  Business Domain       | --- Emits Events --->  | Core Event Bus      |
|  Modules (DDD)         |                        | (EventEmitter)      |
+------------------------+                        +---------------------+
| - identity             |                                   |
| - organization         |        +--------------------------+-------------------------+
| - ledger (Accounting)  |        |                          |                         |
| - expense              |        v                          v                         v
| - income               | +---------------+       +------------------+       +-------------------+
| - budgeting            | | Ledger Module |       | Notification Bus |       | Audit Log Module  |
| - invoicing            | | (Journaling)  |       | (Email/SMS/Push) |       | (Activity Logs)   |
| - document             | +---------------+       +------------------+       +-------------------+
| - ai                   |
| - reporting            |
+------------------------+
         |
         v
+-----------------------------------------------------------------------+
|                      Persistence & Cache Layer                        |
|        PostgreSQL (Prisma ORM + Soft Deletes)  |  Redis Cache        |
+-----------------------------------------------------------------------+
```

## Core Architectural Guarantees

1. **Domain-Driven Design (DDD):** Every business capability is isolated within `server/src/modules/<domain>/`.
2. **Double-Entry Financial Ledger:** Financial events are recorded as debit/credit journal entries.
3. **Multi-Tenancy:** Soft multi-tenancy isolated by `organizationId`.
4. **Immutability & Soft Deletes:** Records include `deletedAt` for soft-deletion and record versioning for change history.
5. **Universal Zod Validation:** Request payload and configuration validation.
