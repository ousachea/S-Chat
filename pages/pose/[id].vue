<script setup lang="ts">
import { poseSketches } from '~/data/poseSketches'
import { cameraFraming, seductiveCollection, seductivePoses } from '~/data/seductivePoses'

definePageMeta({ validate: ({ params }) => seductivePoses.some((pose) => pose.id === params.id) })

const id = useRoute().params.id as string
const pose = seductivePoses.find((item) => item.id === id)!
const details = pose.details!
const prompt = posePrompt({ name: pose.name, details })
useHead({ title: pose.name })

const rows = [
  ['Body position', details.body],
  ['Leg position', details.legs],
  ['Arm placement', details.arms],
  ['Head direction', details.head],
  ['Facial expression', details.expression],
  ['Environment or props', details.setting],
] as const
</script>

<template>
  <div>
    <NuxtLink class="back" :to="{ path: '/poses', hash: `#${id}` }">Back to poses</NuxtLink>
    <article :data-id="id">
      <div class="visual">
        <ItemImage :id="id" class="picture" full-body :pose="poseSketches[id]" :src="pose.image" :name="pose.name" :number="pose.number" />
        <p v-if="!pose.image" class="meta">Drawing only. No full-body photo has been added yet.</p>
      </div>
      <div class="text">
        <header>
          <div>
            <p class="meta">No. {{ pose.number }}, {{ seductiveCollection }}, {{ pose.category }}</p>
            <h1>{{ pose.name }}</h1>
          </div>
          <FavoriteButton :item="pose" />
        </header>
        <EditableText :item="pose" />
        <h2>Body positioning</h2>
        <dl>
          <div v-for="[label, value] in rows" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <h2>Camera framing</h2>
        <p>{{ cameraFraming }}</p>
        <h2>Image prompt</h2>
        <p class="prompt">{{ prompt }}</p>
        <CopyButton :text="prompt" label="Copy Prompt" primary />
      </div>
    </article>
  </div>
</template>

<style scoped>
.back { display: inline-block; margin-bottom: 12px; padding: 10px 0; }
article { display: grid; gap: 24px 48px; }
.visual, .text { min-width: 0; }
.visual { width: 100%; max-width: 520px; }
.picture { margin-bottom: 8px; border: 1px solid var(--line); border-radius: var(--radius-large); overflow: hidden; }
header { display: flex; align-items: start; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
.meta { color: var(--muted); font-size: 14px; font-variant-numeric: tabular-nums; }
h2 { margin: 28px 0 10px; }
dl { margin: 0; font-size: 15px; line-height: 1.45; }
dl > div { display: grid; grid-template-columns: 120px 1fr; gap: 12px; padding: 8px 0; border-top: 1px solid var(--line); }
dt { color: var(--muted); }
dd { margin: 0; }
dd::first-letter { text-transform: uppercase; }
.prompt { margin-bottom: 14px; padding: 14px 16px; border-radius: var(--radius); background: var(--rose); user-select: all; }
@media (min-width: 900px) {
  article { grid-template-columns: 5fr 6fr; }
}
</style>
