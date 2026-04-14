# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server (default: http://localhost:5173)
- `npm run build` - Type-check with `tsc -b` then build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint on the codebase

## Technology Stack

- **React 19.2.4** with TypeScript
- **Vite 8.0.4** - Build tool with HMR
- **TypeScript 6.0.2** - Using `moduleResolution: "bundler"` and `jsx: "react-jsx"`
- **ESLint** - Configured with React hooks and React refresh plugins
- **Transformer**: Uses Oxc via @vitejs/plugin-react (not SWC)

## Project Structure

```
src/
  ├── main.tsx      - Application entry point (renders App into #root)
  ├── App.tsx       - Root component
  └── index.css     - Global styles (minimal reset)
```

The boilerplate has been cleaned to provide a minimal starting point. Assets folder and demo components have been removed.

## TypeScript Configuration

- **Target**: ES2023 with DOM types
- **JSX**: `react-jsx` (automatic runtime, no need to import React)
- **Module Resolution**: `bundler` mode (Vite-optimized)
- **Strict Linting**: Enabled `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- Uses project references: `tsconfig.app.json` for app code, `tsconfig.node.json` for config files

## ESLint Configuration

Located in `eslint.config.js` using flat config format. Includes:
- TypeScript ESLint integration
- React Hooks linting rules
- React Refresh validation (ensures components are export-compatible with HMR)

To enable stricter type-aware lint rules for production, update `eslint.config.js` to use `tseslint.configs.recommendedTypeChecked` with parserOptions pointing to tsconfig files.

## Build Output

- Production builds output to `dist/` directory
- TypeScript build info cached in `node_modules/.tmp/`

## Hot Module Replacement (HMR)

Vite provides fast HMR out of the box. React components will preserve state during development when possible. If HMR doesn't work for a component, ensure:
- Component names start with uppercase
- Components are exported properly
- No circular dependencies exist
