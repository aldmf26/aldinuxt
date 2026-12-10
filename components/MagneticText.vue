<template>
  <span ref="root" class="mt">
    <span class="mt-sr">{{ text }}</span>
    <span v-for="(ch, i) in chars" :key="i" class="mt-ch" aria-hidden="true">{{ ch }}</span>
  </span>
</template>

<script setup lang="ts">
// Magnetic Type: letters near the cursor are pushed away by a spring and tint to the accent,
// then spring back when the cursor leaves. Mouse only; off for reduced motion.
const props = withDefaults(defineProps<{ text: string; radius?: number; push?: number }>(), {
  radius: 120,
  push: 70,
})

const root = ref<HTMLElement>()
const chars = computed(() => [...props.text].map((c) => (c === ' ' ? ' ' : c)))

type L = { el: HTMLElement; cx: number; cy: number; x: number; y: number; vx: number; vy: number; hot: number }
let items: L[] = []
let mouse: { x: number; y: number } | null = null
let raf = 0
let last = 0
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function measure() {
  // offset* ignores transforms, so the rest position stays stable while letters move
  items = [...root.value!.querySelectorAll<HTMLElement>('.mt-ch')].map((el) => ({
    el,
    cx: el.offsetLeft + el.offsetWidth / 2,
    cy: el.offsetTop + el.offsetHeight / 2,
    x: 0, y: 0, vx: 0, vy: 0, hot: 0,
  }))
}

function frame(t: number) {
  const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016)
  last = t
  let busy = false
  for (const it of items) {
    let tx = 0, ty = 0, hot = 0
    if (mouse) {
      const dx = it.cx - mouse.x, dy = it.cy - mouse.y
      const d = Math.hypot(dx, dy)
      if (d < props.radius) {
        const f = 1 - d / props.radius // 1 at cursor, 0 at edge
        tx = (dx / (d || 1)) * props.push * f
        ty = (dy / (d || 1)) * props.push * f
        hot = f
      }
    }
    // damped spring toward the push target: stiffness 170, damping 16 (elastic, slight overshoot)
    it.vx += ((tx - it.x) * 170 - it.vx * 16) * dt
    it.vy += ((ty - it.y) * 170 - it.vy * 16) * dt
    it.x += it.vx * dt
    it.y += it.vy * dt
    it.hot += (hot - it.hot) * Math.min(1, dt * 10)
    it.el.style.transform = `translate(${it.x.toFixed(2)}px, ${it.y.toFixed(2)}px)`
    it.el.style.setProperty('--hot', it.hot.toFixed(3))
    if (Math.abs(it.vx) + Math.abs(it.vy) + Math.abs(it.x - tx) + Math.abs(it.y - ty) > 0.05) busy = true
  }
  raf = mouse || busy ? requestAnimationFrame(frame) : 0
  if (!raf) last = 0
}

function kick() {
  if (!raf) raf = requestAnimationFrame(frame)
}

function onMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || reduced() || !root.value) return
  const r = root.value.getBoundingClientRect()
  mouse = { x: e.clientX - r.left, y: e.clientY - r.top }
  kick()
}

function onOut(e: PointerEvent) {
  // cursor left the window
  if (!e.relatedTarget) { mouse = null; kick() }
}

function onResize() {
  measure()
}

onMounted(() => {
  if (reduced()) return
  measure()
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerout', onOut)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerout', onOut)
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.mt { display: inline-block; position: relative; white-space: pre; }
.mt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.mt-ch {
  display: inline-block; will-change: transform;
  color: color-mix(in srgb, var(--mt-hot, #ffd166) calc(var(--hot, 0) * 100%), currentColor);
}
</style>
