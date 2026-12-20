# Tinted Canvas website

Static website for **Tinted Canvas**, handmade art by Radhika. Built by NyxTree.
A static showcase: handmade art (Lippan mirror art, spiritual kundan art, rangoli, paintings) and brand/packaging design.
India-only, no online payments and no cart: prices are on enquiry through the contact form.

## Stack (in plain words)

| Part | What it does |
|---|---|
| React 19 + React Router 8 (framework mode) | Pages and routing. Components work like reusable Thymeleaf fragments. |
| Prerendering (`react-router.config.js`) | At build time every page becomes its own HTML file: fast on phones, good for Google. No server at runtime. |
| Vite 8 | Dev server and bundler. |
| GSAP + ScrollTrigger + lenis | Scroll animations, pinned sections and smooth scroll. |
| sharp (`scripts/optimize-images.mjs`) | Turns photos in `/photos` into webp files in 4 sizes. |
| Netlify Forms | Stores enquiry-form messages. No backend or database. |

## Run it

```bash
npm install
npm run dev      # local site at http://localhost:5173
npm run build    # production build into build/client
npm run preview  # serve the built site locally
```

Node 22 (see `.nvmrc`).

## Where things are

- `app/routes.js`: URL → page mapping
- `app/routes/Home.jsx`: the home page (loads the markup and starts the motion)
- `app/routes/Shop.jsx` + `app/data/products.js`: the Shop page. **To add a piece, add one entry to products.js.**
- `app/partials/`: header, mobile menu and footer shared by every page
- `app/home/home.html`: home page markup. Edit text and images here, it is plain HTML.
- `app/home/home-motion.js`: hero rooms, scroll animations, cursor, enquiry form submit
- `app/styles/global.css`: design system (colours, fonts, buttons) and page styles
- `app/root.jsx`: HTML shell and fonts
- `app/data/site.js`: business details (email, domain still TODO)
- `public/media/`: images used by the page
  - `scn/`: the three hero scenes (living room, pooja room, design office), each with a `-m` phone version
  - `hc/`: cut-out artworks placed into the scenes
  - `hp/`: product photos, `be/`: design projects from Behance

## Hero scenes

The room photos were generated with AI (empty rooms only). Radhika's real artworks are placed
on top by code, so her work is never redrawn. Each artwork's position is set inline in
`home.html` with `--x`, `--y` (centre, % of the scene) and `--w` (width, % of the scene).

## Adding photos (next step)

`scripts/optimize-images.mjs` turns originals in `/photos` into webp files in 4 sizes
(used by `app/components/Picture.jsx`). It will be used for the Shop and Product pages.

## Deploying (keep credits low)

Her Netlify account is on the Free plan: 300 credits/month. **Each production deploy costs 15 credits;
deploy previews are free.** Bandwidth also costs credits, which is why images must stay optimised.

- Do the work on a branch and open a pull request. Netlify builds a free **deploy preview** link.
- Merge to `main` only when a batch of changes is ready. Every merge = one production deploy.
- Don't push small fixes straight to `main`.
