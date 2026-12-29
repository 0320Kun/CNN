# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Visitors and general users who want to learn how convolutional neural networks recognize images. The game is designed for people without an AI or programming background.

## Product Purpose

AI 維修員 CNN 解密 teaches the basics of CNNs through a puzzle game in which players repair an AI vision system and observe how its image recognition changes. Success means players can complete short lessons and apply the concepts in repair tasks.

## Positioning

Players learn CNN concepts by directly changing the network's connections, weights, convolution kernels, activations, feature assignments, and layer order, then seeing the result.

## Capabilities and Constraints

- The web prototype uses static HTML, CSS, and JavaScript.
- The player flow includes a home screen, mode selection, a six chapter tutorial, a level list, and a sample game level.
- Tutorial activities demonstrate a concept before asking the player to try it. Wrong answers explain what happened; tutorial hints are unlimited.
- The interface is in Traditional Chinese. The product specification also calls for English support, adjustable text size, subtitles, and separate audio controls.
- Desktop and mobile browsers are in scope. Tutorial interactions must support touch, including both dragging and selecting feature cards and layers.
- Game modes and tutorial content remain as described in `doc/AI維修員CNN解密_UseCase規格書_v1.2.txt`.
- Authentication and persistence features described in the product specification are not implemented in the current prototype; the redesign must not imply that they are available.

## Evidence on Hand

- Current prototype: `index.html`, `styles.css`, `tutorial.css`, `ui-scale.css`, `app.js`, and `game-engine.js`.
- Product requirements: `doc/AI維修員CNN解密_UseCase規格書_v1.2.txt`.

## Product Principles

- Teach through direct interaction with visible network behavior.
- Show a worked example before asking a beginner to solve a task.
- Make errors informative and recoverable.
- Keep game mode restrictions and tutorial hint rules clear.
- Preserve usable controls across desktop and mobile.

## Accessibility & Inclusion

- Keep text resizing within 50%–150% and support Traditional Chinese and English.
- Provide keyboard-operable controls and visible focus.
- Provide non-drag interaction alternatives for feature placement.
- Respect reduced-motion preferences and keep instructional text readable at mobile sizes.
