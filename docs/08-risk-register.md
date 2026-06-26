# 08 — Risk Register: Pablo Buddy v0.1

## Purpose

This file prevents wasted time by naming risks before build starts.

## Risk table

| ID | Risk | Impact | Likelihood | Prevention | Owner |
|---|---|---:|---:|---|---|
| R-001 | Scope creep into voice/AI/backend | High | High | Strict PRD and backlog policy | Pablo + Sharva |
| R-002 | Codex assumes native Expo/Expo Go | High | Medium | Build prompt explicitly forbids Expo Go dependency | Pablo |
| R-003 | App works on desktop but not iPhone | High | Medium | iPhone Home Screen QA gate | QA Buddy |
| R-004 | ChatGPT native app deep link unreliable | Medium | Medium | Use `https://chatgpt.com` primary target | Codex |
| R-005 | Mascot design delays build | Medium | High | Use placeholder mascot first | Design Buddy |
| R-006 | PWA metadata incomplete | Medium | Medium | Manifest/icon checklist | Codex + QA |
| R-007 | Deployment build fails | Medium | Medium | Vercel-first simple static/frontend config | Deploy Buddy |
| R-008 | Privacy scope grows accidentally | Medium | Low | No login, no analytics, no storage | Pablo + Codex |
| R-009 | AntiGravity review becomes vague | Medium | Medium | Use exact review prompt/checklist | Pablo |
| R-010 | Release called done without proof | High | Medium | Release gate requires screenshots/proof | Sharva |

## Highest-risk items

### R-001 — Scope creep

Most dangerous because the dream is big. v0.1 must stay small.

**Control:** Backlog everything except the core Open ChatGPT flow.

### R-003 — iPhone-specific failure

The app may look fine on desktop but fail as a Home Screen experience.

**Control:** no release without actual iPhone proof.

### R-005 — Mascot perfection trap

A perfect 3D doll can delay the first version.

**Control:** placeholder buddy first; final mascot later.

## Kill-switch rules

Stop the build and re-plan if:

- The implementation requires a backend.
- The implementation requires Expo Go.
- The implementation requires native iOS.
- Voice becomes a blocking dependency.
- The Open ChatGPT action cannot be tested.

## Speed rules

- Default to Vercel.
- Default to `https://chatgpt.com`.
- Default to placeholder animated mascot.
- Default to no backend.
- Default to no login.
- Default to no analytics.
