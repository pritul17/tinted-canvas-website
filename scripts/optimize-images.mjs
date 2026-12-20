// Turns original photos in /photos into small webp files for the website.
//
//   photos/diya-lotus-red.jpg  ->  public/img/diya-lotus-red-400.webp
//                                  public/img/diya-lotus-red-800.webp  ... etc.
//
// It also writes app/data/images.json (sizes + a tiny blurred preview of each photo),
// which the <Picture> component uses. Runs automatically before every build.
// Photos are only re-processed when the original changes, so builds stay quick.

import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = 'photos'
const OUT = 'public/img'
const MANIFEST = 'app/data/images.json'
const WIDTHS = [400, 800, 1200, 1600] // phone, tablet, laptop, large screen
const QUALITY = 72 // good-looking webp at a small file size

const isPhoto = (f) => /\.(jpe?g|png|webp|tiff?|heic)$/i.test(f)
const slugOf = (f) =>
  path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

async function mtime(file) {
  try { return (await fs.stat(file)).mtimeMs } catch { return 0 }
}

async function main() {
  await fs.mkdir(OUT, { recursive: true })
  await fs.mkdir(SRC, { recursive: true })

  let previous = {}
  try { previous = JSON.parse(await fs.readFile(MANIFEST, 'utf8')) } catch {}

  const files = (await fs.readdir(SRC)).filter(isPhoto).sort()
  const manifest = {}
  let processed = 0

  for (const file of files) {
    const slug = slugOf(file)
    const input = path.join(SRC, file)
    const img = sharp(input).rotate() // .rotate() fixes phone-camera orientation
    const { width, height } = await img.metadata()

    // Never upscale: only make sizes smaller than the original
    const widths = WIDTHS.filter((w) => w < width)
    if (!widths.length || width < WIDTHS.at(-1)) widths.push(Math.min(width, WIDTHS.at(-1)))
    const unique = [...new Set(widths)].sort((a, b) => a - b)

    const srcTime = await mtime(input)
    const upToDate =
      previous[slug] &&
      (await Promise.all(unique.map((w) => mtime(`${OUT}/${slug}-${w}.webp`)))).every((t) => t > srcTime)

    if (!upToDate) {
      for (const w of unique) {
        await sharp(input).rotate().resize({ width: w }).webp({ quality: QUALITY }).toFile(`${OUT}/${slug}-${w}.webp`)
      }
      processed++
    }

    const blur = upToDate
      ? previous[slug].blur
      : 'data:image/webp;base64,' +
        (await sharp(input).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer()).toString('base64')

    // Orientation-corrected size (phones store portrait photos sideways + a rotate flag)
    const size = upToDate
      ? previous[slug]
      : await sharp(input).rotate().toBuffer({ resolveWithObject: true }).then((r) => r.info)
    manifest[slug] = { widths: unique, width: size.width, height: size.height, blur }
  }

  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2))
  console.log(`images: ${files.length} photos, ${processed} (re)processed -> ${OUT}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
