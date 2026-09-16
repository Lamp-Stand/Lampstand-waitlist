import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const stubPath = fileURLToPath(new URL("./framer-motion-stub.jsx", import.meta.url));
const distIndexPath = fileURLToPath(new URL("../dist/index.html", import.meta.url));

export function prerender() {
  return {
    name: "lampstand-prerender",
    apply: "build",
    async closeBundle() {
      const server = await createServer({
        configFile: false,
        root: projectRoot,
        appType: "custom",
        logLevel: "error",
        server: { middlewareMode: true },
        resolve: {
          alias: [{ find: "framer-motion", replacement: stubPath }],
        },
      });
      try {
        const { render } = await server.ssrLoadModule("/src/prerender-entry.jsx");
        const markup = render();
        const document = fs.readFileSync(distIndexPath, "utf8");
        const injected = document.replace(
          '<div id="root"></div>',
          `<div id="root">${markup}</div>`
        );
        if (injected === document) {
          throw new Error('prerender: <div id="root"></div> not found in dist/index.html');
        }
        fs.writeFileSync(distIndexPath, injected);
        console.log(`prerender: injected ${markup.length} chars of markup into dist/index.html`);
      } finally {
        await server.close();
      }
    },
  };
}
