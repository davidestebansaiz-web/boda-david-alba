## Why

The web is currently a long page with native scroll: intro, 3D scene, then stacked sections. The new design (Claude design canvas "Rediseño web boda Alba y David") turns it into a fixed stage: the 3D island scene stays in the background, a bottom menu stays fixed, and each scroll gesture moves to the next full-screen view instead of scrolling a page.

## What Changes

- Replace native page scroll with **view-by-view navigation**: one wheel gesture, swipe, keyboard arrow or menu click moves to the previous/next view.
- Views, in order: `Inicio` (island + title), `Mensajes`, `Horarios`, `Asistencia`, `Banda sonora`.
- The content of a view enters with a **vertical animation** (slide + fade); the outgoing one leaves the other way.
- The **bottom menu** (Mensajes, Horarios, Asistencia, Banda sonora) is fixed on every view and marks the active one. `Inicio` has no active item.
- Leaving `Inicio` triggers a **camera zoom** on the 3D scene, which stays as background under a translucent layer (small opacity) so text is readable. Going back to `Inicio` reverses it.
- Fixed chrome from the design: top-left pill ("Alba & David" + 3 hearts) and a vertical progress indicator on the right.
- Mobile layout per the "Móvil" board of the design canvas.
- Typography stays exactly as the web has it today, NOT the design's Spectral/Tahoma; no font loading changes.
- Horarios has its own internal scroll; Banda sonora keeps the Spotify embed. Colors follow the design's "Paleta" board.
- Add Playwright e2e coverage for navigation and visual comparison against the design.

## Capabilities

### New Capabilities
- `fullscreen-view-navigation`: view-based navigation (wheel, touch, keyboard, menu), fixed menu, vertical view transition, background scene zoom + overlay.

### Modified Capabilities
- None (visual structure of existing sections changes, their functional content does not).

## Impact

- `src/app/index.tsx`, `src/app/styles.ts` (app shell becomes a fixed stage, body scroll disabled).
- `wedding-scene` (camera zoom per view, `touch-action`, sticky background), `wedding-camera-controls.tsx`.
- `wedding-information`, `wedding-chats`, `wedding-intro` split into per-view components.
- New: `view-navigation` hook/provider, `bottom-menu`, `top-pill`, `progress-indicator`.
- Dev dependency `@playwright/test` (already installed) + `playwright.config.ts` + `e2e/`.
