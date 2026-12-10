<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <CursorDot />
</template>

<script setup>
const { restore } = useSide()
onMounted(restore)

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
