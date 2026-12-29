<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Sketch } from '~/data/outfitSketches'
import type { PoseSketch } from '~/data/poseSketches'

const props = defineProps<{
  id: string
  src?: string
  name: string
  number: number
  colors?: { name: string; hex: string }[]
  sketch?: Sketch
  pose?: PoseSketch
  /** An upright frame that shows the whole picture, never cropped. */
  fullBody?: boolean
}>()

// Paths under /public need the site's base address, which is not "/" on GitHub Pages.
const base = useRuntimeConfig().app.baseURL
const address = computed(() => props.src?.replace(/^\/(?!\/)/, base))

const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <div class="frame" :class="{ portrait: colors, 'full-body': fullBody }">
    <img v-if="src && !failed" :src="address" :alt="name" loading="lazy" @error="failed = true">
    <OutfitSketch v-else-if="sketch" :id="id" :sketch="sketch" :name="name" />
    <PoseSketch v-else-if="pose" :pose="pose" :name="name" />
    <div v-else class="placeholder" aria-hidden="true">
      <template v-if="colors?.length">
        <span v-for="color in colors" :key="color.name" class="swatch" :style="{ background: color.hex }" />
      </template>
      <span v-else class="number">{{ number }}</span>
    </div>
  </div>
</template>

<style scoped>
.frame { flex: none; min-height: 0; aspect-ratio: 16 / 10; background: var(--rose); border-bottom: 1px solid var(--line); }
/* Outfits are full length, so their images are upright. */
.portrait { aspect-ratio: 4 / 5; }
img { display: block; width: 100%; height: 100%; object-fit: cover; }
.full-body { aspect-ratio: 3 / 4; }
.full-body img { object-fit: contain; }
.placeholder { display: flex; align-items: center; justify-content: center; gap: 8px; height: 100%; }
.swatch { width: 44px; height: 88px; border: 1px solid rgb(43 32 35 / 0.18); border-radius: 2px; }
.number { font-family: var(--serif); font-size: 64px; line-height: 1; color: var(--accent); opacity: 0.55; }
</style>
