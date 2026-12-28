<script setup lang="ts">
import type { Sketch } from '~/data/outfitSketches'
import type { PoseSketch } from '~/data/poseSketches'
import type { LibraryItem } from '~/data/types'

withDefaults(
  defineProps<{
    item: LibraryItem
    heading?: 'h2' | 'h3'
    colors?: { name: string; hex: string }[]
    sketch?: Sketch
    pose?: PoseSketch
    /** Outfits and poses have an image area and a favorite button; expressions have neither. */
    plain?: boolean
  }>(),
  { heading: 'h2' },
)
</script>

<template>
  <article class="card" :data-id="item.id">
    <ItemImage v-if="!plain" :id="item.id" :sketch="sketch" :pose="pose" :src="item.image" :name="item.name" :number="item.number" :colors="colors" />
    <div class="body">
      <header>
        <div>
          <p class="meta">No. {{ item.number }}<template v-if="item.category">, {{ item.category }}</template></p>
          <component :is="heading" class="title">{{ item.name }}</component>
        </div>
        <FavoriteButton v-if="!plain" :item="item" />
      </header>
      <EditableText :item="item" />
      <slot />
    </div>
  </article>
</template>

<style scoped>
.card { overflow: hidden; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.body { padding: 20px; }
header { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.meta { color: var(--muted); font-size: 13px; }
.title { margin-top: 2px; font-size: 21px; }
</style>
