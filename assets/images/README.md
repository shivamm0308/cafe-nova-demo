# About this folder

Café Nova ships with high-quality demo photography already wired up and
loading correctly, hotlinked from Unsplash's CDN so the site looks complete
the moment you open it — no setup required.

## Using your own photos instead

To swap in a client's real photos:

1. Drop your image files in this folder (e.g. `hero.jpg`, `about.jpg`,
   `coffee-1.jpg`, `gallery-1.jpg` …).
2. Open `index.html` and/or `js/script.js` (the `menuData` array) and
   replace the matching Unsplash URL with a relative path, for example:

   ```html
   <!-- before -->
   <img src="https://images.unsplash.com/photo-.....?auto=format&fit=crop&w=1800&q=80" alt="..." />

   <!-- after -->
   <img src="assets/images/hero.jpg" alt="..." />
   ```

3. Keep image sizes reasonable (under ~500KB each) so the site stays fast.

See the main `README.md` in the project root for the full list of what to
change for a new client.
