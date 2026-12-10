<template>
  <div class="shell">
    <a class="skip-link" href="#main">{{ $t('nav.skip') }}</a>
    <AppLoader />
    <PageCurtain />
    <Nav />
    <BackToTop />
    <main id="main" tabindex="-1">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.shell { min-height: 100svh; overflow-x: clip; color: var(--text-primary); } /* no bg here: body paints it, so the studio light behind it shows */
main:focus { outline: none; }
</style>
