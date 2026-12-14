// Generates web-optimised portrait assets from the original photo.
import sharp from 'sharp'

const SRC = 'portrait-source.jpeg'
const OUT = 'public/images'

const meta = await sharp(SRC).metadata()
console.log(`source ${meta.width}x${meta.height}`)

for (const w of [720, 1200]) {
  await sharp(SRC).resize({ width: w }).webp({ quality: 78 }).toFile(`${OUT}/portrait-${w}.webp`)
}
// Pre-graded monochrome base layer for the flashlight overlay.
await sharp(SRC).resize({ width: 1200 }).grayscale().linear(1.15, -18).webp({ quality: 72 }).toFile(`${OUT}/portrait-mono-1200.webp`)
await sharp(SRC).resize({ width: 720 }).grayscale().linear(1.15, -18).webp({ quality: 72 }).toFile(`${OUT}/portrait-mono-720.webp`)

// Detail crops, expressed as fractions of the source so they survive re-exports.
const crops = {
  'detail-face': [0.36, 0.25, 0.3, 0.24],
  'detail-watch': [0.4, 0.62, 0.22, 0.13],
  'detail-eagle': [0.56, 0.5, 0.17, 0.14],
}
for (const [name, [x, y, w, h]] of Object.entries(crops)) {
  await sharp(SRC)
    .extract({
      left: Math.round(x * meta.width),
      top: Math.round(y * meta.height),
      width: Math.round(w * meta.width),
      height: Math.round(h * meta.height),
    })
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(`${OUT}/${name}.webp`)
}
console.log('done')
