## 1. Foundations
- [x] 1.1 Add `playwright.config.ts` (webServer = vite, desktop + mobile projects) and `test:e2e` script
- [x] 1.2 Export reference screenshots of each design board to `e2e/reference/` (`scripts/export-design-reference.mjs`)
- [x] 1.3 Define `VIEWS` constant and `useViewNavigation` + provider (state, next/prev/goTo, lock, hash sync) with unit tests (vitest)

## 2. Stage and input
- [x] 2.1 Convert `AppShell` to fixed stage layers (pattern, scene, overlay, content, chrome); disable body scroll
- [x] 2.2 Wheel / touch / keyboard handlers with accumulation threshold and animation lock
- [x] 2.3 `BottomMenu` (buttons, `aria-current`), `TopPill`, `ProgressIndicator`

## 3. Views
- [x] 3.1 Split existing content into view components: Inicio, Mensajes (intro pill + chats), Horarios (internal scroll), Asistencia, Banda sonora (keep Spotify embed)
- [x] 3.2 Vertical enter/leave transition with direction and reduced-motion fallback
- [x] 3.3 Mobile layouts per the "Móvil" design board

## 4. Scene
- [x] 4.1 `VIEW_CAMERA_PRESETS` and damped zoom/target interpolation per active view (desktop and mobile)
- [x] 4.2 Overlay opacity per view; parallax only on Inicio

## 5. Fonts and tokens
- [x] 5.1 Keep typography as is (no font changes)
- [x] 5.2 Add CSS variables from the design "Paleta" board and replace hardcoded colors

## 6. Verification (reviewer agent)
- [ ] 6.1 e2e: wheel, swipe, keyboard, menu jump, limits, lock during animation
- [ ] 6.2 e2e: camera zoom changes leaving/returning to Inicio; overlay opacity
- [ ] 6.3 Visual comparison per view vs `e2e/reference/` (desktop 1280x720 and mobile 390x844)
- [ ] 6.4 Fonts computed-style assertions; `npm run build`, `lint`, `test` green
