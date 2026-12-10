# Kisukisu website

Landing page and the lite web version of Kisukisu. Built with Next.js 14, Tailwind CSS and Framer Motion,
exported as a static site — no server needed.

```bash
cd website
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

* `src/sections/` — one file per section (Header, Hero, AppTicker, ProductShowcase, Story, Features, ThemesPreview, MeetingGuide, UseCases, Download, FAQ, CallToAction, Footer).
* `src/lib/site.ts` — download links, story chapters, theme swatches, meeting-app steps and other content in one place.
* `public/app/index.html` — the web version (plain HTML/JS, saved only in the visitor's browser).
* `public/img/` — app screenshots and the mascot.

Deployed to **Cloudflare Pages** at **`https://kisukisu.pages.dev`** (build command: `cd website && npm ci && npm run build`, output directory: `website/out`). Also compatible with `.github/workflows/pages.yml` if mirroring to GitHub Pages.
Fonts: Schibsted Grotesk, Atkinson Hyperlegible and Noto Sans Tamil (SIL Open Font Licence, see `public/fonts/`).
Layout and section structure were inspired by [harshxraj/saas-landing-nextjs](https://github.com/harshxraj/saas-landing-nextjs); the code, copy and images here are original.
