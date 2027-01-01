# Premium Motion Studio

A modular, cloud-assisted workspace for polished motion graphics, cinematic explainers, and data-driven animated videos.

## Creative architecture

| Layer | Role | Default |
|---|---|---|
| Animation Styles Skill Pack | HTML/Canvas/DOM animation, style references, Bengali typography, effects, QA and native rendering | **Primary** |
| Remotion | React-based, frame-accurate compositions for scenes that benefit from it | Optional |
| FFmpeg | H.264 encoding and audio/video assembly | Export utility |
| GitHub Actions | Cloud rendering and downloadable artifacts | Cloud execution |

The engines are complementary. Existing Skill Pack scenes stay in their native workflow; Remotion is not forced into every project.

## Repository map

- `skill/animation-styles/` — destination for the original Animation Skill Pack.
- `projects/demo.html` — native 1080×1920, 30 fps smoke-test scene.
- `scripts/preflight.mjs` — validates the selected project and checks whether the full Skill Pack is installed.
- `scripts/render-html.mjs` — lightweight fallback renderer used until the full Skill Pack is added.
- `remotion/` — optional Remotion sample composition.
- `.github/workflows/render.yml` — primary native/fallback cloud-render workflow.
- `.github/workflows/render-remotion.yml` — optional Remotion cloud-render workflow.

## Add the original Animation Skill Pack

The original archive is not yet in this repository. Add it once:

1. Open this repository on GitHub.
2. Choose **Add file → Upload files**.
3. Upload the supplied `animation-styles.zip` file inside the `skill/` folder, naming it exactly `animation-styles.zip`.
4. Commit the upload.

The primary workflow automatically extracts it into `skill/animation-styles/`. Keep the archive's internal `animation-styles/` folder structure unchanged. The full renderer, QA checker, style references, libraries, and Bengali fonts will then be available.

## Cloud rendering

### Primary workflow

1. Open **Actions → Premium Motion Studio Render → Run workflow**.
2. Enter an HTML project path, for example `projects/demo.html`.
3. Leave **quality_check** enabled for a normal render.
4. Keep **fast** disabled for the final quality render; enable it only for a quick draft.
5. If the Skill Pack is installed, its renderer and QA checker will be used automatically.
6. Download the MP4 from the completed run's **Artifacts** section.

Optional voiceover and SFX paths are supported by the full Skill Pack renderer. The lightweight fallback deliberately rejects voice/SFX inputs because it does not implement the Skill Pack's audio mixing.

### Remotion workflow

Open **Actions → Render with Remotion (Optional) → Run workflow**. It renders the included `StudioIntro` sample (1080×1920, 30 fps, 15 seconds) and uploads the MP4 as an artifact. Add React compositions under `remotion/src/` and register them in `remotion/src/Root.tsx`.

## Quality and performance

The full Skill Pack checker looks for browser errors, blank opening frames, frozen stretches, non-deterministic frame drawing, and estimates render time. Review its contact sheet and the complete video before publishing.

Premium quality depends on art direction, scene design, typography, timing, assets, and sound—not merely the rendering library. GitHub-hosted runners are CPU-based; complex Three.js scenes and full-screen effects can take much longer. Use short 3D inserts, reuse geometry/materials, and test a short draft before a long final render.

## Project status

- [x] Repository structure and production pipeline documentation
- [x] Primary GitHub Actions render workflow with fallback path
- [x] Preflight validation and output verification
- [x] Optional Remotion sample and workflow
- [ ] Upload original Animation Skill Pack archive
- [ ] Run and verify the first full Skill Pack cloud render
- [ ] Add reusable cinematic scene presets and production templates

## Secrets and media

Do not commit API keys, passwords, access tokens, or private credentials. Only add media and assets you have permission to use.
