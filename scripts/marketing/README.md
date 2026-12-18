# Marketing capture scripts

These scripts make the portfolio assets of the two landings: prints in 3 sizes, screen recordings, GIFs and the Fiverr gallery images. They write to `$MARKETING_OUT`, which defaults to `marketing-out/` at the repo root (git-ignored). Copy the finished files to wherever the marketing library lives.

They need:
- `playwright-core`, which is not a dependency of this repo. Point `PW_CORE` at any installed copy (its Chromium must be installed).
- `ffmpeg` and ImageMagick for the videos and GIFs.
- The production build, running: `bun run build && bun start` (port 3000, or `APP_URL`).

```sh
export PW_CORE=/path/to/node_modules/playwright-core
node scripts/marketing/prints.cjs all desktop,tablet,mobile       # → $MARKETING_OUT/prints
node scripts/marketing/record.cjs halvane desktop /tmp/rec/hv-d   # one take: frames + timestamps
python3 scripts/marketing/make-video.py /tmp/rec/hv-d "$MARKETING_OUT/videos/halvane-desktop.mp4"
node scripts/marketing/render.cjs                                 # gig images from the prints → $MARKETING_OUT/fiverr
```

GIF loops are cut from the MP4s with ffmpeg (`palettegen`/`paletteuse`, 15 fps). The finishes loop is about 22–29.5 s of `halvane-desktop.mp4`, and the hero loop about 1.2–4.8 s of `ledgerloom-desktop.mp4`.

Notes:
- **WebGL in headless Chromium.** Use `--use-angle=gl-egl --ignore-gpu-blocklist` (already set). SwiftShader did not initialize on the dev machine. Without WebGL, Halvane shows its static poster.
- **Screencast resolution.** Headless screencast frames come at window pixels. `record.cjs` passes `--force-device-scale-factor`, so frames come out at device size: 1920x1080 on desktop, 780x1688 on mobile.
- **The loom animation.** It plays on mount, and the screencast resumes about 1.5 s after navigation. `record.cjs` holds the JS chunks until frames are flowing, so the hero animation is recorded from the start.
- **Waitlist e-mails.** Both forms keep sign-ups in memory. Each run uses unique `.test` addresses.
