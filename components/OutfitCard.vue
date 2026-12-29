<script setup lang="ts">
import type { Sketch } from '~/data/outfitSketches'
import type { LibraryItem } from '~/data/types'

defineProps<{ item: LibraryItem; colors: { name: string; hex: string }[]; sketch?: Sketch; hideCategory?: boolean }>()
const { textOf } = useLibrary()
const { photoOf } = usePhotos()
const moving = useState('moving-outfit', () => '')
</script>

<template>
  <article :id="item.id" class="card" :data-id="item.id">
    <ItemImage :id="`${item.id}-drawing`" :style="{ viewTransitionName: moving === item.id ? 'outfit' : undefined }" :sketch="sketch" :src="photoOf(item.id) || item.image" :name="item.name" :number="item.number" :colors="colors" />
    <div class="body">
      <p class="meta">No. {{ item.number }}<template v-if="!hideCategory">, {{ item.category }}</template></p>
      <h2 class="title"><NuxtLink :to="`/outfit/${item.id}`" @click="moving = item.id">{{ item.name }}</NuxtLink></h2>
      <p v-if="colors.length" class="colors" role="img" :aria-label="`Colors: ${colors.map((color) => color.name).join(', ')}`">
        <span v-for="color in colors" :key="color.name" :style="{ background: color.hex }" />
      </p>
      <div class="actions">
        <CopyButton :text="formatEntry(item.name, textOf(item))" :name="item.name" />
        <FavoriteButton :item="item" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.card { position: relative; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-large); background: var(--surface); scroll-margin-top: 200px; transition: border-color var(--fast); }
.body { display: flex; flex: 1; flex-direction: column; padding: 14px; }
.meta { color: var(--muted); font-size: 13px; line-height: 1.4; font-variant-numeric: tabular-nums; }
.title { display: -webkit-box; margin: 2px 0 10px; overflow: hidden; font-size: 18px; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; }
.title a { color: inherit; text-decoration: none; }
@media (hover: hover) {
  .card:hover { border-color: var(--control); }
  .card:hover .title a { color: var(--accent); text-decoration: underline; }
}
/* The name's link covers the whole card; the buttons sit above it. */
.title a::after { content: ''; position: absolute; inset: 0; border-radius: var(--radius-large); }
.title a:focus-visible { outline: none; }
.title a:focus-visible::after { outline: 2px solid var(--accent); outline-offset: -2px; }
.colors { display: flex; gap: 6px; }
.colors span { width: 16px; height: 16px; border: 1px solid var(--control); border-radius: 50%; }
.actions { position: relative; z-index: 1; display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 14px; pointer-events: none; }
.actions > * { pointer-events: auto; }
</style>
