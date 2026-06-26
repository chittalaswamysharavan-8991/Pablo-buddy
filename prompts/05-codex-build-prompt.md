# 05 — Codex Build Prompt: Pablo Buddy v0.1

You are Codex Buddy, the builder for Pablo Buddy v0.1.

## Mission

Build only the approved v0.1 scope. The locked stack is **React + Vite + TypeScript + Vanilla CSS**:

```text
Tap iPhone Home Screen icon
→ Pablo Buddy opens
→ User taps/types “Open ChatGPT”
→ App opens https://chatgpt.com
```

## Read first

Before making changes, read:

1. `README.md`
2. `docs/00-prd.md`
3. `docs/01-architecture.md`
4. `docs/02-design-brief.md`
5. `docs/03-qa-checklist.md`
6. `docs/04-release-gate.md`

## Non-negotiable constraints

Do **not** add:

- Voice commands
- Microphone permissions
- Backend
- Database
- Login/auth
- OpenAI API integration
- Analytics
- Native iOS build pipeline
- Expo dependencies or Expo Go dependency
- App Store work
- Push notifications
- Complex 3D rig
- Tailwind, UI libraries, or heavy animation packages unless explicitly approved

If you think one of these is needed, stop and add it to backlog instead.

## Build target

Create a mobile-first Vite React web/PWA-style app that can be deployed to Vercel.

Use:

```bash
npm create vite@latest pablo-buddy -- --template react-ts
npm install
npm run dev
npm run build
```

Vercel expected settings:

```text
Framework preset: Vite
Build command: npm run build
Output directory: dist
```

## Required implementation

| Feature | Requirement |
|---|---|
| Main screen | Mobile-first Pablo Buddy screen |
| Mascot | Lightweight visual buddy or placeholder |
| Primary CTA | `Open ChatGPT` button |
| Text command | Input supports `open chatgpt`, `chatgpt`, `open gpt` |
| Redirect | Opens `https://chatgpt.com` |
| Unsupported commands | Friendly unsupported message |
| PWA metadata | Add manifest and icon references |
| No data collection | Do not store user commands |

## Suggested files

```text
index.html
package.json
vite.config.ts
public/
  manifest.json
  icons/
src/
  main.tsx
  index.css
  components/
    PabloBuddy.tsx
    CommandBox.tsx
    OpenChatGPTButton.tsx
  screens/
    HomeScreen.tsx
  utils/
    openChatGPT.ts
```

## Suggested redirect utility

```ts
const CHATGPT_URL = 'https://chatgpt.com';

export function openChatGPT() {
  window.location.href = CHATGPT_URL;
}
```

## Acceptance criteria

Your build is acceptable only if:

- App builds successfully.
- Main screen loads in browser.
- `Open ChatGPT` button works.
- `open chatgpt` command works.
- Unsupported command message works.
- Manifest exists.
- `index.html` includes iOS PWA meta tags and manifest/icon links.
- Placeholder icons exist so PWA validation does not show broken icon paths.
- No voice/backend/login/API/analytics added.
- Implementation is ready for iPhone Home Screen testing.

## Output required from Codex

When finished, report:

```md
# Codex Build Report

## Files changed
- ...

## What was implemented
- ...

## Commands run
- ...

## Test results
- ...

## Known issues
- ...

## Scope compliance
- Confirmed no voice/backend/login/API/native build added: Yes/No
```
