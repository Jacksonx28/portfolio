# Israel Jackson — Portfolio

A product-focused portfolio for Israel Jackson: frontend engineer, technical writer, and Lagos-based builder.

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

The first six entries are featured products. Keep the requested order: Caparra, Sentenza, Community Pulse, SupplyNaira, Cuota, NANDorRefund. Hackathon entries use a `tag` starting with `Hackathon`. They appear in the explorer's Hackathons filter and in the dedicated build-lab section. The featured limit and labels can be changed in `main.tsx` when expanding the collection.

The product lab in `app/src/components/product-lab.tsx` is an illustrative interface demonstration, not a protocol simulation. It never connects wallets or sends transactions.

## Content and accessibility

- Profile, experience, contact links, and CV come from Israel's supplied portfolio.
- Product previews are screenshots of the actual public apps; testnet/devnet/demo statuses are explicit.
- GitHub public repository count updates from the unauthenticated public API with a dated fallback.
- Testimonials, client quotes, GitHub stars and contribution counts are not invented.
- Dialogs support keyboard focus, Escape and focus restoration. Featured-product tabs support arrow keys, Home and End. Motion respects reduced-motion preferences.
- CV download, email links, copy email, mobile navigation, command palette (Ctrl/Cmd K), project filters/search, and product-lab states are functional.
