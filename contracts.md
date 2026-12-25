# API Contracts — Wilson Dsouza Portfolio

This is a static single-page site: there is no backend of its own. Content is bundled with the frontend and contact messages go directly from the browser to Web3Forms.

## CV content (static frontend data)
- `frontend/src/data/content.js`: canonical CV record (`profileData`, facts + English source text) and per-locale overrides for `es`/`ca`, exposed through `certifications(locale)`, `education(locale)` and `experience(locale)`.
- `frontend/src/data/locales.js`: locale registry (canonical paths, aliases, labels, flags and SEO metadata).

## Contact form (browser → Web3Forms)
The frontend sends contact messages directly from the browser to Web3Forms; no server-side component is in the request path.

- Module: `frontend/src/lib/contact.js` (`submitContact`, `validateContactForm`, `CONTACT_LIMITS`, `CONTACT_REQUEST_TIMEOUT_MS`).
- Provider adapter: `frontend/src/lib/web3forms.js` (`web3FormsTransport`, `buildWeb3FormsPayload`, `WEB3FORMS_ENDPOINT`, `WEB3FORMS_ACCESS_KEY`).

### Validation and honeypot
- `name` is trimmed and must be 2–80 characters with no control characters.
- `message` is trimmed and must be 10–2000 characters; `\n`, `\r` and `\t` are allowed, other control characters are rejected.
- Invalid submissions return field error keys (`contact.validationName`, `contact.validationMessage`) and never call the provider.
- If the hidden `botcheck` honeypot is checked, the submission resolves as success without calling the provider.

### Request
`POST https://api.web3forms.com/submit` with `Content-Type: application/json`:

```json
{
  "access_key": "<REACT_APP_WEB3FORMS_ACCESS_KEY>",
  "name": "string",
  "message": "string",
  "from_name": "Portfolio Contact Form",
  "subject": "Portfolio Contact: <name without line breaks>",
  "botcheck": ""
}
```

- `REACT_APP_WEB3FORMS_ACCESS_KEY` may override the bundled access key.
- Success requires an HTTP 2xx response whose JSON body has `"success": true`; anything else (HTTP error, invalid JSON, network failure) rejects and the UI shows the error message.
- Timeout: 12 seconds (`CONTACT_REQUEST_TIMEOUT_MS`). On timeout the request is aborted via `AbortSignal` and the UI shows the error message.
