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

## Configure Turnstile

Create a Turnstile widget in Cloudflare and allow the hostnames `localhost`,
`mychristmasjournal.com`, and `www.mychristmasjournal.com`. The Worker checks
that the verified token hostname matches the request origin and that its action
is `private_note`.

Add the widget's secret key to this Worker as a **Secret** named
`TURNSTILE_SECRET_KEY`. Keep it out of the repository. A missing secret causes
the Worker to reject submissions. Server-side Siteverify validation is
required; the browser widget alone does not protect the form.

## Connect the local preview

At the repository root, create `.env.local` (it is gitignored) and set:

```text
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT=https://journal-contact-form.randall-bayne.workers.dev
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-public-site-key
```

Restart `npm run dev` after changing the environment file. The private-note
page remains a development-only route and is not included in the static export.

The private-note page remains a development-only route and is not included in
the static export. Before making it public, configure endpoint rate limiting
and update the privacy statement to identify Brevo as an email processor.
