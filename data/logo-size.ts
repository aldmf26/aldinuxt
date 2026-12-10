// Natural pixel size of each project logo, so the browser reserves its box before the image loads (no layout shift).
// Logos not listed here (dead external hosts) fall back to the CSS height only.
export const logoSize: Record<string, [number, number]> = {
  "/projects/carwash-muara-teweh.webp": [150, 150],
  "/projects/kasir-ok.webp": [1221, 674],
  "/projects/laporku.webp": [1536, 1024],
  "/projects/logo_agrika.webp": [287, 203],
  "/projects/tkmr.webp": [1080, 1080],
  "/projects/sdb.webp": [1080, 1080],
  "/projects/jenerymf.webp": [772, 898],
  "https://alditeori.vercel.app/_nuxt/man.5139a8dc.png": [512, 512],
  "/projects/circle.webp": [500, 500],
  "/projects/efw.webp": [1600, 1608],
}
