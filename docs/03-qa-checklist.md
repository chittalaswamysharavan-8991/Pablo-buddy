# 03 — QA Checklist: Pablo Buddy v0.1

## QA rule

```text
No iPhone proof = no v0.1 release.
```

## Test environments

| Environment | Required? | Purpose |
|---|---:|---|
| iPhone 12 Pro Safari | Yes | Primary device validation |
| iPhone Home Screen launch | Yes | Core product moment |
| Desktop Chrome | Yes | Basic dev sanity |
| Desktop Safari/WebKit | Recommended | Closer to iOS behavior |
| Slow network simulation | Recommended | Basic performance confidence |

## Manual test checklist

| ID | Test | Expected result | Status |
|---|---|---|---|
| QA-001 | Open deployed URL in iPhone Safari | Pablo Buddy loads | Not started |
| QA-002 | Add site to iPhone Home Screen | Home-screen icon appears | Not started |
| QA-003 | Tap home-screen icon | App opens correctly | Not started |
| QA-004 | Verify app name | Name displays as `Pablo Buddy` or approved short name | Not started |
| QA-005 | Verify app icon | Icon is clear and not broken | Not started |
| QA-006 | Check portrait layout | No overflow/cutoff on iPhone 12 Pro | Not started |
| QA-007 | Tap `Open ChatGPT` | Opens `https://chatgpt.com` | Not started |
| QA-008 | Type `open chatgpt` | Opens ChatGPT | Not started |
| QA-009 | Type unsupported command | Friendly unsupported message appears | Not started |
| QA-010 | Refresh app | App returns to clean ready state | Not started |
| QA-011 | Rotate device | Layout remains usable | Not started |
| QA-012 | Open in desktop browser | No critical visual breakage | Not started |
| QA-013 | Lighthouse run | Performance/accessibility issues reviewed | Not started |
| QA-014 | Privacy check | No unnecessary data collection/tracking | Not started |

## Evidence required

Before release, collect:

- Deployed app URL
- iPhone Safari screenshot
- iPhone Home Screen icon screenshot
- Screenshot/video showing Open ChatGPT working
- List of known bugs/limitations

## Automated checks — recommended

| Check | Tool | Requirement |
|---|---|---|
| Type check | TypeScript | No blocking TS errors |
| Lint | ESLint if configured | No major lint failures |
| Build | App build command | Production build passes |
| Browser smoke test | Playwright optional | Homepage loads and button exists |
| Lighthouse | Chrome Lighthouse | Performance/accessibility reviewed |

## QA bug format

Use this format:

```md
### BUG-001 — Short title

- Environment:
- Steps to reproduce:
- Expected:
- Actual:
- Severity: P0/P1/P2
- Screenshot/video:
- Owner:
- Status:
```

## Severity scale

| Severity | Meaning | Release impact |
|---|---|---|
| P0 | Blocks core flow | Cannot release |
| P1 | Major UX issue | Fix before release if possible |
| P2 | Minor polish | Can ship with known issue |

## Release blocker list

Any of these block v0.1:

- Home-screen icon does not open app.
- App does not load on iPhone Safari.
- Open ChatGPT button fails.
- Text command fails.
- App asks for unnecessary permissions.
- UI is unusable on iPhone portrait.
