// Writes the Persian project cards + filter buttons into index.html as static HTML,
// so search engines and no-JS visitors see every project. script.js re-renders them at runtime.
// Usage (from the site folder):  node tools/prerender.mjs
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const js = readFileSync("script.js", "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(js + "\n;globalThis.__x = { projects, filterButtonsHTML, cardHTML };", ctx);
const { projects, filterButtonsHTML, cardHTML } = ctx.__x;

const cards = projects.map((p, i) => cardHTML(p, i, "fa", "all")).join("\n");
let html = readFileSync("index.html", "utf8");
const put = (name, content) => {
  const re = new RegExp("<!--" + name + "-->[\\s\\S]*?<!--/" + name + "-->");
  if (!re.test(html)) throw new Error(`marker ${name} not found`);
  html = html.replace(re, `<!--${name}-->\n${content}\n<!--/${name}-->`);
};
put("FILTERS", filterButtonsHTML("fa", "all"));
put("WORKS", cards);
writeFileSync("index.html", html);
console.log(`prerendered ${projects.length} projects`);
