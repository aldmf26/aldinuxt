<template>
  <section id="reels" class="reels wrap">
    <header ref="head" class="sec-head">
      <h2 class="display">{{ $t('reels.title') }}</h2>
      <p>{{ $t('reels.sub') }}</p>
    </header>

    <!-- a patch bay: one unit (the screen), one cable to every video that carries the music -->
    <div ref="patch" class="patch">
      <svg class="cables" aria-hidden="true">
        <mask id="reel-captions" maskUnits="userSpaceOnUse" x="-50" y="-50" :width="size.w + 100" :height="size.h + 100">
          <rect x="-50" y="-50" :width="size.w + 100" :height="size.h + 100" fill="#fff" />
          <rect v-for="(h, i) in holes" :key="i" v-bind="h" fill="#000" />
        </mask>
        <g v-if="cables.length" mask="url(#reel-captions)">
          <template v-for="(d, i) in cables" :key="i">
            <path v-if="i !== cur" :d="d" />
          </template>
          <path :key="`live-${cur}`" class="live" pathLength="1" :d="cables[cur]" />
          <path class="signal" pathLength="1" :d="cables[cur]" />
        </g>
      </svg>

      <div ref="unit" class="unit" role="region" :aria-label="$t('reels.screen')">
        <div class="who">
          <img src="/aldi.png" alt="" width="44" height="44" loading="lazy">
          <strong>AldMF</strong>
          <a class="link" href="https://www.instagram.com/aldiiimf/" target="_blank" rel="noopener">Instagram</a>
          <a class="link" href="https://www.tiktok.com/@untabeat" target="_blank" rel="noopener">TikTok</a>
        </div>
        <div class="screen">
          <img :src="cover(active)" :width="dims[active.id]?.[0]" :height="dims[active.id]?.[1]" alt="" loading="lazy">
          <div class="idle">
            <p class="idle-name display">{{ nameOf(active) }}</p>
            <p>{{ $t(`reels.items.${active.id}.role`) }}</p>
            <button type="button" class="btn btn-primary" :disabled="playing" @click="play"><span>{{ $t(playing ? 'reels.loading' : 'reels.play') }}</span></button>
          </div>
          <!-- nothing from Instagram or TikTok loads before a click -->
          <iframe
            v-if="playing"
            :key="active.id"
            :src="embedUrl(active)"
            :title="nameOf(active)"
            allow="autoplay; encrypted-media; fullscreen"
            scrolling="no"
          />
        </div>
        <div class="outs" aria-hidden="true">
          <i v-for="(r, i) in reels" :key="r.id" ref="outs" class="jack" :class="{ on: i === cur }" :style="{ order: order.indexOf(i) }" />
        </div>
      </div>

      <ul class="wall">
        <li v-for="(r, i) in reels" :key="r.id">
          <button ref="cards" type="button" class="card" :aria-pressed="i === cur" @click="plug(i)">
            <i class="jack" :class="{ on: i === cur }" aria-hidden="true" />
            <img class="pic" :src="cover(r)" alt="" width="280" height="280" loading="lazy">
            <strong>{{ nameOf(r) }}</strong>
            <small>{{ $t(`reels.items.${r.id}.role`) }}</small>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { embedUrl, reels, type Reel } from '~/data/reels'

const { t } = useI18n()
const head = ref<HTMLElement>()
useScrollFx(head, fx => maskReveal(fx, 'h2'))

const cover = (r: Reel) => `/reels/${r.id}.webp`
// intrinsic size of each cover, so the browser reserves its box before the image lands (no CLS)
const dims: Record<string, [number, number]> = { 'dari-mulut': [540, 960], 'drum-pad': [560, 700], 'hybrid-trap': [560, 316], 'mc-rum': [560, 996], 'rambut-nenek': [360, 448], 'south-gun': [560, 996] }
const nameOf = (r: Reel) => r.name ?? t(`reels.items.${r.id}.name`)

