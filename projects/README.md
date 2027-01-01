# Projects

Put each self-contained animation HTML file in this directory, for example:

`projects/my-explainer.html`

Keep the Skill Pack's render contract:
- expose `window.CONFIG` with width, height, fps, and duration;
- expose `window.renderFrame(frame)`;
- set `window.ready = true` only after fonts and required assets are ready.

Default delivery target: vertical 1080×1920, 30 fps, H.264 MP4, yuv420p, AAC audio. Keep important content inside the safe margins defined by the Skill Pack.

For a cloud render, open **Actions → Render with Animation Skill Pack → Run workflow** and enter the HTML path. Optional voice and SFX fields accept repository-relative paths. Download the result from the completed workflow's **Artifacts** section.
