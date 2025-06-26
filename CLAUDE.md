# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Essential Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run check` - Run TypeScript type checking

### Database Commands

- `npm run db:generate` - Generate Drizzle migrations from schema changes

## Architecture Overview

### Tech Stack

- **Framework**: Nuxt 3 (SSR disabled, SPA mode)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: nuxt-auth-utils with email verification
- **UI**: Reka UI components with TailwindCSS v4 `assets/css/main.css`
- **Real-time**: Server-Sent Events (SSE) for live task updates
- **State Management**: Pinia stores + Vue composables
- **Validation**: Valibot schemas

### Project Structure

- **`/server`** - Backend API routes, database schema, utilities
- **`/shared`** - Code shared between client and server (types, schemas, utils)
- **`/composables`** - Vue composables for state management
- **`/components/ui`** - Reusable UI components (auto-imported with `Ui` prefix)
- **`/pages`** - File-based routing
- **`/middleware`** - Route middleware for authentication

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
- **sessions**: Authentication sessions
- **verification_tokens**: Email verification tokens
- **tasks**: User tasks with fractional indexing for sorting

### Import Conventions

- Shared code auto-imported from `shared/` directory
- UI components auto-imported with `Ui` prefix
- Types and schemas auto-imported globally

### Code Style Requirements

- No console.log in production (use `logger` from shared utils)
