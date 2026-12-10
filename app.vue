<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <CursorDot />
</template>

<script setup>
const { restore } = useSide()
onMounted(restore)

// idle beats (meters, pulse, dot matrix) run only while on screen, so a scrolled-away page stops costing frames
const route = useRoute()
const IDLE_BEAT = '.clip.live, .meter i, .halftone'
let idle
const watchIdleBeats = () => {
  idle?.disconnect()
  if (!('IntersectionObserver' in window)) return
  idle = new IntersectionObserver(entries => {
    for (const e of entries) e.target.style.animationPlayState = e.isIntersecting ? 'running' : 'paused'
  }, { rootMargin: '120px 0px' })
  document.querySelectorAll(IDLE_BEAT).forEach(el => idle.observe(el))
}
onMounted(() => { nextTick(watchIdleBeats) })
watch(() => route.fullPath, () => nextTick(watchIdleBeats))
onBeforeUnmount(() => idle?.disconnect())

// lang, canonical, hreflang (id/en) and og:locale for every page
const head = useLocaleHead({ seo: true })
useHead(() => ({ htmlAttrs: { lang: head.value.htmlAttrs?.lang }, link: head.value.link, meta: head.value.meta }))
</script>

<style>
html {
  background-color: var(--bg-primary);
}
body {
  background: transparent; /* the studio light (body::before in main.css) paints above the page colour */
}
html, body {
  margin: 0;
  padding: 0;
}

</style>
