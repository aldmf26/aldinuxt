<template>
  <canvas ref="cv" class="halftone" role="img" :aria-label="$t('about.portraitAlt')" />
</template>

<script setup lang="ts">
// aldi.png as an LED dot matrix. The dots are painted once into a bitmap; each frame only blits it and
// redraws the few dots the cursor knocked loose (in the accent colour). Nothing runs while it is at rest.
// The beat pulse is a CSS animation on the canvas, so it costs the compositor, not the main thread.
const cv = ref<HTMLCanvasElement>()
let raf = 0
let ro: ResizeObserver | undefined
let mo: MutationObserver | undefined

onMounted(() => {
  const canvas = cv.value!
  const ctx = canvas.getContext('2d')!
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const N = matchMedia('(pointer: coarse)').matches ? 48 : 70 // fewer dots on phones
  type Dot = { hx: number, hy: number, x: number, y: number, r: number, vx: number, vy: number }
  let dots: Dot[] = []
  let lum: number[] = []
  let still: HTMLCanvasElement | undefined // every dot at home, in the ink colour
  let accent = ''
  const mouse = { x: -1e4, y: -1e4 }

  const img = new Image()
  img.src = '/aldi.png'

  // grid positions depend on the canvas size; brightness is sampled once
  function build() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2))
    if (!size || !lum.length) return
    canvas.width = canvas.height = size
    const cell = size / N
    dots = []
    lum.forEach((l, i) => {
      const r = (1 - l) * cell * 0.5 // max diameter = one cell, so a dot's home square never touches a neighbour
      if (r < cell * 0.08) return // near-white background stays empty
      const hx = ((i % N) + 0.5) * cell, hy = (Math.floor(i / N) + 0.5) * cell
      dots.push({ hx, hy, x: hx, y: hy, r, vx: 0, vy: 0 })
    })
    paintStill()
  }

  // re-run when the theme or accent changes
  function paintStill() {
    if (!dots.length) return
    const style = getComputedStyle(canvas)
    accent = style.getPropertyValue('--accent').trim()
    still ??= document.createElement('canvas')
    still.width = still.height = canvas.width
    const s = still.getContext('2d')!
    s.fillStyle = style.color
    s.beginPath()
    for (const d of dots) { s.moveTo(d.hx + d.r, d.hy); s.arc(d.hx, d.hy, d.r, 0, Math.PI * 2) }
    s.fill()
    frame()
  }

  img.onload = () => {
    const off = document.createElement('canvas')
    off.width = off.height = N
    const o = off.getContext('2d', { willReadFrequently: true })!
    o.drawImage(img, 0, 0, N, N)
    const px = o.getImageData(0, 0, N, N).data
    lum = Array.from({ length: N * N }, (_, i) => (px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114) / 255)
    build()
  }

  // one physics + paint step; returns whether anything is still moving
  function frame() {
    if (!still) return false
    const R = canvas.width * 0.14
    const loose: Dot[] = []
    for (const d of dots) {
      const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy)
      if (dist < R && dist > 0) { const f = (1 - dist / R) * 6; d.vx += (dx / dist) * f; d.vy += (dy / dist) * f }
      if (d.vx || d.vy || d.x !== d.hx || d.y !== d.hy) {
        d.vx = (d.vx + (d.hx - d.x) * 0.06) * 0.82
        d.vy = (d.vy + (d.hy - d.y) * 0.06) * 0.82
        d.x += d.vx; d.y += d.vy
        if (Math.abs(d.vx) + Math.abs(d.vy) < 0.02 && Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) < 0.3) { d.x = d.hx; d.y = d.hy; d.vx = d.vy = 0 }
        else loose.push(d)
      }
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(still, 0, 0)
    if (loose.length) {
      for (const d of loose) ctx.clearRect(d.hx - d.r - 1, d.hy - d.r - 1, d.r * 2 + 2, d.r * 2 + 2) // lift it off its home spot
      ctx.fillStyle = accent
      ctx.beginPath()
      for (const d of loose) { ctx.moveTo(d.x + d.r, d.y); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2) }
      ctx.fill()
    }
    return loose.length > 0
  }

  const loop = () => { raf = frame() || mouse.x > -1e4 ? requestAnimationFrame(loop) : 0 }
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop) }

  if (!reduce) {
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect(), k = canvas.width / r.width
      mouse.x = (e.clientX - r.left) * k
      mouse.y = (e.clientY - r.top) * k
      wake()
    })
    canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4 })
  }
  ro = new ResizeObserver(build)
  ro.observe(canvas)
  mo = new MutationObserver(paintStill)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-side', 'data-accent'] })
})

onBeforeUnmount(() => { cancelAnimationFrame(raf); ro?.disconnect(); mo?.disconnect() })
</script>

<style scoped>
.halftone {
  display: block; width: 100%; aspect-ratio: 1; color: var(--text-primary); touch-action: pan-y;
  animation: kick calc(60s / 140) ease-out infinite; /* 140 BPM, same clock as the hero count-in */
}
@keyframes kick { 0% { scale: 1.025; } 100% { scale: 1; } }
@media (prefers-reduced-motion: reduce) { .halftone { animation: none; } }
</style>
