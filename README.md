# Tinted Canvas website

Static website for **Tinted Canvas**, handmade art by Radhika. Built by NyxTree.
India-only, no online payments: customers order through a pre-filled **Order on WhatsApp** button.

## Stack (in plain words)

| Part | What it does |
|---|---|
| React 19 + React Router 8 (framework mode) | Pages and routing. Components work like reusable Thymeleaf fragments. |
| Prerendering (`react-router.config.js`) | At build time every page becomes its own HTML file: fast on phones, good for Google. No server at runtime. |
| Vite 8 | Dev server and bundler. |
| motion + lenis | Animations and smooth "flowing" scroll. |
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
- `app/routes/*.jsx`: the pages
- `app/root.jsx`: shared layout (header, footer, HTML head)
- `app/data/`: business details and products

## Adding products

1. Put the original photos in `/photos`, named like `lotus-diya-platform-1.jpg`.
2. Add the product in `app/data/products.js` with `images: ['lotus-diya-platform-1', ...]`.
3. Business details (WhatsApp number, email, domain) live in `app/data/site.js`.

## Deploying (keep credits low)

Her Netlify account is on the Free plan: 300 credits/month. **Each production deploy costs 15 credits;
deploy previews are free.** Bandwidth also costs credits, which is why images must stay optimised.

- Do the work on a branch and open a pull request. Netlify builds a free **deploy preview** link.
- Merge to `main` only when a batch of changes is ready. Every merge = one production deploy.
- Don't push small fixes straight to `main`.
