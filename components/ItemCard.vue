<script setup lang="ts">
import type { PoseSketch } from '~/data/poseSketches'
import type { LibraryItem } from '~/data/types'

withDefaults(
  defineProps<{
    item: LibraryItem
    heading?: 'h2' | 'h3'
    pose?: PoseSketch
    /** Expressions have no image area or favorite button. */
    plain?: boolean
  }>(),
  { heading: 'h2' },
)
</script>

<template>
  <article class="card" :data-id="item.id">
    <ItemImage v-if="!plain" :id="item.id" :pose="pose" :src="item.image" :name="item.name" :number="item.number" />
    <div class="body">
      <header>
        <div>
          <p class="meta">No. {{ item.number }}<template v-if="item.category">, {{ item.category }}</template></p>
          <component :is="heading" class="title">{{ item.name }}</component>
        </div>
        <FavoriteButton v-if="!plain" :item="item" />
      </header>
      <EditableText :item="item" />
    </div>
  </article>
</template>

<style scoped>
.card { overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-large); background: var(--surface); }
.body { padding: 20px; }
header { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.meta { color: var(--muted); font-size: 13px; font-variant-numeric: tabular-nums; }
.title { margin-top: 2px; font-size: 21px; }
</style>
