# Tinted Canvas website

Static website for **Tinted Canvas, art by Radhika** (Radhika Vaishnav). Built by NyxTree.

A showcase of her handmade work in two sections: **Handicraft** (Lippan mirror art, kundan and pearl work,
reusable rangoli, tealight holders, decor) and **Art work** (paintings and spiritual art).
India only, no cart and no online payments: every piece is "price on enquiry" through WhatsApp or Instagram.

Live site: https://pritul17.github.io/tinted-canvas-website/

## Stack (in plain words)

| Part | What it does |
|---|---|
| React 19 + React Router 8 (framework mode) | Pages and routing. Components work like reusable Thymeleaf fragments. |
| Prerendering (`react-router.config.js`) | At build time every page becomes its own HTML file: fast on phones, good for Google. No server at runtime. |
| Vite 8 | Dev server and bundler. |
| @fontsource | Self-hosted fonts (Cormorant Garamond, Mulish, Sacramento), no Google Fonts request. |
| GitHub Pages | Free hosting. Every merge to `main` is published automatically (see "Deploying"). |

## Prerequisites

- Node 22 (see `.nvmrc`) and npm.
- No environment variables or secrets are needed. The build reads two optional ones, only for GitHub Pages:
  `BASE_PATH` (the sub-folder, `/tinted-canvas-website/`) and `VITE_SITE_URL` (the absolute site address).

## Run it

```bash
npm install
npm run dev      # local site at http://localhost:5173
npm run build    # production build into build/client (served from the root, e.g. a custom domain)

# the exact build GitHub Pages publishes (sub-folder paths):
BASE_PATH=/tinted-canvas-website/ VITE_SITE_URL=https://pritul17.github.io/tinted-canvas-website npm run build
```

## Where things are

- `app/routes.js`: URL to page mapping (home, shop, not found)
- `app/routes/Home.jsx`: the home page (loads the markup and starts the motion)
- `app/home/home.html`: home page markup. Edit text and images here, it is plain HTML.
- `app/home/home-motion.js`: product slider, reveal animations, enquiry form (opens WhatsApp with the details)
- `app/routes/Shop.jsx` + `app/data/products.js`: the shop, product pages (`/shop?p=slug`) and the Try at home tool.
  **To add a piece, add one entry to `products.js`** and put its photos in `public/media/art/`.
- `app/partials/`: header, phone menu and footer shared by every page (`chrome.js` holds their behaviour)
- `app/styles/theme.css`: the wildflower theme (colours, type, components). `global.css` is the older base layer.
- `app/data/site.js`: business details and the site address
- `app/lib/img.js`: picks the right image size; card images live in `public/media/card/`
- `public/`: `robots.txt`, `sitemap.xml`, `llms.txt` (a short site summary for AI assistants), icons and the share image
- `scripts/rebase.mjs`: after the build, adds the `/tinted-canvas-website/` folder to hand-written paths (GitHub Pages only)
- `.github/workflows/pages.yml`: builds and publishes the site on every merge to `main`

## Images

Photos are WebP in three sizes (480, 960 and about 1400 px wide). Product cards use a separate 4:5 crop
framed on the piece (`public/media/card/`). Keep new photos the same way so pages stay fast on phones.

## Deploying

- Work on a branch and open a pull request, then merge to `main`.
- The GitHub workflow builds with the sub-folder settings and publishes to the `gh-pages` branch.
  GitHub Pages serves it about a minute later. It is free, with no monthly limit.
- Check the result at the live address above.

The old Netlify site (tinted-canvas-website.netlify.app) is on a free plan that ran out of monthly build
credits, so it shows an older version until its credits reset. GitHub Pages is the main site now.

## Custom domain later

Add a `CNAME` file with the domain to the published folder, point the domain's DNS at GitHub Pages,
and build without `BASE_PATH` (the site is then served from the root).
