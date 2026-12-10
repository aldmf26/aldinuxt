<template>
  <span class="sf">
    <span class="sf-sr">{{ text }}</span>
    <span v-for="(c, i) in shown" :key="i" class="sf-cell" aria-hidden="true">{{ c }}</span>
  </span>
</template>

<script setup lang="ts">
// Split-flap: each character cycles through random glyphs, then locks on its target.
// Later characters take longer, so the change ripples across like a departure board.
const props = defineProps<{ text: string }>()
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const shown = ref<string[]>([])
let timers: number[] = []
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function scramble(len: number) {
  return Array.from({ length: len }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
}

function run(to: string) {
  timers.forEach(clearTimeout)
  timers = []
  const target = [...to]
  if (reduced()) { shown.value = target; return }
  shown.value = scramble(target.length)
  target.forEach((want, i) => {
    const steps = 4 + i * 2
    let s = 0
    const tick = () => {
      s++
      if (s >= steps || want === ' ') {
        shown.value[i] = want
        shown.value = [...shown.value]
        return
      }
      shown.value[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      shown.value = [...shown.value]
      timers.push(window.setTimeout(tick, 42))
    }
    timers.push(window.setTimeout(tick, i * 14))
  })
}

onMounted(() => run(props.text))
watch(() => props.text, run)
onBeforeUnmount(() => timers.forEach(clearTimeout))
</script>

<style scoped>
.sf { display: inline; position: relative; }
.sf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.sf-cell { display: inline; font-variant-numeric: tabular-nums; }
</style>
