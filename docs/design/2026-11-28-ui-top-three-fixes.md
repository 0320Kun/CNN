# Top Three UI Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the selected bright AI learning-lab direction, improve lesson readability and mobile controls, and make the first weight exercise visibly connect to the AI vision-repair mission.

**Architecture:** Keep the existing static HTML, CSS, and JavaScript app and its event-delegated interactions. Establish a light learning-lab visual system in the shared shell, carry it through the existing screens and lesson CSS, and add a small explanatory signal-flow visual to the first weight task using the task's existing real inputs and outputs. Do not change game calculations or lesson progression.

**Tech Stack:** HTML, CSS, vanilla JavaScript; no added runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-11-28-bright-ai-learning-lab-design.md`; scope narrowed to the first three findings from the current Impeccable critique.

## Global Constraints

- Preserve the static HTML/CSS/JavaScript stack and all current game flows.
- Do not change the CNN explanations, calculations, targets, difficulty access, hint rules, or lesson order.
- Keep all content in Traditional Chinese as currently implemented; do not invent claims about saved progress or implemented account features.
- Feature placement must retain both dragging and selecting a card followed by a layer.
- Keep the existing appearance preference functional while making the selected bright direction the first-visit default.
- Interactive controls should be at least 44px high where practical; normal body copy should start at 16px at the standard scale.
- No automated tests will be added or run for this visual change. Use source review and the available Impeccable UI detector; browser screenshots are unavailable because local browser URLs are policy-blocked in this session.

## Files

- `index.html`: keep semantic screen structure; replace the generic chip hero artwork with a labeled image-to-feature-to-network-to-prediction diagram.
- `styles.css`: shared color tokens, shell, page hierarchy, home art, modes/lists, focus and responsive rules; retain usable light/dark appearance states.
- `tutorial.css`: lesson shell, diagrams, formulas, task controls, feedback and mobile layouts.
- `ui-scale.css`: remove mobile overrides that shrink functional teaching text and controls below readable/touch sizes; preserve the user-scalable 50%–150% range.
- `app.js`: add the concise first-task mission bridge using actual task input/output labels and current displayed values; leave calculations and state transitions unchanged.

## Review Focus

- At 320–375px widths, the hero diagram, chapter header, connection choices, formulas, and navigation must wrap without horizontal overflow; inspect the CSS breakpoints and generated task markup.
- At 768px, four mode options and the lesson workspace must reflow without compressing equations or controls; inspect the grid and lesson media queries.
- Enlarged user text must not clip buttons, node labels, or equations; preserve the existing 50%–150% scale contract and inspect long labels.
- The new signal-flow explanation must use the lesson's actual inputs and outputs and must not imply that this introductory weight exercise classifies an image; inspect the relevant `lessonTasks` markup and prose.
- Existing selected, locked, focus, success, error, and reduced-motion states must remain represented after changing shared tokens; inspect the corresponding selectors and state classes.

## Tasks

### Task 1: Shared bright learning-lab world and homepage

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: Existing screen IDs, `data-action` attributes, and current theme preference via `html[data-theme]`.
- Produces: The same screens and actions styled with shared semantic tokens, plus a decorative, accessibly described hero flow diagram.

- [ ] Replace the hero's generic chip/orbit composition with a truthful labeled sequence: image input, feature extraction, network signal, and classification output. Keep existing CTA labels and actions.
- [ ] Establish warm light canvas, dark ink, restrained indigo selection, and limited orange primary-action tokens. Apply the system consistently to headers, mode choices, lists, status, and buttons.
- [ ] Make the first-visit theme light while preserving the existing user choice and ensuring both stored theme values stay legible across the shared shell.
- [ ] Add responsive layout and visible keyboard focus; preserve reduced-motion handling.
- [ ] Review markup and selectors for the existing home, mode, tutorial-list, level-list, dialog, and toast screens without changing their behavior.

### Task 2: Readable lesson surfaces and touch controls

**Files:**
- Modify: `tutorial.css`
- Modify: `ui-scale.css`

**Interfaces:**
- Consumes: Existing lesson markup/classes generated by `app.js`, existing CSS breakpoints, and the `data-theme` attribute.
- Produces: Larger readable teaching text and controls, consistent lesson hierarchy, and responsive desktop/mobile task layouts.

- [ ] Replace 7–10px instructional labels and equation captions with readable sizes; keep monospace reserved for node values and equations.
- [ ] Increase connection-row and lesson-action targets to at least 44px where practical; keep the connection list selectable on touch and keyboard.
- [ ] Keep full live equations, targets, selected-edge emphasis, and weight controls visible. Reflow the workspace at narrow widths without reducing text to fit.
- [ ] Keep dialogs, hints, selected/disabled states, focus indicators, and reduced-motion behavior compatible with the new light system.
- [ ] Inspect the 50%, 100%, and 150% text-scale CSS paths for clipping and overflow without changing the supported range.

### Task 3: Connect the first weight exercise to the vision-repair mission

**Files:**
- Modify: `app.js`
- Modify: `tutorial.css`

**Interfaces:**
- Consumes: `lessonTasks.two`, the existing network/formula rendering, and the current weight state.
- Produces: A concise labeled signal-flow explanation in the two-layer weight task, using actual task inputs and outputs.

- [ ] Add a small diagram or status strip that identifies the current input signals flowing through weighted connections to output neurons, with a short line explaining that this is one step inside a larger vision system.
- [ ] Use the existing values and output nodes; do not fabricate an image prediction or add new answer conditions.
- [ ] Keep the visual bridge synchronized with current task values when the lesson re-renders, and preserve the full formula board.
- [ ] Confirm the explanation does not change sliders, hint limits, submission logic, correctness checks, or progression.

## Review and completion

- Inspect the final source changes against this plan and the design spec; run the Impeccable detector once on changed web UI targets.
- Browser screenshot review is blocked by the explicit local-URL browser policy and the Impeccable preview server timeout; disclose that limitation if still in effect.
- Do not expand into the remaining two critique issues (settings completeness and completion-copy accuracy) in this pass.
