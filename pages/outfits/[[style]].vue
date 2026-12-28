<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { outfitBacks } from '~/data/outfitBacks'
import { outfitSketches } from '~/data/outfitSketches'
import { outfitCategories, outfits } from '~/data/outfits'
import type { LibraryItem, Outfit } from '~/data/types'

definePageMeta({
  // One key for every style, so search and sort survive moving between them.
  key: 'outfits',
  validate: ({ params }) => !params.style || outfitCategories.some((category) => slugify(category) === params.style),
})

const route = useRoute()
const style = computed(() => outfitCategories.find((category) => slugify(category) === route.params.style))
const linkFor = (category: string) => (category ? `/outfits/${slugify(category)}` : '/outfits')
useHead({ title: () => style.value ?? 'Outfit Collection' })

const { allOutfits, textOf, isCustom, deleteOutfit, outfitsText } = useLibrary()
const { filters, results, reset } = useCollection(allOutfits)
watch(style, (value) => { filters.value.category = value ?? '' }, { immediate: true })

const styleOutfits = computed(() => allOutfits.value.filter((outfit) => !style.value || outfit.category === style.value))
const copyAllText = computed(() =>
  style.value ? formatList(style.value, styleOutfits.value, styleOutfits.value.map(textOf)) : outfitsText.value,
)

// Outfits added in the app have a description but no garment breakdown.
const details = new Map(outfits.map((outfit) => [outfit.id, outfit]))

const viewing = ref<Outfit>()

async function showAll() {
  await navigateTo('/outfits')
  reset()
}

async function reveal(id: string) {
  await showAll()
  await nextTick()
  document.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: 'center' })
}

function remove(outfit: LibraryItem) {
  if (window.confirm(`Delete "${outfit.name}"? This cannot be undone.`)) deleteOutfit(outfit.id)
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1>{{ style ?? 'Outfit Collection' }}</h1>
      <div class="head-actions">
        <AddOutfit @added="reveal" />
        <CopyButton :text="copyAllText" :label="style ? `Copy All ${style}` : 'Copy All Outfits'" />
      </div>
    </div>
    <CollectionToolbar v-model="filters" noun="outfits" :shown="results.length" :total="styleOutfits.length" :categories="outfitCategories" :link-for="linkFor" />
    <div class="grid">
      <ItemCard
        v-for="outfit in results"
        :key="outfit.id"
        :item="outfit"
        :colors="details.get(outfit.id)?.colors ?? []"
        :sketch="outfitSketches[outfit.id]"
      >
        <button v-if="details.has(outfit.id)" type="button" class="button extra" :aria-label="`View ${outfit.name} in 3D`" @click="viewing = details.get(outfit.id)">
          View in 3D
        </button>
        <OutfitDetails v-if="details.has(outfit.id)" :outfit="details.get(outfit.id)!" />
        <button v-else-if="isCustom(outfit.id)" type="button" class="button extra" :aria-label="`Delete ${outfit.name}`" @click="remove(outfit)">
          Delete outfit
        </button>
      </ItemCard>
    </div>
    <EmptyResults v-if="!results.length" noun="outfits" :favorites-only="filters.favoritesOnly" @reset="showAll" />
    <LazyOutfitViewer v-if="viewing" :outfit="viewing" :sketch="outfitSketches[viewing.id]!" :back="outfitBacks[viewing.id]!" @close="viewing = undefined" />
  </div>
</template>

<style scoped>
.head-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.extra { margin-top: 16px; }
</style>
