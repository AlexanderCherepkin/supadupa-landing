// Generate responsive WebP/AVIF variants and tiny blur placeholders for
// images in public/images. Run with: node scripts/optimise-images.cjs

const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const SOURCE_DIR = path.join(__dirname, '..', 'public', 'images')
const OUT_DIR = path.join(__dirname, '..', 'public', 'images', 'optimised')
const MANIFEST_PATH = path.join(__dirname, '..', 'public', 'images', 'manifest.json')

// Finer breakpoints for mobile LCP delivery (hero image).
const WIDTHS = [200, 400, 600, 800, 1200]
const BLUR_WIDTH = 20
const QUALITY_WEBP = 80
const QUALITY_AVIF_DEFAULT = 60
// Stronger AVIF compression for the smallest mobile hero candidates.
const QUALITY_AVIF_SMALL = 50
const GENERATE_AVIF = true

async function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function fileNameWithoutExt(file) {
  return path.basename(file, path.extname(file))
}

function avifQuality(width) {
  return width <= 400 ? QUALITY_AVIF_SMALL : QUALITY_AVIF_DEFAULT
}

async function generateVariants(inputPath, name) {
  const variants = { webp: {}, avif: {}, blur: null }
  const originalBuffer = await sharp(inputPath).rotate().toBuffer()
  const metadata = await sharp(originalBuffer).metadata()
  const originalWidth = metadata.width || 2000

  for (const width of WIDTHS.filter((w) => w <= originalWidth)) {
    const resize = sharp(originalBuffer).resize({ width, withoutEnlargement: true })

    const webpPath = path.join(OUT_DIR, `${name}-${width}.webp`)
    await resize.clone().webp({ quality: QUALITY_WEBP }).toFile(webpPath)
    variants.webp[width] = `/images/optimised/${name}-${width}.webp`

    if (GENERATE_AVIF) {
      const avifPath = path.join(OUT_DIR, `${name}-${width}.avif`)
      await resize.clone().avif({ quality: avifQuality(width), effort: 4 }).toFile(avifPath)
      variants.avif[width] = `/images/optimised/${name}-${width}.avif`
    }
  }

  // Tiny blur placeholder saved as an external file so it does not bloat the JS bundle.
  const blurFileName = `${name}-blur.webp`
  const blurPath = path.join(OUT_DIR, blurFileName)
  await sharp(originalBuffer)
    .resize({ width: BLUR_WIDTH, withoutEnlargement: true })
    .webp({ quality: 10 })
    .toFile(blurPath)
  variants.blur = `/images/optimised/${blurFileName}`
  variants.width = originalWidth
  variants.height = metadata.height || 0

  return variants
}

async function main() {
  await ensureDir(OUT_DIR)

  const files = fs
    .readdirSync(SOURCE_DIR)
    .filter((file) => /\.(jpe?g|png)$/i.test(file))

  const manifest = {}

  for (const file of files) {
    const inputPath = path.join(SOURCE_DIR, file)
    const name = fileNameWithoutExt(file)
    console.log(`Processing ${file}...`)
    manifest[name] = await generateVariants(inputPath, name)
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8')
  console.log(`\nGenerated manifest: ${MANIFEST_PATH}`)
  console.log(`Optimised ${files.length} images.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
