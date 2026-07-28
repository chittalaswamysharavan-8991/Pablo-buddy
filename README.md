# Pablo Pulse V0.2 — Capture Integrity Slice

Pablo Pulse is an iPhone-first SharvaOS capture prototype. V0.2 adds explicit classification and destination selection plus one canonical write path.

## Supported capture types

Task, Note, Decision, Daily Log, Idea, Evidence, and Project Update.

## Honest destinations

- **SharvaOS Inbox · Connected** — writes to the existing canonical live Supabase owner for the SharvaOS Live Control Room. The app marks success only after write and read-back values match.
- **Local Draft · This device** — changes no canonical system.

## Integrity behavior

- Low-confidence classification requires explicit user selection.
- Drafts persist locally.
- Connected saves move through Pending, Verified, or Failed.
- Retry reuses the same client capture ID for idempotency.
- The private capture key is installed through a URL fragment or entered on-device. It is never committed to GitHub or sent to Vercel.

## Deliberate boundary

V0.2 writes to the canonical SharvaOS Inbox for triage. It does not directly mutate Notion Water, Tasks, Daily Operations, BuildOS, or other final domain owners.
