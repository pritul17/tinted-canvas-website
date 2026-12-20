# Tinted Canvas website

Static website for **Tinted Canvas**, handmade art by Radhika. Built by NyxTree.
India-only, no online payments: customers order through a pre-filled **Order on WhatsApp** button.

## Stack (in plain words)

| Part | What it does |
|---|---|
| Vite + React | Builds the site. React components work like reusable Thymeleaf fragments. |
| vite-react-ssg | At build time, renders every page to its own HTML file: fast on phones, good for Google. |
| motion + lenis | Animations and smooth "flowing" scroll. |
| sharp (`scripts/optimize-images.mjs`) | Turns photos in `/photos` into webp files in 4 sizes. |
| Netlify Forms | Stores enquiry-form messages. No backend or database. |

## Run it

```bash
npm install
npm run dev      # local site at http://localhost:5173
npm run build    # production build into /dist
npm run preview  # serve /dist locally
```

Node 22 (see `.nvmrc`).

## Adding products

1. Put the original photos in `/photos`, named like `lotus-diya-platform-1.jpg`.
2. Add the product in `src/data/products.js` with `images: ['lotus-diya-platform-1', ...]`.
3. Business details (WhatsApp number, email, domain) live in `src/data/site.js`.

## Deploying (keep credits low)

Her Netlify account is on the Free plan: 300 credits/month. **Each production deploy costs 15 credits;
deploy previews are free.** Bandwidth also costs credits, which is why images must stay optimised.

- Do the work on a branch and open a pull request. Netlify builds a free **deploy preview** link.
- Merge to `main` only when a batch of changes is ready. Every merge = one production deploy.
- Don't push small fixes straight to `main`.
