# OpenStudio

**A high-fidelity AI video creation studio interface built with Next.js 16, React 19, TypeScript, Tailwind CSS v4 and shadcn/ui.**

OpenStudio recreates the full OpenStudio product experience from the Doop canvas design (`QkjZ3vrNyL`): a dark, lime-accented studio where you explore camera presets, prompt new videos, pick a look for a model, review your history, and inspect a generation in a details overlay. Every view — layout, typography, spacing, gradients, icons and color tokens — was rebuilt component by component against the reference design.

> **Demo / UI prototype.** This repository is a front-end rebuild focused on design fidelity. Presets, gradients, history items and generation states are mocked in `src/components/openstudio/data.ts`; there is no backend, authentication, payment or AI pipeline.

## Screens

| Explore | Create | Details |
| --- | --- | --- |
| ![Explore view](public/references/01-%20Explore.png) | ![Create view](public/references/02-%20Video%20-%20%20create.png) | ![Details view](public/references/05-%20Video%20-%20Detail.png) |

## Features

- **Explore feed** — three hero feature cards (Aurora 2.0, start/end frames, 250+ camera presets), four tool cards (Create Video, Edit Video, Image, Audio) and a trending preset gallery with an "View all" shortcut to the picker.
- **Create workspace** — Create/Edit Video tabs, a live preset preview card with a "Change" shortcut, start/end frame dropzones, a prompt composer with Enhance / audio / @ Elements chips, model selector, output settings (8s, 16:9, 1080p) and the lime Generate CTA.
- **Preset picker** — model tabs with NEW badges, live search, a five-column preset grid inside a scrollable panel, and selection that updates the Create panel preview. Supports `?preset=<tone>` deep links.
- **History / How it works** — history header, preview-size slider, list/grid toggle, generating card with progress and video thumbnails that link to the details view.
- **Details overlay** — video player with transport controls, prompt and generation specs, Recreate / Reference / Download actions, and author bar. Opens as a modal over History via Next.js parallel + intercepting routes, or as a standalone page when visited directly.
- **Shared shell** — sticky top navigation with logo, section pills, search with shortcut hints, Assets button, 40px gradient avatar and a mobile menu.
- **Design system** — shadcn/ui primitives restyled with OpenStudio tokens: lime accent `#d1fe17`, charcoal surfaces, Inter UI type and Roboto Condensed display lettering.

## Routes

| Route | View |
| --- | --- |
| `/` | Redirects to `/explore` |
| `/explore` | Explore feed (hero cards, tools, trending presets) |
| `/video/create` | Create workspace with preset picker |
| `/video/presets` | Preset picker (deep-linkable via `?preset=`) |
| `/video/history` | History / How it works |
| `/video/details` | Details overlay over History (intercepted modal) |

## Tech stack

| Technology | Role |
| --- | --- |
| [Next.js 16.5.3](https://nextjs.org) | App Router, Turbopack, React Server Components, parallel/intercepting routes, `next/font` |
| [React 19.3.1](https://react.dev) | UI runtime and client components |
| [TypeScript 5](https://www.typescriptlang.org) | Typed application code |
| [Tailwind CSS v4.3.3](https://tailwindcss.com) | Utility styling with `@theme inline` design tokens (`@tailwindcss/turbopack`) |
| [shadcn/ui](https://ui.shadcn.com) | Component conventions (`components.json`) over Radix UI primitives |
| [Radix UI](https://www.radix-ui.com) | Avatar, Label, Progress, Separator, Slider and Slot primitives |
| [lucide-react](https://lucide.dev) | Icon set |
| [class-variance-authority](https://cva.style) + [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Variant styling and class composition |
| next/font (Inter, Roboto Condensed, Geist, Geist Mono) | Self-hosted font loading and CSS variables |
| ESLint 10 + eslint-config-next | Linting |

## Getting started

Requires Node.js 20.9+ and npm.

```bash
git clone https://github.com/Lostovayne/openvideo.git
cd openvideo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000); the root route redirects to `/explore`.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Turbopack dev server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
├─ app/
│  ├─ layout.tsx                  # Fonts + metadata
│  ├─ globals.css                 # OpenStudio design tokens (colors, radii, type scale)
│  ├─ page.tsx                    # Redirects to /explore
│  ├─ explore/page.tsx            # Explore feed
│  └─ video/
│     ├─ layout.tsx               # Renders children + modal slot
│     ├─ @modal/(.)details/page.tsx  # Intercepted details modal
│     ├─ @modal/default.tsx
│     ├─ @modal/[...catchAll]/page.tsx
│     ├─ create/page.tsx          # Create workspace + preset picker
│     ├─ presets/page.tsx         # Preset picker
│     ├─ history/page.tsx         # History / How it works
│     └─ details/page.tsx         # Direct details page fallback
├─ components/
│  ├─ openstudio/                 # Studio-specific components
│  │  ├─ top-nav.tsx              # Shared shell navigation
│  │  ├─ create-panel.tsx         # Prompt, model, settings, Generate
│  │  ├─ preset-picker-client.tsx # Model tabs, search, preset grid
│  │  ├─ preset-card.tsx          # Gradient preset card
│  │  ├─ tool-card.tsx            # Explore tool card
│  │  ├─ search-input.tsx         # Search field with shortcut keys
│  │  ├─ history-client.tsx       # History view
│  │  ├─ generating-card.tsx      # In-progress generation card
│  │  ├─ video-thumb.tsx          # Video thumbnail
│  │  ├─ details-client.tsx       # Details overlay / page
│  │  └─ data.ts                  # Mock presets, gradients, models, history data
│  └─ ui/                         # shadcn/ui primitives (button, badge, input, ...)
└─ lib/utils.ts                   # cn() helper
```

## Design system

Tokens live in `src/app/globals.css` as CSS custom properties and are exposed to Tailwind through `@theme inline`.

### Colors

| Token | Value | Usage |
| --- | --- | --- |
| `--color-ground` | `#0a0a0b` | Page background |
| `--color-panel` | `#111214` | Right-hand panels |
| `--color-surface` | `#16171a` | Cards, prompt box, badges |
| `--color-surface-raised` | `#1f2024` | Dropzones, search, close button, chips |
| `--color-line` | `#24262b` | Borders |
| `--color-ink` | `#f4f4f0` | Primary text |
| `--color-body` | `#a6a6af` | Secondary text |
| `--color-faint` | `#7b7e86` | Placeholders and hints |
| `--color-accent` | `#d1fe17` | Lime accent, CTAs, selection ring |
| `--color-accent-ink` | `#111502` | Text on accent |

### Typography

- **UI / body:** Inter (400–700), with Geist as fallback.
- **Display / preset labels:** Roboto Condensed (600–700).
- **Mono:** Geist Mono.

### Radii

`input` 10px · `chip` 9px · `tile` 12px · `card` 14px · `pill` 999px.
