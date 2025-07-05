# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## About DayDo

DayDo is a simple, elegant task management application designed to help users organize their daily tasks efficiently. The application focuses on day-by-day task organization, similar to Google Tasks but with a cleaner, more modern interface.

## Architecture Overview

### Tech Stack

- **Framework**: Nuxt 3 (SSR disabled, SPA mode, Nitro for backend) and Vue 3 with Composition API
- **UI**: Reka UI components wrapped in `components/ui` directory
- **Styling**: TailwindCSS v4 `assets/css/main.css`
- **Animations**: TailwindCSS animations using `tailwindcss-motion` Rombo plugin
- **Database**: Drizzle ORM with PostgreSQL
- **Authentication**: nuxt-auth-utils
- **Validation**: Valibot schemas in `shared/valibot/`
- **Real-time**: Server-Sent Events (SSE) for live task updates

### Project Structure

- **`/server`** - Backend API routes, database schema, utilities
- **`/shared`** - Code shared between client and server (types, schemas, utils)
- **`/composables`** - Vue composables
- **`/utils`** - Utility functions and helpers
- **`/components/ui`** - Reusable UI components (auto-imported with `Ui` prefix)
- **`/pages`** - File-based routing
- **`/middleware`** - Route middleware for authentication
- **`/types`** - Global typeScript types and interfaces
- **`/assets/icons`** - SVG icons

### Key Architectural Patterns

#### Real-time Updates with SSE

Tasks sync across clients using Server-Sent Events. The system uses:

- Client ID generation to avoid self-notifications
- Plugins with nitro hooks to boradcast event `server/plugins/sse.ts`
- Event handling in `composables/sse.ts`

#### Optimistic Updates

All task operations use optimistic updates with automatic rollback on failure:

- Pattern implemented in `composables/optimistic-pattern.ts`
- Updates are debounced and batched via `composables/queue.ts`
- Used in `composables/tasks.ts` for all CRUD operations

#### Task Management System

- Tasks use fractional indexing for sorting (`utils/fractionnal-indexing.ts`)
- Status: `pending` | `completed`
- Priority levels: `lowest` | `low` | `medium` | `high` | `highest`
- Date-based organization with ISO date format

### Authentication Flow

1. Email-based registration with verification tokens
2. Password creation after email verification
3. Session-based authentication using nuxt-auth-utils
4. Route protection via middleware (`only-authenticated.ts`, `exclude-authenticated.ts`)

### Database Schema

- **users**: Basic user info with email verification
- **verification_tokens**: Email verification tokens
- **tasks**: User tasks with fractional indexing for sorting

### Import Conventions

- Shared code auto-imported from `shared/` directory
- UI components auto-imported with `Ui` prefix

### Code Style Requirements

- No console.log in production (use `logger` from shared utils)
