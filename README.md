# My Christmas Journal

Randall Bayne's personal Christmas journal and storytelling website.

## Stack

- Next.js 16 with App Router
- TypeScript with strict type checking
- Tailwind CSS 4
- ESLint
- npm
- `next/font` with Inter and Libre Baskerville

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## GitHub Pages deployment

The site is published from the `master` branch by the **Deploy to GitHub Pages** workflow. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. After the workflow completes, the project site is available at:

https://accoladi.github.io/my-christmas-journal/

The site uses a static export, so features that require a running Next.js server are not available on GitHub Pages.
