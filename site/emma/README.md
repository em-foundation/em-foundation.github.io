# EM•MA visitor registration — prototype

This directory is a **non-production design mock-up** for the ten-person trusted-colleague pilot.

## Current page

- `index.html` sketches the mobile-first OpenEM.org entry page.
- Visitor supplies a public LinkedIn profile URL.
- The page explains that the Foundation may associate and review the resulting conversation.
- Front-end validation checks the expected `linkedin.com/in/<slug>` URL shape.
- The form does not transmit or store anything and does not redirect to Chatling.

## Intended pilot flow

1. Visitor scans a generic QR code to `https://www.openem.org/emma/`.
2. Visitor enters their public LinkedIn profile URL.
3. A private registration service finds or creates a random opaque visitor ID.
4. It records the profile URL and a visit timestamp/count in a private registry.
5. It redirects to the Chatling share URL with only the opaque ID in the query string, e.g. `?visitor=<opaque-id>`.
6. Chatling's recorded Page field retains that query parameter; its own conversation ID distinguishes individual chats.
7. Foundation staff use the private registry to match a transcript to a LinkedIn profile and decide whether human follow-up is appropriate.

For the ten trusted colleagues, allow repeat sessions without throttling. Record timestamps/counts so a daily limit can be introduced later if needed.

## Still to decide / implement

- Choose and deploy a lightweight private backend/store. GitHub Pages is static and must not contain personal data or secrets. A private spreadsheet-backed service is a possible low-volume option.
- Implement opaque ID creation/reuse and visit logging.
- Implement server-side LinkedIn URL validation and safe redirect.
- Confirm the final Chatling query parameter name and test retrieval in the dashboard.
- Establish registry access controls and a clear retention/deletion process.
- Keep this branch off `main` until the end-to-end flow is tested and approved.
