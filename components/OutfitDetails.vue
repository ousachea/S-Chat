<script setup lang="ts">
import { computed } from 'vue'
import { describeBack, outfitBacks, sideLabels } from '~/data/outfitBacks'
import type { Outfit } from '~/data/types'

const props = defineProps<{ outfit: Outfit }>()

const sentence = (parts: string[]) => {
  const text = parts.join(', ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const back = computed(() => outfitBacks[props.outfit.id]!)

const rows = computed(() => [
  ['Main clothing', sentence(props.outfit.garments)],
  ['Neckline and construction', props.outfit.neckline],
  ['Fabric', sentence(props.outfit.materials)],
  ['Color', sentence(props.outfit.colors.map((color) => color.name))],
  ['Skirt or trousers', props.outfit.bottoms],
  ['Side view', sideLabels[back.value.side]],
  ['Back view', describeBack(back.value)],
  ['Stockings and footwear', props.outfit.footwear],
  ['Accessories', sentence(props.outfit.accessories)],
  ['Hair and makeup', props.outfit.hairMakeup],
  ['Overall aesthetic', props.outfit.aesthetic],
])
</script>

<template>
  <dl>
    <div v-for="[label, value] in rows" :key="label">
      <dt>{{ label }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
dl { margin: 20px 0 0; font-size: 14px; line-height: 1.45; }
dl > div { display: grid; grid-template-columns: 104px 1fr; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); }
dt { color: var(--muted); }
dd { margin: 0; hyphens: auto; }
</style>
