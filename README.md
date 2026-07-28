# Pablo Pulse

Recovered from Sharva's ChatGPT Library and prepared for iPhone use on 29 July 2026.

## Live release capability

- Voice transcription when the browser exposes the Web Speech API, with typed fallback
- Interpretation into Health, Task, Project, or Status
- Explicit confirmation before save
- Local browser/device persistence for the 50 most recent captures
- Recent-capture review and JSON backup export
- Installable iPhone PWA with offline app-shell support

## Trust boundary

This release does not write to Notion, ChatGPT, Apple Health, Calendar, Gmail, or any other canonical SharvaOS system. Data remains in the current browser's local storage unless Sharva exports it. Clearing site data removes the local records.

## Repository layout

- `public/` — dependency-free production app served by Vercel
- Original `Pablo_Pulse_Prototype.zip` — preserved in ChatGPT Library with its React/Vite source and QA evidence
- `docs/RECOVERY_AND_RELEASE.md` — evidence and deployment notes
