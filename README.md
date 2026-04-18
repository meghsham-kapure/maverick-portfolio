# Expressive Design Nest

A personal portfolio web app built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui components.

## What Is Implemented

- Multi-page portfolio with client-side routing:
  - `/` Home
  - `/about`
  - `/resume`
  - `/projects`
  - `/blog`
  - `/contact`
  - `/links`
  - `/arsenal`
  - `*` Not Found
- Shared layout system with top navigation and footer.
- Dark/Light theme toggle using a custom `ThemeProvider` and CSS variable tokens.
- Updated subtle color system for both themes to avoid dark/light conflicts.
- Animated UI/sections with Framer Motion.
- Contact form with client-side validation and toast feedback.
- Contact submit integration using `VITE_API_BASE_URL` and `POST /feedback`.
- Reusable UI component set based on Radix + shadcn patterns.
- Linting and test setup (ESLint + Vitest + Testing Library).

## Tech Stack

### Core

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS

### UI and UX

- shadcn-style components
- Radix UI primitives
- Framer Motion
- Sonner and Radix Toast
- Bootstrap Icons
- Lucide Icons

### Data, Forms, and Validation

- TanStack React Query
- React Hook Form
- Zod

### Tooling and Quality

- ESLint (TypeScript + React Hooks + React Refresh rules)
- Vitest
- Testing Library
- PostCSS + Autoprefixer

## Project Structure

```text
src/
  components/
    layout/
    ui/
  constants/
  hooks/
  lib/
  pages/
  test/
```

## Environment Variables

Create `.env` in project root:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

This is used by the Contact page to submit feedback:

- Endpoint called from frontend: `POST ${VITE_API_BASE_URL}/feedback`

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - start Vite dev server
- `npm run build` - create production build
- `npm run build:dev` - build in development mode
- `npm run preview` - preview production build
- `npm run lint` - run ESLint
- `npm run test` - run tests once
- `npm run test:watch` - run tests in watch mode

## Notes

- The frontend is fully functional as a portfolio app.
- For Contact form persistence, make sure your backend API is running and exposes `POST /feedback` under the configured base URL.
