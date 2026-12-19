<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)

const links = [
  { label: 'Dates', hash: '#dates' },
  { label: 'Festivals', hash: '#festivals' },
  { label: 'Widgets', hash: '#widgets' },
]

function onScroll() {
  scrolled.value = window.scrollY > 4
}

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape')
    open.value = false
}

watch(open, (value) => {
  document.documentElement.classList.toggle('nav-open', value)
})

watch(() => route.fullPath, () => {
  open.value = false
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})

onUnmounted(() => {
  document.documentElement.classList.remove('nav-open')
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled || open }">
    <div class="wrap bar">
      <RouterLink to="/" class="brand">
        <img src="/icon.png" alt="" width="28" height="28" />
        Miti
      </RouterLink>

      <nav class="desk-nav" aria-label="Main">
        <RouterLink
          v-for="link in links"
          :key="link.hash"
          :to="{ path: '/', hash: link.hash }"
          :class="{ 'is-current': route.hash === link.hash }"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/privacy" active-class="is-current">
          Privacy
        </RouterLink>
      </nav>

      <div class="bar-end">
        <RouterLink to="/support" class="support-link" active-class="is-current">
          Support
        </RouterLink>
        <button
          type="button"
          class="menu-btn"
          :aria-expanded="open"
          aria-controls="site-menu"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="open = !open"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="open" class="scrim" @click="open = false" />
    </Transition>

    <Transition name="sheet">
      <nav
        v-if="open"
        id="site-menu"
        class="menu"
        aria-label="Mobile"
        @click="open = false"
      >
        <RouterLink
          v-for="link in links"
          :key="link.hash"
          :to="{ path: '/', hash: link.hash }"
          :class="{ 'is-current': route.hash === link.hash }"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink to="/privacy" active-class="is-current">
          Privacy
        </RouterLink>
        <div class="menu-rule" />
        <RouterLink to="/support" active-class="is-current">
          Support
        </RouterLink>
        <RouterLink to="/terms" active-class="is-current">
          Terms
        </RouterLink>
      </nav>
    </Transition>
  </header>
</template>
