# EM•MA visitor invitation — backend integration pilot

**Work only on the `dev` branch** of `em-foundation/em-foundation.github.io`.

## Files

- `index.html` — compact, two-section invitation page using the shared EM•Bite article frame.
- `emma.css` — small set of form and invitation-specific styles; typography, width, frame, colors, and responsive scaling come from `../article.css`.
- `emma.js` — LinkedIn URL validation, HTTPS registration request, and Chatling launch.
- `chat.html` — embedded EMMA-2 inline chatbot, centered in a responsive 420px column.
- `chat-test.html` — isolated widget experiment; not a production entry point.
- `README.md` — this workflow and limitations.

The page uses the larger full EM Foundation logo above the title. All EM•MA-specific code and state logic remains inside this folder.

## Local development

Open `site/emma/index.html` directly in a desktop browser. No build step, package manager, server, or external JavaScript library is required.

The page follows the established EM•Bite layout: a 420px article frame, shared typography and responsive mobile scaling, with two short sections: **Meet EM•MA** and **Let's get started**. The masthead uses the larger Foundation logo above a single-line title. The first panel introduces the Foundation, its mission, and both initiatives. The second invites visitors to ten rounds of Q&A; the button launches EM•MA. The LinkedIn disclosure sits below the button in small print.

## Editorial baseline — December 15, 2026

Founder approved the local rendered mockup. Retain the larger Foundation logo, single-line **Ten rounds with EM•MA** masthead, and two short sections:

- **Meet EM•MA** / **Tiny Code for Tiny Chips** — nonprofit identity, mission, EM•Script, and the EM•porium.
- **Let's get started** / **Ten rounds of Q&A. 🍻** — one sentence explaining the greeting and ten conversational exchanges, LinkedIn profile URL, and **Meet EM•MA** launch button.

The discreet blue LinkedIn mark and **Find yours ↗** link open `https://www.linkedin.com/in/me/` in a separate tab. Founder confirmed desktop redirect to the personal profile; mobile browser/app behavior remains unverified. The logo and sole footer link point to `https://www.openem.org/`. The button's middle dot uses dark text for contrast. Fine print now describes private persistent registration and possible conversation review by The EM Foundation team.

Editorial approval does not authorize deployment. Preserve the approved presentation while implementing the private registry and revising the disclosure to match actual production data handling. The Builder must label each conversational response `ROUND 1 OF 10` through `ROUND 10 OF 10`, excluding its initial greeting; agent configuration and end-to-end round verification belong to the EM•MA AI Assistance L2.

The form validates and normalizes the profile URL, then POSTs it as JSON to the Cloudflare Worker at `https://emma-register.bob-57d.workers.dev/`. The Worker commits the private registry in `em-foundation/emma-data/visitors.json`, preserving a stable random visitor ID and incrementing the visit count. The response contains a Chatling URL with `?visitor=<opaque-id>.<visit-number>`. The browser validates the existing Worker response and transfers its opaque visitor/visit identifier to `chat.html?visitor=...` in the same tab. The embedded Builder chatbot (ID 1167117758) records the host page URL. The Worker response contract remains unchanged for now. No GitHub token or browser-local registry is needed.

## Qualification limits

The Worker passed command-line repeat-registration tests with a fictitious profile. The isolated inline widget test demonstrated a fresh greeting after refresh on a local file and captured the full localhost Page URL with a fictitious visitor query parameter in the dashboard. The integrated registration-to-widget path, HTTP repeat-session behavior, physical mobile behavior, concurrent updates, and abuse protection remain to be qualified. Refresh may create multiple conversations under one visit identifier; retain distinct Chatling conversation IDs when harvesting. Local file testing currently relies on the temporary CORS null origin allowance; localhost HTTP testing of registration requires adding `http://localhost:8080` to the Worker allowlist. Remove temporary origins before production. CORS is not authentication or abuse protection. Self-reported LinkedIn URLs do not authenticate identity. Do not put personal records or secrets in this public repository.

## Development / deployment discipline

- Develop and refine on `dev`.
- Pull `dev` locally, open `site/emma/index.html`, and test the complete Chatling launch.
- Push changes to `dev`; GitHub Pages does not publish this branch.
- Only after approval, merge `dev` into `main`. A push to `main` triggers the existing Pages deployment workflow.
- Do not deploy this prototype as a public registration service until browser integration, privacy handling, abuse protection, and end-to-end attribution are qualified.

## Chatling target

Embedded EMMA-2 chatbot ID `1167117758`. The original AI Agent share URL remains the validated registration response format pending Worker contract cleanup.

Query parameter:

`visitor=<random opaque visitor ID>.<visit-number>`
