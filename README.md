# Solomiia Martyniak — model portfolio

Next.js (App Router, TypeScript strict, RSC) · Tailwind CSS 4 · `motion` · Embla · Zod · Resend.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck && npm run format
```

## Edit content

All text, stats, series and photo references live in **`src/content/model.ts`**. Components never hard-code content.

### Photos

Photos are optimised copies (max 2000px, JPEG) in `public/images/`, named `series-NN-look-MM.jpg` and `digitals-*.jpg`. `src/content/image-meta.ts` is generated: it holds each file's size and a tiny blur preview.

- Replace a photo: overwrite the file with the same name (keep the aspect ratio similar).
- Series covers are one of the looks (`makeSeries(n, title, count, coverLook)`, in `readyRunway`); the hero portrait is `series-01-look-02.jpg`.
- Video: set `walk.video` (`/videos/runway-walk.mp4` in `public/videos/`) and `walk.poster`.

### Add or edit a series

Add a line to the `runway` array: `makeSeries(13, "Title", 8)` (files `series-13-look-01.jpg` … `-08.jpg`). The route `/runway/series-13`, sitemap entry and static params follow automatically. The home page shows the first 6 series, the rest appear under “All series”; a series page shows 6 looks first, then “More”.
Series titles are working editorial names — rename them, and optionally add real `brand`, `season`, `city` (shown only when set).

## Fonts

Defined in one place: `src/app/fonts.ts`.

- **Bodoni Moda** (`--font-display`, `font-display`): name, section titles, series titles, numbers, footer. Italic is used for a single accent ("together").
- **Jost** (`--font-sans`, `font-sans`): everything else, weights 300/400/500.
- Both self-hosted via `next/font/google` (no Google requests at runtime), with `adjustFontFallback` on. Bodoni Moda is a variable font with the `opsz` axis, so next/font loads its full weight range (it cannot be limited to 400/500 together with `axes`).

Licensed fonts (Didot/Canela, Futura PT/Neue Haas Grotesk): put `.woff2` files in `src/app/fonts/`, then in `fonts.ts` replace the two Google fonts with the commented `localFont({...})` examples — keep the export names `display` and `sans` and the variables `--font-display` / `--font-sans`. Nothing else changes.

## Environment variables (`.env.example`)

| Name                   | Purpose                                                                                              |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata/sitemap (falls back to Vercel's production URL)                           |
| `RESEND_API_KEY`       | Enables email delivery. Without it the form shows success and logs the request to the server console |
| `BOOKING_TO_EMAIL`     | Recipient of booking requests                                                                        |
| `BOOKING_FROM_EMAIL`   | Verified Resend sender                                                                               |

## Deploy to Vercel

Push to GitHub → import in Vercel → set the variables above → deploy. No other configuration is needed.

## Notes

- First-load hero animations are CSS keyframes (run before hydration → better LCP); scroll reveals, menu, lightbox and carousel use `motion`/Embla.
- Mobile hero repeats the 3 slides to 6 DOM slides so Embla's loop can fill the view.
- Digitals use the closest available shots (the 4th is “Waist up”; there was no smiling photo). Replace them with real unretouched digitals when available.

## TODO

- [ ] Publish the organised photos: set `PUBLISH_PHOTOS = true` in `src/content/model.ts` (Runway series + Digitals are intentionally empty for now)
- [ ] `RESEND_API_KEY`, `BOOKING_TO_EMAIL`, `BOOKING_FROM_EMAIL` for real email delivery
- [ ] Digitals update date `[date]` and real unretouched digitals
- [ ] Runway walk video + poster (placeholder shown)
- [ ] Optional real credits per series (`brand`, `season`, `city`) and final series titles
- [ ] Confirm the hero caption text
