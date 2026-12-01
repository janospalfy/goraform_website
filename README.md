# Goraform Website

A frontend foundation for the Goraform website. The application is intentionally
a neutral placeholder; the site design will be implemented separately from its
Figma source.

## Technologies

- React and TypeScript
- Vite
- Tailwind CSS
- Lucide React
- ESLint and Prettier

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Installation

```sh
npm install
```

## Development

```sh
npm run dev
```

Vite prints the local development URL after the server starts.

## Validation and production build

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
```

To preview the production build locally:

```sh
npm run preview
```

## Project structure

```text
src/
  assets/
  components/
    common/
    layout/
    sections/
    ui/
  hooks/
  lib/
  pages/
  styles/
  types/
```

Vite loads environment variables from `.env` files. Variables exposed to client
code must start with `VITE_` and are bundled into the browser application, so
never place secrets in them. Copy `.env.example` to `.env.local` for local
configuration; local environment files are ignored by Git.
