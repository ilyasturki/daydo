This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# About DayDo

DayDo is a simple, elegant task management application designed to help users organize their daily tasks efficiently. The application focuses on day-by-day task organization, similar to Google Tasks but with a cleaner, more modern interface in the neo-brutalism style.

# Design Philosophy

- **Mobile-first**: All interactions must work seamlessly on mobile devices with touch-friendly interfaces
- **Neo-brutalism aesthetic**: Bold, direct, functional design with clear boundaries and strong visual hierarchy
- **Single-task focus**: Minimize context switching and modal fatigue to maintain user flow
- **Spatial consistency**: New features should feel like natural extensions of existing workflows
- **Daily workflow preservation**: Users should never lose their place in daily task management context
- **Scalable interactions**: Features must work with both 1 task and 100+ tasks efficiently

# Quick Reference

## Tech Stack

- **Framework**: Nuxt 4 (SSR disabled, SPA mode, Nitro for backend) and Vue 3 with Composition API and TypeScript
- **UI**: Reka UI components in `app/components/ui` and Inspira UI in `app/components/visual-ui`
- **Database**: SQLite with Drizzle ORM
- **Authentication**: `nuxt-auth-utils`
- **Styling**: TailwindCSS v4
- **Animations**: TailwindCSS animations using `tailwindcss-motion` plugin or motion-v for javascript animations
- **Icons**: Phosphor icons (`ph:<icon-name>`) via `app/components/ui/icon.vue` component
- **Valibot** - Schema validation and type inference (see Validation section below)
- **tailwind-variants** - Conditional tailwindcss styling and variant API via `tv`
- **VueUse** - Vue composition utilities

## Commands

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run typecheck` - Type checking with vue-tsc
- `bun run lint` - ESLint linting
- `bun run format` - Prettier formatting
- `bun run db:generate` - Generate database migrations
- `bun run db:migrate` - Run database migrations

## Key Links

- **Vue.js**: `https://vuejs.org/`
- **Nuxt 4**: `https://nuxt.com/docs/4.x`
- **Reka UI**: `https://reka-ui.com/`
- **Tailwind CSS**: `https://tailwindcss.com/`
- **Drizzle ORM**: `https://orm.drizzle.team/`
- **Nitro**: `https://nitro.build/guide/`
- **nuxt-auth-utils**: `https://github.com/atinux/nuxt-auth-utils`
- **VueUse**: `https://vueuse.org/`
- **Conventionnal Commit Cheatsheet**: `https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13`
- **shadcn/vue**: `https://www.shadcn-vue.com` (for inspiration)

# Project Structure

- **`/app`** - Main application directory (Nuxt 4 convention)
    - **`/pages`** - File-based routing
    - **`/components/ui`** - Reusable UI components (auto-imported with `Ui` prefix) from Reka UI
    - **`/components/visual-ui`** - Visual UI components (auto-imported with `VisualUi` prefix) from Inspira UI
    - **`/components/examples`** - UI component examples and showcase utilities for development
    - **`/composables`** - Vue composables including auth, editor, and utility functions
    - **`/utils`** - Utility functions and helpers
    - **`/lib`** - Managed local libraries and extensions
    - **`/middleware`** - Route middleware for authentication and authorization
    - **`/types`** - TypeScript type definitions
    - **`/assets/css`** - TailwindCSS styles, global styles, and animations
    - **`/plugins`** - Nuxt plugins for global functionality
- **`/server`** - Backend API routes, database schema, utilities, and configuration
    - **`/api`** - Server API routes
        - **`/auth`** - Authentication endpoints (sign-in, sign-out, OAuth)
        - **`/tasks`** - CRUD operations for tasks
        - **`/users`** - User management endpoints (e.g., account deletion)
    - **`/database`** - Drizzle ORM database schema, migrations, and utilities
    - **`/middleware`** - Server-side middleware for authentication and authorization
- **`/shared`** - Code shared between client and server (types, valibot schemas, utils)

# Key Technical Concepts

## Real-Time Architecture with Server-Sent Events (SSE)

The application uses a sophisticated SSE-based real-time architecture that provides seamless data synchronization across multiple client sessions. This system enables immediate updates when notes or folders are modified, ensuring all connected clients stay in sync without manual refreshes.

### SSE Backend Architecture

#### Nitro Plugin:

- **Plugin**: `server/plugins/sse-plugin.ts`
- **Client Management**: Maintains a Map of user IDs to active client connections
- **Hook System**: Uses Nitro's hook system for event registration and broadcasting
    - `<table>:sse:add` - Add new client connection for a table
    - `<table>:sse:remove` - Remove client connection for a table
    - `<table>:sse:broadcast` - Broadcast event to all clients in a table (add, remove or update)

