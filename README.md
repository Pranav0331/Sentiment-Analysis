# eConsult AI

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4.8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.13-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-3.2.1-22B5BF?style=flat-square)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.23.19-0055FF?style=flat-square&logo=framer&logoColor=white)

> **Prototype Status:** Frontend prototype developed for **Smart India Hackathon (SIH) 2025** (`Team: AI Governance Solutions`, `Problem Statement ID: SIH2025_AI_001`). All sentiment scoring, summaries, CSV previews, trend charts, and contact form submissions currently execute client-side using heuristic keyword matching and mock/sample data—no backend API or external AI/ML service is connected in this repository.

---

## Project Overview

**eConsult AI** (also titled *Complete SIH Hackathon Sentiment Analysis Website* in `index.html`) is a responsive React + TypeScript single-page application built with Vite, Tailwind CSS, shadcn/ui primitives, Recharts, and Framer Motion. It demonstrates an interactive interface for exploring citizen feedback from government eConsultation portals across six views: Home, Sentiment Analysis, Word Cloud, AI Summary, Live Analysis, and About/Contact.

---

## Problem Statement

Government eConsultation portals receive high volumes of citizen comments on draft legislation and public initiatives. Reviewing this feedback manually is time-consuming and inconsistent, making it difficult to:

- Process large batches of comments efficiently
- Detect negative or nuanced phrasing consistently
- Consolidate recurring topics and feedback themes
- Monitor shifting public sentiment over time
- Distill lengthy comment threads into concise summaries for policymakers

---

## Solution

This application prototypes a unified browser-based workspace that transforms raw feedback text into structured views:

- **Batch Sentiment Classification** with interactive donut and bar charts plus per-comment confidence indicators
- **Keyword Frequency Visualization** using stop-word filtering, ranked top-term badges, and a styled word cloud
- **Structured Summary Layout** separating executive overview, positive highlights, areas for improvement, and critical issues
- **Live Feedback Analysis** with debounced typing analysis, negative-phrase detection, live submission into the feed, and cumulative trend charts
- **Project Overview & Contact View** explaining the intended 4-step workflow (*Data Collection → AI Processing → Insights Generation → Decision Support*)

---

## Key Features

### 1. Home (`HomePage.tsx`)
- Hero section introducing the SIH 2025 eConsultation sentiment analysis prototype with quick navigation buttons (`Get Started` → Sentiment Analysis, `Learn More` → About/Contact)
- Interactive feature cards linking directly to the four analysis views
- Animated scrolling banner and governance overview sections
- Prototype disclaimer footer

### 2. Sentiment Analysis (`SentimentAnalysisPage.tsx`)
- Two input tabs: **Manual Input** (newline-separated comments) and **Upload CSV** (accepts `.csv` files)
- Client-side keyword-matching classifier categorizing each comment as **positive**, **negative**, or **neutral** with a calculated confidence score
- Interactive **Recharts** visualizations:
  - Donut chart (`PieChart`) displaying sentiment distribution with percentage labels and tooltips
  - Bar chart (`BarChart`) showing category counts
- Summary overview cards, percentage breakdown progress bars, and a scrollable list of individual comment results with icons and badges
- *Implementation note:* Selecting a `.csv` file currently populates the textarea with five sample comments rather than parsing the uploaded CSV file contents, and analysis uses a simulated `1500ms` delay.

### 3. Word Cloud Generator (`WordCloudPage.tsx`)
- Pre-populated with sample citizen-feedback text and auto-generated on initial load
- Text normalization (lowercasing, punctuation stripping, whitespace tokenization)
- Filters out words of 2 characters or fewer and a built-in stop-word list (`COMMON_WORDS`)
- Ranks up to 50 terms by frequency and renders the **top 10 keywords** in both a ranked sidebar list with count badges and an interactive, color- and size-scaled word cloud with hover zoom and frequency tooltips
- *Implementation note:* Generation uses a simulated `1000ms` delay.

### 4. AI Summary Generator (`AISummaryPage.tsx`)
- Pre-populated with multi-paragraph sample feedback text and live character/word counters
- Displays a structured summary view divided into:
  - **Executive Summary** with sentiment badge, confidence indicator, and copy-to-clipboard button
  - **Positive Highlights**
  - **Areas for Improvement**
  - **Critical Issues**
- *Implementation note:* Summary output is currently a predefined mock summary returned after a simulated `2000ms` delay rather than dynamically generated from the input text.

