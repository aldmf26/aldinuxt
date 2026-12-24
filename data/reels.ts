// Reels and TikToks with Aldi's music. `ig` = Instagram shortcode, `tt` = TikTok video id.
// The cover is public/reels/<id>.webp; the role (and the name, when it needs translating) is reels.items.<id> in the locales.

export type Reel = { id: string; name?: string; ig?: string; tt?: string }

export const reels: Reel[] = [
  { id: 'mc-rum', name: 'MC RUM', ig: 'Da4unBFvvjX' },
  { id: 'south-gun', name: 'South Gun', ig: 'DX0z4XQpx-F' },
  { id: 'rambut-nenek', name: 'Rambut Nenek', tt: '7334729306624576773' },
  { id: 'hybrid-trap', name: 'Hybrid trap', ig: 'DP1aYMUkgYr' },
  { id: 'dari-mulut', tt: '7631211229369126152' },
  { id: 'drum-pad', name: 'Drum pad', tt: '7165104864849186074' },
]

export const embedUrl = (r: Reel) => r.tt
  ? `https://www.tiktok.com/player/v1/${r.tt}?autoplay=1&rel=0`
  : `https://www.instagram.com/reel/${r.ig}/embed/`
