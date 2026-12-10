<template>
  <!-- the screenshot in five bands; hover pulls them apart like an exploded view -->
  <!-- touch and small screens get one plain image: five decoded copies cost memory on a phone -->
  <div v-if="layered" class="exp" :style="{ '--n': bands.length }">
    <img
      v-for="(b, i) in bands"
      :key="i"
      :src="src"
      :alt="i === 0 ? alt : ''"
      :aria-hidden="i > 0 ? 'true' : undefined"
      :style="{ '--i': i, clipPath: `inset(${(i / bands.length) * 100}% 0 ${((bands.length - 1 - i) / bands.length) * 100}% 0)` }"
      class="exp-band"
      width="1600"
      height="1000"
      loading="lazy"
      decoding="async"
    />
  </div>
  <img v-else class="exp-plain" :src="src" :alt="alt" width="1600" height="1000" loading="lazy" decoding="async" />
</template>

<script setup lang="ts">
defineProps<{ src: string; alt: string }>()
const bands = [0, 1, 2, 3, 4]
// decided once on mount: only a mouse-first screen with room gets the layered version
const layered = ref(false)
onMounted(() => { layered.value = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches })
</script>

<style scoped>
.exp { position: relative; display: grid; justify-items: start; perspective: 1400px; transform-style: preserve-3d; }
.exp-band {
  grid-area: 1 / 1; display: block; width: auto; max-width: 100%; height: auto; max-height: inherit;
  border-radius: var(--clip-r); border: 0;
  transform: translate3d(0, 0, 0);
  transition: transform 0.7s var(--ease);
}
/* spread: band i moves away from the middle, the middle band stays put */
.exp:hover .exp-band { transform: translate3d(0, calc((var(--i) - (var(--n) - 1) / 2) * 16px), calc((var(--i) - (var(--n) - 1) / 2) * 20px)); }
.exp:hover { rotate: x 6deg; transition: rotate 0.7s var(--ease); }
@media (prefers-reduced-motion: reduce) { .exp-band, .exp { transition: none; } .exp:hover .exp-band { transform: none; } .exp:hover { rotate: none; } }
@media (hover: none) { .exp:hover .exp-band { transform: none; } .exp:hover { rotate: none; } }
</style>
