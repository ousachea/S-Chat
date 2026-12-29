<script setup lang="ts">
import { poseSketches } from '~/data/poseSketches'
import type { Pose, PoseDetails } from '~/data/types'

withDefaults(defineProps<{ item: Pose & { details: PoseDetails }; heading?: 'h2' | 'h4' }>(), { heading: 'h2' })
const { textOf } = useLibrary()
</script>

<template>
  <article :id="item.id" class="card" :data-id="item.id">
    <ItemImage :id="item.id" full-body :pose="poseSketches[item.id]" :src="item.image" :name="item.name" :number="item.number" />
    <div class="body">
      <header>
        <div>
          <p class="meta">No. {{ item.number }}, {{ item.category }}</p>
          <component :is="heading" class="title">{{ item.name }}</component>
        </div>
        <FavoriteButton :item="item" />
      </header>
      <p class="description">{{ textOf(item) }}</p>
      <p v-if="!item.image" class="meta">Drawing only, no photo yet</p>
      <div class="actions">
        <NuxtLink class="button" :to="`/pose/${item.id}`" :aria-label="`View details: ${item.name}`">View Details</NuxtLink>
        <CopyButton :text="posePrompt(item)" label="Copy Prompt" :name="item.name" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.card { display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius-large); background: var(--surface); scroll-margin-top: 200px; }
.body { display: flex; flex: 1; flex-direction: column; gap: 10px; padding: 14px; }
header { display: flex; justify-content: space-between; gap: 12px; }
.meta { color: var(--muted); font-size: 13px; line-height: 1.4; font-variant-numeric: tabular-nums; }
.title { margin: 2px 0 0; font: 500 18px/1.25 var(--serif); }
.description { font-size: 15px; line-height: 1.5; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
.actions .button { flex: 1 1 auto; justify-content: center; text-decoration: none; white-space: nowrap; }
</style>
