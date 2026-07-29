# SpendPilot

**SpendPilot** is a Financial Operations Platform (FinOps SaaS) tailored for growing SMEs. It features a Domain-Driven Design (DDD) modular architecture, a double-entry accounting ledger foundation, event-driven notifications, and full financial reporting capabilities.

## Architecture Highlights
- **Domain-Driven Design (DDD):** Modular business logic in `server/src/modules/`
- **Accounting Engine:** Automatic Debit & Credit Journal Entry postings for all financial transactions
- **Event-Driven:** Internal EventBus emitting domain events (`ExpenseCreated`, `JournalEntryPosted`)
- **Multi-Tenant:** Isolated organization data with soft-deletes and standardized audit columns

## Tech Stack
- **Frontend:** React, Vite, TypeScript, Tailwind CSS, TanStack Query, Recharts, Framer Motion
- **Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, Redis, BullMQ, Zod
- **Infrastructure:** Docker, Docker Compose

## Quick Start (Development)

1. Start infrastructure services:
   ```bash
   docker-compose up -d
   ```
2. Set up Backend:
   ```bash
   cd server
   npm install
   npx prisma db push
   npm run dev
   ```
3. Set up Frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```
