# Jackson — Portfolio

[serjackson.xyz](https://serjackson.xyz) showcases my product design, full-stack engineering and technical writing from Lagos, Nigeria.

## Run locally

Use Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

The app uses React 19, TypeScript, Vite, Tailwind CSS 4, Motion, shadcn/ui components with Radix Dialog and Lucide icons.

## Add a project

Edit the `projects` array in **`app/src/data/projects.ts`**. Copy a similar entry and give it a unique, stable `id`. This also gives the project a direct link such as [#project-payoutlatch](https://serjackson.xyz/#project-payoutlatch).

- Write a one-sentence description. The detail view shows the problem, solution, role, year, status and tools.
- Put a WebP screenshot in `public/previews/`. Use its filename without the extension for `image`. Set `url` to the live site and `repo` to the name of a public Jacksonx28 repository. Leave unavailable fields out.
- Set `featured: true` to appear on the homepage. The order follows the array. The current six are Caparra, Sentenza, Community Pulse, SupplyNaira, Cuota and NANDorRefund.
- Set `hackathon` to a number to control the order under [Hackathons](https://serjackson.xyz/#hackathons). PayoutLatch and BackNext come first. Set `client: true` for [Clients](https://serjackson.xyz/#clients). Projects can belong to more than one group.
- All projects appear in [All](https://serjackson.xyz/#all-builds). The grid shows six at a time. The list shows all results. Search covers project names, topics, status, descriptions and tools.

## Motion

The Motion section at `#motion` lives in `app/src/components/motion-work.tsx`. Spendin and Neona lead the grid, followed by Prest, MoonPay and Gemini. Each cover uses a static WebP and two sizes of a 9-column, 8-row sprite sheet in `app/src/components/reels/`. Frames run left to right, then top to bottom. Visitors with reduced motion or data saving enabled get the still images and can play films on request.

The player and scroll view share the same files in `public/motion/`. Use H.264 MP4 with fast start, stereo AAC, 60 fps and short keyframe intervals for responsive seeking. Update the film list and cover colors when adding a new study. Set the optional `ratio` field for films other than 1600 × 862 so the scroll position stays stable as the video loads. The build copies these files into `motion/` for static hosting.

## Other updates

- Add published Medium posts and X threads at the top of `articles` in the same data file. Use the canonical article URL. An optional `product` matching the project name adds the article to its detail view. The Share and Save controls live in `app/src/components/writing.tsx`. Bookmarks use the visitor’s browser storage.
- Update the intro and glass navigation in `app/src/components/intro.tsx`. Work history, toolkit and contact are in `app/src/App.tsx`. The toolkit requests the public repository count from GitHub when opened.
- Change colors and fonts in `app/src/styles.css`. The theme switch defaults to light and remembers the visitor’s last choice. Night colors and the animated bridge scene are in `app/src/components/night.css`. The site bundles WOFF2 files with licenses in `public/font-licenses.txt`. Replace the portrait, CV, favicon and social preview in `public/`.
- The interactive computer, Lagos illustration and three demos live in `computer.tsx`, `lagoon.tsx` and `product-lab.tsx` under `app/src/components/`. The demos use example amounts and never move funds.
- Press Ctrl+K or Cmd+K to find sections or projects. Tab through results, Enter to open, Escape to close. The site respects reduced motion preferences.

## Build and publish

```sh
npm run check
npm run build
npm run preview
```

The build writes to `dist/` and copies the compiled site to the repository root for GitHub Pages and Cloudflare static hosting. Commit source and generated files together. Keep the root `CNAME` for the custom domain. The existing `portfolio.html`, `writing.html` and `notices.html` addresses open Projects, Writing and Contact respectively.