const cur = ref(0)
const active = computed(() => reels[cur.value]!)
const playing = ref(false)

const patch = ref<HTMLElement>()
const unit = ref<HTMLElement>()
const outs = ref<HTMLElement[]>([])
const cards = ref<HTMLElement[]>([])

function play() {
  playing.value = true
  window.dispatchEvent(new Event('reel:play')) // the beat deck pauses
}
function stop() { playing.value = false }

function plug(i: number) {
  cur.value = i
  play()
  // where the screen is not pinned (phones), bring it back into view
  if (!unit.value || getComputedStyle(unit.value).position === 'sticky') return
  unit.value.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

/* ---------- cables: measured from the real jack positions ---------- */
type Point = [number, number]
const size = ref({ w: 0, h: 0 })
const cables = ref<string[]>([])
const holes = ref<{ x: number; y: number; width: number; height: number }[]>([])
const order = ref(reels.map((_, i) => i))
let unitTop = 0

function centre(el: Element, box: DOMRect): Point {
  const r = el.getBoundingClientRect()
  return [r.x + r.width / 2 - box.x, r.y + r.height / 2 - box.y]
}

function route() {
  const box = patch.value!.getBoundingClientRect()
  const down = matchMedia('(max-width: 760px)').matches
  const ends = cards.value.map(c => centre(c.querySelector('.jack')!, box))
  // sockets follow the order of their targets, so the cables fan out instead of crossing
  const axis = down ? 0 : 1
  order.value = reels.map((_, i) => i).sort((a, b) => ends[a]![axis] - ends[b]![axis] || a - b)
  // the sockets are evenly spaced: slot k is the k-th position, whatever order the DOM has right now
  const slots = outs.value.map(o => centre(o, box)).sort((a, b) => a[axis] - b[axis])
  cables.value = ends.map(([X, Y], i) => {
    const [x, y] = slots[order.value.indexOf(i)]!
    if (down) return `M${x} ${y}C${x} ${y + 60} ${X} ${Y - 60} ${X} ${Y}`
    const pull = Math.max(60, (X - x) * 0.45)
    return `M${x} ${y}C${x + pull} ${y + 50} ${X - pull} ${Y + 50} ${X} ${Y}` // both handles sit lower, so the cable sags
  })
}

function measure() {
  if (!patch.value || !unit.value) return
  const box = patch.value.getBoundingClientRect()
  unitTop = unit.value.getBoundingClientRect().y - box.y
  size.value = { w: box.width, h: box.height }
  // cables are cut out behind the captions so the names stay readable
  holes.value = cards.value.map(c => {
    const card = c.getBoundingClientRect()
    const pic = c.querySelector('.pic')!.getBoundingClientRect()
    return { x: card.x - box.x - 4, y: pic.bottom - box.y, width: card.width + 8, height: card.bottom - pic.bottom + 6 }
  })
  route()
}

// on scroll only the pinned unit moves; skip the work while it is not pinned
let frame = 0
function onScroll() {
  frame ||= requestAnimationFrame(() => {
    frame = 0
    if (!patch.value || !unit.value) return
    const top = unit.value.getBoundingClientRect().y - patch.value.getBoundingClientRect().y
    if (Math.abs(top - unitTop) < 0.5) return
    unitTop = top
    route()
  })
}

let ro: ResizeObserver | undefined
onMounted(() => {
  ro = new ResizeObserver(measure)
  ro.observe(patch.value!)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('deck:play', stop)
})
onBeforeUnmount(() => {
  ro?.disconnect()
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('deck:play', stop)
})
</script>

<style scoped>
.reels { --live: var(--accent); padding-block: clamp(64px, 10vh, 120px); }
/* light themes: the plain accent is too pale for a thin line */
:root:is([data-accent='hijau'], [data-accent='kuning']) .reels { --live: color-mix(in oklab, var(--accent) 72%, var(--text-primary)); }
.sec-head { gap: 18px; }
.sec-head p { max-width: none; }

.patch { position: relative; isolation: isolate; display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: clamp(64px, 8vw, 112px); align-items: start; }

/* ---------- the unit ---------- */
.unit {
  position: sticky; top: calc(var(--bar-h) + 16px); scroll-margin-top: calc(var(--bar-h) + 16px); padding: 12px; border-radius: 14px;
  background: var(--bg-elevated); border: 1px solid var(--border-strong); box-shadow: var(--shadow);
}
.who { display: flex; align-items: center; gap: 12px; padding: 2px 2px 12px; }
.who img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; }
.who strong { flex: 1; font-size: 1.15rem; }
.who a { padding: 10px 2px; font-size: var(--t-s); }
/* the screen is a device: dark on every theme */
.screen { position: relative; height: min(560px, calc(100svh - var(--bar-h) - 122px)); border-radius: 6px; overflow: hidden; background: #0b0a09; color: #f5eedc; }
.screen > img, .screen iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; object-fit: cover; }
.idle { position: absolute; inset: 0; display: grid; align-content: end; justify-items: start; gap: 12px; padding: 20px; background: linear-gradient(transparent 35%, #0b0a09 78%); font-size: var(--t-s); line-height: 1.45; }
.idle-name { font-size: 2.6rem; }

.outs { position: absolute; right: -7px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: space-evenly; padding-block: 90px; }
.jack { width: 14px; height: 14px; border-radius: 50%; background: var(--bg-primary); border: 3px solid var(--text-muted); }
.jack.on { border-color: var(--live); background: var(--accent-ink); }

/* ---------- the wall ---------- */
.wall { list-style: none; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px clamp(20px, 2vw, 28px); align-self: stretch; align-content: space-between; }
.card { position: relative; display: block; width: 100%; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.pic { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; object-position: top; border-radius: 6px; background: var(--bg-elevated); transition: scale 0.5s var(--ease); }
.card strong { display: block; margin-top: 12px; font: 800 var(--t-m)/1.1 var(--font-display); font-variation-settings: 'wdth' 112; letter-spacing: -0.02em; }
.card small { display: block; margin-top: 4px; font-size: var(--t-s); line-height: 1.35; color: var(--text-secondary); }
.card .jack { position: absolute; z-index: 1; left: -7px; top: 32px; }
.card[aria-pressed='true'] .pic { box-shadow: 0 0 0 3px var(--live); }
.card:focus-visible { outline: 3px solid var(--text-primary); outline-offset: 6px; }
@media (hover: hover) { .card:hover .pic { scale: 1.025; } }

/* ---------- cables, behind the cards ---------- */
.cables { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; overflow: visible; pointer-events: none; fill: none; stroke-linecap: round; }
.cables path { stroke: color-mix(in oklab, var(--text-primary) 24%, var(--bg-primary)); stroke-width: 2; }
.cables .live { stroke: var(--live); stroke-width: 4; stroke-dasharray: 1; animation: plug 0.7s var(--ease) both; }
.cables .signal { stroke: var(--text-primary); stroke-dasharray: 0.03 0.22; animation: flow 1.7s linear infinite; }
@keyframes plug { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes flow { from { stroke-dashoffset: 0.25; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .cables .signal { display: none; } }

@media (max-width: 1000px) { .wall { grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; } }
@media (max-width: 760px) {
  .patch { grid-template-columns: minmax(0, 1fr); gap: 56px; }
  .unit { position: relative; top: 0; }
  .screen { height: min(560px, 72svh); }
  .outs { inset: auto 0 -7px; flex-direction: row; padding: 0 24px; }
  .wall { gap: 28px 16px; }
  .card .jack { left: calc(50% - 7px); top: -7px; }
  .cables path:not(.live, .signal), .card .jack:not(.on) { visibility: hidden; }
}
/* phone on its side: too short to pin the screen, so it scrolls with the page at full height */
@media (max-height: 500px) and (min-width: 761px) { .unit { position: relative; top: 0; } .screen { height: 560px; } }
</style>
