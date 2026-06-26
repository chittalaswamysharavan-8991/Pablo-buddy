# 09 — Source Notes: Official References Used

**Date checked:** 2026-06-27

These official sources informed platform and quality decisions for Pablo Buddy v0.1.

## React + Vite

- Source: React docs — Build a React app from scratch
- URL: https://react.dev/learn/build-a-react-app-from-scratch
- Relevance: React recommends using a build tool such as Vite, Parcel, or Rsbuild for packaging, local development, and production builds.

- Source: Vite docs — Getting Started
- URL: https://vite.dev/guide/
- Relevance: Confirms Vite provides sensible defaults, dev server, and production build output for frontend apps.

- Source: Vite docs — Static Deploy
- URL: https://vite.dev/guide/static-deploy
- Relevance: Confirms Vite apps can be deployed as static sites after `npm run build`.

## Vercel

- Source: Vercel docs — Vite on Vercel
- URL: https://vercel.com/docs/frameworks/frontend/vite
- Relevance: Confirms Vercel supports Vite deployments and Git-connected preview workflows.

- Source: Vercel docs — Deployments
- URL: https://vercel.com/docs/deployments
- Relevance: Confirms CLI and Git-connected deployment workflows.

## Netlify

- Source: Netlify docs — Deploy overview
- URL: https://docs.netlify.com/deploy/deploy-overview/
- Relevance: Confirms Git/branch deployment workflows and deploy contexts.

## Web App Manifest

- Source: MDN Web App Manifest
- URL: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest
- Relevance: Defines web app manifest metadata such as app name, icons, theme color, and start URL.

- Source: MDN Web App Manifest Icons
- URL: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons
- Relevance: Confirms the manifest `icons` member defines icon image resources for representing the web app.

- Source: Apple Developer — Configuring Web Applications
- URL: https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html
- Relevance: Confirms iOS Home Screen web app meta tags such as `apple-mobile-web-app-capable` and Apple touch icons.

## Lighthouse

- Source: Chrome for Developers — Lighthouse overview
- URL: https://developer.chrome.com/docs/lighthouse/overview
- Relevance: Lighthouse audits performance, accessibility, SEO, and other page quality areas.

## OWASP ASVS

- Source: OWASP Application Security Verification Standard
- URL: https://owasp.org/www-project-application-security-verification-standard/
- Relevance: Provides security verification requirements and secure development checklist concepts.

## Playwright

- Source: Playwright official site
- URL: https://playwright.dev/
- Relevance: Cross-browser testing across Chromium, Firefox, and WebKit if automated tests are added.

## Notes

This build pack intentionally avoids:

- Native iOS assumptions
- Voice/microphone assumptions
- OpenAI API integration assumptions
- Analytics/data collection assumptions

Those can be researched again when they enter a future milestone.
