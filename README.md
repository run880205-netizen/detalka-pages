# Detalka account pages

This repository contains the public account deletion page and privacy policy for the Detalka Android app. The pages are static HTML, CSS, and JavaScript and have no third-party runtime dependencies.

- `index.html` — account deletion and data requests.
- `privacy.html` — privacy policy.
- `config.js` — public request endpoint configuration; keep it empty until the server endpoint is deployed and verified.
- `INTEGRATION.md` — deployment gates and the server-side request flow.

The request form stays disabled while `deletionRequestUrl` is empty. It never reports a request received unless the endpoint confirms that the request was saved.

