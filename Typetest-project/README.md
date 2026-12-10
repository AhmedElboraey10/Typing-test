# Typetest

The source of **Typetest**, a keyboard-first typing speed test built with React 19, TypeScript, Vite, and Tailwind CSS 4. It supports words and quotes modes, live WPM/accuracy, per-character results review, and a locally stored attempt history.

The full project overview, screenshots, and feature notes are in the [root README](../README.md).

**Live demo:** [ahmedelboraey10.github.io/Typing-test](https://ahmedelboraey10.github.io/Typing-test/) — deployed to GitHub Pages from `main` by `.github/workflows/deploy.yml`.

## Run locally

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and build for production. |
| `npm run lint` | Run ESLint. |
| `npm run preview` | Preview the production build. |

## Source layout

```text
src/
├── Pages/           # Test, Results, History
├── Components/      # Header, test, results, and history UI
├── utils/           # typing engine and localStorage helpers
├── content.json     # words and quotes
├── index.css        # design tokens and responsive layout
└── main.tsx
```

No backend is required. Attempts, theme, and test preferences are stored in the browser's `localStorage`.
