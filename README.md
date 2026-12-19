# Landing demos

Two landing pages for fictional products, built to production quality as portfolio pieces:

- **[Ledgerloom](src/app/ledgerloom)** is a bookkeeping SaaS. Its hero weaves the bank feed, invoices and receipts into a ledger, once, on load. The page has the sections a SaaS landing needs, and the waitlist form actually signs people up.
- **[Halvane One](src/app/halvane)** is a headphone launch with a real-time 3D model. The scene stays pinned while the page scrolls through three messages. At the end, a finish picker repaints the live model.

![Ledgerloom hero](docs/media/ledgerloom-hero.gif)

![Halvane: pick a finish, see it repainted](docs/media/halvane-finishes.gif)

| Ledgerloom | Halvane One |
|---|---|
| ![Ledgerloom hero](docs/media/ledgerloom-hero.jpg) | ![Halvane scroll story](docs/media/halvane-story.jpg) |
| ![Ledgerloom waitlist on a phone](docs/media/ledgerloom-mobile-waitlist.jpg) | ![Halvane copper finish on a phone](docs/media/halvane-mobile-copper.jpg) |

Both products are made up. Nothing here is a real company or offer.

## What's inside

**Ledgerloom**
- The hero animation plays once. It is hydration-safe and skips straight to the end when the visitor prefers reduced motion.
- Sections: how matching works, why each match was made, capabilities, pricing, FAQ.
- The waitlist goes through a server action that returns a `Result`. Success and error states show in the form and as a toast.

**Halvane One**
- **3D:** React Three Fiber model whose pose follows the scroll progress, lit locally (no external HDRs).
- **Scroll story:** GSAP ScrollTrigger pins the scene and times three captions to the scrollbar, smoothed.
- **Finish picker:** Basalt, Glacier or Copper repaints the shell, cushions, band and trim on the live model. No image swap.
- **Phones and tablets:** captions move below the model on screens narrower than 1024 px.
- **No WebGL:** a static poster takes the canvas's place.
- **Pre-order:** the form reuses the same waitlist feature.

**Shared**
- Feature slices: logic lives in a Zustand store per feature, components only render, Server Components are the default.
- Errors are values, end to end, with `@consolidados/results`.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Motion · React Three Fiber + drei · GSAP · Zustand · Zod · Bun · Biome

## Run it

```sh
bun install
bun dev                      # http://localhost:3000
bun run build && bun start   # production build
bun run lint
```

Routes: `/` lists the demos, `/ledgerloom` and `/halvane` are the landings.

The waitlist keeps sign-ups in memory, per server process. It resets on restart. A real project swaps the repository for a database, and the function signature stays the same.

`scripts/marketing/` holds the Playwright scripts that made the screenshots, videos and gallery images.

## Credits

- 3D model: this work is based on ["Wireless headphone"](https://sketchfab.com/3d-models/wireless-headphone-2ebda7b42928419d98da3b1a83645415) by [Nj Young](https://sketchfab.com/NjYoung9), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/). Materials and colors were changed. See `public/models/headphone.LICENSE.txt`.

## License

Code: [MIT](LICENSE). The 3D model keeps its own CC BY 4.0 license (above).
