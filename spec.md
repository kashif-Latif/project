# Specification

## Summary
**Goal:** Convert the current React/TypeScript/Tailwind + Motoko-backed experience into a frontend-only plain HTML/CSS/JavaScript site while keeping the existing UI, theme, chapters (1–9), and all animations/interactions behaviorally the same.

**Planned changes:**
- Remove Internet Computer backend/actor usage so the project runs with no Motoko canister required and no actor calls are made.
- Replace the React app entry with a plain HTML entrypoint and reimplement the UI in HTML/CSS/JS to match the current dark cinematic theme, layout, typography, and effects.
- Recreate chapter navigation/routing in plain JavaScript (default to Chapter 1, sequential navigation parity, scroll-to-top on chapter change) without TanStack Router.
- Preserve the global cinematic background effects in plain JavaScript (animated canvas gradient) and keep noise/smoke overlays using the same existing asset paths.
- Replace feedback submission with a frontend-only flow that preserves the exact UX: 150–170 word validation and error behavior, then on success fade out music and show the final closure overlay; persist submission state locally.
- Preserve interactive story state behaviors (music start/mute + fades, memories modal/gallery selection, cake flame interaction and blown-out state, gift open/blast/reveal timing, submitted state) using plain JavaScript state management.
- Keep all existing static assets (images/audio) and reference them via the same URLs/paths so visuals and audio remain unchanged.

**User-visible outcome:** The site runs as a standalone frontend-only HTML/CSS/JS experience with the same chapters, visuals, animations, and interactions as before, including navigation, background effects, music behavior, cake/gift interactions, and a feedback flow that completes locally without any backend.