### 5. Live Comments Analysis (`LiveAnalysisPage.tsx`)
- **Real-time input analysis** debounced at `500ms` as the user types
- Expanded client-side lexicon supporting positive keywords, negative keywords, and multi-word negative phrases (weighted `-3`, prioritized before single-word scoring)
- Submitting a comment prepends it to the live feed (retaining the 10 most recent entries in the displayed list) and increments the overall sentiment counters
- Preloads 10 sample comments (`mockCsvData`) on mount with simulated timestamps
- Interactive **Recharts** charts:
  - Bar chart of overall positive, negative, and neutral counts
  - Line chart tracking cumulative sentiment trends across the initial dataset
- *Implementation note:* The trend line chart is computed from the initial dataset on mount; submitting new comments updates the feed and overall count bar chart.

### 6. About / Contact (`AboutPage.tsx`)
- Documents the problem statement, proposed solution, 4-step system workflow, and expected outcomes for agencies and citizens
- Includes a client-side contact form with validation (`required` fields) and simulated submission (`1500ms` delay)
- Displays team metadata (`Smart India Hackathon 2025`, `Team: AI Governance Solutions`, `Problem Statement ID: SIH2025_AI_001`)

### Navigation (`Navigation.tsx`)
- Fixed responsive top navigation bar branded **eConsult AI**
- Active tab highlight animated with Framer Motion `layoutId`
- Slide-over mobile menu drawer for smaller viewports

> **Note on Toasts:** `AISummaryPage.tsx` and `AboutPage.tsx` call `useToast()` from `src/hooks/use-toast.ts` for copy and form-submission notifications, though `<Toaster />` (`src/components/ui/toaster.tsx`) is not yet mounted in `App.tsx` or `main.tsx`.

---

## Tech Stack

### Core Frameworks & Tooling
| Technology | Version (`package.json`) | Role |
| :--- | :--- | :--- |
| React | `^18.3.1` | UI component library |
| TypeScript | `^5.5.3` | Static typing |
| Vite | `^5.4.8` | Dev server and production bundler |
| Tailwind CSS | `^3.4.13` | Utility-first styling (`tailwindcss-animate` `^1.0.7`) |
| PostCSS / Autoprefixer | `^8.4.47` / `^10.4.20` | CSS processing |
| ESLint | `^9.11.1` | Linting with `typescript-eslint`, `react-hooks`, and `react-refresh` |

### UI, Visualization & Motion
| Library | Version (`package.json`) | Role |
| :--- | :--- | :--- |
| Radix UI / shadcn/ui | Multiple packages (`new-york` style) | Accessible UI primitives in `src/components/ui/` (47 component files) |
| Lucide React | `^0.446.0` | Icon set |
| Recharts | `^3.2.1` | Pie, Bar, and Line charts |
| Framer Motion | `^12.23.19` | Page transitions, hover effects, navigation indicator, and word cloud animations |
| `class-variance-authority`, `clsx`, `tailwind-merge` | `^0.7.0`, `^2.1.1`, `^2.5.2` | Conditional class merging (`cn` helper) |

> Additional packages are installed in `package.json` to support the full set of included shadcn/ui primitives (e.g., `react-hook-form`, `zod`, `@hookform/resolvers`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `sonner`, `vaul`, `@radix-ui/react-icons`), though only a subset (`button`, `card`, `input`, `textarea`, `label`, `tabs`, `badge`, `separator`, and `toast` types) are currently imported by the active pages.

---

## Architecture

The project is a purely client-side single-page application without a backend service, database, or environment variables. Routing between pages is managed via React state (`PageType`) in `src/App.tsx` rather than URL-based routing.

```mermaid
flowchart TD
    HTML["index.html (#root)"] --> Main["src/main.tsx"]
    Main --> App["src/App.tsx (currentPage: PageType)"]
    App --> Nav["Navigation.tsx (Desktop Bar & Mobile Drawer)"]
    App --> Home["HomePage.tsx"]
    App --> Sentiment["SentimentAnalysisPage.tsx"]
    App --> WordCloud["WordCloudPage.tsx"]
    App --> Summary["AISummaryPage.tsx"]
    App --> Live["LiveAnalysisPage.tsx"]
    App --> About["AboutPage.tsx"]

    Sentiment --> UI["shadcn/ui Primitives (src/components/ui/)"]
    WordCloud --> UI
    Summary --> UI
    Live --> UI
    About --> UI
    Home --> UI
    Nav --> UI

    Sentiment --> Recharts["Recharts (PieChart, BarChart)"]
    Live --> Recharts2["Recharts (BarChart, LineChart)"]
    Summary --> Toast["use-toast.ts"]
    About --> Toast
    UI --> Utils["src/lib/utils.ts (cn)"]
```

