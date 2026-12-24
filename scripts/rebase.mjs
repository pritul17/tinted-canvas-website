// GitHub Pages serves this site from a sub-folder (/tinted-canvas-website/).
// React Router and Vite already add that folder to their own links and assets (BASE_PATH).
// This step adds it to the paths written by hand in the HTML partials and data files
// (/media/..., /shop, /#enquire, the logo link "/", ...). Does nothing when BASE_PATH is unset.
import { readdirSync, readFileSync, writeFileSync, statSync, cpSync, rmSync, existsSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'build/client'
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '')

// With a base path, React Router writes the pages into build/client/<base>/. GitHub Pages already
// serves the repo at /<base>/, so move those pages up to the root of the upload.
if (base && existsSync(join(dir, base))) {
  cpSync(join(dir, base), dir, { recursive: true })
  rmSync(join(dir, base), { recursive: true })
}
// Unknown URLs get the 404 page (Netlify and GitHub Pages both look for 404.html)
if (existsSync(join(dir, '404/index.html'))) copyFileSync(join(dir, '404/index.html'), join(dir, '404.html'))
if (!base) process.exit(0)

const exts = /\.(html|js|css|webmanifest|xml|txt)$/
// A "/" that starts one of our own paths. Only rewritten right after a quote or backtick
// (or after ", " inside a srcset list), so regular expressions in library code are left alone.
const own = '(?:media|img|shop|privacy|terms|og\\.jpg|og\/|llms|site\\.webmanifest|favicon|apple-touch-icon|icon-512|sitemap|robots|#|\\?)'
const paths = new RegExp('(["\'`])\\/(?=' + own + ')', 'g')
const srcsetPaths = /(\d+w, )\/(?=media\/)/g
const cssPaths = /url\(\/(?=media|img)/g
const homeLink = /href=(["'])\/\1/g

let files = 0
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f)
    if (statSync(p).isDirectory()) { walk(p); continue }
    if (!exts.test(f)) continue
    const src = readFileSync(p, 'utf8')
    let out = src.replace(paths, `$1${base}/`).replace(srcsetPaths, `$1${base}/`).replace(cssPaths, `url(${base}/`).replace(homeLink, `href=$1${base}/$1`)
    if (process.env.VITE_SITE_URL) out = out.replaceAll('https://tinted-canvas-website.netlify.app', process.env.VITE_SITE_URL)
    if (out !== src) { writeFileSync(p, out); files++ }
  }
}
walk(dir)
console.log(`rebase: added ${base}/ to paths in ${files} files`)
