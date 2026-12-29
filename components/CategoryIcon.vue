<script setup lang="ts">
import { computed } from 'vue'
import { categoryIcons } from '~/data/categoryIcons'

const props = defineProps<{ category: string }>()
const drawing = computed(() => (categoryIcons as Record<string, string>)[props.category])
</script>

<template>
  <svg v-if="drawing" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="drawing" />
  </svg>
</template>

<style scoped>
svg { flex: none; width: 1.2em; height: 1.2em; }
</style>
