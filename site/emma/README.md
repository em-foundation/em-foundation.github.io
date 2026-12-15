# EM•MA visitor invitation — local development prototype

**Work only on the `dev` branch** of `em-foundation/em-foundation.github.io`.

## Files

- `index.html` — compact, two-section invitation page using the shared EM•Bite article frame.
- `emma.css` — small set of form and invitation-specific styles; typography, width, frame, colors, and responsive scaling come from `../article.css`.
- `emma.js` — LinkedIn URL validation, local visitor registry, visitor-ID creation, and Chatling launch.
- `README.md` — this workflow and limitations.

The page uses the larger full EM Foundation logo above the title. All EM•MA-specific code and state logic remains inside this folder.

## Local development

Open `site/emma/index.html` directly in a desktop browser. No build step, package manager, server, or external JavaScript library is required.

The page follows the established EM•Bite layout: a 420px article frame, shared typography and responsive mobile scaling, with two short sections: **Meet EM•MA** and **Let's get started**. The masthead uses the larger Foundation logo above a single-line title. The first panel introduces the Foundation, its mission, and both initiatives. The second invites visitors to ten rounds of Q&A; the button launches EM•MA. The LinkedIn disclosure sits below the button in small print.

## Editorial baseline — December 15, 2026

Founder approved the local rendered mockup. Retain the larger Foundation logo, single-line **Ten rounds with EM•MA** masthead, and two short sections:

- **Meet EM•MA** / **Tiny Code for Tiny Chips** — nonprofit identity, mission, EM•Script, and the EM•porium.
- **Let's get started** / **Ten rounds of Q&A. 🍻** — one sentence explaining the greeting and ten conversational exchanges, LinkedIn profile URL, and **Meet EM•MA** launch button.

The discreet blue LinkedIn mark and **Find yours ↗** link open `https://www.linkedin.com/in/me/` in a separate tab. Founder confirmed desktop redirect to the personal profile; mobile browser/app behavior remains unverified. The logo and sole footer link point to `https://www.openem.org/`. The button's middle dot uses dark text for contrast. Fine print describes the local-only registry and possible conversation review by The EM Foundation team.

Editorial approval does not authorize deployment. Preserve the approved presentation while implementing the private registry and revising the disclosure to match actual production data handling. The agent must label each conversational response `ROUND 1 OF 10` through `ROUND 10 OF 10`, excluding its initial greeting; agent configuration and end-to-end round verification belong to the EM•MA AI Assistance L2.

The form:
1. Accepts a public LinkedIn profile URL of the form `https://www.linkedin.com/in/<slug>/`.
2. Normalizes the URL.
3. Creates or reuses a random opaque visitor ID in this browser's localStorage.
4. Records first/last visit timestamps and visit count in that browser.
5. Opens the existing Chatling share page in a new tab with `?visitor=<opaque-id>`.

The compact page does not display the visitor ID or visit count. It shows a short launch status and provides an **Open EM•MA** fallback link if the browser blocks the new tab.

Chatling has already been observed to retain a test query parameter in its recorded Page field. Repeat the test with the ID generated here and confirm the actual conversation record.

## Important prototype limitation

This is a **local-only functional prototype**, not the central pilot registration service:
- The LinkedIn URL and visitor registry remain in the local browser's localStorage. The page copy explains that the URL stays in this browser and supports repeat-visit recognition.
- They are not transmitted to OpenEM.org or stored in a private central registry.
- A different browser/device will create a different local record.
- Clearing browser storage loses the local mapping.
- LocalStorage behavior for `file://` pages can vary by browser. If it is unavailable, test using a simple local static server or the dev preview; do not mistake that for a backend failure.
- The visitor ID is opaque and is the only identity-related value passed to Chatling.

The future hosted pilot needs a private server-side registration endpoint and persistent private store. Do not put personal profile URLs, visitor records, credentials, or secrets in this public repository.

## Development / deployment discipline

- Develop and refine on `dev`.
- Pull `dev` locally, open `site/emma/index.html`, and test the complete Chatling launch.
- Push changes to `dev`; GitHub Pages does not publish this branch.
- Only after approval, merge `dev` into `main`. A push to `main` triggers the existing Pages deployment workflow.
- Do not deploy this prototype as a public registration service until the central backend, privacy handling, and end-to-end attribution are implemented and reviewed.

## Chatling target

`https://share.chatling.ai/s/AL9CNZPTE2z4XqJ`

Query parameter:

`visitor=<random opaque visitor ID>`
