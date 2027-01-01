# Premium Motion Studio

A modular, cloud-assisted workspace for polished motion graphics, cinematic explainers, and data-driven animated videos.

## Creative architecture

| Layer | Role | Default |
|---|---|---|
| Animation Styles Skill Pack | HTML/Canvas/DOM animation, style references, Bengali typography, effects, QA and native rendering | **Primary** |
| Remotion | React-based, frame-accurate compositions when a scene benefits from it | Optional |
| FFmpeg | H.264 encoding and audio/video assembly where required | Export utility |
| GitHub Actions | Cloud render runner and downloadable artifacts | Cloud execution |

The engines are complementary. The native Skill Pack is not rewritten into Remotion, and Remotion is not forced into every project.

## What's in this repository

- `projects/demo.html` — a deterministic 1080×1920, 30 fps native-renderer demo scene.
- `scripts/preflight.mjs` — checks the native Skill Pack and selected project before a render.
- `remotion/` — an optional Remotion sample composition and its own package manifest.
- `.github/workflows/render-native.yml` — manual cloud render for the supplied Skill Pack.
- `.github/workflows/render-remotion.yml` — manual cloud render for the optional Remotion sample.

## Add the supplied Animation Skill Pack

The original archive is not yet committed to this repository. Add it once:

1. Open the repository on GitHub.
2. Choose **Add file → Upload files**.
3. Upload the supplied `animation-styles.zip` archive at the repository root (not inside another folder).
4. Commit the upload.

The native workflow automatically extracts this archive into the expected `animation-styles/` folder before validation. Keep the archive's internal folder structure unchanged.

Required files after extraction include:

- `animation-styles/SKILL.md`
- `animation-styles/scripts/render.mjs`
- `animation-styles/scripts/check.mjs`
- `animation-styles/references/player-template.html`
- `animation-styles/references/lib/fxkit.js`
- `animation-styles/references/fonts/NotoSansBengali-Regular.ttf`
- `animation-styles/references/fonts/NotoSansBengali-Bold.ttf`

## Cloud rendering

### Native Skill Pack (recommended)

1. Add the Skill Pack archive as described above.
2. Add an HTML animation project and its local assets under `projects/`.
3. Open **Actions → Render with Animation Skill Pack → Run workflow**.
4. Enter the project path, for example `projects/demo.html`.
5. Optionally enter repository paths for a voiceover and SFX file.
6. Download the MP4 from the completed workflow's **Artifacts** section.

The workflow installs Chromium and FFmpeg, runs the Skill Pack QA checker, renders a constant-frame-rate H.264 MP4, and uploads the output artifact.

### Remotion (optional)

Open **Actions → Render with Remotion (Optional) → Run workflow**. This currently renders the included `StudioIntro` sample to demonstrate the separate Remotion pipeline. Add future React compositions under `remotion/src/` and register them in `remotion/src/Root.tsx`.

## Output and quality checks

The supplied native renderer is designed for H.264 MP4, 30 fps by default, and Android-friendly `yuv420p` output. Its QA script checks for page errors, blank frames, frozen stretches, and non-deterministic frames before the long render.

Premium quality still depends on art direction, scene design, typography, timing, assets, and sound. A successful build confirms that the pipeline ran; it does not automatically guarantee cinematic quality. Heavy 3D scenes can take substantially longer on CPU-only cloud runners, so keep them short and validate a small preview first.

## Current status

- [x] Repository foundation and README
- [x] Native Skill Pack render workflow
- [x] Preflight validation
- [x] Optional Remotion sample and workflow
- [ ] Upload original Animation Skill Pack archive
- [ ] Run and verify the first native cloud render
- [ ] Add project-specific scene templates and reusable production presets

## Safety and secrets

Do not commit private API keys, passwords, or access tokens. Keep user-provided media in the project folder only when you have the right to use it.
