// Scroll-linked effects for one component. Skipped entirely under reduced motion:
// the static layout is already the final state, so every effect here animates *from* something.
import type { gsap as Gsap } from 'gsap'
import type { ScrollTrigger as St } from 'gsap/ScrollTrigger'

export type ScrollFx = { gsap: typeof Gsap, ScrollTrigger: typeof St }

export function useScrollFx(root: Ref<HTMLElement | undefined>, setup: (fx: ScrollFx) => void) {
  let ctx: gsap.Context | undefined
  let gone = false
  onMounted(async () => {
    if (!root.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    if (gone || !root.value) return // unmounted while the chunk loaded
    ctx = gsap.context(() => setup({ gsap, ScrollTrigger }), root.value)
  })
  onBeforeUnmount(() => { gone = true; ctx?.revert() })
}

// Heading rises out of a mask line as it scrolls in (no extra wrapper: clip-path is the mask).
export function maskReveal({ gsap }: ScrollFx, targets: gsap.TweenTarget) {
  for (const el of gsap.utils.toArray<HTMLElement>(targets)) {
    gsap.from(el, {
      clipPath: 'inset(0% 0% 100% 0%)', yPercent: 35, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    })
  }
}

// Every number in the element counts up to its real value the first time it scrolls in.
export function countUp({ gsap }: ScrollFx, targets: gsap.TweenTarget, from = 0.85) {
  for (const el of gsap.utils.toArray<HTMLElement>(targets)) {
    const text = el.textContent ?? ''
    const nums = text.match(/\d+/g)?.map(Number)
    if (!nums) continue
    // years are dates, not counters: scaling "2017" down reads as "1714"; they stay put
    if (nums.some(n => n >= 1000)) continue
    const p = { t: from }
    const render = () => { let i = 0; el.textContent = text.replace(/\d+/g, () => String(Math.round(nums[i++] * p.t))) }
    el.setAttribute('aria-label', text) // screen readers get the final value only
    render()
    gsap.to(p, {
      t: 1, duration: 1.4, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: render,
      onComplete: () => { el.textContent = text; el.removeAttribute('aria-label') },
    })
  }
}
