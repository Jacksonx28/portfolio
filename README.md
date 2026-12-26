# Israel Jackson — Portfolio

Israel Jackson’s portfolio brings together his frontend work, hackathon builds and technical writing.

React 19, Vite, TypeScript, Tailwind CSS 4, Motion 12, shadcn/ui patterns with Radix Dialog, and Lucide icons.

## Develop

```sh
npm ci
npm run dev
```

## Build and publish

```sh
npm run build
```

The source is in `app/`. Vite builds to `dist/`. The build script also copies the compiled site into the repository root to preserve the existing GitHub Pages **main / root** publishing setup, plus the Cloudflare static-assets deployment. Commit source and generated files together. No hosting settings changes are required.

`portfolio.html`, `writing.html`, and `notices.html` remain available and lead to their corresponding sections. Keep the CV and portrait in `public/`. The deployed CV is `israel-jackson-cv.pdf`.

## Add a product or hackathon

Edit **`app/src/data/projects.ts`**. Add the name, description, live URL, public repository slug, status, technologies, problem, and approach. Put a current screenshot in `public/previews/` as WebP, and reference its filename without the extension in `image`.

The gallery shows the first six products by default. Their order is Caparra, Sentenza, Community Pulse, SupplyNaira, Cuota and NANDorRefund. Use the More projects button to reveal additional entries. To put work in the Hackathons filter and the dedicated hackathon section, start its tag with `Hackathon`.

## Design and interactions

- Edit the palette and fonts in `app/src/styles.css`. The site bundles Latin WOFF2 files. Their licenses are in `public/font-licenses.txt`.
- The glass navigation, Lagos clock and intro live in `app/src/components/intro.tsx`. The smiling computer and its pointer tracking live in `computer.tsx`. Visitors can click the computer or the Product lab link to try three simplified demos. They use example amounts and never move funds.
- `gallery.tsx` controls the filters, search, responsive project previews and previous/next controls. The diagonal arrows lead to the live apps. Preview images and names open project details.
- Press Ctrl+K or Cmd+K for quick navigation, Tab to move through links, Enter to activate the highlighted item and Escape to dismiss a dialog. The site respects reduced-motion preferences.
- The Stack section includes a code panel with profile, product and contact views. The GitHub section uses a public repository count with a fallback when the API is unavailable.
