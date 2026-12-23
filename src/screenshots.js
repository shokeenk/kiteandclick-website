const files = import.meta.glob('./assets/*-*.webp', { eager: true, import: 'default' })

// Props for a screenshot made with `npm run screenshot`. Each one is cropped
// to 16:10 and saved at four widths, and the browser picks the smallest that
// is sharp enough for the visitor's screen.
export function screenshot(name) {
  const file = (width) => files[`./assets/${name}-${width}.webp`]
  return {
    src: file(640),
    srcSet: [400, 640, 960, 1376].map((width) => `${file(width)} ${width}w`).join(', '),
    width: 1376,
    height: 860,
  }
}
