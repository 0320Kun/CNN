# Bright AI Learning Lab — UI Redesign

## Intent

Redesign the existing CNN teaching game as a bright, welcoming learning experience for beginners. Keep its repair mission and working game flows while making each screen easier to scan, read, and operate on desktop and mobile.

## Goals

- Establish one visual language across the home, mode, chapter, level, lesson, and sample game screens.
- Put the learning sequence and current task ahead of decorative chrome.
- Use diagrams and the repair process to show what CNNs do, rather than generic technology imagery.
- Make instructions, progress, selection, locked states, feedback, and next actions obvious.
- Keep controls comfortable for mouse, keyboard, and touch.

## Non-goals

- Add authentication, saved accounts, content management, or new lesson content.
- Change the game's CNN explanations, scoring, mode access rules, hint limits, or lesson order.
- Replace the static HTML/CSS/JavaScript stack or add a framework or asset dependency.

## Anti-goals

- A dense admin-console appearance or persistent dark control-room styling.
- Childlike clay surfaces, generic icon tiles, or a card for every block of text.
- Unreadably small technical labels, unexplained decorative glyphs, or motion that delays access to content.

## Approaches

1. **Keep the dark repair console:** retain the current identity and improve sizing, contrast, spacing, and responsive behavior. This is the smallest change, but remains more tool-like than welcoming for a first-time learner.
2. **Bright AI learning lab — selected by the user:** replace the dark console with a light, editorial learning environment. Preserve the repair mission and demonstrate the CNN process through real network and image-feature diagrams. This better serves beginners and gives the whole lesson path a coherent teaching voice.

## Direction

- **Surface mode:** Experience, with task-oriented controls inside lesson screens.
- **Audience scene:** a beginner opening a short, self-guided web lesson on a laptop or phone, without AI or programming experience.
- **Visual world:** an approachable science workbook used in a hands-on AI lab. Use warm paper-like neutrals for the canvas, crisp ink for text and diagrams, restrained indigo for navigation and selection, and a small warm orange accent for the main repair action. Use green for successful results and red only for errors. This is a visual proposal derived from the selected bright learning-lab direction.
- **Typography:** system-supported Traditional Chinese sans-serif stack; 16px minimum body text at the normal scale; strong display and section-heading steps; monospace only for equations and measured values. Keep user text scaling from the existing settings.
- **Materials and components:** flat, quiet surfaces with clear spacing and fine separators. Reserve elevated panels for active work areas and dialogs. Use authored SVG geometry or CSS diagrams for network and convolution examples; use one consistent inline SVG icon style for controls.
- **Avoid:** the current decorative chip-and-orbit motif, gray-on-gray secondary copy, small uppercase labels as the main hierarchy, and repeated decorative grids or glow effects.

## Screen plan

### Home

Lead with the plain-language promise: help repair the AI's vision by solving small puzzles. Make “開始遊玩” the primary action and “新手教學” a clear secondary shortcut. Replace the generic chip illustration with a large, labeled visual sequence that is truthful to the game: image patch → convolution feature → network signal → prediction. Keep the first view calm and focused, with the brand and visitor status in the header.

### Mode selection

Present tutorial, easy, normal, and hard as one selectable set with clear learning content, image type, layer complexity, hint allowance, and login restrictions. Make the selected mode visually and programmatically clear. Keep the confirmation action in a consistent place after the options; preserve the login prompt for locked modes.

### Tutorial chapters

Show the six chapters as a sequence with chapter number, learning outcome, duration, and available/locked/completed state. Keep the unlimited-tutorial-hints versus limited-level-hints explanation visible. Distinguish the next available chapter from later locked chapters without relying on color alone.

### Level list

Use an editorial sequence for missions. The image or diagram should preview the recognition problem and identify its status. Preserve the current “待開發” truth; do not make placeholder levels appear playable.

### Lessons and task screens

Use a stable lesson frame: back control, chapter title, step progress, one clear instruction, the work surface, nearby feedback, then previous/next actions. The chapter introduction and demonstration should make room for the diagram and explanation. In the network-weight tasks, keep the network, connection selection, weight control, targets, and complete live equations visible and legible; emphasize the currently adjusted edge in both the diagram and formula. Stack these regions on narrow screens and preserve all information. Keep chapter-specific controls and explanations from `app.js` intact.

### Settings and feedback

Style the settings dialog in the same light system. Retain the current theme preference capability and ensure both theme values remain coherent after the redesign. Keep toast and inline lesson feedback readable and announced to assistive technology.

## Layout and responsive behavior

- Use a centered reading width with fluid side gutters and a consistent spacing scale.
- On wide screens, give the lesson work surface and its explanation separate, balanced regions; use a single column on narrow screens.
- Reflow four mode options to two columns and then one column as space requires; avoid horizontal scrolling.
- Make interactive targets at least 44px high where practical, especially chapter, mode, lesson, slider, and back controls.
- Keep primary actions in normal document flow so they do not obscure content or keyboard focus.
- Verify at 375px, 768px, 1024px, and 1440px, including the current user viewport if available.

## Accessibility and interaction

- Preserve semantic headings, buttons, dialog behavior, and the mode radio-group state.
- Provide visible focus styles and a reading/keyboard order that follows the visual sequence.
- Meet 4.5:1 contrast for body text and 3:1 for large text and meaningful graphical boundaries.
- Keep icon-only controls labeled; mark decorative diagrams appropriately and provide concise text descriptions for meaningful diagrams.
- Keep the existing click-to-assign alternative alongside drag-and-drop.
- Respect `prefers-reduced-motion`; content remains visible without animation.
- Ensure text scaling does not clip equations, labels, or controls.

## Constraints and implementation calls

- Reuse the existing screen sections and event-delegated actions in `index.html` and `app.js`.
- Consolidate visual tokens and component rules in the existing CSS files; keep tutorial-specific styles scoped to `tutorial.css` and text-scale rules in `ui-scale.css`.
- Do not change tutorial task logic, wording that conveys technical truth, or mode behavior as part of the visual redesign.
- The Impeccable engine and concept-seed command were unavailable because the session could not download the required binary. The selected direction is therefore recorded from the user's explicit choice; no generated visual comp is part of this design.

## Approval boundary

This document is the proposed design for review. No interface implementation has begun. Once approved, the implementation plan will map changes to the existing HTML and CSS files and preserve the JavaScript gameplay behavior.
