## ADDED Requirements

### Requirement: Scroll moves between views
The system MUST replace native page scrolling with discrete navigation between ordered views: Inicio, Mensajes, Horarios, Asistencia, Banda sonora.

#### Scenario: Wheel advances one view
- **WHEN** the user performs a wheel gesture downwards on a view that is not the last
- **THEN** the next view SHALL become active
- **AND** further wheel events during the transition SHALL NOT trigger another change

#### Scenario: Wheel up goes back
- **WHEN** the user scrolls up on a view that is not the first
- **THEN** the previous view SHALL become active

#### Scenario: Swipe on touch devices
- **WHEN** the user swipes up (or down) vertically by at least 50 px
- **THEN** the next (or previous) view SHALL become active

#### Scenario: Keyboard
- **WHEN** the user presses ArrowDown/PageDown/Space (or ArrowUp/PageUp)
- **THEN** the next (or previous) view SHALL become active

#### Scenario: Limits
- **WHEN** the user tries to go before the first or after the last view
- **THEN** the active view SHALL NOT change and the page SHALL NOT scroll

### Requirement: Fixed bottom menu
The system MUST show a menu fixed at the bottom of the viewport on every view, with entries Mensajes, Horarios, Asistencia and Banda sonora.

#### Scenario: Active entry
- **WHEN** a view other than Inicio is active
- **THEN** its menu entry SHALL be highlighted and expose `aria-current`

#### Scenario: Inicio has no active entry
- **WHEN** Inicio is active
- **THEN** no menu entry SHALL be highlighted

#### Scenario: Menu jumps directly
- **WHEN** the user clicks a menu entry
- **THEN** that view SHALL become active without passing through intermediate views

### Requirement: Vertical view transition
The system MUST animate the content of a view vertically when the active view changes.

#### Scenario: Direction
- **WHEN** navigating forward
- **THEN** the new content SHALL enter from below while the old one leaves upwards
- **AND** the reverse SHALL happen when navigating backward

#### Scenario: Reduced motion
- **WHEN** the user prefers reduced motion
- **THEN** the transition SHALL use fade only

### Requirement: Background scene zoom and overlay
The 3D scene MUST remain mounted as background and zoom when leaving Inicio, under a translucent layer that keeps text readable.

#### Scenario: Leaving Inicio
- **WHEN** the user moves from Inicio to any other view
- **THEN** the scene camera SHALL animate to that view's zoom preset
- **AND** a translucent overlay SHALL fade in over the scene

#### Scenario: Returning to Inicio
- **WHEN** the user moves back to Inicio
- **THEN** the camera SHALL return to the initial preset and the overlay SHALL fade out

### Requirement: Fixed chrome and typography
The system MUST show the top-left pill and right progress indicator on every view, and MUST use the web's current fonts.

#### Scenario: Progress reflects the view
- **WHEN** the active view changes
- **THEN** the progress indicator SHALL move to the matching position

#### Scenario: Fonts
- **WHEN** any view renders
- **THEN** headings SHALL use Fraunces, script accents Satisfy and body text Source Sans 3
