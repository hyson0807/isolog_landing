// Runs after `next build`. Sends the deployment id (next.config.ts) with every
// response. Without it the router thinks the server runs another version and
// reloads the whole page on each link.
import { appendFile, readFile } from "node:fs/promises";

const id = (await readFile("out/index.html", "utf8")).match(/data-dpl-id="([^"]+)"/)?.[1];
if (!id) throw new Error("data-dpl-id not found in out/index.html");
await appendFile("out/_headers", `\n/*\n  x-nextjs-deployment-id: ${id}\n`);
console.log(`Stamped deployment ${id}`);
