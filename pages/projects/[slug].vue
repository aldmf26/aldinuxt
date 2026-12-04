<template>
  <article v-if="project" class="case">
    <header class="case-hero wrap">
      <p class="track-tag"><i />APPS · BAR {{ String(Number(project.year) - FIRST_YEAR + 1).padStart(2, '0') }} · {{ project.year }}</p>
      <div v-if="projectLogos.length" class="logos">
        <img
          v-for="(logo, index) in projectLogos"
          :key="logo"
          :src="logo"
          :alt="projectLogos.length > 1 ? `${project.title} brand ${index + 1}` : `${project.title} logo`"
          @error="($event.target as HTMLImageElement).remove()"
          height="56"
        />
      </div>
      <h1 class="display">{{ project.title }}</h1>
      <div class="lede-row">
        <p class="lede">{{ localized('subtitle') }}</p>
        <a v-if="project.link" :href="project.link" target="_blank" rel="noopener" class="btn btn-primary"><span>{{ $t('project.live') }} ↗</span></a>
      </div>
      <dl class="meta">
        <div><dt>{{ $t('project.role') }}</dt><dd>{{ localized('role') }}</dd></div>
        <div><dt>{{ $t('project.year') }}</dt><dd class="num">{{ project.year }}</dd></div>
        <div><dt>{{ $t('project.stack') }}</dt><dd>{{ project.techs.join(', ') }}</dd></div>
        <div v-if="localized('impact')"><dt>{{ $t('project.impact') }}</dt><dd>{{ localized('impact') }}</dd></div>
        <div v-if="localized('status')"><dt>{{ $t('project.status') }}</dt><dd>{{ localized('status') }}</dd></div>
      </dl>
    </header>

    <section class="story wrap">
      <div>
        <h2>{{ $t('project.problem') }}</h2>
        <p>{{ localized('problem') }}</p>
      </div>
      <div v-if="Array.isArray(project.solution)">
        <h2>{{ $t('project.built') }}</h2>
        <ul><li v-for="item in localizedList('solution')" :key="item">{{ item }}</li></ul>
      </div>
      <div v-else>
        <h2>{{ $t('project.outcome') }}</h2>
        <p>{{ localized('solution') }}</p>
      </div>
      <div v-if="'decisions' in project">
        <h2>{{ $t('project.decisions') }}</h2>
        <ul><li v-for="item in localizedList('decisions')" :key="item">{{ item }}</li></ul>
      </div>
    </section>

    <section ref="shots" class="shots wrap">
      <template v-for="(img, i) in project.screenshots" :key="i">
        <figure v-if="img.image" :class="{ phone: 'phone' in img }" :style="{ '--i': i }">
          <img :src="img.image" :alt="localizedScreenshot(i, 'title', img.title)" :loading="i ? 'lazy' : 'eager'" decoding="async" width="1600" height="1000" />
          <figcaption>
            <strong>{{ localizedScreenshot(i, 'title', img.title) }}</strong>
            {{ localizedScreenshot(i, 'description', img.description) }}
          </figcaption>
        </figure>
      </template>
    </section>

    <NuxtLink v-if="next" class="next wrap" :to="localePath(`/projects/${next.slug}`)">
      <span class="track-tag"><i />{{ $t('project.more') }}</span>
      <span class="next-name display">{{ next.name }}</span>
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
import { projects } from '~/data/project'
import { projectsData } from '~/data/project-detail'
import { FIRST_YEAR } from '~/data/timeline'

const route = useRoute()
const localePath = useLocalePath()
const { t, te, tm, rt } = useI18n()

const project = computed(() => {
  const slug = route.params.slug as string
  if (!slug) return null
  
  // Find match in projectsData
  const detail = projectsData[slug as keyof typeof projectsData]
  if (detail) {
    // Merge with basic info from projects array (like number, color)
    const basic = projects.find(p => p.slug === slug)
    return { ...basic, ...detail }
  }
  return null
})

const projectLogos = computed<string[]>(() => {
  if (!project.value) return []
  if ('logoUrls' in project.value && Array.isArray(project.value.logoUrls)) {
    return [...project.value.logoUrls]
  }
  if ('logoUrl' in project.value && typeof project.value.logoUrl === 'string') {
    return [project.value.logoUrl]
  }
  return []
})

const localized = (field: string) => {
  if (!project.value) return ''
  const key = `projects.${route.params.slug}.${field}`
  return te(key) ? t(key) : (project.value as Record<string, any>)[field]
}

const localizedList = (field: string): string[] => {
  const key = `projects.${route.params.slug}.${field}`
  // te() skips the fallback locale, so EN keeps the English list in data/ instead of borrowing ID's
  return te(`${key}.0`) ? (tm(key) as unknown[]).map(m => rt(m as string)) : (project.value as Record<string, any>)[field]
}

