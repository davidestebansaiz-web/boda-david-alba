## Context

Source of truth for visuals: Claude design canvas https://claude.ai/artifact/1BNRix6B2XPYFBkYdR5SYc (boards Scroll, Movil, Paleta, Azulejo). The canvas uses static images of the scene; the real app keeps the live react-three-fiber orthographic scene (`WeddingScene`). Where design and current code disagree on fonts, current code wins.

## Decisions

1. **Stage layout**: `AppShell` becomes `position: fixed; inset: 0; overflow: hidden` (100dvh). Layers, bottom to top: azulejo pattern, `WeddingScene` canvas, translucent overlay (opacity animated 0 -> ~0.35 with view), view content, fixed chrome (pill, progress, menu).
2. **State**: `useViewNavigation()` holds `activeIndex` over a typed `VIEWS` array (`inicio | mensajes | horarios | asistencia | banda-sonora`), exposes `next/prev/goTo`, `isAnimating`. Context provider in `app`.
3. **Input**: wheel (accumulate |deltaY| >= 40 then trigger, ignore for ~700 ms lock while animating, ignore trackpad inertia), touch (swipe >= 50 px vertical, `touch-action: none` on stage), keyboard (ArrowUp/Down, PageUp/Down, Space), menu click (direct jump). URL hash (`#horarios`) syncs state.
4. **Transition**: CSS transform/opacity on the view container (`translateY(±24px)` + fade, ~450 ms ease). Direction depends on navigation direction. `prefers-reduced-motion`: fade only.
5. **Camera zoom**: ortho camera `zoom` and `target` interpolated (damped in `useFrame`) toward a per-view preset in `wedding-camera-settings.ts` (`VIEW_CAMERA_PRESETS`). `Inicio` = current preset (zoom 450 / mobile 220). Other views: zoomed toward the house; exact values tuned with the existing lil-gui. Mouse parallax stays only on `Inicio`.
6. **Overlay**: a plain `div` with `background: rgba(251,247,239,α)` over the canvas; α by view (0 on `Inicio`, ~0.35 on the rest, higher for text-heavy views). Panels keep their own near-opaque background from the design.
7. **Menu**: `<nav>` with real `<button>`s, `aria-current="true"` on active one, fixed bottom center, same visual in every view.
8. **Content overflow** (decided): Horarios has its own internal scroll so it fits the view. Wheel/touch is consumed by the panel while it can still scroll in that direction; at its start/end the gesture changes view.
9. **Fonts** (decided): leave typography exactly as the web has it today (current stacks and `@font-face`). No font loading changes.
10. **Banda sonora** (decided): keep the current Spotify embed inside the design's framed panel (no fake player).
11. **Asistencia button** (decided): same behaviour/target as the current attendance button.
12. **Zoom** (decided): every non-Inicio view zooms to the house; only crop/offset differs per view (initial values from the design, tuned with lil-gui).
13. **Chrome** (decided): top pill with hearts and right progress indicator are included.
14. **Testing**: Playwright with `webServer: npm run dev`, chromium desktop (1280x720) + mobile (390x844, touch). Design references already rendered in `e2e/reference/` (`scroll-view-1..5.png` desktop, `movil-view-1..5.png` mobile, plus full boards), regenerable with `scripts/export-design-reference.mjs`. Design fonts (Spectral/Tahoma) differ from the web's, so compare layout, positions, colors and structure, not text pixels.

## Risks / Trade-offs

- WebGL in headless Chromium: use `--use-gl=swiftshader`/`--enable-unsafe-swiftshader`; pixel diffs on the 3D layer are loose (threshold), strict only on DOM chrome.
- Wheel handling differs mouse vs trackpad; the lock window mitigates double-jumps.
- Removing native scroll hurts accessibility: mitigated by keyboard support, real buttons, `aria-live` view announcements and hash links.

## Open Questions

None pending.
