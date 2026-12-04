# Richard Trinh — a record of attempts

Personal archive at https://www.richardtrinh.dev/. Built with Next.js, TypeScript, and Tailwind. No database, authentication, or CMS.

## Development

```sh
npm install
npm run dev
npm run build
npm start
```

To check a running production server, run `ARCHIVE_BASE_URL=http://localhost:3000 npm run test:archive`. This verifies approved content, metadata, social-image generation, and production setup restrictions.

## Editing the archive

Following `.agent/persona/SKILL.md`, public content lives in the page components:

- `src/app/page.tsx`: introduction, current-project teasers, past-project summaries.
- `src/app/projects/koetalk/page.tsx` and `src/app/projects/senbetsu/page.tsx`: approved project histories and page metadata.
- `src/components/archive.tsx`: shared layout, lifecycle and business-outcome types.
- `src/app/globals.css`: paper, ink, olive, typography, and responsive layout.
- `src/app/layout.tsx` and `src/app/opengraph-image.tsx`: shared metadata and social preview.

Current teasers contain only approved names, confirmed lifecycle statuses, and one-line descriptions. Lifecycle (Building, Live, Paused, Closed, Sold) is independent of business outcome. Closed does not establish whether a website is online. Verify old domains before adding links. Do not infer dates or revenue; unknown, undisclosed, and zero are different. Revenue is currently omitted.

Never add private project references, implementation notes, or unannounced plans to the repository, assets, metadata, or browser bundles. Only approved public content belongs here. The legacy setup screen and its file/configuration APIs are disabled in production.

The pre-archive engineering portfolio is preserved separately in `~/dev/old-portfolio` and the private GitHub repository `rtrin/old-portfolio`. Engineering and school projects are not classified as failed businesses.
