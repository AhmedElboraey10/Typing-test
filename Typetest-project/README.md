# Typetest

A responsive typing speed test application built with React, TypeScript, and Tailwind CSS. Typetest lets users practice with words or quotes, measure their typing performance in real time, review completed attempts, and track their progress locally.

## Features

- Configurable test duration: 15, 30, 60, or 120 seconds.
- Three difficulty levels: Easy, Medium, and Hard.
- Words and Quotes modes.
- Optional punctuation and numbers.
- Real-time WPM, raw WPM, and accuracy calculations.
- Per-character feedback for correct, incorrect, and untouched characters.
- Keyboard caret that follows the current typing position.
- Backspace support for correcting previous characters.
- Enter-based navigation between quotes.
- Progressive quote rendering: the first three quotes are visible, then the next quote is revealed as the user progresses.
- Automatic scrolling to keep the active quote visible.
- Results page with a complete typing review.
- History page with summary statistics, WPM chart, and recent attempts table.
- Clear history functionality.
- Light and dark themes with persisted user preferences.
- Responsive layout for desktop and mobile screen sizes.
- Keyboard-focused interaction with visible focus states.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- React Compiler
- ESLint

## Tailwind CSS Implementation

Tailwind CSS is the primary styling system used throughout the application. The UI is built with utility classes instead of a separate component library, keeping styles close to the markup and making responsive behavior easy to follow.

### Design tokens with CSS variables

The project defines theme variables in [`src/index.css`](./src/index.css) and exposes them to Tailwind through the `@theme inline` block:

```css
@theme inline {
    --color-bg: var(--bg);
    --color-panel: var(--panel);
    --color-ink: var(--ink);
    --color-key: var(--key);
    --color-ok: var(--ok);
    --color-bad: var(--bad);
}
```

This allows components to use semantic classes such as `bg-panel`, `text-ink`, `border-line`, and `bg-key` while the actual colors change automatically between light and dark themes.

### Responsive and interactive styling

The project uses Tailwind utilities for:

- Responsive typography with breakpoint variants such as `max-[560px]:text-[19px]`.
- Responsive grids using `grid-cols-[repeat(auto-fit,minmax(...))]`.
- Interactive states with `hover:`, `focus-visible:`, and `aria-pressed:` variants.
- Accessible focus indicators using `focus:outline-*` utilities.
- Layout, spacing, borders, shadows, rounded corners, and typography without separate stylesheet duplication.
- Arbitrary values where the design needs precise control, such as `rounded-[14px]`, `leading-[1.9]`, and `color-mix(...)`.

The custom scrollbar styling is kept in [`src/Components/TestComponents/TypingSession.css`](./src/Components/TestComponents/TypingSession.css) because pseudo-elements such as `::-webkit-scrollbar` cannot be expressed completely with standard Tailwind utilities.

## Architecture

The application is organized by responsibility:

```text
src/
├── App.tsx
├── Pages/
│   ├── Test.tsx
│   ├── Results.tsx
│   └── History.tsx
├── Components/
│   ├── HeaderComponents/
│   ├── TestComponents/
│   ├── ResultsComponents/
│   └── HistoryComponents/
├── utils/
│   ├── attempts.ts
│   └── typing.ts
├── content.json
├── index.css
└── main.tsx
```

### Typing logic

The interactive typing screen is implemented in [`TypingSession.tsx`](./src/Components/TestComponents/TypingSession.tsx). Pure typing operations are separated into [`typing.ts`](./src/utils/typing.ts), including:

- Selecting content based on the current configuration.
- Building the full test text and character indexes.
- Creating and updating typing session state.
- Handling character input, Enter, Tab, and Backspace.
- Calculating live statistics.
- Creating a completed attempt.

This separation keeps React rendering and browser events separate from the core typing rules.

### Persistence

Attempts and configuration preferences are stored in `localStorage`, so the application works without a backend or authentication layer. Storage helpers are located in [`attempts.ts`](./src/utils/attempts.ts).

## Getting Started

### Prerequisites

- Node.js 18 or newer.
- npm.

### Installation

```bash
git clone <your-repository-url>
cd Typetest-project
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will start the application with hot module replacement enabled.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run TypeScript validation and create a production build. |
| `npm run lint` | Run ESLint across the project. |
| `npm run preview` | Preview the production build locally. |

## React Compiler

React Compiler is enabled through the Vite configuration using `reactCompilerPreset()` from `@vitejs/plugin-react`. The project avoids unnecessary manual memoization and lets the compiler optimize component values where appropriate.

## Skills Demonstrated

- Building interactive React features with controlled state.
- Modeling keyboard-driven workflows and navigation rules.
- Type-safe component props and configuration values with TypeScript.
- Separating pure business logic from React components.
- Designing a reusable Tailwind CSS theme with semantic tokens.
- Creating responsive layouts with utility-first CSS.
- Implementing accessible keyboard focus and ARIA states.
- Persisting structured data with `localStorage`.
- Building dynamic statistics, charts, tables, and result views.
- Managing client-side navigation with React Router.
- Validating the project with ESLint and TypeScript production builds.

## Validation

The project can be checked locally with:

```bash
npm run lint
npm run build
```

No backend or external database is required to run the project.
