# Grafterr — Restaurant Technology Landing Page


## Chosen Stack

**Option A — Plain JavaScript (Vanilla)**

- HTML5 (semantic markup)
- CSS3 (custom properties, flexbox, animations)
- Vanilla JavaScript (ES6+ modules, no frameworks)
- No bundler — plain files served via a local server

---

## Project Structure

```
grafterr-landing/
├── index.html
├── css/
│   ├── variables.css       # Design tokens (colors, spacing, typography)
│   ├── base.css            # Reset, global typography, layout utilities
│   ├── components.css      # Buttons, navbar, cards, carousel, skeletons
│   └── sections.css        # Hero and Features section styles + responsive
├── js/
│   ├── api.js              # Mock API — fetches content.json with simulated delay
│   ├── components.js       # HTML builder functions for each section
│   ├── carousel.js         # Carousel logic (slide, peek, touch, resize)
│   └── main.js             # App entry point — orchestrates fetch + render
├── data/
│   └── content.json        # All page content (no hardcoded text in HTML)
└── assets/
    └── images/
        ├── pos.png
        ├── self-service.png
        └── kitchen.png
```

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/your-username/grafterr-landing.git
cd grafterr-landing
```

### 2. Run a local server

Because the app uses `fetch()` to load `content.json` and ES modules, it **must** be served over HTTP — not opened as a file directly in the browser.

**VS Code Live Server**
Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer), right-click `index.html` → **Open with Live Server**.



### 3. Add product images

Place the three product images in `assets/images/`:
```
assets/images/pos.png
assets/images/self-service.png
assets/images/kitchen.png
```

---

## Explanation of Approach

### Architecture

The app follows a **data-driven rendering** pattern. `index.html` contains only empty placeholder `<div>` elements. All visible content is fetched from `data/content.json` and rendered into the DOM by JavaScript — there is **zero hardcoded content** in the HTML.

```
DOMContentLoaded
  → showSkeletons()          # instant skeleton UI
  → Promise.all([...])       # fetch nav + hero + features in parallel
  → renderNavbar()
  → renderHero()
  → renderFeatures()
  → Carousel.init()          # carousel runs after HTML is in the DOM
```

### API Layer (`api.js`)

Three async functions simulate a real API:
- `getNavigation()` — returns navigation data
- `getHeroContent()` — returns hero section data
- `getFeaturesContent()` — returns features + carousel config

Each call uses `simulateDelay()` which waits a random **1000–1500ms** using `setTimeout` wrapped in a `Promise`, satisfying the task requirement exactly.

Content is cached after first load — calling multiple functions only fetches the JSON once.

### Component Pattern (`components.js`)

Each section has a dedicated render function that accepts data and returns an HTML string. This mirrors a component-based architecture without a framework:

- `renderNavbar(nav)`
- `renderHero(hero)`
- `renderFeatures(features)`
- `renderHeroSkeleton()` / `renderFeaturesSkeleton()`
- `renderError(message, onRetry)`

### Carousel (`carousel.js`)

The carousel is fully JS-driven for precise, pixel-perfect layout:

| Breakpoint | Full Cards | Peek | Behaviour |
|---|---|---|---|
| Desktop (>1024px) | 2 | 50% of 3rd card | Slide 1 at a time |
| Tablet (641–1024px) | 1 | 50% of 2nd card | Slide 1 at a time |
| Mobile (≤640px) | 1 | None (full width) | Touch swipe |

**Key implementation details:**
- `getContainerLeft()` reads the container's `getBoundingClientRect().left` to align card 1 exactly with the title text above, regardless of viewport width
- `getCardWidth()` = `(usableWidth - fullCards × gap) / (fullCards + peekFraction)` — ensures the peek is always exactly 50% of a card
- `track.style.gap` is set from JS so CSS gap and JS offset math always match
- Resize is debounced at 150ms and recalculates everything

**Progress indicator:** 3 equal segments (one per card). The active segment is determined by `currentIndex + getFullCardsInView()` — so on desktop the initial active segment is card 2 (both cards 1 and 2 are fully visible, card 2 is the featured one).

### Loading States

Skeleton components are rendered **instantly** before any data is fetched. They use a CSS shimmer animation (`@keyframes shimmer`) with no JavaScript. When data arrives, skeletons are replaced with real content using a `fadeIn` animation.

### Error Handling

All fetch operations are wrapped in `try/catch`. On failure:
- An error overlay is shown with a descriptive message
- A **"Try again"** button re-triggers `startApp()` from scratch
- The error clears automatically on retry

### CSS Architecture

| File | Purpose |
|---|---|
| `variables.css` | Single source of truth for all design tokens |
| `base.css` | Normalisation, typography scale, layout utilities |
| `components.css` | All reusable UI components |
| `sections.css` | Section-level layout and all responsive breakpoints |

All responsive overrides live in `sections.css` at the bottom, separated by breakpoint with clear comments. Desktop styles are written mobile-first where possible.

---

## Screenshots
 
### Desktop (1440px)
![Desktop view](assets/images/screenshot-desktop.png)
 
### Tablet (768px)
![Tablet view](assets/images/screenshot-tablet.png)
 
### Mobile (375px)
![Mobile view](assets/images/screenshot-mobile.png)
 
---


## Assumptions & Decisions

1. **Font** — Raleway is used (loaded from Google Fonts) based on the Figma file. The task document suggests Inter but the actual Figma uses Raleway — Figma takes priority.

2. **Carousel peek on desktop** — The Figma design shows 2 full cards + 50% peek of a 3rd card, not 3 full cards as stated in the written spec. The visual design takes priority over the written spec.

3. **Progress indicator** — Implemented as 3 equal segments (one per card) based on the Figma design, not a two-segment progress bar. Only the active card's segment is dark.

4. **No bundler** — Plain ES modules are used (`type="module"`) as no bundler was specified and plain files keep the setup simple.

5. **Images** — Placeholder images in `content.json` point to `assets/images/`. Real product images should be placed there before deployment.

6. **No hamburger menu** — On mobile the nav links are hidden. A hamburger menu was not in the Figma design so it was omitted to avoid adding unspecified functionality.

---

## Live URL

[https://your-username.github.io/grafterr-landing](https://your-username.github.io/grafterr-landing)

---

## Implementation vs Figma Comparison

| Element | Figma | Implementation |
|---|---|---|
| Font | Raleway | ✅ Raleway via Google Fonts |
| Hero gradient text | Blue → Orange | ✅ `#5895F0` → `#F1B662` |
| CTA button | Gradient pill | ✅ Matches |
| Floating shapes | Teal teardrop + coral quarter-circle | ✅ SVG matched |
| Carousel layout | 2 full + 50% peek | ✅ Matches |
| Progress indicator | 3 equal segments | ✅ Matches |
| Prev/Next buttons | Circular outline, centered below cards | ✅ Matches |
| Responsive | Mobile/Tablet/Desktop | ✅ All 3 breakpoints |