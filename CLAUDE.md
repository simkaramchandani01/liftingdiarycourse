# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a **Next.js 16** application using the App Router pattern with:
- **React 19** with TypeScript 5
- **Tailwind CSS 4** for styling
- **ESLint 9** with Next.js recommended rules

### Project Structure

- `app/` - Next.js App Router directory (pages, layouts, API routes)
- `public/` - Static assets served at root path
- Path alias: `@/*` maps to project root

### Key Patterns

- File-based routing in `app/` directory
- Root layout (`app/layout.tsx`) uses Geist fonts and defines CSS variables for theming
- Dark mode via CSS `prefers-color-scheme` media queries
- Global styles in `app/globals.css` with Tailwind imports
