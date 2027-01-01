#!/usr/bin/env node
import { existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";

const project = resolve(process.argv[2] || "projects/demo.html");
const engineRoot = resolve("animation-styles");
const required = [
  "SKILL.md",
  "scripts/render.mjs",
  "scripts/check.mjs",
  "references/player-template.html",
  "references/lib/fxkit.js",
  "references/lib/gsap.min.js",
  "references/fonts/NotoSansBengali-Regular.ttf",
  "references/fonts/NotoSansBengali-Bold.ttf"
];

const missing = required.filter(p => !existsSync(resolve(engineRoot, p)));
if (missing.length) {
  console.error("Animation Skill Pack is incomplete. Missing:");
  for (const p of missing) console.error(" - animation-styles/" + p);
  console.error("\nAdd the extracted contents of animation-styles.zip at repository root.");
  process.exit(1);
}
if (!existsSync(project)) {
  console.error("Project HTML not found: " + project);
  console.error("Upload your animation HTML and its assets under projects/.");
  process.exit(1);
}
if (![".html", ".htm"].includes(extname(project).toLowerCase())) {
  console.error("Native engine expects an HTML project file.");
  process.exit(1);
}
if (statSync(project).size < 100) {
  console.error("Project file looks unexpectedly small; refusing to render.");
  process.exit(1);
}
console.log("Preflight passed.");
console.log("Engine: Animation Styles native HTML/Canvas/DOM renderer");
console.log("Project: " + project);
