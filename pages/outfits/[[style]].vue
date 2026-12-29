<script setup lang="ts">
import { computed, nextTick, watch } from 'vue'
import { outfitSketches } from '~/data/outfitSketches'
import { outfitCategories, outfits } from '~/data/outfits'

definePageMeta({
  // One key for every style, so search and sort survive moving between them.
  key: 'outfits',
  validate: ({ params }) => !params.style || outfitCategories.some((category) => slugify(category) === params.style),
})

const route = useRoute()
const style = computed(() => outfitCategories.find((category) => slugify(category) === route.params.style))
const linkFor = (category: string) => (category ? `/outfits/${slugify(category)}` : '/outfits')
useHead({ title: () => style.value ?? 'Outfit Collection' })

const { allOutfits, textOf, outfitsText } = useLibrary()
const { filters, results, reset } = useCollection(allOutfits, 'outfits')
watch(style, (value) => { filters.value.category = value ?? '' }, { immediate: true })

const styleOutfits = computed(() => allOutfits.value.filter((outfit) => !style.value || outfit.category === style.value))
const copyAllText = computed(() =>
  style.value ? formatList(style.value, styleOutfits.value, styleOutfits.value.map(textOf)) : outfitsText.value,
)

// Outfits added in the app have no color list.
const colors = new Map(outfits.map((outfit) => [outfit.id, outfit.colors]))

async function showAll() {
  await navigateTo('/outfits')
  reset()
}

async function reveal(id: string) {
  await showAll()
  await nextTick()
  document.querySelector(`[data-id="${id}"]`)?.scrollIntoView({ block: 'center' })
}
</script>

<template>
  <div>
    <div class="page-head">
      <h1 class="with-icon"><CategoryIcon v-if="style" :category="style" />{{ style ?? 'Outfit Collection' }}</h1>
      <div class="head-actions">
        <AddOutfit @added="reveal" />
        <CopyButton :text="copyAllText" :label="style ? `Copy All ${style}` : 'Copy All Outfits'" />
      </div>
    </div>
    <CollectionToolbar v-model="filters" noun="outfits" :shown="results.length" :total="styleOutfits.length" :categories="outfitCategories" :link-for="linkFor" />
    <div class="grid outfits">
      <OutfitCard v-for="outfit in results" :key="outfit.id" :item="outfit" :colors="colors.get(outfit.id) ?? []" :sketch="outfitSketches[outfit.id]" :hide-category="!!style" />
    </div>
    <EmptyResults v-if="!results.length" noun="outfits" :favorites-only="filters.favoritesOnly" @reset="showAll" />
  </div>
</template>

<style scoped>
.head-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.outfits { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }
@media (max-width: 599px) {
  .outfits { grid-template-columns: 1fr 1fr; gap: 12px; }
}
</style>
