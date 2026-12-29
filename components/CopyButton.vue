<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const props = withDefaults(defineProps<{ text: string; label?: string; name?: string; primary?: boolean }>(), {
  label: 'Copy',
  name: '',
})
const { show } = useToast()
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  copied.value = await copyText(props.text)
  show(copied.value ? 'Copied to clipboard!' : 'Copy failed. Select the text and copy it manually.')
  clearTimeout(timer)
  timer = setTimeout(() => { copied.value = false }, 1400)
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button"
    class="button"
    :class="{ primary, copied }"
    :aria-label="name ? `${label} ${name}` : undefined"
    data-copy
    @click="copy"
  >
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <g class="swap" :class="{ away: copied }">
        <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
        <path d="M10.5 3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1" />
      </g>
      <path class="swap" :class="{ away: !copied }" d="m2.500 8.500 3.500 3.500 7.500-8" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    {{ label }}
  </button>
</template>

<style scoped>
.copied { animation: pulse 320ms var(--ease-out); }
@keyframes pulse {
  40% { box-shadow: 0 0 0 5px color-mix(in oklch, var(--accent) 22%, transparent); }
}
</style>
