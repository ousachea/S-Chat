<script setup lang="ts">
const props = withDefaults(defineProps<{ text: string; label?: string; name?: string; primary?: boolean }>(), {
  label: 'Copy',
  name: '',
})
const { show } = useToast()

async function copy() {
  const copied = await copyText(props.text)
  show(copied ? 'Copied to clipboard!' : 'Copy failed. Select the text and copy it manually.')
}
</script>

<template>
  <button
    type="button"
    class="button"
    :class="{ primary }"
    :aria-label="name ? `${label} ${name}` : undefined"
    data-copy
    @click="copy"
  >
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1" />
    </svg>
    {{ label }}
  </button>
</template>
