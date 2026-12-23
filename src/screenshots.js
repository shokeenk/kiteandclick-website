import mba400 from './assets/mba-400.webp'
import mba640 from './assets/mba-640.webp'
import mba960 from './assets/mba-960.webp'
import mba1376 from './assets/mba-1376.webp'
import gfs400 from './assets/gfs-400.webp'
import gfs640 from './assets/gfs-640.webp'
import gfs960 from './assets/gfs-960.webp'
import gfs1376 from './assets/gfs-1376.webp'
import sfa400 from './assets/sfa-400.webp'
import sfa640 from './assets/sfa-640.webp'
import sfa960 from './assets/sfa-960.webp'
import sfa1376 from './assets/sfa-1376.webp'

// Each screenshot is cropped to 16:10 and saved at four widths. The browser
// picks the smallest one that is sharp enough for the visitor's screen.
const screenshot = (w400, w640, w960, w1376) => ({
  src: w640,
  srcSet: `${w400} 400w, ${w640} 640w, ${w960} 960w, ${w1376} 1376w`,
  width: 1376,
  height: 860,
})

export const mba = screenshot(mba400, mba640, mba960, mba1376)
export const gfs = screenshot(gfs400, gfs640, gfs960, gfs1376)
export const sfa = screenshot(sfa400, sfa640, sfa960, sfa1376)
