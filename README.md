# Café Nova

**Fresh Coffee. Good Food. Great Moments.**

A complete, production-quality demo website for a modern café, built as a
freelance portfolio piece. It's a fully static site — plain HTML5, CSS3 and
vanilla JavaScript, no frameworks, no build step, no backend — so it opens
and runs instantly, and it's easy to hand off or re-skin for a real client.

---

## 1. What is Café Nova?

Café Nova is a demo café located (fictionally) in Hazratganj, Lucknow. The
site includes everything a real café website needs: a hero section, daily
specials, an "About" story, a fully filterable menu, a photo gallery with a
lightbox, testimonials, a location/contact section with a map and contact
form, a WhatsApp ordering button, and a footer.

All content, prices (in INR) and images are realistic demo/placeholder data
you can swap out in minutes — see [Customization](#6-customizing-for-a-new-client) below.

---

## 2. Project Structure

```
cafe-nova/
│
├── index.html              # All page markup/sections
│
├── css/
│   └── style.css           # All styling (CSS variables at the top)
│
├── js/
│   └── script.js           # All behaviour (menu data + init functions)
│
├── assets/
│   ├── images/              # Drop local photos here if you stop using the CDN
│   └── icons/                # Optional custom icon files (Font Awesome is used via CDN)
│
├── README.md
└── .gitignore
```

- Demo photography is loaded directly from Unsplash's CDN so the site looks
  complete immediately — no image files to download. See
  `assets/images/README.md` for how to switch to local photos.
- Icons come from [Font Awesome](https://fontawesome.com) via CDN.

---

## 3. How to Run Locally

No installation, no build tools — it's a static site.

**Option A — just open it:**
Double-click `index.html`, or right-click it and choose "Open with" your
browser.

**Option B — use a local server (recommended, avoids any browser file-path
quirks):**

```bash
# Python 3
cd cafe-nova
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 4. How to Open It in VS Code

1. Extract the ZIP file.
2. Open VS Code → `File` → `Open Folder...` → select the extracted
   `cafe-nova` folder.
3. Install the **Live Server** extension (by Ritwick Dey) from the
   Extensions panel, if you don't already have it.
4. Right-click `index.html` in the file explorer → **Open with Live Server**.
5. The site opens in your browser and reloads automatically whenever you
   save a file.

---

## 5. Quick Reference — What to Change and Where

| What                | Where |
|---------------------|-------|
| Business name       | `js/script.js` → `CAFE_CONFIG.businessName`, plus the logo text in `index.html` (`.navbar__logo`, `.footer__logo`) |
| Phone number         | `js/script.js` → `CAFE_CONFIG.phone`, plus `tel:` links in `index.html` |
| WhatsApp number      | `js/script.js` → `CAFE_CONFIG.whatsappNumber` (see [below](#7-changing-the-whatsapp-number)) |
| Email                | `js/script.js` → `CAFE_CONFIG.email`, plus `mailto:` links in `index.html` |
| Address              | `js/script.js` → `CAFE_CONFIG.address`, plus the Location section and map `src` in `index.html` |
| Opening hours         | Stats section + Location section in `index.html` |
| Colors                | CSS variables at the top of `css/style.css` |
| Menu items & prices   | `menuData` array in `js/script.js` |
| Images                | See [Changing Images](#8-changing-images) |
| Social links          | `.footer__social` links in `index.html` |

---

## 6. Customizing for a New Client

### Business name
Update the text inside `.navbar__logo` and `.footer__logo` in `index.html`,
and `CAFE_CONFIG.businessName` in `js/script.js` (used in the auto-generated
WhatsApp order messages).

### 7. Changing the WhatsApp Number
Open `js/script.js` and edit the top of the file:

```js
const CAFE_CONFIG = {
  whatsappNumber: "919876543210", // 👉 replace with the real client number
  ...
};
```

Use the full international format with no `+`, spaces or dashes (e.g. a
number `+91 98765 43210` becomes `919876543210`). This one value powers the
floating WhatsApp button, the "Order Now" buttons, and every per-item
"Order" button on the menu.

### 8. Changing Images
The site currently uses hotlinked demo photos from Unsplash so it looks
finished out of the box. To use a client's real photography:

1. Add image files to `assets/images/`.
2. Replace the matching `src="https://images.unsplash.com/..."` in
   `index.html` (hero, about, specials, gallery, final CTA) with a relative
   path like `assets/images/hero.jpg`.
3. For menu item photos, edit the `img` field of each item inside the
   `menuData` array in `js/script.js`.

Full details are in `assets/images/README.md`.

### Changing the Menu
Everything in the "Our Menu" section is generated from the `menuData` array
near the top of `js/script.js`. To add, remove, rename or re-price an item,
edit (or copy/paste) an object in that array:

```js
{
  id: "cappuccino",          // unique, no spaces
  name: "Cappuccino",
  category: "coffee",        // one of: coffee | food | desserts | drinks
  price: "₹149",
  desc: "Double espresso, steamed milk and a velvety layer of microfoam.",
  img: "https://images.unsplash.com/...",
}
```

The "Today's Specials" cards near the top of the page are written directly
in `index.html` (search for `<!-- ============ TODAY'S SPECIALS -->`) since
there are only three of them — edit the text, image and price there.

### Changing Prices
Prices live in two places: the `menuData` array in `js/script.js` (for the
Menu section) and the "Today's Specials" cards in `index.html`.

### Colors
All brand colors are CSS variables at the top of `css/style.css`:

```css
:root {
  --color-bg: #F8F5F0;
  --color-dark: #171512;
  --color-primary: #8B5E3C;
  --color-secondary: #D9B99B;
  --color-text: #292521;
  --color-white: #FFFFFF;
}
```

Change a value here and it updates everywhere it's used across the site.

---

## 9. Deploying with GitHub Pages

1. Create a new GitHub repository and push this folder to it:
   ```bash
   cd cafe-nova
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, go to your repository → **Settings** → **Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
4. Save. Your site will be live in a minute or two at
   `https://<your-username>.github.io/<repo-name>/`.

---

## 10. Deploying with Vercel

**Option A — via the Vercel website:**
1. Push the project to a GitHub repository (see steps above).
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New →
   Project**.
3. Import your repository. Since this is a static site, leave the framework
   preset as **Other** — no build command or output directory is needed.
4. Click **Deploy**. Vercel gives you a live URL in seconds.

**Option B — via the Vercel CLI:**
```bash
npm install -g vercel
cd cafe-nova
vercel
```
Follow the prompts; Vercel detects it as a static site automatically.

---

## 11. Notes

- This is a static demo: the contact form validates input in the browser
  but doesn't send anywhere yet — connect it to a form service (e.g.
  Formspree) or your own backend for production use.
- No console errors, no broken links, fully responsive from 320px mobile up
  to large desktop screens.
