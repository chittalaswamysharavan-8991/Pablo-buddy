# 00 — Product Requirements Document: Pablo Buddy v0.1

## Product name

**Pablo Buddy**

## Version

**v0.1 — Open ChatGPT Companion**

## Product owner

**Sharva**

## Product strategist / architect

**Pablo**

## Problem

Sharva wants a fast, delightful iPhone entry point into ChatGPT that feels like a personal companion instead of a plain shortcut or bookmark.

## Product vision

Pablo Buddy becomes the friendly front door to SharvaOS on iPhone. v0.1 starts tiny: a buddy mascot opens ChatGPT. Later versions may grow into voice, journal, daily logs, and SharvaOS actions.

## MVP goal

```text
Tap Home Screen icon
→ Pablo Buddy opens
→ User taps/types “Open ChatGPT”
→ ChatGPT opens
```

## Target user

Primary user for v0.1: **Sharva**.

Secondary users: none for v0.1. This is a personal MVP, not a public product yet.

## Target device

Primary test device: **iPhone 12 Pro**.

## Platform decision

v0.1 is a **mobile web / PWA-style app**, deployed on Vercel or Netlify and added to the iPhone Home Screen.

v0.1 is **not** an Expo Go app, native iOS app, or App Store release.

## Core user flow

| Step | User action | System response |
|---|---|---|
| 1 | User taps Pablo Buddy icon on iPhone Home Screen | App opens in mobile-friendly layout |
| 2 | User sees Pablo Buddy mascot | Mascot greets the user |
| 3 | User taps `Open ChatGPT` | App shows brief opening state |
| 4 | App launches ChatGPT target | Opens `https://chatgpt.com` |
| 5 | Optional: user types `open chatgpt` | Same action as button |

## In scope for v0.1

| Feature | Requirement |
|---|---|
| Mobile-first landing screen | Must look good on iPhone portrait layout |
| Pablo Buddy mascot | Lightweight visual mascot or placeholder animation |
| Greeting copy | Friendly, short, clear |
| Open ChatGPT button | Primary call-to-action |
| Text command input | Supports `open chatgpt` command |
| PWA-style metadata | App name, icons, theme color, start URL, display preference |
| Deployment | Vercel-first deploy target |
| QA checklist | Must include iPhone Home Screen test |
| Privacy posture | No login, no tracking, no personal data storage |

## Out of scope for v0.1

| Feature | Reason |
|---|---|
| Voice command | Adds browser permission and iOS behavior complexity |
| Real AI assistant inside app | Requires API, privacy, cost, and prompt architecture |
| Backend/database | Not required to open ChatGPT |
| Login/auth | Not required for personal MVP |
| Native iOS build | Slows MVP and reintroduces native signing/build complexity |
| App Store release | Not needed for personal validation |
| Real 3D rig | Visual polish can come later |
| Analytics | Avoid privacy and performance overhead |
| Push notifications | Not needed for v0.1 |

## User stories

| ID | Story | Acceptance criteria |
|---|---|---|
| PB-001 | As Sharva, I want to open Pablo Buddy from my iPhone Home Screen | Icon appears and app opens successfully |
| PB-002 | As Sharva, I want to see a friendly buddy screen | Mascot/greeting/CTA visible without scrolling |
| PB-003 | As Sharva, I want to open ChatGPT with one tap | `Open ChatGPT` opens ChatGPT target |
| PB-004 | As Sharva, I want to type a simple command | Typing `open chatgpt` triggers ChatGPT opening |
| PB-005 | As Sharva, I want this to be lightweight | App loads fast and does not require login |

## Success criteria

v0.1 succeeds when:

- Pablo Buddy opens from iPhone Home Screen.
- Home screen uses correct name/icon.
- Primary screen loads on iPhone 12 Pro portrait mode.
- `Open ChatGPT` opens `https://chatgpt.com` reliably.
- Text command `open chatgpt` works.
- No unnecessary data is collected.
- QA checklist and release gate are completed.

## Non-negotiable rule

```text
If a feature is not needed to open ChatGPT from Pablo Buddy, it does not belong in v0.1.
```

## Backlog policy

Good ideas are not rejected. They are parked in `docs/07-backlog.md`.
