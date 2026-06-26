# 01 — Architecture: Pablo Buddy v0.1

## Architecture summary

Pablo Buddy v0.1 is a **frontend-only mobile web / PWA-style app**.

```text
Browser / iPhone Home Screen
→ Static frontend app
→ Local command parser
→ Redirect/open ChatGPT web target
```

## Stack decision

| Layer | Choice | Reason |
|---|---|---|
| Frontend | React + Vite + TypeScript | Simple, lightweight static web/PWA build; deploys cleanly to Vercel/Netlify |
| Hosting | Vercel-first | Simple Git-based frontend deployment |
| Backup hosting | Netlify | Good static/frontend backup option |
| Routing | Single screen initially | v0.1 does not need complex routes |
| Backend | None | No storage or server logic needed |
| Auth | None | Personal launcher; login is scope creep |
| Database | None | No data persistence in v0.1 |
| Analytics | None | Avoid privacy/performance overhead |
| Mascot | Lightweight image/CSS/Lottie placeholder | Fast and mobile-friendly |

## Platform constraints

v0.1 must be built as a web app, not native.

```text
Do not use Expo Go as the required runtime.
Do not add Expo dependencies for v0.1 unless Sharva explicitly reopens the native-app path.
Do not create native iOS signing/build pipeline.
Do not require App Store installation.
Do not add microphone permissions.
```

## PWA-style requirements

The app should include:

- `manifest.json`
- App name: `Pablo Buddy`
- Short name: `Pablo`
- Start URL: `/`
- Display mode: `standalone` preferred
- Theme color
- Background color
- Icons: at least 192x192 and 512x512 PNG recommended
- Apple touch icon for iOS Home Screen behavior

## Build tool lock

For v0.1, the build tool is locked to **Vite with the React TypeScript template**.

```bash
npm create vite@latest pablo-buddy -- --template react-ts
cd pablo-buddy
npm install
npm run dev
npm run build
```

Do not switch to Expo Web, Next.js, React Native, or native iOS during v0.1. Those are backlog decisions.

## Styling engine

Use **Vanilla CSS** in `src/index.css`.

Do not add Tailwind, CSS frameworks, UI component libraries, Three.js, React Three Fiber, or heavy animation libraries unless Sharva explicitly changes the scope.

## Suggested project structure

```text
pablo-buddy/
  docs/
  prompts/
  index.html
  package.json
  vite.config.ts
  tsconfig.json
  public/
    manifest.json
    icons/
      icon-192.png
      icon-512.png
      apple-touch-icon.png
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
  README.md
```

## Core components

| Component | Responsibility |
|---|---|
| `HomeScreen.tsx` | Main layout and state orchestration |
| `PabloBuddy.tsx` | Mascot visual and status states |
| `OpenChatGPTButton.tsx` | Primary CTA |
| `CommandBox.tsx` | Handles typed command |
| `openChatGPT.ts` | Central redirect/open logic |

## Open ChatGPT strategy

Primary target:

```text
https://chatgpt.com
```

Why: web target is more reliable for v0.1 than relying on native app deep links.

Recommended behavior:

1. Show status: `Opening ChatGPT...`
2. Trigger navigation to `https://chatgpt.com`
3. Keep code centralized in `openChatGPT.ts`

## Example redirect utility

```ts
const CHATGPT_URL = 'https://chatgpt.com';

export function openChatGPT() {
  window.location.href = CHATGPT_URL;
}
```

## Command parser rules

Supported commands in v0.1:

| Command | Action |
|---|---|
| `open chatgpt` | Open ChatGPT |
| `chatgpt` | Open ChatGPT |
| `open gpt` | Open ChatGPT |

Unsupported commands should show a friendly message:

```text
I only know how to open ChatGPT in v0.1 😄
```

## Security/privacy architecture

v0.1 collects no data.

- No login.
- No cookies required.
- No analytics.
- No command history storage.
- No microphone.
- No API keys in frontend.
- No OpenAI API call in v0.1.

## Build commands — expected shape

Locked Vite commands:

```bash
npm install
npm run dev
npm run build
```

Expected Vercel settings:

```text
Framework preset: Vite
Build command: npm run build
Output directory: dist
Install command: npm install
```

## Deployment expectation

Vercel-first:

```text
GitHub repo connected to Vercel
→ Auto build on push
→ Preview URL generated
→ Production deploy after QA
```

## Architecture decision record

| Decision | Status | Reason |
|---|---|---|
| Web/PWA-style first | Locked | Fastest path to iPhone Home Screen MVP |
| Native iOS later | Backlog | Avoids signing/build friction |
| Voice later | Backlog | Avoids microphone and browser compatibility delays |
| Backend later | Backlog | No v0.1 need |
| Real 3D later | Backlog | Avoids performance and asset bottleneck |
