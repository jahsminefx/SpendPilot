<div align="center">

  <h1>SpendPilot</h1>
  <p><strong>Complete SME Financial Operations Platform (FinOps SaaS)</strong></p>

  <p>
    <a href="#key-features">Key Features</a> •
    <a href="#system-architecture">Architecture</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#api-reference">API Reference</a> •
    <a href="#roadmap">Roadmap</a>
  </p>

  <br />
</div>

---

## 🌟 Overview

**SpendPilot** is an enterprise-grade **Financial Operations Platform (FinOps SaaS)** engineered specifically for small and medium enterprises (SMEs). Unlike simple expense loggers, SpendPilot is built upon a **foundational double-entry accounting ledger**, ensuring absolute mathematical integrity across all business transactions.

Whether tracking daily operational expenses, managing departmental budgets, reconciling bank/POS balances, or analyzing cash flow trends, SpendPilot provides small business owners with real-time financial visibility.

---

## ✨ Key Features

### 🏦 Foundational Double-Entry Accounting Engine
- **Balanced Journal Entries:** Every financial action (expense creation, sales income, vendor payments) automatically generates balanced **Debit** and **Credit** journal lines.
- **Invariant Guarantee:** Enforces $\sum \text{Debits} = \sum \text{Credits}$ on every transaction.
- **Chart of Accounts:** Pre-configured Assets (GTBank, Cash, POS Wallets), Liabilities, Equity, Revenue, and Expense accounts.

### ⚡ Domain-Driven Design (DDD) & Event-Driven Architecture
- **Self-Contained Modules:** Clean separation of concerns under `server/src/modules/` (`identity`, `organization`, `ledger`, `expense`, `document`).
- **Internal Event Bus:** Asynchronous `EventBus` emits domain events (e.g., `ExpenseCreated`, `JournalEntryPosted`) to trigger audit logging, ledger postings, and notification channels without tight coupling.

### 🛡️ Enterprise Security & Multi-Tenancy
- **Soft Multi-Tenancy:** Secure tenant data isolation via mandatory `organizationId` scoping across all tables and Prisma middleware queries.
- **Soft Deletes & Versioning:** Financial records are never hard-deleted (`deletedAt` timestamp standard).
- **Immutable Audit Logging:** Captures `WHO`, `WHAT`, `WHEN`, `OLD_VALUE`, `NEW_VALUE`, and IP address for every mutation.

### 🎨 Commercial SaaS Marketing Website & App
- **13 Public Routes:** Includes high-converting Home, Features, Solutions (Retail, Restaurants, Schools, Construction, Logistics), Pricing, Resources, Blog, About, Contact, Security, Integrations, and Roadmap pages.
- **Executive Dashboard:** Interactive financial metric cards, Recharts category breakdown pie charts, and monthly spending trend lines.

---

## 🏗️ System Architecture

```
                                  SpendPilot FinOps Architecture
                                  
+-------------------------------------------------------------------------------------------------+
|                                    Client Application (React + Vite)                            |
|             React Router  •  Tailwind CSS  •  TanStack Query  •  Recharts  •  Framer Motion         |
+-------------------------------------------------------------------------------------------------+
                                                 |
                                     HTTPS / REST (/api/v1)
                                                 v
+-------------------------------------------------------------------------------------------------+
|                                  Backend API Engine (Express + TS)                              |
|           Zod Env Config  •  JWT Auth Guard  •  Tenant Isolation Middleware  •  Error Handler       |
+-------------------------------------------------------------------------------------------------+
         |                                       |                                       |
         v                                       v                                       v
+------------------+                   +-------------------+                   +------------------+
|  Identity Module |                   |   Expense Module  |                   |   Ledger Module  |
|  (Auth / Users)  |                   |  (Capture & CRUD) |                   | (Double-Entry JE)|
+------------------+                   +-------------------+                   +------------------+
         |                                       |                                       |
         +---------------------------------------+---------------------------------------+
                                                 | Emits Domain Events
                                                 v
                                  +-----------------------------+
                                  |     Core Event Bus (Node)   |
                                  +-----------------------------+
                                                 |
                       +-------------------------+-------------------------+
                       v                                                   v
          +-------------------------+                         +-------------------------+
          |  Ledger Event Listener  |                         |    Audit Log Handler    |
          | (Auto Debits/Credits)   |                         |  (Activity History Log) |
          +-------------------------+                         +-------------------------+
                                                 |
                                                 v
+-------------------------------------------------------------------------------------------------+
|                                    Database & Persistence Layer                                 |
|                         PostgreSQL 16 (Prisma ORM)  •  Redis 7 (Caching & Queues)               |
+-------------------------------------------------------------------------------------------------+
```

