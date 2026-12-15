# StorySmith site

The shared home of the StorySmith suite: vision, the apps, roadmap and
brand. A SvelteKit + Rokkit static site (the house stack, mirroring
sensei-hq.org), published to GitHub Pages.

Live at <https://sensei-hq.github.io/storysmith-site/>.

## Develop

```bash
bun install
bun run dev        # local dev at the root path
bun run check      # typecheck
bun run build      # prerendered static output in build/
BASE_PATH=/storysmith-site bun run build   # production build (Pages path)
```

## Flipping an app live

Every app card and detail page comes from one registry:
`src/lib/apps.ts`. To flip an app from coming-soon to live, change its
`status` and add its public `url` there — card pill, detail page and
suite listing all follow. Logos live in `static/logos/` (one anvil, one
floating object per app; see the Brand page for the system).

## Deploy

Pushing to `main` builds and deploys via `.github/workflows/deploy.yml`
(GitHub Pages, `build_type=workflow`).
