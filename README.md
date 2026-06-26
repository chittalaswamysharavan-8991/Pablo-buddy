# Pablo Buddy v0.1 Build Pack 🧸📱

**Version:** v0.1 — Open ChatGPT Companion  
**Owner:** Sharva  
**Strategist / Architect:** Pablo  
**Default deployment:** Vercel-first mobile web / PWA-style app  
**Locked build stack:** React + Vite + TypeScript, with Vanilla CSS and no Expo dependencies for v0.1  
**Date:** 2026-06-27  
**Patch level:** v0.1.1 — AntiGravity stack/scaffold fixes applied

## Mission

Build a small, delightful iPhone home-screen companion:

```text
Tap iPhone Home Screen icon
→ Pablo Buddy opens
→ Buddy greets Sharva
→ User taps/types “Open ChatGPT”
→ App opens ChatGPT
```

## Core principle

This pack exists to reduce build confusion and make Codex/AntiGravity move in one direction.

```text
Plan first → Build second → Review third → iPhone proof fourth → Release last
```

## What is inside

| File | Purpose |
|---|---|
| `docs/00-prd.md` | Product scope, user flow, success criteria, non-goals |
| `docs/01-architecture.md` | Stack, platform decisions, folder structure, deployment direction |
| `docs/02-design-brief.md` | Mascot, visual style, copy, animation states |
| `docs/03-qa-checklist.md` | Manual and automated test checklist |
| `docs/04-release-gate.md` | Final approval gate for v0.1 |
| `prompts/05-codex-build-prompt.md` | Exact builder prompt for Codex |
| `prompts/06-antigravity-review-prompt.md` | Exact review prompt for AntiGravity |
| `docs/07-backlog.md` | Future ideas parked safely |
| `docs/08-risk-register.md` | Where things can go wrong and how to prevent it |
| `docs/09-source-notes.md` | Official docs and source references used for current decisions |
| `tasks/v0.1-task-board.md` | First task board for execution |
| `scaffold/` | Suggested project skeleton and starter snippets |
| `assets/` | Visual reference image for the build pack |

## v0.1 defaults

| Decision | Default |
|---|---|
| App name | Pablo Buddy |
| Platform | Mobile web / PWA-style app |
| Stack | React + Vite + TypeScript |
| Hosting | Vercel-first; Netlify as backup |
| Primary target | `https://chatgpt.com` |
| Voice | Backlog, not v0.1 |
| Backend | Not v0.1 |
| Login | Not v0.1 |
| Data storage | Not v0.1 |
| Mascot | Lightweight animated buddy first |

## How to use this pack

1. Sharva approves `docs/00-prd.md`.
2. Codex reads `README.md`, `docs/00-prd.md`, `docs/01-architecture.md`, and `prompts/05-codex-build-prompt.md`.
3. Codex builds only the approved v0.1 scope.
4. AntiGravity reviews using `prompts/06-antigravity-review-prompt.md`.
5. QA tests using `docs/03-qa-checklist.md`.
6. Sharva approves release only if `docs/04-release-gate.md` passes.

## One-line release rule

> v0.1 is not done until it opens from the iPhone Home Screen and successfully opens ChatGPT.
