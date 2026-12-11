# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio/blog built with Astro 7 and Tailwind CSS 4. The `feat/new-design` branch is a from-scratch rebuild of the site (fresh Astro starter); older commits on other branches belong to the previous design.

Package manager is **pnpm**; the project requires Node >= 22.23.4.

## Commands

```sh
pnpm install        # install dependencies
pnpm build          # production build to ./dist/
pnpm preview        # serve the production build locally
pnpm astro check    # type-check .astro/.ts files (strict tsconfig)
```

### Dev server

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`. Serves at `localhost:4321`.

## Architecture

Standard Astro file-based structure:

- `src/pages/` — each `.astro` file is a route (file-based routing).
- `src/layouts/Layout.astro` — base HTML shell; pages render into its `<slot />`.
- `src/styles/globals.css` — single global stylesheet; contains only `@import "tailwindcss"`.

Tailwind 4 is CSS-first: there is **no `tailwind.config.js`**. It's wired through the `@tailwindcss/vite` plugin in `astro.config.mjs`, and theme customization goes in `globals.css` (via `@theme` blocks), not a config file.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
