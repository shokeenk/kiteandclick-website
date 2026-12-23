// Turns a website screenshot into the WebP files the site uses.
// Usage: npm run screenshot -- <name> <path to image>
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const WIDTHS = [400, 640, 960, 1376] // keep in step with src/screenshots.js
const [name, file] = process.argv.slice(2)

if (!file || !/^[a-z0-9]+$/.test(name)) {
  console.error('Usage: npm run screenshot -- <name> <path to image>')
  console.error('The name can only use lowercase letters and numbers, like "mba".')
  process.exit(1)
}

const { width, height } = await sharp(file).metadata()
if (width < 1376 || height < 860) {
  console.warn(`This image is ${width}x${height}. Use at least 1376x860 to keep it sharp.`)
}

for (const w of WIDTHS) {
  const output = fileURLToPath(new URL(`../src/assets/${name}-${w}.webp`, import.meta.url))
  await sharp(file)
    .resize(w, w / 1.6, { fit: 'cover', position: 'top' })
    .webp({ quality: 78, effort: 6 })
    .toFile(output)
  console.log(`Saved src/assets/${name}-${w}.webp`)
}
