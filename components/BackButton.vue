<template>
  <button type="button" class="back" @click="back">
    <!-- rewind glyph from the transport bar: two triangles pointing left -->
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 6v12l-8-6zM20 6v12l-8-6z" /></svg>
    <span>{{ $t('nav.back') }}</span>
  </button>
</template>

<script setup lang="ts">
// Goes back inside the site when there is history from the site; a direct visit (shared link) goes home.
const router = useRouter()
const localePath = useLocalePath()
function back() {
  if (window.history.state?.back) router.back()
  else navigateTo(localePath('/'))
}
</script>

<style scoped>
.back {
  position: relative; isolation: isolate; overflow: hidden; justify-self: start; align-self: start;
  display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 18px 0 12px;
  border: 2px solid var(--text-primary); border-radius: var(--clip-r);
  background: transparent; color: var(--text-primary); cursor: pointer;
  font: 500 15px/1 var(--font-body);
  transition: color 0.45s var(--ease), border-color 0.45s var(--ease);
}
/* fill wipes in from the left with the visitor's accent, so it follows the theme switcher */
.back::before {
  content: ''; position: absolute; inset: 0; z-index: -1; background: var(--accent);
  clip-path: inset(0 100% 0 0); transition: clip-path 0.45s var(--ease);
}
.back svg { width: 20px; height: 20px; fill: currentColor; flex: none; }
.back:focus-visible { color: var(--accent-ink); border-color: var(--accent); }
.back:focus-visible::before { clip-path: inset(0 0 0 0); }
@media (hover: hover) {
  .back:hover { color: var(--accent-ink); border-color: var(--accent); }
  .back:hover::before { clip-path: inset(0 0 0 0); }
}
.back:active { scale: 0.98; }
@media (prefers-reduced-motion: reduce) { .back, .back::before { transition: none; } }
</style>
