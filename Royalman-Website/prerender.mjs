// Writes every page out as full HTML, so search engines and visitors get the text straight away.
import fs from "node:fs";
import path from "node:path";
import { render, paths } from "./dist-server/entry-server.js";

const shell = fs.readFileSync("dist/index.html", "utf8");
// The empty page, for addresses that have no page of their own.
fs.writeFileSync("dist/app.html", shell);

for (const url of paths) {
  const { html, helmet } = await render(url);
  // plain <title>: some scanners don't recognise one with attributes
  const title = helmet.title.toString().replace(/<title[^>]*>/, "<title>");
  const description = helmet.meta.toString();
  const plainTitle = title.replace(/<[^>]*>/g, "");
  const content = description.match(/content="([^"]*)"/)?.[1];

  let page = shell
    .replace(/<title>[^<]*<\/title>/, () => (plainTitle ? title : "<title>Royalman Digital Concept</title>"))
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, a) => `${a}https://rdc.royalmancloud.com${url}`)
    .replace("</head>", () => `${helmet.link.toString()}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  if (content) {
    page = page
      .replace(/<meta\s+name="description"[^>]*>/, () => description)
      .replace(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + content)
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + plainTitle);
  }
  const file = path.join("dist", url, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
}
console.log(`wrote ${paths.length} pages`);
