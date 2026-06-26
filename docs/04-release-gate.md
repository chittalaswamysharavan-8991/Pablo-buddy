# 04 — Release Gate: Pablo Buddy v0.1

## Release gate principle

v0.1 is only complete when the real device flow works.

```text
Tap icon → Pablo Buddy opens → Open ChatGPT → ChatGPT opens
```

## Required approvals

| Approval | Owner | Required? |
|---|---|---:|
| Product scope approval | Sharva | Yes |
| Architecture approval | Pablo | Yes |
| Code implementation complete | Codex | Yes |
| Review passed | AntiGravity | Yes |
| iPhone QA passed | QA Buddy / Sharva | Yes |
| Final release approval | Sharva | Yes |

## Release checklist

| Gate | Requirement | Status |
|---|---|---|
| RG-001 | `docs/00-prd.md` approved | Not started |
| RG-002 | App deploy URL available | Not started |
| RG-003 | iPhone Safari app loads | Not started |
| RG-004 | Add to Home Screen works | Not started |
| RG-005 | Home-screen icon opens app | Not started |
| RG-006 | `Open ChatGPT` button works | Not started |
| RG-007 | `open chatgpt` text command works | Not started |
| RG-008 | No login/backend/tracking added | Not started |
| RG-009 | Known bugs documented | Not started |
| RG-010 | Sharva approves v0.1 | Not started |

## Required proof package

The release report must include:

1. Final deployed URL
2. Git commit/hash or build identifier
3. iPhone Safari screenshot
4. iPhone Home Screen screenshot
5. Open ChatGPT proof screenshot/video
6. Pass/fail QA table
7. Known issues
8. Decision: `Release`, `Fix first`, or `Hold`

## Definition of done

Pablo Buddy v0.1 is done when:

- It works from the iPhone Home Screen.
- It opens ChatGPT.
- It matches the PRD.
- No unauthorized v0.1 scope expansion happened.
- Sharva approves it.

## Definition of not done

It is not done if:

- It only works on desktop.
- It requires Expo Go.
- It requires a native iOS build.
- It requires login.
- It asks for microphone permissions.
- It fails the iPhone Home Screen test.

## Release decision template

```md
# Pablo Buddy v0.1 Release Decision

- Date:
- Deployed URL:
- Build/commit:
- iPhone tested: Yes/No
- Home Screen tested: Yes/No
- Open ChatGPT tested: Yes/No
- Known issues:
- Decision: Release / Fix first / Hold
- Approved by Sharva: Yes/No
```
