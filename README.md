# Revalo — AI-Powered Rebates Reconciliation & Validation Platform

> **720 Degrees Revalo** is a premium dark-mode React SPA for automating pharmaceutical rebate claims reconciliation, validation, and reporting.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Pages & Features](#pages--features)
- [Mock Data](#mock-data)
- [Notes for Contributors](#notes-for-contributors)

---

## Overview

Revalo replaces manual, Excel-based rebate workflows with a fully automated 10-step pipeline:

```
Claims via Email → File Extraction & Validation → Parsing & Normalisation →
Master Data Mapping → AI Categorisation → Automated Reconciliation →
Stock & Returns Validation → Exception Identification →
Workflow Approvals → Reports & Audit Logs
```

The platform covers wholesalers across Australian territories (NSW, VIC, QLD, WA, SA, TAS) and handles Tender/Hospital, Retail, Distribution Fee, and SOH claim categories.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 7 |
| Language | TypeScript 5.9 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts 2 |
| Icons | Lucide React |
| Animations | Framer Motion 12 |
| Routing | Wouter 3 |
| UI Components | Radix UI + shadcn/ui |
| Forms | React Hook Form + Zod |
| Data Fetching | TanStack Query v5 |
| Package Manager | **pnpm** (required) |

---

## Project Structure

```
Revalo_UI/
├── artifacts/
│   └── revalo/                  # ← Main frontend application
│       ├── src/
│       │   ├── pages/           # All 10 route pages
│       │   ├── components/      # Layout + shadcn/ui components
│       │   ├── data/            # mockData.ts (50+ claims)
│       │   ├── hooks/           # Custom hooks
│       │   └── lib/             # Utilities
│       ├── public/              # Static assets (logo, favicon)
│       ├── index.html
│       ├── vite.config.ts
│       └── package.json
├── lib/
│   ├── api-spec/                # OpenAPI spec + Orval config
│   ├── api-client-react/        # Generated React API client
│   ├── api-zod/                 # Zod-typed API schemas
│   └── db/                     # Drizzle ORM schema
├── artifacts/api-server/        # Express API server (health routes)
├── package.json                 # Workspace root
└── pnpm-workspace.yaml          # pnpm monorepo config
```

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** `v20` or higher
- **pnpm** `v9` or higher

> ⚠️ **This project enforces pnpm.** Running `npm install` or `yarn` will fail by design.

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lohit720/Revalo_UI.git
cd Revalo_UI
```

### 2. Install dependencies

Run this from the **workspace root**:

```bash
pnpm install
```

### 3. Set environment variables

The Vite dev server requires two environment variables. Create a `.env` file inside `artifacts/revalo/`:

```bash
# artifacts/revalo/.env
PORT=5173
BASE_PATH=/
```

> See the [Environment Variables](#environment-variables) section for details.

### 4. Start the development server

```bash
cd artifacts/revalo
pnpm dev
```

The app will be available at **[http://localhost:5173](http://localhost:5173)**.

---

## Environment Variables

These must be set before starting the dev server. The `vite.config.ts` will throw an error if either is missing.

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port for the Vite dev server | `5173` |
| `BASE_PATH` | Base URL path for the app | `/` |

**Option A — `.env` file (recommended for local dev):**

Create `artifacts/revalo/.env`:
```
PORT=5173
BASE_PATH=/
```

**Option B — inline when running:**
```bash
PORT=5173 BASE_PATH=/ pnpm dev
```

---

## Available Scripts

All scripts should be run from the **`artifacts/revalo/`** directory unless noted.

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server with HMR |
| `pnpm build` | Type-check and build for production |
| `pnpm serve` | Preview the production build locally |
| `pnpm typecheck` | Run TypeScript type checking only |

From the **workspace root**:

| Command | Description |
|---|---|
| `pnpm build` | Type-check all packages + build everything |
| `pnpm typecheck` | Type-check all libs and artifacts |

---

## Pages & Features

| Route | Page | Description |
|---|---|---|
| `/` | **Dashboard** | KPI cards, workflow stepper, claims table, bar chart |
| `/claims-ingestion` | **Claims Ingestion Engine** | Email tracking, attachment extraction, duplicate detection |
| `/master-data` | **Master Data Management** | Pricing tables, SKU/customer mappings, maker-checker approvals, audit log |
| `/ai-categorisation` | **AI Categorisation & Validation** | NLP classification, confidence scores, rules engine hits |
| `/reconciliation` | **Automated Reconciliation Engine** | Price lookups, variance detection, threshold breach alerts |
| `/soh-validation` | **SOH Validation Engine** | PBS price reduction validation, bi-annual period selector |
| `/stock-reconciliation` | **Stock Reconciliation Engine** | Over-claim detection, AI anomaly alerts |
| `/returns-validation` | **Returns Validation Engine** | Double-dip prevention, credit note cross-matching |
| `/workflow-approvals` | **Workflow & Approval Automation** | Kanban board, SLA tracking, escalation routing |
| `/reporting` | **Reporting & Audit Layer** | 6 report tabs including PBS Disclosure and immutable Audit Log |

---

## Mock Data

The app ships with rich mock data in `artifacts/revalo/src/data/mockData.ts`:

**Wholesalers:**
- Sigma Healthcare
- API Healthcare
- Clifford Hallam Healthcare
- Symbion Pharmacy Services
- Ebos Group
- Chemist Warehouse Distribution

**SKUs:**
- `SKU-AML-500` — Amlodipine 5mg
- `SKU-RVX-10` — Rivaroxaban 10mg
- `SKU-ATV-40` — Atorvastatin 40mg
- `SKU-MTF-850` — Metformin 850mg
- `SKU-OMZ-20` — Omeprazole 20mg
- `SKU-SIM-40` — Simvastatin 40mg

**Territories:** NSW, VIC, QLD, WA, SA, TAS

**Claim values:** $5,000 – $485,000 across 50+ claims in four categories (Tender/Hospital, Retail, Distribution Fee, SOH).

No backend or database connection is required — all data is served from this file.

---

## Notes for Contributors

- **Path aliases:** `@/` maps to `artifacts/revalo/src/`, and `@assets/` maps to `attached_assets/` at the repo root.
- **Replit plugins** (`vite-plugin-cartographer`, `vite-plugin-dev-banner`) are only active when `REPL_ID` is set and the environment is non-production — they won't affect local dev.
- **pnpm-workspace.yaml** defines the monorepo packages: `artifacts/*`, `lib/*`, `scripts`.
- The `pnpm-lock.yaml` is committed — always run `pnpm install` (not `pnpm update`) to keep versions consistent.
- A minimum package release age of **24 hours** is enforced via `.npmrc` as a supply-chain security measure.

---

## License

MIT © 2025 720 Degrees | Revalo v1.0.0
