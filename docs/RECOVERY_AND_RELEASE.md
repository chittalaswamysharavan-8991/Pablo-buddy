# Pablo Pulse — Recovery and Release Record

Date: 2026-07-29 (Asia/Kolkata)

## Recovered evidence

- Library artifact: `Pablo_Pulse_Prototype.zip`
- Library design image: `Pablo Pulse voice capture.png`
- Original prototype QA verdict: passed
- Original excluded scope: real microphone permission, speech recognition, persistence, backend calls, and external integrations

## Release changes

- Preserved the Calm Hearth visual direction and explicit confirmation flow.
- Added dependency-free production delivery to avoid package-registry coupling.
- Added progressive browser speech recognition with typed fallback.
- Added local-only persistence, recent history, and JSON export.
- Added iPhone home-screen metadata, icons, service worker, and safe-area layout.
- Added explicit UI and documentation language that no canonical SharvaOS sync exists.

## Verification gates

1. Source ZIP materialized successfully from Library.
2. Static JavaScript and service-worker syntax checked with Node.
3. GitHub branch content read back after commit.
4. Vercel build/deployment inspected.
5. Live page fetched and visually checked when connector access permits.

## Original archive identity

- Library file: `Pablo_Pulse_Prototype.zip`
- Size: 1566387 bytes
- SHA-256: `074136709ab136e4231d052d567ea297a5238d01f15fd5c947eb7c4e6ef9e9a9`
- The archive remains preserved in ChatGPT Library; production files are committed separately for deployment.
