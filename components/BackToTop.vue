<template>
  <button
    type="button"
    class="top"
    :class="{ shown, 'other-side': miniDocked }"
    :tabindex="shown ? 0 : -1"
    :aria-label="$t('nav.toTop')"
    @click="toTop"
  >
    <!-- DAW "go to start" glyph, turned to point up: a bar with one triangle -->
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v2H5zM12 8l7 10H5z" /></svg>
  </button>
</template>

<script setup lang="ts">
// Appears after the first screen of scrolling and hides again at the top of the page.
const shown = ref(false)
const miniDocked = useState('miniDocked', () => false)
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// hidden while the footer is on screen, so it never covers the footer copy
let footerIn = false
// phones: shown only while scrolling back up, when going to the top is the likely intent, so it never sits over content being read
let lastY = 0
const touch = () => matchMedia('(pointer: coarse)').matches
function onScroll() {
  const y = window.scrollY
  const goingUp = y < lastY - 4
  lastY = y
  shown.value = y > window.innerHeight * 0.8 && !footerIn && (!touch() || goingUp)
}

function toTop() {
  const lenis = useNuxtApp().$lenis as any
  if (lenis) lenis.scrollTo(0, { duration: reduce() ? 0 : 1.2 })
  else window.scrollTo({ top: 0, behavior: reduce() ? 'auto' : 'smooth' })
}

let io: IntersectionObserver | undefined
onMounted(() => {
  const footer = document.getElementById('contact')
  if (footer) {
    io = new IntersectionObserver(([e]) => { footerIn = !!e?.isIntersecting; onScroll() }, { threshold: 0.15 })
    io.observe(footer)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); io?.disconnect() })
</script>

<style scoped>
.top {
  position: fixed; right: clamp(16px, 3vw, 32px); bottom: clamp(16px, 3vw, 28px);
  z-index: 90; width: 48px; height: 48px; display: grid; place-items: center;
  border: 2px solid var(--text-primary); border-radius: var(--clip-r);
  background: var(--bg-primary); color: var(--text-primary); cursor: pointer; overflow: hidden; isolation: isolate;
  opacity: 0; translate: 0 12px; pointer-events: none;
  transition: opacity 0.35s var(--ease), translate 0.35s var(--ease), color 0.45s var(--ease), border-color 0.45s var(--ease);
}
/* after the first screen it sits faint, so it never covers much; hover or focus brings it fully up */
.top.shown { opacity: 0.35; translate: 0 0; pointer-events: auto; }
@media (hover: hover) { .top.shown:hover { opacity: 1; } }
.top.shown:focus-visible { opacity: 1; }
/* the floating beat player takes the right side while it is docked: the button moves to the left */
.top.other-side { right: auto; left: clamp(16px, 3vw, 32px); }
/* fill rises from the bottom in the visitor's accent, so it follows the theme switcher */
.top::before {
  content: ''; position: absolute; inset: 0; z-index: -1; background: var(--accent);
  clip-path: inset(100% 0 0 0); transition: clip-path 0.45s var(--ease);
}
.top svg { width: 20px; height: 20px; fill: currentColor; }
.top:focus-visible, .top:focus-visible::before { outline: none; }
.top:focus-visible { color: var(--accent-ink); border-color: var(--accent); }
.top:focus-visible::before { clip-path: inset(0 0 0 0); }
@media (hover: hover) {
  .top:hover { color: var(--accent-ink); border-color: var(--accent); }
  .top:hover::before { clip-path: inset(0 0 0 0); }
}
.top:active { scale: 0.96; }
@media (pointer: coarse) { .top { width: 44px; height: 44px; } .top.shown { opacity: 0.9; } }
@media (prefers-reduced-motion: reduce) { .top, .top::before { transition: none; } }
</style>
