# Optional Remotion Engine

Remotion is a secondary composition engine, not a replacement for the Animation Skill Pack.

Use it when a project benefits from:
- React-based reusable scene components;
- frame-driven composition and parameterized templates;
- programmatic charts, data-driven scenes, or repeatable branded sequences.

Do not migrate an existing Skill Pack HTML scene just to use Remotion. Keep the native engine for its Canvas, GSAP, Three.js, Kit modules, and existing audio workflow.

## Included sample

- Entry: `src/index.ts`
- Composition registry: `src/Root.tsx`
- Sample: `src/StudioIntro.tsx`
- Composition ID: `StudioIntro`
- Format: 1080×1920, 30 fps, 15 seconds

## Run

```bash
npm install
npx remotion browser ensure
npm run render:sample
```

The optional GitHub Actions workflow renders the sample and uploads the MP4 artifact. Add new React compositions under `src/` and register them in `Root.tsx`.
