# Original photos

Full-size original photos go here. Git ignores everything in this folder except this README,
because the originals are too large to commit (and some are licensed stock photos).

`npm run images` reads them and writes small WebP versions to `public/images/`, which is what the site loads.
Which original is used where is set in `scripts/optimize-images.js`.

| Used for | Original |
|---|---|
| Hero slide 1 | `unsplash-acacia-dawn-catherine-merlin.jpg`: free under the [Unsplash License](https://unsplash.com/license), from [this photo page](https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI) |
| Hero slide 2 (balloons) | `AdobeStock_292354085.jpeg` |
| Hero slide 3 (acacia sunset) | `AdobeStock_288288718.jpeg` |
| Hero slide 4 (savanna view) | `AdobeStock_294549636.jpeg` |
| Tanzania | `AdobeStock_235274956.jpeg` |
| Kenya | `AdobeStock_160605126.jpeg` |
| Uganda | `AdobeStock_191611521.jpeg` |
| Rwanda | `AdobeStock_231659491.jpeg` |
| About (cropped to portrait) | `AdobeStock_246737749.jpeg` |
| Round logo (footer) and favicons | `ASR Logo.jpg` |
| Script logo (nav, white and dark transparent versions) | `screenshot-2026-12-03-154154LOGO.png`: a 225×105 screenshot from the old site. Replace it with the original logo file for sharper results (a transparent PNG or SVG can skip the background-removal step). |
| Contact background | `AdobeStock_319184773.jpeg` (elephant panorama) |
| How It Works background | `AdobeStock_193813506.jpeg` (yoga above misty hills) |
| Why Choose Us background | `unsplash-lodge-dusk-rafael-peier.jpg`: free under the [Unsplash License](https://unsplash.com/license), from [this photo page](https://unsplash.com/photos/Gq9DqlF2H7I) |
| Testimonials background | `unsplash-golden-savanna-david-clode.jpg`: free under the [Unsplash License](https://unsplash.com/license), from [this photo page](https://unsplash.com/photos/acacia-trees-on-golden-savanna-92MgFhlWD-8) |

**Spares, not used yet:**
- `Google Forms Image.jpg`: banner crop of the elephant panorama

To swap a photo, put the new original here, change its `source` in `scripts/optimize-images.js` and run `npm run images`.
