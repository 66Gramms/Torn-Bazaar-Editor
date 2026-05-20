import fs from "fs/promises";
import { minify } from "html-minifier-terser";

const html = await fs.readFile("./src/bazaar.html", "utf8");

let minified = await minify(html, {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: true,
});

const testEnv = [
  '<div style="max-width: 762px; margin: 40px auto 0 auto">',
  html,
  "</div>",
];

await fs.mkdir("./dist", { recursive: true });
await fs.writeFile("./dist/bazaar.html", minified);
await fs.writeFile("./dist/testEnv.html", testEnv.concat());

console.log("Exported");
