<script setup lang="ts">
import { computed } from 'vue'
import { poseCategories, poses } from '~/data/poses'
import { poseSketches } from '~/data/poseSketches'
import { seductiveCollection } from '~/data/seductivePoses'
import type { Pose, PoseDetails } from '~/data/types'

useHead({ title: 'Pose Library' })
const { posesText } = useLibrary()
const { filters, results, reset } = useCollection(poses, 'poses')

type Detailed = Pose & { details: PoseDetails }
const isDetailed = (pose: Pose): pose is Detailed => Boolean(pose.details)

// Other sort orders run across the whole library, so headings only apply to the original order.
const collections = computed(() => {
  if (filters.value.sort !== 'original') return [{ title: '', groups: [{ title: '', items: results.value }] }]
  const byCategory = (items: Pose[]) =>
    poseCategories
      .map((title) => ({ title: title as string, items: items.filter((pose) => pose.category === title) }))
      .filter((group) => group.items.length)
  return [
    { title: '', groups: byCategory(results.value.filter((pose) => !isDetailed(pose))) },
    { title: seductiveCollection, groups: byCategory(results.value.filter(isDetailed)) },
  ].filter((collection) => collection.groups.length)
})
</script>

<template>
  <div>
    <div class="page-head">
      <h1>Pose Library</h1>
      <CopyButton :text="posesText" label="Copy All Poses" primary />
    </div>
    <CollectionToolbar v-model="filters" noun="poses" :shown="results.length" :total="poses.length" :categories="poseCategories" />
    <section v-for="collection in collections" :key="collection.title" class="collection">
      <h2 v-if="collection.title" class="collection-title">{{ collection.title }}</h2>
      <section v-for="group in collection.groups" :key="group.title" class="group">
        <component :is="collection.title ? 'h3' : 'h2'" v-if="group.title" class="group-title with-icon"><CategoryIcon :category="group.title" />{{ group.title }}</component>
        <div class="grid" :class="{ upright: collection.title }">
          <template v-for="pose in group.items" :key="pose.id">
            <PoseCard v-if="isDetailed(pose)" :item="pose" :heading="collection.title ? 'h4' : 'h2'" />
            <ItemCard v-else :item="pose" :pose="poseSketches[pose.id]" :heading="group.title ? 'h3' : 'h2'" />
          </template>
        </div>
      </section>
    </section>
    <EmptyResults v-if="!results.length" noun="poses" :favorites-only="filters.favoritesOnly" @reset="reset" />
  </div>
</template>

<style scoped>
.group + .group { margin-top: 44px; }
.collection + .collection { margin-top: 64px; padding-top: 32px; border-top: 1px solid var(--line); }
.group-title { margin-bottom: 16px; font-size: clamp(20px, 18px + 0.4vw, 24px); }
.collection-title { margin-bottom: 24px; font-size: clamp(24px, 20px + 0.8vw, 30px); }
.upright { grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); }
</style>
