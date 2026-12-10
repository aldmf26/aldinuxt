<template>
  <div ref="dot" class="cursor-dot" :class="{ on: over }" aria-hidden="true" />
</template>

<script setup lang="ts">
// Accent dot that trails the pointer. Desktop mouse only; grows over links and buttons.
const dot = ref<HTMLElement>()
const over = ref(false)
let raf = 0, x = -100, y = -100, tx = -100, ty = -100, live = false
let idle: ReturnType<typeof setTimeout> | undefined

const tick = () => {
  x += (tx - x) * 0.22
  y += (ty - y) * 0.22
  if (dot.value) dot.value.style.transform = `translate3d(${x}px, ${y}px, 0)`
  raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0
}
const move = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse') return
  tx = e.clientX; ty = e.clientY
  if (!live) { x = tx; y = ty; live = true; dot.value?.classList.add('live') }
  over.value = !!(e.target as HTMLElement).closest('a, button, [role="button"], .ch')
  if (!raf) raf = requestAnimationFrame(tick)
  dot.value?.classList.remove('rest')
  clearTimeout(idle)
  idle = setTimeout(() => dot.value?.classList.add('rest'), 1200)
}
const leave = () => { live = false; dot.value?.classList.remove('live') }

onMounted(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  window.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', leave)
})
onBeforeUnmount(() => {
  window.removeEventListener('pointermove', move)
  document.removeEventListener('pointerleave', leave)
  cancelAnimationFrame(raf)
  clearTimeout(idle)
})
</script>

<style scoped>
.cursor-dot {
  position: fixed; left: 0; top: 0; z-index: 9999; pointer-events: none;
  width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;
  background: var(--accent); opacity: 0; will-change: transform;
  transition: width 0.35s var(--ease), height 0.35s var(--ease), margin 0.35s var(--ease), opacity 0.3s, background-color 0.35s;
}
.cursor-dot.live { opacity: 0.9; }
.cursor-dot.rest, .cursor-dot.on.rest { opacity: 0; }
.cursor-dot.on { width: 44px; height: 44px; margin: -22px 0 0 -22px; opacity: 0.22; }
</style>

