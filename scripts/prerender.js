import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { render } from "../.ssr/server.js";
import routes from "../src/data/routes.json" with { type: "json" };
const template = await readFile("dist/index.html", "utf8");
for (const [path, [title, description]] of Object.entries(routes)) {
  const html = template
    .replace(
      "<title>Om Shiv Health Care</title>",
      () =>
        "<title>" +
        title +
        '</title><meta name="description" content="' +
        description +
        '">',
    )
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + render(path) + "</div>",
    );
  const dir = join("dist", path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}
console.log("Rendered " + Object.keys(routes).length + " public routes.");