#### Stream Endpoints:

- `stream.get.ts` - Server Side Events handlers
- Uses client UUID for connection tracking

#### API Integration:

- **Automatic Broadcasting**: All CRUD operations can trigger SSE events via `useNitroApp().hooks.callHook()`
- **Event Types**: Supports 'add', 'remove', and 'update' actions
- **User Scoping**: Events are only broadcasted to the relevant user's connected clients
- **Client ID Inclusion**: Events include originating client ID to prevent processing loops

### SSE Frontend Architecture

- **Composable**: `useSSE()` in `app/composables/data/use-sse.ts`
- **JSON Parsing**: Automatic parsing of server-sent JSON data
- **Integration Pattern**: `useTable()` wrap SSE with local state management

#### Client ID Management:

Filters out events originating from the same client

- **Frontend**: `useClientId()` generates and persists UUID in session storage
- **Backend**: `useServerClientId()` extracts client ID from query parameters

### Optimistic Updates (`app/composables/data/use-optimistic-pattern.ts`)

- **Immediate UI Updates**: Updates local state instantly before server confirmation
- **Rollback**: Automatic rollback on server operation failure
- **Error Notification**: User-friendly error messages via toast notifications
- **Queue**: Batched updates prevent overwhelming the server with rapid changes using `useQueue()` in `app/composables/data/use-queue.ts`

# Database

- **Stack**: SQLite with Drizzle ORM
- **Schema and Relations**: `server/database/schema.ts`
- **Config**: `server/database/drizzle.config.ts`
- **Connection**: Database instance created in `server/database/drizzle.ts` using db0
- **Migrations**: Migration files stored in `server/database/migrations/` with automatic versioning

# Authentication

- **Library**: Uses `nuxt-auth-utils`
- **Methods**: Email-Password-based authentication and OAuth (GitHub, Google) with email verification
- **Frontend**: `useUserSession()` composable provides session access, `useRequiredUser()` for protected components
- **Backend**: OAuth handlers in `server/reoutes/auth/`, session management with secure cookies
- **API**: `requireUserSession()` for protected API routes
- **Middleware**: `only-authenticated.ts` protects routes, `exclude-authenticated.ts` redirects authenticated users
- **Pages**: Authentication flows in `app/pages/auth/` with automatic redirects based on auth state

## API Endpoints

- `/api/auth/sign-in-password.post.ts` - Password authentication
- `/api/auth/create-password.post.ts` - Password creation
- `/api/auth/sign-out.post.ts` - Session termination
- `/auth/github.get.ts` - GitHub OAuth
- `/auth/google.get.ts` - Google OAuth
- `/api/users/index.delete.ts` - User account deletion

## Users Table Schema

- `id` (UUID)
- `email`
- `githubId` (optional)
- `googleId` (optional)
- `hashedPassword` (optional for OAuth users)
- `createdAt`, `updatedAt` (timestamps)

# UI Showcase System

The application includes a comprehensive UI showcase system for development and testing of UI components.

## Showcase Structure

- **Page**: `app/pages/ui/[[example]].vue` - Dynamic routing system for component examples
- **Examples**: `app/components/examples/` - Individual component example files
- **Utilities**: `app/components/examples/components/` - Shared showcase utilities (table of content, example sections, indicators)

## Adding New Examples

1. Create a new `.vue` file in `app/components/examples/`
2. Add the example definition to the `examples` array in `app/pages/ui/[[example]].vue`
3. Include proper headings with IDs for table of contents generation

# Validation

The application uses Valibot for input validation and type inference. Schemas are located in `shared/utils/` with common utilities in `valibot.ts`, and entity-specific schemas in `task-schema.ts` and `user-schema.ts`

## Schema Patterns

Each entity follows a consistent schema pattern generated from Drizzle schemas:

- **Select** - Database select operations
- **Insert** - Creating new tasks
- **Update** - Updating existing tasks

## Backend Usage

Schemas are parsed in API routes using `readValidatedBody`, `getValidatedRouterParams`, and `getValidatedQuery` with Valibot's `parse` function.

# Code Style Requirements

- No console.log, use `logger` from `shared/utils/logger.ts`
- All file names should be kebab-case
- Use `~/` for absolute imports from app root or `~~/` for project root
- Use `undefined` over `null` for optional values
- Components auto-import is disabled - use explicit imports
- Follow Vue 3 Composition API patterns consistently
- Never use the `any` type in TypeScript - use proper typing instead
- Keep comments minimal and purposeful - only add comments when they clarify complex business logic, explain non-obvious decisions, or provide essential context that cannot be expressed through clear code
