<script setup lang="ts">
import { computed } from 'vue'
import { poseCategories, poses } from '~/data/poses'
import { poseSketches } from '~/data/poseSketches'

useHead({ title: 'Pose Library' })
const { posesText } = useLibrary()
const { filters, results, reset } = useCollection(poses)

// Other sort orders run across the whole library, so category headings only apply to the original order.
const groups = computed(() =>
  filters.value.sort === 'original'
    ? poseCategories
        .map((title) => ({ title: title as string, items: results.value.filter((pose) => pose.category === title) }))
        .filter((group) => group.items.length)
    : [{ title: '', items: results.value }],
)
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Pose Library</h1>
      <CopyButton :text="posesText" label="Copy All Poses" />
    </div>
    <CollectionToolbar v-model="filters" noun="poses" :shown="results.length" :total="poses.length" :categories="poseCategories" />
    <section v-for="group in groups" :key="group.title" class="group">
      <h2 v-if="group.title">{{ group.title }}</h2>
      <div class="grid">
        <ItemCard v-for="pose in group.items" :key="pose.id" :item="pose" :pose="poseSketches[pose.id]" :heading="group.title ? 'h3' : 'h2'" />
      </div>
    </section>
    <EmptyResults v-if="!results.length" noun="poses" :favorites-only="filters.favoritesOnly" @reset="reset" />
  </div>
</template>

<style scoped>
.group + .group { margin-top: 44px; }
h2 { margin-bottom: 16px; }
</style>
