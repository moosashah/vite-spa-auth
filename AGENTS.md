# AGENTS.md

## Commands
- **Build**: `bun run build` (runs vite build + tsc)
- **Dev**: `bun run dev` (starts dev server on port 3000)
- **Test**: `bun run test` (runs all tests with vitest)
- **Single test**: `bun run test -- path/to/test.test.ts`

## Code Style Guidelines

### Imports
- Use absolute imports with `@/` prefix for src files
- Group imports: React/external libs → internal modules → types
- Use named exports, avoid default exports except for components

### Formatting & Types
- TypeScript strict mode enabled
- Use `@/*` path alias for src imports
- No unused locals/parameters allowed
- Use `createFileRoute` for route components
- Use `createRootRouteWithContext` for root layout

### Naming Conventions
- Components: PascalCase with descriptive names
- Files: kebab-case for utilities, PascalCase for components
- Routes: file-based routing in `src/routes/`
- Use `export const Route` pattern for route definitions

### Error Handling
- Use TanStack Query for data fetching with proper error states
- Implement proper TypeScript interfaces for route context
- Use React Compiler (babel-plugin-react-compiler) enabled

### Framework Specific
- TanStack Router for routing with file-based structure
- TanStack Query for data fetching
- Tailwind CSS for styling
- Lucide React for icons