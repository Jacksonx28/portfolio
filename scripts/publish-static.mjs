// Keep the existing GitHub Pages (main/root) deployment working without a settings change.
import { cp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
await rm("assets/site", { recursive: true, force: true });
await cp("dist", ".", { recursive: true });
const html = await readFile("dist/index.html", "utf8");
for (const alias of ["portfolio.html", "writing.html", "notices.html"]) {
  await writeFile(alias, html);
  await writeFile(`dist/${alias}`, html);
}
await writeFile(".nojekyll", "");
await writeFile("dist/.nojekyll", "");
await mkdir(".openai", { recursive: true });
await writeFile(
  ".openai/hosting.json",
  JSON.stringify({ static: { directory: "dist" } }),
);
