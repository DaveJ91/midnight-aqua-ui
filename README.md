# MidnightAquaUI

**Visual-first Google Material Design 3, Agentic AI, EdTech & Gamification component library.**

Built around the **V02 Midnight Navy + Electric Aqua** palette (`#0f172a`, `#155e75`, `#34d5d0`, `#ff7eb6`) and **C05 Flat Tonal M3 Slabs** (`6px` tight corners, zero drop shadows, `1px` internal hairlines, strictly Sentence Case typography, and purposeful Material 3 motion).

* **Live interactive showcase (25 sections · 100+ live patterns):** [davej91.github.io/midnight-aqua-ui](https://davej91.github.io/midnight-aqua-ui/)
* **Zero runtime dependencies:** Drop-in CSS (`~5 KB` minified), ESM JS helpers, W3C `tokens.json`, Tailwind preset, and typed React components.

---

## Signature Palette & Tonal Surfaces (`V02 · C05`)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| **Primary anchor** | `--ma-navy` | `#0f172a` | Hero split panels, pill Top App Bars, squircle badges, primary buttons, dark anchor slabs |
| **Secondary ink** | `--ma-teal` | `#155e75` | Kickers, diagram labels, links, active data series on light surfaces |
| **Active accent** | `--ma-aqua` | `#34d5d0` | Highlights, numerals on Navy, progress fills, streaming carets |
| **Tonal container** | `--ma-aqua-container` | `#d2f4f2` | Active nav pills, `8px` filter chips, verified status badges |
| **Tertiary spark** | `--ma-rose` | `#ff7eb6` | Page pills, avatar badges, deadline markers, priority alerts (`#b82568` for small text on white) |
| **HITL / review** | `--ma-blush` | `#ffe4ef` | Human-in-the-loop approval gates & review callouts (`#6b123b` ink) |
| **Paper canvas** | `--ma-canvas` | `#f8fafc` | Airy slate-white workspace background |
| **C05 flat slabs** | `--ma-slate-slab` / `aqua` / `blush` | `#eef3f8` / `#e2f4f3` / `#fcebf3` | Borderless `6px`-radius flat tonal cards separated by `1px` hairlines (`rgba(15,23,42,0.08)`) |

---

## Quick Start — Use in Any Project

### 1. Install directly from GitHub (npm / pnpm / bun)

```bash
npm install github:DaveJ91/midnight-aqua-ui
```

### 2. Drop into Static HTML / Vanilla JS (Zero Build Step)

```html
<!-- Google Fonts (optional — clean system fallbacks included) -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Roboto+Mono:wght@400;500;600&family=Roboto:wght@400;500&display=swap" rel="stylesheet" />

<!-- MidnightAquaUI Stylesheet -->
<link rel="stylesheet" href="./node_modules/midnight-aqua-ui/dist/midnight-aqua-ui.min.css" />

<body class="ma-root">
  <div class="ma-slab ma-slab-slate" style="padding: 16px;">
    <span class="ma-badge ma-badge-aqua">Verified</span>
    <h2 class="ma-display" style="font-weight: 600;">Flat tonal C05 slab</h2>
    <button class="ma-btn ma-btn-primary" onclick="MidnightAquaUI.toast({ type: 'success', title: 'Ready', description: 'MidnightAquaUI loaded.' })">
      Test toast
    </button>
  </div>

  <script type="module" src="./node_modules/midnight-aqua-ui/dist/midnight-aqua-ui.js"></script>
</body>
```

### 3. Use with Tailwind CSS

Add the preset to `tailwind.config.js`:

```js
import midnightAquaPreset from 'midnight-aqua-ui/tailwind';

export default {
  presets: [midnightAquaPreset],
  content: ['./src/**/*.{html,js,ts,jsx,tsx}']
};
```

You immediately get `bg-ma-navy`, `text-ma-aqua`, `bg-ma-slate-slab`, `bg-ma-blush-slab`, `rounded-ma-slab` (`6px`), `rounded-ma-chip` (`8px`), `font-ma-display`, `font-ma-mono`, and `ease-ma-emphasized`.

### 4. Use in React / Next.js / Vite

```tsx
import 'midnight-aqua-ui/tokens.css';
import { Slab, PillButton, Sparkline, HitlApprovalGate, ZoomableCard } from 'midnight-aqua-ui/react';

export function FilingSummary() {
  return (
    <Slab tone="white" className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-sm">Q4 VAT3 Automation</span>
        <Sparkline values={[58, 72, 84, 91, 95, 98]} />
      </div>
      <HitlApprovalGate
        title="Submit VAT3 XML to ROS sandbox"
        rationale="Reverse-charge SaaS lines reconciled with 0.00 variance under VATCA 2010 s.59."
      />
    </Slab>
  );
}
```

### 5. W3C Design Tokens (Figma / Stitch / Style Dictionary)

Import [`tokens/tokens.json`](./tokens/tokens.json) or [`tokens/tokens.css`](./tokens/tokens.css) into any design or build pipeline.

---

## Complete 25-Section Component Catalog (100+ Live Patterns)

| Suite | Sections | Highlighted Components |
| :--- | :--- | :--- |
| **Core Material 3** | `01–05` | V02 Hero Split, C05 flat tonal slabs, pull-quotes & citations, semantic badges, validated/currency/date/tag inputs, continuous/stepped/dual-thumb sliders, sortable table with **inline SVG sparklines**, circular spinners, agent thinking wave, shimmer skeletons, steppers, stacked toasts, snackbar, zero-scroll dialog |
| **Agentic UI Suite** | `06–12` | Multimodal prompt composer, live streaming chain-of-thought, **Plan Mode workbench**, animated **3-lane Swimlane diagram**, **Unified / Side-by-Side / Semantic Diffing** with per-hunk review, **Master-Detail Approvals Inbox**, MCP tool trace & switches, **4-worker Swarm topology & message board**, model eval sparklines |
| **EdTech & Gamification** | `13–14` | **8 self-quiz inputs** (MCQ, multi-select, cloze, 3D SRS flashcards, click-to-match, ordering, token-block formula builder, Likert & estimation slider), practice leaderboards, radial XP level ring, 7-day streak strip, unlockable achievement badges |
| **App Shell & Primitives** | `15–16` | Live **Mini Chat Window**, 3 sidebar archetypes (Rail / Grouped Drawer / Navy Switcher), full avatar & presence scale, working **`⌘K` Command Palette**, breadcrumbs, tonal tabs, pure CSS tooltips, audit timeline, copyable code block, pagination |
| **Visual Storytelling & Ops** | `17–22` | **Waterfall bridge**, **hover-crosshair line chart**, **skill radar**, **Sankey flow**, **12-week heatmap**, **OpenTelemetry span flamegraph**, **versioned Artifact canvas**, **PII redaction mask**, **A/B model arena**, cron & voice wave, bucket sorter, diagram hotspot quiz, skill-tree DAG, timed exam strip, **Kanban board**, **deadline Gantt**, **slide-over drawer**, icon-grid picker, 6-digit OTP, recovery states, WCAG AAA contrast lab, viewport switcher & snippet copier |
| **Innovation Lab** | `23–25` | **X-Ray Provenance Lens**, **2×2 Auto-vs-HITL Risk Quadrant**, **Agentic Time-Travel Scrubber**, **Pre-Flight Blast-Radius Ripple**, **Snap-Together Macro Recipe Strip**, **Before ↔ After Curtain Wipe**, **Zoomable Semantic Card (`Glance` · `Brief` · `Audit`)**, **Live What-If Sensitivity Simulator**, **Spot-the-Fault Document Quiz**, **Visual Forgetting-Curve Decay Bars** |

---

## Repository Structure

```text
midnight-aqua-ui/
├── dist/
│   ├── midnight-aqua-ui.css      # Standalone component & utility CSS
│   ├── midnight-aqua-ui.min.css  # Minified production CSS
│   ├── midnight-aqua-ui.js       # Zero-dependency ESM/browser runtime helpers
│   └── tailwind.preset.js        # Drop-in Tailwind CSS theme preset
├── tokens/
│   ├── tokens.css                # Pure CSS custom properties (:root)
│   └── tokens.json               # W3C design tokens (Figma / Stitch / Tailwind)
├── react/
│   └── index.tsx                 # Typed React components
├── docs/
│   └── index.html                # Full 25-section interactive showcase (GitHub Pages)
├── scripts/
│   └── build.mjs                 # Minifier & token validator
└── package.json
```

---

## Local Development

```bash
git clone https://github.com/DaveJ91/midnight-aqua-ui.git
cd midnight-aqua-ui
npm run build     # Validates tokens.json and builds dist/midnight-aqua-ui.min.css
npm run preview   # Serves docs/index.html locally
```

## Design Guardrails
* **Show, don't tell:** Prefer charts, sparklines, waterfalls, heatmaps, swimlanes, and animated SVGs over paragraphs.
* **C05 Geometry:** `6px` card radius, zero outline borders, zero drop shadows, `1px` internal hairlines.
* **Sentence Case only:** Never use ALL-CAPS labels (`text-transform: uppercase`); preserve genuine acronyms (`M3`, `HITL`, `MCP`, `ROS`, `VAT3`, `CT1`, `SVG`, `CSS`, `XP`).
* **Accessible Motion:** Emphasized decelerate (`cubic-bezier(0.05, 0.7, 0.1, 1)`) and standard (`cubic-bezier(0.2, 0, 0, 1)`) transitions with full `prefers-reduced-motion` support.

---

MIT License © 2026 David O'Meara
