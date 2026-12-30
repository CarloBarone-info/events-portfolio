# Carlo Barone — Events portfolio

A separate React and TypeScript portfolio focused on event planning, project coordination, and organizational leadership. Content comes from the events page and event CVs in [website](https://github.com/CarloBarone-info/website). That repository is unchanged.

## Content and visual direction

- NATOM festival as the flagship case study, including the reported financial outcome, committee roles and six participating orchestras.
- Concerts, QORK, Kårsdraget's tour and STORK; selected leadership roles plus an expandable association timeline and examples of external booking coordination.
- Event-specific CVs in English and Swedish, original portrait with attribution, existing public contact links.
- A warm editorial event-program identity: deep plum, cream, apricot, colored project panels, serif display typography and simple CSS motifs. No fictional event photos.
- Mobile-responsive, accessible anchor navigation, download links, reduced-motion support, and no backend or tracking.

Edit the event records, leadership roles, contact details, and CV filenames in `src/content.ts`. Main page components are in `src/App.tsx` and styles in `src/styles.css`. The PDFs and portrait live in `public/` so this site does not depend on the original site's assets at runtime. The CVs are copied as published and retain their original portfolio reference; update the PDFs later if desired.

## Visual identity

The circular illustrated portrait is the shared Carlo Barone brand mark, used as the browser favicon and visible in the site header. The silhouette is identical to the design and engineering portfolio; only the colours change.

- **Events & coordination:** deep plum (`#24202C`) on apricot (`#F3A681`), drawn from this site's ink and accent tokens. The warm contrast is intended to feel welcoming and editorial, in keeping with the cultural event-program identity.
- **Design & engineering:** the same portrait uses deep blue on golden yellow.

Use `public/favicon.svg` as the single source for both appearances. The broader cream, plum and event-panel palette remains unchanged.

## Development

Requires Node.js 20.19+ or 22.12+ (LTS recommended).

```sh
npm ci
npm run dev
npm run test
npm run build
npm run preview
```

## Deployment

The production output is `dist/`. Vite uses a relative base so it works at the root of a domain or under the GitHub Pages project path. For GitHub Pages, set **Settings → Pages → Build and deployment → Source → GitHub Actions**. New commits and merged pull requests on `main` automatically test, build and publish through the **Portfolio CI and deploy** workflow. Pull requests validate the application without publishing. To redeploy manually, run the same workflow on `main` from the Actions tab. The intended URL is https://carlobarone-info.github.io/events-portfolio/ (once Pages is enabled). No custom domain is configured.

The original frontend/UX site remains independent.