### Configuration Highlights
- **Path alias:** `@/*` maps to `./src/*` in `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, and `components.json`.
- **Vite dependency optimization:** `lucide-react` is listed in `optimizeDeps.exclude` in `vite.config.ts`.
- **Strict TypeScript:** `tsconfig.app.json` enables `strict`, `noUnusedLocals`, `noUnusedParameters`, and `noFallthroughCasesInSwitch`.
- **Styling:** `tailwind.config.js` configures class-based dark mode, HSL CSS variables defined in `src/index.css`, and `tailwindcss-animate`.

---

## Folder Structure

```text
.
├── .gitignore
├── components.json              # shadcn/ui configuration (new-york style)
├── eslint.config.js             # ESLint flat config for TypeScript & React
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and npm scripts
├── package-lock.json            # Locked dependency tree
├── postcss.config.js            # PostCSS config (Tailwind + Autoprefixer)
├── tailwind.config.js           # Tailwind theme, colors, and animation config
├── tsconfig.json                # Root TypeScript project references
├── tsconfig.app.json            # App TypeScript compiler options
├── tsconfig.node.json           # Node/Vite config TypeScript options
├── vite.config.ts               # Vite bundler configuration and @ alias
└── src/
    ├── App.css                  # Base root container styles (not imported in main.tsx/App.tsx)
    ├── App.tsx                  # Root component and PageType state router
    ├── index.css                # Tailwind directives, base styles, and CSS variables
    ├── main.tsx                 # React DOM entry point
    ├── vite-env.d.ts            # Vite client type reference
    ├── components/
    │   ├── Navigation.tsx       # Responsive fixed navbar and mobile drawer
    │   ├── pages/
    │   │   ├── AISummaryPage.tsx
    │   │   ├── AboutPage.tsx
    │   │   ├── HomePage.tsx
    │   │   ├── LiveAnalysisPage.tsx
    │   │   ├── SentimentAnalysisPage.tsx
    │   │   └── WordCloudPage.tsx
    │   └── ui/                  # 47 shadcn/ui Radix-based UI components
    ├── hooks/
    │   └── use-toast.ts         # Toast notification state hook
    └── lib/
        └── utils.ts             # cn() utility (clsx + tailwind-merge)
```

---

## Installation

### Prerequisites
- **Node.js** (LTS version compatible with Vite 5 and React 18)
- **npm** (bundled with Node.js)

### Steps

1. Clone the repository and navigate into the project directory:
   ```bash
   git clone https://github.com/Pranav0331/Sentiment-Analysis.git
   cd Sentiment-Analysis
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

No `.env` file or API keys are required to run the application locally.

---

## Usage

### Available Scripts

From `package.json`:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run build` | Type-checks with `tsc -b` and creates a production bundle in `dist/` |
| `npm run preview` | Serves the production build from `dist/` locally for verification |
| `npm run lint` | Runs ESLint across the repository (`eslint .`) |

### Navigating the Prototype

1. Run `npm run dev` and open the local URL printed by Vite in your browser.
2. Use the top navigation bar (or mobile menu drawer) to switch between:
   - **Home** — Overview and quick links to each analysis module
   - **Sentiment Analysis** — Enter comments (one per line) or select a `.csv` file, then click **Analyze Sentiment**
   - **Word Cloud** — Edit the text and click **Generate Word Cloud** to refresh keyword frequencies
   - **AI Summary** — Paste feedback text and click **Generate AI Summary** to preview the structured summary layout
   - **Live Analysis** — Type into the input field for debounced sentiment feedback and click **Submit Comment** to prepend it to the live feed
   - **About/Contact** — View project context, workflow overview, and simulated contact form

---

## Deployment Instructions

Because this is a static Vite single-page application, `npm run build` outputs all static assets into `dist/`.

1. **Build locally to verify:**
   ```bash
   npm run build
   npm run preview
   ```

2. **Deploy `dist/` to any static host:**
   - **Vercel:** Connect the repository and keep the default Vite preset (Build Command: `npm run build`, Output Directory: `dist`).
   - **Netlify:** Set Build Command to `npm run build` and Publish Directory to `dist`.
   - **Other static hosts / CDNs:** Run `npm run build` and serve the contents of `dist/` over HTTPS.

> **Tip:** `index.html` references `/vite.svg` as its favicon, though no `public/` directory is currently included in the repository. Add `public/vite.svg` or update the `<link rel="icon">` tag if you want a custom favicon in production.
>
> No backend server or environment variables are needed for deployment in its current prototype state.

---

## Known Prototype Limitations

- All sentiment analysis uses client-side keyword/phrase lists rather than trained NLP/ML models.
- CSV upload on `SentimentAnalysisPage` loads sample placeholder comments instead of parsing the selected file.
- `AISummaryPage` displays a static mock summary rather than summarizing custom input text.
- The contact form on `AboutPage` simulates submission locally and does not send emails or persist messages.
- Navigation uses React state (`useState`) rather than browser URL routes, so refreshing always returns to the Home view.
- No automated test suite or CI/CD configuration is present in the repository.
