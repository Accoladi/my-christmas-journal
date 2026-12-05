# Contact form Worker

This Worker accepts the private-note form and forwards it to Randall through
Brevo's transactional email API. It stores no message data.

## Deploy the Worker

From this directory, deploy with Wrangler:

```powershell
npx wrangler deploy
npx wrangler secret put BREVO_API_KEY
```

Paste the Brevo API key only into Wrangler's secret prompt. If you already added
the secret in the Cloudflare dashboard, confirm it is attached to this Worker
under **Settings → Variables and Secrets** instead of creating another key.

The endpoint will be:

```text
https://journal-contact-form.randall-bayne.workers.dev
```

## Connect the local preview

At the repository root, create `.env.local` (it is gitignored) and set:

```text
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://journal-contact-form.randall-bayne.workers.dev
```

Restart `npm run dev` after changing the environment file. The private-note
page remains a development-only route and is not included in the static export.

Before making the form public, add a Cloudflare Turnstile challenge with
server-side token validation and an endpoint rate limit. CORS origin checks are
not a substitute for bot protection. Update the form's privacy statement to
identify Brevo as an email processor before collecting real personal or prayer
request messages.
