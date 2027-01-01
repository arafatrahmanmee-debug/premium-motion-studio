# Premium Motion Studio

A cloud-assisted workspace for building polished motion-graphics and educational videos.

## Project architecture

- **Primary animation engine:** the supplied Animation Skill Pack and its native HTML, CSS, and JavaScript workflow.
- **Optional composition engine:** Remotion for scenes that benefit from React components and frame-accurate rendering.
- **Export and media processing:** FFmpeg, where required by the selected rendering path.
- **Cloud rendering:** GitHub Actions, with completed renders published as workflow artifacts.

The engines are complementary, not mandatory steps in one pipeline. Use the Skill Pack as the default and choose Remotion only when it adds a clear benefit.

## Project status

The repository foundation is being prepared. Before enabling the final render workflow, inspect and verify the Skill Pack's actual scripts, runtime requirements, and dependencies. A sample render must pass in GitHub Actions before the pipeline is considered production-ready.

## Planned repository layout

```text
.
├── README.md
├── skill/                  # Supplied Animation Skill Pack
├── remotion/               # Optional Remotion compositions
├── scripts/                # Validation and render orchestration
└── .github/workflows/      # Cloud-rendering workflows
```

## Rendering principles

1. Keep the supplied Skill Pack as the primary workflow.
2. Do not force every project through Remotion.
3. Reuse FFmpeg only for the media operations the chosen workflow needs.
4. Validate dependencies and render a small test before a full video.
5. Upload the resulting video as a GitHub Actions artifact.

## Setup

Detailed installation and rendering commands will be added after the Skill Pack source has been inspected and the cloud workflow has been tested.