---

## 📁 Repository Structure

```
spendpilot/
├── docs/                       # Specifications & Double-Entry Accounting Rules
│   ├── architecture.md         # System Topology & DDD Specs
│   ├── accounting.md           # Double-Entry Ledger Equations & Rules
│   ├── database.md             # Prisma Soft-Delete & Audit Column Standards
│   ├── security.md             # Encryption & Tenant Security Specs
│   └── rbac.md                 # Role-Based Access Control Taxonomy
│
├── docker-compose.yml          # Infrastructure Services (PostgreSQL + Redis)
│
├── server/                     # Backend API Service (Node.js + Express + Prisma)
│   ├── src/
│   │   ├── config/             # Zod Environment Validation
│   │   ├── core/               # EventBus, Database Client, Middleware
│   │   ├── modules/            # Domain-Driven Modules (DDD)
│   │   │   ├── identity/       # Authentication, User Management, Org Setup
│   │   │   ├── ledger/         # Chart of Accounts & Double-Entry Engine
│   │   │   └── expense/        # Expense Capture, Search, Event Emission
│   │   ├── app.ts              # Express App Setup
│   │   └── server.ts           # Server Entrypoint
│   └── package.json
│
└── client/                     # Frontend SaaS App (React 18 + Vite + TS)
    ├── src/
    │   ├── api/                # Axios Interceptors (JWT + Tenant Headers)
    │   ├── components/         # Navigation, Marketing Layout, Cookie Banner
    │   ├── context/            # AuthContext State
    │   ├── modules/            # App Workspace Modules (Dashboard, Expenses, Ledger)
    │   └── pages/              # Marketing Pages (Home, Features, Pricing, Blog, etc.)
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js:** `v18.0.0` or higher
- **Package Manager:** `npm` or `yarn`
- **Docker Compose:** (Optional, for running local PostgreSQL & Redis)

---

### 1. Clone & Setup Repository
```bash
git clone https://github.com/jahsminefx/SpendPilot.git
cd SpendPilot
```

### 2. Infrastructure Services (Optional Docker Setup)
```bash
docker-compose up -d
```

### 3. Backend API Setup
```bash
cd server
npm install
npx prisma db push
npm run dev
```
> The API server will start on **`http://localhost:5000`** (`/api/v1`).

### 4. Frontend Web App Setup
Open a new terminal window:
```bash
cd client
npm install
npm run dev
```
> The frontend application will start on **`http://localhost:3000`**.

---

## 📡 API Reference (`/api/v1`)

### Authentication (`/api/v1/auth`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register a new user & initialize default Organization Chart of Accounts |
| `POST` | `/api/v1/auth/login` | Sign in user & receive JWT Access Token |

### Expense Operations (`/api/v1/expenses`) *[Requires JWT + `x-organization-id`]*
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/expenses` | List tenant expenses with vendor search and category filtering |
| `POST` | `/api/v1/expenses` | Record a new expense & trigger `ExpenseCreated` ledger posting |
| `GET` | `/api/v1/expenses/categories` | Retrieve organization expense categories |

### Ledger & Accounting (`/api/v1/ledger`) *[Requires JWT + `x-organization-id`]*
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/ledger/accounts` | Fetch Organization Chart of Accounts and current account balances |
| `GET` | `/api/v1/ledger/journal-entries` | Stream balanced double-entry Journal Entries |

---

## 🗺️ Product Roadmap

- [x] **Phase 0 & 1:** Domain-Driven Design layout, EventBus core, Expense management, and Foundational Double-Entry Ledger Engine.
- [x] **Phase 1 Marketing:** 13 public marketing pages, SEO components, responsive layout, and app router integration.
- [ ] **Phase 2:** Income sales tracking, bank feed reconciliation (GTBank, Moniepoint, OPay), and cash flow forecasting widgets.
- [ ] **Phase 3:** Professional invoice PDF generation, recurring invoices, and purchase order procurement workflows.
- [ ] **Phase 4:** Statutory payroll calculations (PAYE, NHF, Pension), employee directory, and automated payslip generation.
- [ ] **Phase 5:** AI receipt OCR mobile camera scanner, conversational financial advisor bot, and offline-first PWA sync.

---

## 📄 License

SpendPilot is proprietary software owned by SpendPilot Inc. All rights reserved.
