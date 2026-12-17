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

Publishing is manual so the private preview can be reviewed first. The Pages workflow uses the repository name as the deployment subpath. For this private repository, enable GitHub Actions as the Pages source if the account plan supports private repository publishing, then run the **GitHub Pages** workflow.

If the plan requires a public repository for Pages, keep this repository private. Build with `PAGES_BASE` set to the public deployment repository’s subpath and publish only the contents of `dist/` from that repository.

The published portfolio includes the supplied public contact links and email. It does not contain the CV PDF or phone number.
