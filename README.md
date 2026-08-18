# AI Classroom Creator (EduMind AI) — Prototype

A mobile-first HTML/SCSS/vanilla-JS prototype built directly from the Figma file
`E9ZJNGm6lBe58stq56AD3U` (12 screens). No build tooling is required to view it;
the SCSS is precompiled to `css/main.css`.

## Run it

Open `index.html` in a browser (it redirects to `pages/splash.html`), or open
any file in `pages/` directly. Everything is static — no server required,
though serving over `http://localhost` (e.g. `npx serve .`) avoids any
browser file:// quirks with fetch/module scripts.

## Rebuilding the CSS

The SCSS source lives in `scss/` (7-1 architecture: abstracts, base, layout,
components, pages). If you edit any `.scss` file, recompile with:

```
npm install -g sass
sass scss/main.scss css/main.css --style=expanded
```

## Structure

- `scss/abstracts/` — design tokens (`_variables.scss`) and mixins (`_mixins.scss`), read directly from Figma's `get_design_context` output (this file has no Figma Variables defined, so tokens were catalogued by hand).
- `scss/base/` — reset, self-hosted `@font-face` rules, typography utility classes.
- `scss/layout/` — app shell, container, grid.
- `scss/components/` — every reusable piece (buttons, chips, cards, inputs, progress, header, bottom nav, badges, modals) as isolated BEM blocks — these map 1:1 to what would become SwiftUI views in a future native port.
- `scss/pages/` — screen-specific overrides only; anything reusable lives in `components/`.
- `js/components/` — `<app-header>` and `<app-bottom-nav>` as native Web Components (Custom Elements), used across the screens that share a common header/nav shape.
- `js/utils/interactions.js` — generic `data-*`-attribute-driven behavior (chip groups, segmented toggles, tabs, slider readouts) — markup stays declarative, and a native port only needs to look at *state*, not at how a particular page wired its JS.
- `js/data/nav-items.js` — the single source of truth for bottom-nav routes.
- `assets/fonts/` — self-hosted Plus Jakarta Sans + Material Symbols Outlined (see "Notes on fidelity" below).
- `assets/images/` — hand-authored placeholder SVGs standing in for Figma's photographic imagery (see below).

## The 12 screens

Splash, Onboarding, Teacher Setup, Home, Create Lesson, AI Generation Loading,
Lesson Details, Notifications, Classroom Mode, Resource Library, Profile,
AI Video Generator.

## Notes on fidelity — two things worth knowing

1. **The app has two names in the Figma file itself.** The Splash screen's
   marketing copy says "AI Classroom Creator"; every in-app header/wordmark
   says "EduMind AI". Both are kept exactly as designed rather than unified —
   flagging it here in case it's an oversight in the source file rather than
   intentional.
2. **The signed-in user has two identities in the Figma file itself.** Home
   greets "Sarah"; Profile shows "Dr. Elena Rostova". Also kept as-is per
   "match Figma exactly, don't redesign."

## Notes on fidelity — asset substitutions

The sandbox this was built in could not reach `figma.com` or
`fonts.googleapis.com` (network allowlist), so two substitutions were made
without changing anything visual:

- **Icons** are rendered with the self-hosted Material Symbols Outlined font
  rather than exported SVGs — Figma's own export already uses this icon font
  (its code literally contains ligature text like `auto_awesome`), so this is
  what the design already specifies, just self-hosted instead of loaded from
  Google Fonts. This is also a genuine improvement for an offline-capable
  build.
- **Photographs** (hero art, avatars, thumbnails, slide art) are hand-authored
  placeholder SVGs in the same color palette/composition as the Figma frames,
  standing in for the real photographic assets until those are exported from
  Figma directly (via the Figma desktop app's own asset export, which isn't
  blocked the way this sandbox's network is).

## Responsive approach

Mobile-first: base styles target an iPhone-width viewport. `tablet` mixin
kicks in at 768px (widens containers, switches some stacks to grids/rows).
`desktop` mixin at 1200px is a basic graceful scale only, per spec — no
bespoke desktop layout work, and the floating bottom nav intentionally
disappears at that width to match Figma's own "hidden on md and up"
annotation.
