<template>
  <footer id="contact" ref="root" class="end">
    <div class="wrap">
      <p class="marker num"><i />{{ $t('contact.marker') }}</p>
      <div class="talk">
        <h2 class="title display">{{ $t('contact.title') }}</h2>

        <!-- the outro is a chat: type (or tap a suggestion), send, and WhatsApp opens with that message -->
        <form class="chat" @submit.prevent="send">
          <!-- honest label: no live presence, the message goes to WhatsApp -->
          <p class="who num"><i />{{ $t('contact.via') }}</p>
          <p class="bubble">{{ $t('contact.greet') }}</p>
          <div class="asks">
            <button v-for="s in ASKS" :key="s" type="button" @click="pick(s)">{{ $t(`contact.ask.${s}.label`) }}</button>
          </div>
          <div class="composer">
            <label class="sr-only" for="chat-msg">{{ $t('contact.compose') }}</label>
            <textarea
              id="chat-msg" ref="box" v-model="msg" rows="1" enterkeyhint="send"
              :placeholder="$t('contact.compose')" @keydown.enter.exact.prevent="send"
            />
            <button type="submit" class="send" :disabled="!msg.trim()">{{ $t('contact.send') }} ↵</button>
          </div>
          <a class="mail" :href="`mailto:${EMAIL}`">{{ $t('contact.orEmail') }} {{ EMAIL }}</a>
        </form>
      </div>

      <p class="big display" aria-hidden="true">FahrizAldi</p>

      <div class="foot">
        <ul class="social">
          <li v-for="s in SOCIAL" :key="s.url"><a :href="s.url" target="_blank" rel="noopener">{{ s.label }}</a></li>
        </ul>
        <p class="small">© {{ year }} Aldi Fahrizaldi · Banjarmasin · {{ $t('contact.colophon') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const WA = 'https://wa.me/6289541311053'
const EMAIL = 'aldimf26@gmail.com'
const ASKS = ['pos', 'web', 'beat']
const year = new Date().getFullYear()
const root = ref()
const { t } = useI18n()
const msg = ref('')
const box = ref()

function pick(s) {
  msg.value = t(`contact.ask.${s}.msg`)
  box.value?.focus()
}
function send() {
  const text = msg.value.trim()
  if (text) window.open(`${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

// outro: the title rises in, the giant name zooms out to fit as the page runs out
useScrollFx(root, (fx) => {
  maskReveal(fx, '.title')
  fx.gsap.from('.big', { scale: 1.6, opacity: 0.2, transformOrigin: '0% 100%', ease: 'none', scrollTrigger: { trigger: '.big', start: 'top bottom', end: 'bottom bottom', scrub: true } })
})
const SOCIAL = [
  { label: 'YouTube', url: 'https://www.youtube.com/@ALdMFbeat' },
  { label: 'Instagram', url: 'https://www.instagram.com/aldiiimf' },
  { label: 'GitHub', url: 'https://github.com/aldmf26' },
]
</script>

<style scoped>
.end { border-top: 1px solid var(--line); padding-top: clamp(64px, 12vh, 140px); overflow: hidden; container-type: inline-size; }
.marker { display: flex; align-items: center; gap: 10px; font-size: var(--t-xs); color: var(--text-secondary); }
.marker i { width: 2px; height: 18px; background: var(--accent); }
.talk { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 30rem); gap: 32px clamp(32px, 6vw, 96px); align-items: end; margin-top: 18px; }
.title { font-size: var(--t-xl); max-width: 14ch; }

/* chat window */
.chat {
  display: grid; gap: 12px; padding: 16px; border-radius: var(--clip-r);
  background: color-mix(in oklab, var(--text-primary) 5%, var(--bg-primary)); border: 1px solid var(--line);
}
.who { display: flex; align-items: center; gap: 8px; font-size: var(--t-xs); color: var(--text-secondary); }
.who i { width: 8px; height: 8px; border-radius: 50%; background: #25d366; } /* WhatsApp green, no glow: not a live "online" light */
.bubble {
  justify-self: start; max-width: 85%; padding: 10px 14px; border-radius: 14px 14px 14px 4px;
  background: color-mix(in oklab, var(--text-primary) 10%, var(--bg-primary)); font-size: var(--t-body);
}
.asks { display: flex; flex-wrap: wrap; gap: 8px; justify-content: end; }
.asks button {
  padding: 8px 12px; border: 1px solid var(--line); border-radius: 99px; background: none; cursor: pointer;
  font: 500 var(--t-xs)/1 var(--font-mono); color: var(--text-secondary);
  transition: color 0.2s, border-color 0.2s, background 0.2s;
}
.asks button:hover, .asks button:focus-visible { color: var(--accent-ink); background: var(--accent); border-color: var(--accent); }
.composer { display: flex; align-items: end; gap: 8px; padding: 6px 6px 6px 14px; border-radius: 22px; border: 1px solid var(--line); background: var(--bg-primary); }
.composer:focus-within { border-color: var(--accent); }
.composer textarea {
  flex: 1; min-width: 0; resize: none; border: 0; outline: 0; background: none; color: var(--text-primary);
  font: inherit; font-size: var(--t-body); line-height: 1.4; padding: 8px 0; field-sizing: content; max-height: 8lh;
}
.composer textarea::placeholder { color: var(--text-muted); }
.send {
  flex: none; padding: 10px 16px; border: 0; border-radius: 99px; cursor: pointer;
  background: var(--accent); color: var(--accent-ink); font-weight: 700; transition: opacity 0.2s;
}
.send:disabled { opacity: 0.35; cursor: default; }
.mail {
  justify-self: start; font-size: var(--t-xs); color: var(--text-secondary); padding: 2px 4px; margin: -2px -4px;
  background: linear-gradient(var(--accent), var(--accent)) no-repeat 0 0 / 0% 100%;
  transition: background-size 0.45s var(--ease), color 0.3s var(--ease);
}
.mail:hover, .mail:focus-visible { color: var(--accent-ink); background-size: 100% 100%; }
@media (pointer: coarse) { .mail { padding-block: 9px; margin-block: -9px; } }
@media (max-width: 760px) { .talk { grid-template-columns: 1fr; } }
.big {
  margin-top: clamp(64px, 12vh, 140px); margin-left: -0.05em; white-space: nowrap;
  font-size: 16.5cqi; color: color-mix(in oklab, var(--text-primary) 52%, var(--bg-primary));
  will-change: transform; /* scrubbed zoom-out */
}
.foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; padding: 22px 0 28px; border-top: 1px solid var(--line); font-size: var(--t-s); }
.social { list-style: none; display: flex; gap: 20px; }
.social a { color: var(--text-secondary); text-decoration: none; padding: 6px 0; display: inline-block; }
.social a:hover, .social a:focus-visible { color: var(--text-primary); }
.small { color: var(--text-secondary); }
</style>
