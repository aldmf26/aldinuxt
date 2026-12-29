<template>
  <section id="hero" ref="root" class="hero wrap">
    <p class="count num" aria-hidden="true">
      <span v-for="n in 4" :key="n">{{ n }}</span>
    </p>

    <h1 class="display name">
      <span class="w"><span><MagneticText v-if="effects.magneticName" text="FahrizAldi" :push="44" /><template v-else>FahrizAldi</template></span></span>
    </h1>

    <div class="under">
      <p class="lede">{{ $t('hero.lede') }}</p>
      <div class="cta">
        <a class="btn btn-primary" href="#playlist" @click.prevent="play">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
          <span>{{ $t('hero.play') }}</span>
        </a>
        <a class="btn" :href="WA" target="_blank" rel="noopener"><span>{{ $t('contact.whatsapp') }}</span></a>
      </div>
    </div>

    <dl class="meta">
      <div><dt>{{ $t('hero.base') }}</dt><dd>Banjarmasin, ID</dd></div>
      <!-- proof on the first screen: the newest shipped app and the newest beat, one tap each -->
      <div>
        <dt><i class="dot code" />{{ $t('hero.code') }}</dt><dd>Laravel · Nuxt · MySQL</dd>
        <dd class="latest"><NuxtLink :to="localePath(`/projects/${latestApp.slug}`)">{{ $t('hero.latest') }}: {{ latestApp.name }} ↗</NuxtLink></dd>
      </div>
      <div>
        <dt><i class="dot beat" />{{ $t('hero.sound') }}</dt><dd>FL Studio · rap · trap · remix</dd>
        <dd class="latest"><button type="button" :aria-label="`${$t('music.play')}: ${latestBeat.judul}`" @click="playLatest"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>{{ latestBeat.judul }}</button></dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { projects } from '~/data/project'
import { southGun } from '~/data/beats'
import { effects } from '~/data/effects'

const WA = 'https://wa.me/6289541311053'
const localePath = useLocalePath()
const latestApp = projects[0] // data/project.ts lists newest first
const latestBeat = southGun[0] // index 0 of the beats deck too (South Gun goes first there)
const root = ref<HTMLElement>()
let ctx: { revert: () => void } | undefined

// "Play the timeline": glide down to the playlist; its pinned scroll does the rest
function play() {
  const el = document.getElementById('playlist')
  if (!el) return
  const lenis = useNuxtApp().$lenis as any
  lenis ? lenis.scrollTo(el, { duration: 1.2 }) : el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

// glide to the deck and start the newest beat there (BeatsSection listens)
function playLatest() {
  const el = document.getElementById('beats')
  if (!el) return
  const lenis = useNuxtApp().$lenis as any
  lenis ? lenis.scrollTo(el, { duration: 1.2 }) : el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  window.dispatchEvent(new CustomEvent('beats:play', { detail: 0 }))
}

const loaderDone = useState('loaderDone', () => false)

onMounted(async () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !root.value) return
  // the name lands as the loader opens, not underneath it
  if (!loaderDone.value) await new Promise<void>(r => { const stop = watch(loaderDone, v => { if (v) { stop(); r() } }) })
  const { gsap } = await import('gsap')
  ctx = gsap.context(() => {
    // the name settles onto the grid; the count-in squares keep time below (CSS, on the beat)
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('.w > span', { yPercent: 40, duration: 0.9, stagger: 0.06 })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())

// scrolling away fades the track out: the name shrinks toward the transport bar, the rest lifts off first
useScrollFx(root, ({ gsap }) => {
  const st = { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true }
  gsap.to('.name', { scale: 0.55, yPercent: -18, opacity: 0, transformOrigin: '0% 100%', ease: 'none', scrollTrigger: st })
  gsap.to(['.under', '.meta', '.count'], { yPercent: -60, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } })
})
</script>

<style scoped>
.hero {
  min-height: 100svh; container-type: inline-size;
  display: grid; align-content: center; gap: clamp(20px, 3vw, 36px);
  padding-top: calc(var(--bar-h) + 32px); padding-bottom: clamp(28px, 5vh, 56px);
}
.count { display: flex; gap: 14px; font-size: var(--t-xs); color: var(--text-secondary); }
.count span {
  width: 22px; height: 22px; display: grid; place-items: center; border: 1px solid var(--line); border-radius: 3px;
  animation: tick calc(4 * 60s / 140) steps(1) infinite; /* 140 BPM metronome, one square per beat */
}
.count span:nth-child(2) { animation-delay: calc(60s / 140); }
.count span:nth-child(3) { animation-delay: calc(2 * 60s / 140); }
.count span:nth-child(4) { animation-delay: calc(3 * 60s / 140); }
@keyframes tick { 0% { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); } 25% { background: transparent; color: inherit; border-color: var(--line); } }
@media (prefers-reduced-motion: reduce) { .count span { animation: none; } }
.name {
  font-size: clamp(3rem, 13.4cqi, 15rem);
  margin-left: -0.05em; display: grid;
  will-change: transform, opacity; /* scrubbed on scroll: keep it on its own layer, no re-raster per frame */
}
.w { display: block; overflow: hidden; padding-bottom: 0.06em; }
.w > span { display: block; }
/* "Aldi" rests in the accent colour; the magnetic tint still works on top */
.name :deep(.mt-ch:nth-child(n+8)) { color: var(--accent); }
.under {
  display: grid; grid-template-columns: minmax(0, 38rem) auto; justify-content: space-between; align-items: end; gap: 24px 48px;
}
.lede { font-size: var(--t-m); line-height: 1.35; color: var(--text-primary); text-wrap: pretty; }
.cta { display: flex; flex-wrap: wrap; gap: 12px; }
.meta {
  display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 8px clamp(24px, 5vw, 72px);
  padding-top: 18px; border-top: 1px solid var(--line); font-size: var(--t-s);
}
.meta dt { display: flex; align-items: center; gap: 8px; color: var(--text-secondary); font: 400 var(--t-xs)/1.6 var(--font-mono); }
.meta dd { font-weight: 600; }
.meta .latest { margin-top: 6px; font-weight: 500; }
.latest a, .latest button {
  display: inline-flex; align-items: center; gap: 6px; min-height: 24px; padding: 0; border: 0; background: none; cursor: pointer;
  font: inherit; color: var(--accent-text); text-decoration: none;
}
/* hover: the link fills with the accent from the left, like the buttons */
.latest a, .latest button { background: linear-gradient(var(--accent), var(--accent)) no-repeat 0 0 / 0% 100%; transition: background-size 0.45s var(--ease), color 0.3s var(--ease); }
.latest a:hover, .latest button:hover, .latest a:focus-visible, .latest button:focus-visible { color: var(--accent-ink); background-size: 100% 100%; }
.latest svg { width: 12px; height: 12px; fill: currentColor; }
.dot { width: 14px; height: 8px; border-radius: 2px; background: var(--clip-code); }
.dot.beat { background: var(--clip-beat); }

@media (max-width: 760px) {
  .hero { min-height: auto; align-content: start; padding-top: calc(var(--bar-h) + 40px); padding-bottom: 56px; }
  .name { font-size: 19.5cqi; font-variation-settings: 'wdth' 75; letter-spacing: -0.015em; line-height: 0.88; }
  .under { grid-template-columns: 1fr; }
  .cta .btn { flex: 1 1 100%; }
  .meta { grid-template-columns: 1fr 1fr; }
  .meta div:first-child { grid-column: 1 / -1; }
}
@media (min-width: 760px) { .name { font-size: clamp(3rem, 18.5cqi, 15rem); } }
</style>
