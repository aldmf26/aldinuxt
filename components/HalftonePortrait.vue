<template>
  <canvas ref="cv" class="halftone" role="img" :aria-label="$t('about.portraitAlt')" />
</template>

<script setup lang="ts">
// aldi.png as an LED dot matrix: dots kick on the beat, scatter from the cursor in the accent colour, then settle.
import { BPM } from '~/data/timeline'

const cv = ref<HTMLCanvasElement>()
let raf = 0
let io: IntersectionObserver | undefined
let ro: ResizeObserver | undefined

onMounted(() => {
  const canvas = cv.value!
  const ctx = canvas.getContext('2d')!
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const N = matchMedia('(pointer: coarse)').matches ? 48 : 70 // fewer dots on phones
  type Dot = { hx: number, hy: number, x: number, y: number, r: number, vx: number, vy: number }
  let dots: Dot[] = []
  let lum: number[] = []
  const mouse = { x: -1e4, y: -1e4 }

  const img = new Image()
  img.src = '/aldi.png'

  // grid positions depend on the canvas size; brightness is sampled once
  function build() {
    const size = Math.round(canvas.clientWidth * devicePixelRatio)
    if (!size || !lum.length) return
    canvas.width = canvas.height = size
    const cell = size / N
    dots = []
    lum.forEach((l, i) => {
      const r = (1 - l) * cell * 0.6
      if (r < cell * 0.1) return // near-white background stays empty
      const hx = ((i % N) + 0.5) * cell, hy = (Math.floor(i / N) + 0.5) * cell
      dots.push({ hx, hy, x: hx, y: hy, r, vx: 0, vy: 0 })
    })
    if (reduce) draw(0)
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

  function draw(t: number) {
    const style = getComputedStyle(canvas) // follows the theme and the accent picker
    const ink = style.color, accent = style.getPropertyValue('--accent').trim()
    const beat = reduce ? 0 : Math.pow(1 - ((t / 1000) * (BPM / 60)) % 1, 4) // kick on every beat, then decay
    const R = canvas.width * 0.14
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const d of dots) {
      if (!reduce) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy)
        if (dist < R && dist > 0) { const f = (1 - dist / R) * 6; d.vx += (dx / dist) * f; d.vy += (dy / dist) * f }
        d.vx = (d.vx + (d.hx - d.x) * 0.06) * 0.82
        d.vy = (d.vy + (d.hy - d.y) * 0.06) * 0.82
        d.x += d.vx; d.y += d.vy
      }
      ctx.fillStyle = Math.hypot(d.x - d.hx, d.y - d.hy) > 4 ? accent : ink
      ctx.beginPath()
      ctx.arc(d.x, d.y, Math.max(0.4, d.r * (1 + beat * 0.25)), 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const loop = (t: number) => { draw(t); raf = requestAnimationFrame(loop) }

  if (!reduce) {
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = (e.clientX - r.left) * devicePixelRatio
      mouse.y = (e.clientY - r.top) * devicePixelRatio
    })
    canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4 })
    // only animate while on screen
    io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)
  }
  ro = new ResizeObserver(build)
  ro.observe(canvas)
})

onBeforeUnmount(() => { cancelAnimationFrame(raf); io?.disconnect(); ro?.disconnect() })
</script>

<style scoped>
.halftone { display: block; width: 100%; aspect-ratio: 1; color: var(--text-primary); touch-action: pan-y; }
</style>
