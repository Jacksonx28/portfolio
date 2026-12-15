# The Living Edition

This enhancement preserves all original pages, assets, fonts, colors, reader settings and the Printing Room. It adds a CSS 3D strip-mesh newspaper model, optional cross-document page transitions, a screening room with click-to-load original YouTube embeds, live project scene iframes with external fallbacks, and a dedicated static hackathon desk.

## Media sources

- Caparra — https://www.youtube.com/watch?v=ph_NcXyQj5Q (author's launch thread, https://x.com/kingjackson_eth/status/2132377551444291979).
- DownProof — https://www.youtube.com/watch?v=zHxGZ7kH4DI (author's announcement, https://x.com/kingjackson_eth/status/2127374034484543797).
- Sentenza animation post — https://x.com/kingjackson_eth/status/2130261523104948640; actual live scene at https://sentenza-gray.vercel.app/.
- BackNext walkthrough post — https://x.com/kingjackson_eth/status/2120908940728803805.
- British Pathé, Lagos Elections (1950) — https://www.youtube.com/watch?v=jeK4QWuwbPE. Original historical archive link for 1960 retained.

No video has been downloaded or rehosted. Player availability and cross-origin embedding depend on providers. If a frame is blocked, use the adjacent original link.

## Adding hackathon work

Publish the project using its own repository's existing GitHub Pages or Vercel setup, set the repository homepage to the deployed HTTPS URL, then add the GitHub topic `portfolio-hackathon`. Refresh the hackathon desk to discover it. Curated entries are present even offline, and new tagged entries are discovered with GitHub's public REST API on request. Do not use portfolio hosting for server-side project secrets.

## Test locally

Serve the repository root using `python3 -m http.server 8000`, then open `http://localhost:8000/`. Check keyboard navigation, fold slider and drag, reduced-motion preferences, dark theme, media close/unload, search and ecosystem filtering, narrow screen layout, and GitHub API failure fallback. The media and live project sources need an internet connection. No build or external dependency installation is needed.
