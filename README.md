# Typetest — Typing Speed Test

A full-featured typing speed test built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS 4**. Practice with random words or complete quotes, watch WPM and accuracy update live, then review every character of the attempt and track your progress in a local history.

Everything runs in the browser — no backend, no account. Preferences and attempts stay in `localStorage`.

**Live demo:** [ahmedelboraey10.github.io/Typing-test](https://ahmedelboraey10.github.io/Typing-test/)

<p align="center">
  <a href="https://ahmedelboraey10.github.io/Typing-test/">
    <img src="https://img.shields.io/badge/Live_Demo-open-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live demo">
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=0b0b0b" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8">
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
</p>

---

## Screenshots

<table>
  <tr>
    <th>Test — live typing</th>
    <th>Results — attempt review</th>
  </tr>
  <tr>
    <td><img src="images/test.png" alt="Typetest test screen"></td>
    <td><img src="images/results.png" alt="Typetest results screen"></td>
  </tr>
  <tr>
    <th>History — progress over time</th>
    <th>Setup drawer — compact screens</th>
  </tr>
  <tr>
    <td><img src="images/history.png" alt="Typetest history screen"></td>
    <td><img src="images/setup.png" alt="Typetest setup drawer"></td>
  </tr>
  <tr>
    <th>Test — dark mode</th>
    <th>Results — dark mode</th>
  </tr>
  <tr>
    <td><img src="images/test-dark.png" alt="Typetest test screen in dark mode"></td>
    <td><img src="images/results-dark.png" alt="Typetest results screen in dark mode"></td>
  </tr>
</table>

---

## Features

- **Words and quotes modes** — practice with random words or complete quotes from a curated library. Every quote is shown in full; the next sentence is never cut in half.
- **Configurable tests** — 15, 30, 60, or 120 seconds; Easy, Medium, or Hard word lists; optional punctuation and numbers.
- **Live metrics** — WPM, accuracy, elapsed seconds, progress, and remaining time update while typing.
- **Quote-aware typing** — the caret advances through the active quote, `Enter` moves to the next one, and the caret returns to the start of the line instead of jumping mid-sentence. The active quote gets a short highlight and the column scrolls itself.
- **Per-character feedback** — correct characters use the ink color, mistakes get a red highlight, untouched text stays muted, and `Backspace` fixes the previous character.
- **Results review** — a large WPM/accuracy summary, comparison with the previous attempt, a “New best” badge, raw WPM, correct/incorrect/total characters, the test configuration, and a character-by-character review.
- **History dashboard** — best WPM, average WPM, average accuracy, tests taken, a bar chart of recent attempts, and the last ten attempts with the change versus the previous one. The best result is highlighted and history can be cleared.
- **Setup without layout shift** — the settings rail is always visible on wide screens. Below 1024px it becomes an animated side drawer opened from the `⚙ Setup` control in the stage header and closed with `×`, the scrim, or `Escape`.
- **Keyboard-first interaction** — `Tab` restarts the test, `Enter` moves to the next quote, `Space` never scrolls the page, and focus states are visible.
- **Light and dark themes** — the choice is saved and restored on the next visit, including support for reduced-motion preferences.
- **Responsive layout** — a three-column desktop sheet, a tablet strip for live stats, and a single-column phone layout.

---

## Tech Stack

| Area | Technologies |
| --- | --- |
| UI | React 19, TypeScript, function components |
| Styling | Tailwind CSS 4, CSS variables, custom CSS |
| Routing | React Router 8 |
| State | `useState`, `useEffect`, `useRef`, controlled input flow |
| Typing logic | Pure TypeScript utilities in `typing.ts` |
| Persistence | `localStorage` helpers in `attempts.ts` |
| Build | Vite 8 + React Compiler |
| Quality | ESLint and TypeScript production builds |

---

## How It Works

- **Typing engine** — character input is handled by pure functions: a session is created from the configured text, every key produces a new session, and statistics are derived from the session state. React only renders the result and forwards keyboard events.
- **Quote flow** — quotes are rendered as whole sentences. Non-Enter keys at the end of a quote return the session unchanged, so a new sentence cannot be started by accident; `Enter` advances to the next quote and the caret restarts at the beginning of the line.
- **Live statistics** — the timer starts on the first key. WPM, accuracy, progress, and remaining time are recomputed from the same session state used for rendering the text.
- **Results and history** — a finished session becomes a single attempt snapshot stored in `localStorage`. The Results page reads the latest attempt, while History reads the full list and derives its summary, chart, and table.
- **Theme and preferences** — `data-theme` is applied to the document, the choice is saved, and configuration values are restored on the next visit.
- **No backend** — the application is fully client-side; attempts and preferences never leave the browser.

---

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Typing test and test setup |
| `/results` | Latest attempt summary and character review |
| `/history` | Summary statistics, WPM chart, and recent attempts |

---

## What I Built and Practiced

**React and TypeScript**

- Split the interface into page and component layers with typed props for configuration, sessions, and attempts.
- Managed the active session, elapsed time, and settings-reveal state with hooks, and kept the typing area focused and keyboard-driven.
- Used refs for automatic quote scrolling and auto-forwarding the active line.
- Added accessible labels, ARIA state on the setup control, visible focus rings, and reduced-motion handling.

**Typing engine and rules**

- Separated pure typing operations from rendering: text preparation, key application, session updates, statistics, and attempt creation.
- Modelled quote boundaries explicitly so `Enter` is required between sentences and a wrong key cannot skip the caret ahead.
- Kept the timer tied to the first keystroke and produced consistent WPM/accuracy values for live stats and saved attempts.

**UI engineering**

- Designed a warm paper-and-ink theme with semantic tokens shared by Tailwind utilities and custom CSS.
- Built the full-bleed sheet layout, custom keycaps, typing caret, quote focus cue, and custom scrollbars.
- Replaced the compact-screen layout shift with an overlay drawer animated with `transform` and `visibility`, closed by the close button, the scrim, or `Escape`.
- Designed separate desktop, tablet, and mobile arrangements without duplicating the typing logic.

**Persistence and navigation**

- Stored attempts, theme, and test preferences in `localStorage` and restored them on reload.
- Used React Router for the test, results, and history routes, with clear empty states when no attempt exists yet.
- Validated the project with ESLint and a TypeScript production build.

---

## Getting Started

### Prerequisites

- Node.js **20.19+** or **22.12+** (required by Vite 8) and npm.

### Installation

```bash
git clone https://github.com/AhmedElboraey10/Typing-test.git
cd Typing-test/Typetest-project
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local URL printed by Vite. The app stores everything in the browser, so no database or API key is required.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check the project and create a production build. |
| `npm run lint` | Run ESLint across the source. |
| `npm run preview` | Preview the production build locally. |

---

## Project Structure

```text
Typing-test/
├── .github/
│   └── workflows/
│       └── deploy.yml           # Builds and deploys to GitHub Pages
├── images/                      # README screenshots
├── Typetest-project/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── Pages/               # Test, Results, History
│   │   ├── Components/          # Header, test, results, history UI
│   │   ├── utils/               # typing engine and storage helpers
│   │   ├── content.json         # word lists and quotes
│   │   ├── index.css            # theme tokens, layout, responsive rules
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
└── README.md
```

---

## Notes

- Attempts are kept in `localStorage` under `typetest-attempts`; the list is capped to the fifty most recent tests.
- The test configuration and theme are also persisted locally, so your last setup is waiting when you come back.
- The live demo is deployed to GitHub Pages from `main` by the workflow in `.github/workflows/deploy.yml`.
- No analytics, accounts, or API calls are involved.

---

## Validation

```bash
cd Typetest-project
npm run lint
npm run build
```
