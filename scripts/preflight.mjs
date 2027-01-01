#!/usr/bin/env node
import { existsSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";

const project = resolve(process.argv[2] || "projects/demo.html");
const skillRoot = resolve("skill/animation-styles");
const required = [
  "SKILL.md",
  "scripts/render.mjs",
  "scripts/check.mjs",
  "references/player-template.html",
  "references/styles/science-explainer.md",
  "references/lib/fxkit.js",
  "references/fonts/NotoSansBengali-Regular.ttf",
  "references/fonts/NotoSansBengali-Bold.ttf"
];

if (!existsSync(project)) {
  console.error("Project HTML not found: " + project);
  process.exit(1);
}
if (![".html", ".htm"].includes(extname(project).toLowerCase())) {
  console.error("Project must be an HTML file.");
  process.exit(1);
}
if (statSync(project).size < 100) {
  console.error("Project file looks unexpectedly small; refusing to render.");
  process.exit(1);
}

const installed = existsSync(resolve(skillRoot, "SKILL.md"));
if (installed) {
  const missing = required.filter(p => !existsSync(resolve(skillRoot, p)));
  if (missing.length) {
    console.error("Animation Skill Pack is incomplete. Missing:");
    for (const p of missing) console.error(" - skill/animation-styles/" + p);
    process.exit(1);
  }
  console.log("Full Animation Skill Pack found.");
} else {
  console.warn("Full Animation Skill Pack is not installed; the workflow will use the lightweight HTML fallback renderer.");
}
console.log("Preflight passed. Project: " + project);
