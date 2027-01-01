# Production Pipeline

## Native Skill Pack path

1. Author a beat sheet and continuity plan.
2. Build the scene in the selected style from `skill/animation-styles/references/styles/`.
3. Keep frame rendering deterministic: the same frame number must always produce the same image.
4. Run `scripts/check.mjs` to catch page errors, blank opening frames, frozen sections, and non-deterministic drawing.
5. Render with `scripts/render.mjs`.
6. Verify the output with FFprobe and review the full video, audio sync, safe margins, and final frame.
7. Download the MP4 from the GitHub Actions artifact.

## Quality gates

A render is not considered complete just because FFmpeg exits successfully. Review:
- opening-frame readability and hook;
- scene-to-scene continuity and pacing;
- Bengali font loading and text shaping;
- no missing assets or browser errors;
- no frozen or blank frames;
- voiceover and SFX balance;
- H.264/yuv420p/AAC compatibility.

## Resource expectations

Three.js scenes and full-screen effects can be computationally expensive on GitHub-hosted runners. Use short 3D inserts, reuse geometry/materials, and run a draft render before a long final render.
