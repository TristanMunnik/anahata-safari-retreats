# Original photos

Full-size original photos go here. Git ignores everything in this folder except this README,
because the originals are too large to commit (and some are licensed stock photos).

`npm run images` reads them and writes small WebP versions to `public/images/`, which is what the site loads.
Which original is used where is set in `scripts/optimize-images.js`.

| Used for | Original |
|---|---|
| Hero | `unsplash-acacia-dawn-catherine-merlin.jpg`: free under the [Unsplash License](https://unsplash.com/license), from [this photo page](https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI) |
| Tanzania | `AdobeStock_235274956.jpeg` |
| Kenya | `AdobeStock_160605126.jpeg` |
| Uganda | `AdobeStock_191611521.jpeg` |
| Rwanda | `AdobeStock_231659491.jpeg` |
| About (cropped to portrait) | `AdobeStock_246737749.jpeg` |
| Logo and favicons | `ASR Logo.jpg` |

**Spares, not used yet:**
- `AdobeStock_294549636.jpeg`: woman in a sun hat on rocks overlooking the savanna (the previous hero)
- `AdobeStock_193813506.jpeg`: yoga above misty hills
- `AdobeStock_288288718.jpeg`: acacia at sunset
- `AdobeStock_292354085.jpeg`: hot-air balloons over a river
- `AdobeStock_319184773.jpeg`: elephant panorama
- `Google Forms Image.jpg`: banner crop of the elephant panorama

To swap a photo, put the new original here, change its `source` in `scripts/optimize-images.js` and run `npm run images`.
