<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
const tabs = [
  { to: '/', label: 'Overview' },
  { to: '/body', label: 'Body Reference' },
  { to: '/outfits', label: 'Outfit Collection' },
  { to: '/poses', label: 'Pose Library' },
  { to: '/expressions', label: 'Facial Expressions' },
  { to: '/instructions', label: 'Chatbot Instructions' },
]
const { message } = useToast()
const route = useRoute()
const isCurrent = (to: string) => route.path === to || (to !== '/' && route.path.startsWith(`${to}/`))
const nav = ref<HTMLElement>()

function revealActiveTab() {
  const list = nav.value
  const tab = list?.querySelector<HTMLElement>('.current')
  if (list && tab) list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2
}
onMounted(revealActiveTab)
watch(() => route.path, revealActiveTab, { flush: 'post' })
</script>

<template>
  <div>
    <a class="skip" href="#main">Skip to content</a>
    <header class="wrap masthead">
      <p class="name">Character Style &amp; Pose Reference</p>
      <p class="subtitle">Personal Character Styling &amp; Roleplay Reference Library</p>
    </header>
    <nav aria-label="Main">
      <div ref="nav" class="wrap tabs">
        <NuxtLink v-for="tab in tabs" :key="tab.to" :to="tab.to" :class="{ current: isCurrent(tab.to) }">{{ tab.label }}</NuxtLink>
      </div>
    </nav>
    <main id="main" class="wrap" tabindex="-1">
      <slot />
    </main>
    <div class="toast" role="status"><span v-if="message">{{ message }}</span></div>
  </div>
</template>

<style scoped>
.masthead { padding-top: 28px; padding-bottom: 18px; }
.name { font-family: var(--serif); font-size: 26px; line-height: 1.2; color: var(--accent); }
.subtitle { margin-top: 4px; color: var(--muted); font-size: 15px; }
nav { position: sticky; top: 0; z-index: 2; border-block: 1px solid var(--line); background: var(--page); }
.tabs { position: relative; display: flex; gap: 24px; overflow-x: auto; scrollbar-width: none; }
.tabs a {
  flex: none;
  padding: 13px 0 11px;
  border-bottom: 2px solid transparent;
  color: var(--muted);
  font-size: 15px;
  text-decoration: none;
}
.tabs a:hover { color: var(--accent); }
.tabs a:focus-visible { outline-offset: -2px; }
.tabs a.current { border-color: var(--accent); color: var(--accent); font-weight: 600; }
main { padding-top: 32px; padding-bottom: 72px; }
main:focus { outline: none; }
.skip { position: absolute; left: -999px; z-index: 3; padding: 12px; background: var(--surface); }
.skip:focus { left: 8px; top: 8px; }
.toast { position: fixed; inset: auto 16px 24px; z-index: 4; display: flex; justify-content: center; pointer-events: none; }
.toast span { padding: 12px 18px; border-radius: 6px; background: var(--ink); color: var(--page); font-size: 15px; }
</style>
