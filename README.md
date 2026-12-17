# Bagus Surya Mahendra · Portfolio

A bilingual portfolio for Bagus Surya Mahendra. English is at `/`, Japanese is at `/ja/`, and each version includes case studies for Ravenfiles, Ravenlink, RavenCard, and PastiFIX.

## Local preview

```sh
npm ci
npm run dev
```

`npm run check` checks the Astro project and runs Ultracite. `npm run build` writes the static site to `dist/`.

The shared text lives in `src/content.ts`, and the per-project case copy and previews live in `src/project-cases.ts`. The profile image is an optimized, metadata-free copy of the supplied portrait. Ravenfiles uses desktop and mobile captures of the live toolkit; Ravenlink, RavenCard, and PastiFIX use captures of their public pages.

## Publish to GitHub Pages

Publishing is manual so changes can be reviewed before they go live. This public repository is named `xzhrael.github.io`, so GitHub Pages serves the site at `https://xzhrael.github.io/` with GitHub Actions as the Pages source: run the **GitHub Pages** workflow from the Actions tab, or dispatch it after pushing. The workflow builds for the root path and deploys `dist/` to GitHub Pages.

The published portfolio includes the supplied public contact links and email. It does not contain the CV PDF or phone number.