const localizedScreenshot =(index: number, field: string, fallback: string) => {
  const key = `projects.${route.params.slug}.screenshots.${index}.${field}`
  return te(key) ? t(key) : fallback
}

// Server & Client 404 handling
if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project Not Found', fatal: true })
}

// next project in list order, wrapping around, so the reading never dead-ends
const next = computed(() => {
  const list = projects.filter(p => !p.private)
  const i = list.findIndex(p => p.slug === route.params.slug)
  return list[(i + 1) % list.length]
})

// screenshots stack like tracks: each one tilts in over the last, the covered one sinks back
const shots = ref<HTMLElement>()
useScrollFx(shots, ({ gsap }) => {
  const figs = gsap.utils.toArray<HTMLElement>('figure')
  figs.forEach((fig, i) => {
    gsap.from(fig, { rotationX: -14, yPercent: 12, transformPerspective: 1400, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'top 55%', scrub: true } })
    const nextFig = figs[i + 1]
    if (nextFig) gsap.to(fig, { scale: 0.92, opacity: 0.35, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: nextFig, start: 'top 85%', end: 'top 30%', scrub: true } })
  })
})

useHead({
  title: project.value ? `${project.value.title} · Aldi Fahrizaldi` : 'Project Not Found',
  meta: [
    { name: 'description', content: project.value?.subtitle || '' },
  ],
})
</script>

<style scoped>
.case-hero { display: grid; gap: 22px; padding-top: calc(var(--bar-h) + clamp(48px, 10vh, 120px)); padding-bottom: clamp(40px, 7vh, 80px); }
.logos { display: flex; gap: 12px; }
.logos:not(:has(img)) { display: none; } /* every logo failed to load (e.g. a dead external host) */
.logos img { height: 56px; width: auto; padding: 8px 12px; background: #fff; border-radius: var(--clip-r); }
h1 { font-size: clamp(2.6rem, 0.6rem + 9vw, 13.5rem); margin-left: -0.05em; overflow-wrap: normal; word-break: normal; }
.lede-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 20px 40px; }
.lede { font-size: var(--t-m); line-height: 1.35; max-width: 38rem; }
.meta { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px 32px; padding-top: 20px; border-top: 1px solid var(--line); }
.meta dt { font: 400 var(--t-xs)/1.6 var(--font-mono); color: var(--text-secondary); }
.meta dd { font-size: var(--t-s); font-weight: 600; }
.story { display: grid; grid-template-columns: 1fr 1fr; gap: 32px clamp(32px, 6vw, 96px); padding-block: clamp(48px, 8vh, 96px); }
.story h2 { font: 800 var(--t-l)/1 var(--font-display); font-variation-settings: 'wdth' 112; letter-spacing: -0.03em; margin-bottom: 16px; }
.story p, .story ul { color: var(--text-secondary); max-width: 60ch; }
.story ul { display: grid; gap: 8px; padding-left: 1.1em; list-style: disc; }
.shots:not(:has(figure)) { display: none; }
/* a deck of cards: each screenshot sticks a little lower than the last, so the stack's edges show */
.shots { display: grid; gap: 14vh; padding-bottom: clamp(64px, 10vh, 120px); }
.shots figure { position: sticky; top: calc(var(--bar-h) + 20px + var(--i) * 14px); padding-bottom: 12px; background: var(--bg-primary); will-change: transform, opacity; }
.shots img {
  display: block; width: auto; max-width: 100%; height: auto; max-height: calc(100svh - var(--bar-h) - 150px);
  border-radius: var(--clip-r); border: 1px solid var(--line);
}
figcaption { margin-top: 12px; font-size: var(--t-s); color: var(--text-secondary); max-width: 60ch; }
figcaption strong { display: block; color: var(--text-primary); margin-bottom: 2px; }
.next {
  position: relative; isolation: isolate; display: grid; gap: 12px; padding-block: clamp(48px, 10vh, 120px);
  border-top: 1px solid var(--line); text-decoration: none;
}
.next::before {
  content: ''; position: absolute; inset: 0; z-index: -1; background: var(--clip-code);
  clip-path: inset(0 100% 0 0); transition: clip-path 0.6s var(--ease);
}
.next:hover::before, .next:focus-visible::before { clip-path: inset(0 0 0 0); }
.next:hover, .next:focus-visible { color: var(--clip-code-ink); }
.next-name { font-size: var(--t-xl); overflow-wrap: normal; word-break: normal; transition: translate 0.6s var(--ease); }
.next:hover .next-name { translate: 16px 0; }
@media (max-width: 760px) {
  .meta { grid-template-columns: 1fr 1fr; }
  .story { grid-template-columns: 1fr; }
}
</style>
