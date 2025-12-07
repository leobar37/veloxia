# Agent Guidelines for Veloxia Web

## Build/Dev Commands
- `bun dev` - Start development server
- `bun build` - Production build
- `bun typecheck` - Run TypeScript type checking (generates types + tsc)
- `bun start` - Start production server

## Tech Stack
- **Framework**: React Router v7 with SSR enabled
- **Runtime**: Bun
- **Styling**: Tailwind CSS v4
- **TypeScript**: Strict mode enabled

## Code Style

### Imports & Paths
- Use `~/` alias for app imports (e.g., `import { Foo } from "~/components/foo"`)
- Import React Router types from `./+types/<route-name>` for route-specific types
- Group imports: React Router → types → app modules → styles

### TypeScript
- Strict mode required - no implicit any, proper null checks
- Use `Route.*` types for route handlers (e.g., `Route.MetaArgs`, `Route.LinksFunction`)
- Target ES2022, use modern syntax

### Naming & Structure
- Routes in `app/routes/` use file-based routing
- Components use PascalCase, files use kebab-case or PascalCase
- Export typed route handlers: `meta`, `loader`, `action`, `links`, `headers`

### Error Handling
- Implement `ErrorBoundary` for route error handling
- Check `isRouteErrorResponse(error)` for route errors vs runtime errors
