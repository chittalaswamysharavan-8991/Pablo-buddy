# 02 — Design Brief: Pablo Buddy v0.1

## Design goal

Make the app feel like a friendly little companion, not a plain shortcut page.

## Visual mood

| Attribute | Direction |
|---|---|
| Personality | Warm, playful, helpful |
| Visual style | Soft modern mobile UI |
| Energy | Friendly and fast |
| Complexity | Minimal |
| Device priority | iPhone portrait |


## Styling engine

Use **Vanilla CSS** in `src/index.css` for v0.1.

Rules:

- No Tailwind unless explicitly requested later.
- No external UI component libraries.
- No heavy animation/3D packages.
- Use CSS variables for colors, spacing, radii, shadows, and motion.
- Keep the UI easy to adjust inside one stylesheet.

## Mascot direction

Default mascot: **cute small doll / buddy / mini Pablo companion**.

v0.1 mascot can be:

- Static image
- Simple CSS animated doll/card
- Lightweight Lottie-style animation
- Placeholder character until final asset is ready

v0.1 should not block on a perfect 3D model.

## Mascot states

| State | Visual behavior | Copy |
|---|---|---|
| Idle | Smiling/standing/waving | `Hey Sharva 👋` |
| Ready | Slight bounce/glow | `What should I open?` |
| Opening | Wave/point/rocket vibe | `Opening ChatGPT, boss 😄` |
| Unknown command | Confused but cute | `I only know ChatGPT in v0.1.` |

## Main screen wireframe

```text
┌──────────────────────────┐
│        Pablo Buddy        │
│           v0.1            │
│                          │
│       [ Buddy Mascot ]    │
│                          │
│ Hey Sharva 👋             │
│ What should I open?       │
│                          │
│ [ Open ChatGPT ]          │
│                          │
│ Type a command...     ↗   │
└──────────────────────────┘
```

## UX principles

| Principle | Application |
|---|---|
| One-screen clarity | No menus needed for v0.1 |
| Fast tap target | `Open ChatGPT` should be obvious |
| Friendly feedback | Show state before redirect |
| Low friction | No login or setup inside app |
| Home-screen illusion | Should feel like a tiny app on iPhone |

## Copy system

### Greeting options

- `Hey Sharva 👋`
- `Pablo Buddy is ready.`
- `What should I open?`

### Button copy

- Primary: `Open ChatGPT`
- Secondary placeholder: none for v0.1

### Status copy

- `Opening ChatGPT, boss 😄`
- `Taking you there...`
- `One sec, opening your AI world.`

### Error / unsupported command

- `I only know how to open ChatGPT in v0.1 😄`
- `That command is for a future version.`

## Color direction

Soft, mobile-friendly, light-mode-first:

| Use | Direction |
|---|---|
| Background | Warm off-white / soft gradient |
| Card | Frosted white / light glass feel |
| Primary CTA | Purple/blue accent |
| Text | Dark navy/charcoal |
| Mascot mood | Warm beige/cream/chocolate tones |

## Icon direction

Home-screen icon should be simple and readable:

- Cute Pablo Buddy face or teddy/doll face
- Soft gradient background
- Avoid tiny text
- Should still look clear at small size

Required icon outputs later:

- `icon-192.png`
- `icon-512.png`
- `apple-touch-icon.png`

## Motion direction

v0.1 motion should be small:

- Mascot gentle bounce
- Button hover/tap feedback
- Opening state pulse

Avoid heavy 3D, physics, or large animation files.

## Design acceptance criteria

- Main CTA visible without scrolling on iPhone 12 Pro.
- Mascot feels like a buddy, not just decoration.
- UI remains readable in mobile Safari.
- App icon is clear on iPhone Home Screen.
- No visual element blocks the core Open ChatGPT action.
