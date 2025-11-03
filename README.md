# UI Components MVP

A beautifully designed component library inspired by shadcn/ui and tailored for the Synqra dashboard. This MVP ships with production-ready pages, theming, animations, and data visualisations out of the box.

- ✅ Core UI Components (Button, Card, Input, Label, Dialog, Table, etc.)
- ✅ Documentation Site powered by Next.js 16 + React 19
- ✅ Dynamic theming with Radix UI primitives and Tailwind CSS 4
- ✅ Form Components powered by React Hook Form + Zod
- ✅ Data Table Components driven by TanStack Table
- ✅ Chart Components built with Recharts
- ✅ Motion animations via the `motion` runtime
- ✅ Ready-to-ship public assets, manifest, and theming tokens

## Project Structure

```
synqra/
├── app/              # Next.js App Router pages & layouts
├── components/       # Shared UI primitives (shadcn-style)
├── examples/         # Reusable demo experiences (forms, tables, charts, motion)
├── lib/              # Utility helpers
├── public/           # Favicons, manifest, static assets
├── styles/           # Global design tokens & glassmorphism utilities
├── next.config.js    # Next.js configuration (ESM)
├── tailwind.config.js
└── tsconfig.json
```

## Getting Started

### Installation

```bash
npm install
# or
pnpm install
# or
yarn install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3003](http://localhost:3003) to see the documentation site.

### Quality Commands

```bash
npm run lint      # Static analysis with ESLint 9
npm run typecheck # Validate TypeScript types
npm run build     # Production build
```

## Features

### Core Components

- **Button** – Multiple variants and sizes with Radix Slot support
- **Dialog** – Accessible modals layered on Radix UI
- **Card** – Flexible container with header/content/footer anatomy
- **Input** – Styled input with validation states and accessibility
- **Label** – Screen-reader friendly form labels
- **Table** – Data table primitives optimised for TanStack Table

### Form Handling

- React Hook Form integration
- Zod schema validation
- Toast feedback via Sonner

### Data Tables

- Powered by TanStack Table
- Sorting with animated headers
- Glassmorphism panel styling

### Charts

- Built with Recharts
- Responsive design
- Multiple chart types ready to remix

### Theming & Motion

- Light and dark mode via `next-themes`
- CSS custom properties + global tokens
- Animated feature grid built on `motion/react`

## Dependency Matrix

| Library | Version |
| --- | --- |
| Next.js | 16.0.0 |
| React | 19.2.0 |
| Tailwind CSS | 4.1.11 |
| TypeScript | 5.x |
| Radix UI | Latest 1.x suite |
| React Hook Form | 7.62.x |
| Zod | 3.25.x |
| TanStack Table | 8.x |
| Recharts | 2.15.x |
| Motion | 12.x |

## License

MIT
