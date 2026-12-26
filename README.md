# Islam Ali Traders — Wholesale Battery Platform

A full-stack Next.js + PostgreSQL (Neon & Drizzle ORM) wholesale battery storefront and admin dashboard for **Islam Ali Traders**.

## Features
- **Public Storefront (`/`, `/products`, `/cart`, `/contact`)**:
  - Product catalog with search, brand/category/capacity/availability filters, and Cash on Delivery (COD) checkout.
  - Bilingual toggle (**English** / **Roman English**).
  - Add-to-cart popup notification and mobile-responsive layout.
- **Protected Admin Portal (`/admin`)**:
  - Cookie-based authentication (`BETTER_AUTH_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`) with in-app username/password settings.
  - Add products directly to PostgreSQL with optional image upload.
  - Real-time order notifications, order deletion, and dispatch status sync.
  - Real-time **Daily Profit & Loss** and **Expenses** backed by PostgreSQL.
  - **English** / **Roman English** admin UI toggle.

## Quick Start
1. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```
