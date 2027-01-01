# Primary Animation Engine

The original Animation Skill Pack belongs in:

`skill/animation-styles/`

Keep its directory structure intact, especially:

- `SKILL.md`
- `references/player-template.html`
- `references/styles/`
- `references/lib/`
- `references/fonts/`
- `scripts/render.mjs`
- `scripts/check.mjs`

The native renderer is the default engine. It renders deterministic HTML/Canvas/DOM scenes in headless Chromium, then encodes frame-exact H.264 MP4 with FFmpeg.

The GitHub Actions workflow expects the Skill Pack at this exact path. The workflow deliberately fails with a clear message if the scripts are missing; it will not silently produce a fake render.
